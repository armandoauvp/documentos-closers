"""Gera a plataforma dos closers (site/) a partir da fonte única (fonte/), dos templates (documentos/)
e da jornada (jornada.yml).

Uso:
  python scripts/build.py            gera site/, jornada.md e conhecimento/ e mostra os avisos
  python scripts/build.py --checar   só verifica; falha se jornada.md ou conhecimento/ estiverem
                                     desatualizados, e avisa se os PDFs de impressos/ estiverem

Marcações aceitas nos templates (ver README):
  {{ credito.taxa_minima }}             texto da fonte
  {{ link credito.cta }}                URL da fonte + UTMs do documento
  {{ qr credito.cta }}                  QR Code (PNG em base64) do mesmo link
  {{ arquivo assets/logo.png }}         arquivo embutido em base64 (data URI)
  {{ svg assets/logo.svg }}             conteúdo do SVG direto no HTML (herda a cor do texto)
"""
import argparse
import base64
import hashlib
import html
import io
import json
import mimetypes
import re
import shutil
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit

try:
    import yaml
    import segno
except ImportError:
    sys.exit("Faltam dependências. Rode: python -m pip install -r requirements.txt")

RAIZ = Path(__file__).resolve().parent.parent
FONTE = RAIZ / "fonte"
SITE = RAIZ / "site"
PLATAFORMA = RAIZ / "plataforma"
IMPRESSOS = RAIZ / "impressos"
CONHECIMENTO = RAIZ / "conhecimento"
MARCA = re.compile(r"\{\{\s*(?:(link|qr|arquivo|svg)\s+)?([^\s{}]+)\s*\}\}")
ID_CLOSER = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
mimetypes.add_type("font/woff2", ".woff2")

ROTULOS = {  # nome legível do último trecho da chave de um link
    "cta": "Botão principal", "pagina": "Página do produto", "site": "Site", "saiba_mais": "Saiba mais",
    "abertura_conta": "Abertura de conta", "pagina_planos": "Página de planos",
    "whatsapp_vendas": "WhatsApp de vendas", "formulario_vendas": "Formulário de vendas", "minha_auvp": "Minha AUVP", "aulas": "Plataforma de aulas",
    "comunidade": "Comunidade", "minhas_financas": "Minhas Finanças", "diagrama_cerrado": "Diagrama do Cerrado",
    "analitica": "Analítica", "apresente_se": "Tópico Apresente-se", "modulos_avancados": "Módulos avançados",
    "metodologia": "Metodologia", "lives": "Lives",
}


class ErroBuild(Exception):
    pass


# ---------------------------------------------------------------- fonte e catálogo


def nome_lacuna(lacuna):
    """Lacuna é um texto ou {nome, trilhas}, quando vale para uma trilha só."""
    return lacuna["nome"] if isinstance(lacuna, dict) else lacuna

def carregar_fonte():
    """Cada .yml de fonte/ vira uma chave com o nome do arquivo (credito.yml -> credito)."""
    dados, origem = {}, {}
    for arq in sorted(FONTE.rglob("*.yml")):
        chave = arq.stem
        if chave in dados:
            raise ErroBuild(f"Dois arquivos com o mesmo nome na fonte: {origem[chave]} e {arq}")
        dados[chave] = yaml.safe_load(arq.read_text(encoding="utf-8")) or {}
        origem[chave] = arq.relative_to(RAIZ).as_posix()
    return dados, origem


def carregar_yaml(nome):
    return yaml.safe_load((RAIZ / nome).read_text(encoding="utf-8"))


def buscar(dados, caminho):
    atual = dados
    for parte in caminho.split("."):
        if not isinstance(atual, dict) or parte not in atual:
            raise KeyError(caminho)
        atual = atual[parte]
    return atual


def valor_legivel(valor):
    """Texto de um fato para exibir: links mostram a URL; listas, os itens separados por vírgula."""
    if isinstance(valor, dict) and "url" in valor:
        return valor["url"]
    if isinstance(valor, list):
        return ", ".join(str(x) for x in valor)
    return str(valor)


def closers_validos(dados):
    lista = (dados.get("closers") or {}).get("lista") or []
    ids = set()
    for c in lista:
        if not isinstance(c, dict) or not ID_CLOSER.match(str(c.get("id", ""))) or not c.get("nome"):
            raise ErroBuild(f"fonte/closers.yml: closer inválido {c!r} (precisa de id em minúsculas-com-hífen e nome)")
        if c["id"] in ids:
            raise ErroBuild(f"fonte/closers.yml: id repetido {c['id']}")
        ids.add(c["id"])
    return lista


# ---------------------------------------------------------------- renderização

def com_utm(url, utm):
    """Acrescenta as UTMs do documento sem sobrescrever parâmetros que o link já tenha."""
    if not utm:
        return url
    p = urlsplit(url)
    params = parse_qsl(p.query, keep_blank_values=True)
    existentes = {k for k, _ in params}
    params += [(k, v) for k, v in utm.items() if k not in existentes]
    return urlunsplit(p._replace(query=urlencode(params)))


def url_do_link(valor, utm):
    url = valor.get("url") if isinstance(valor, dict) else valor
    if not isinstance(url, str) or not url.startswith("http"):
        return None
    if isinstance(valor, dict) and valor.get("sem_utm"):
        return url
    return com_utm(url, utm)


def qr_png(texto):
    buf = io.BytesIO()
    segno.make(texto, error="m", boost_error=False).save(buf, kind="png", scale=12, border=2)
    return buf.getvalue()


def escapar(valor, extensao):
    if extensao in (".html", ".htm"):
        return html.escape(valor, quote=True)
    if extensao == ".js":
        return json.dumps(valor, ensure_ascii=False)[1:-1]
    return valor


def renderizar(template, pasta_doc, dados, utm, extensao, nome_arq):
    erros = []

    def troca(m):
        tipo, alvo = m.group(1), m.group(2)
        linha = template.count("\n", 0, m.start()) + 1
        if tipo in ("arquivo", "svg"):
            caminho = pasta_doc / alvo
            if not caminho.is_file():
                erros.append(f"{nome_arq}:{linha}: arquivo não encontrado: {alvo}")
                return m.group(0)
            if tipo == "svg":
                return caminho.read_text(encoding="utf-8").strip()
            mime = mimetypes.guess_type(caminho.name)[0] or "application/octet-stream"
            return f"data:{mime};base64," + base64.b64encode(caminho.read_bytes()).decode()
        try:
            valor = buscar(dados, alvo)
        except KeyError:
            erros.append(f"{nome_arq}:{linha}: chave inexistente na fonte: {alvo}")
            return m.group(0)
        if tipo in ("link", "qr"):
            url = url_do_link(valor, utm)
            if not url:
                erros.append(f"{nome_arq}:{linha}: {alvo} não é um link")
                return m.group(0)
            if tipo == "qr":
                return "data:image/png;base64," + base64.b64encode(qr_png(url)).decode()
            return escapar(url, extensao)
        if isinstance(valor, (dict, list)):
            erros.append(f"{nome_arq}:{linha}: {alvo} é um grupo; use uma das chaves dentro dele")
            return m.group(0)
        return escapar(str(valor), extensao)

    return MARCA.sub(troca, template), erros


def fatos_folha(dados, prefixo=""):
    """Todos os valores simples da fonte, com a chave completa (credito.garantia_imovel.taxa_media)."""
    if isinstance(dados, dict):
        for k, v in dados.items():
            yield from fatos_folha(v, f"{prefixo}{k}.")
    elif isinstance(dados, list):
        if all(not isinstance(x, (dict, list)) for x in dados):
            yield prefixo.rstrip("."), ", ".join(str(x) for x in dados)
    elif dados is not None:
        yield prefixo.rstrip("."), str(dados)


def verificar_valores_fixos(template, dados, nome_arq):
    """Acusa valores da fonte com número escritos direto no template, em vez da marcação {{ }}."""
    avisos = []
    sem_marcas = MARCA.sub("", template)
    for chave, valor in fatos_folha({k: v for k, v in dados.items() if k != "closers"}):
        if not re.search(r"\d", valor) or len(valor) < 3 or valor.isdigit():
            continue
        for forma in {valor, html.escape(valor, quote=False)}:
            pos = sem_marcas.find(forma)
            if pos >= 0:
                linha = sem_marcas.count("\n", 0, pos) + 1
                avisos.append(f"{nome_arq}:~{linha}: '{valor}' está escrito direto; use {{{{ {chave} }}}}")
                break
    return avisos


def com_aviso_de_gerado(texto, extensao, origem):
    aviso = f"GERADO AUTOMATICAMENTE a partir de {origem} e fonte/. Não edite aqui: rode python scripts/build.py."
    if extensao in (".html", ".htm"):
        primeira, _, resto = texto.partition("\n")
        if primeira.lower().startswith("<!doctype"):
            return f"{primeira}\n<!-- {aviso} -->\n{resto}"
        return f"<!-- {aviso} -->\n{texto}"
    if extensao in (".js", ".css"):
        return f"/* {aviso} */\n{texto}"
    return texto


def arquivo_principal(doc):
    nome = doc["templates"][0]
    return doc.get("renomear", {}).get(nome, nome)


PARTE = re.compile(r'<section class="lamina" id="([^"]+)" aria-label="([^"]+)"')


def partes_do_html(texto):
    """Lâminas de um arquivo único: [(id, nome, início, fim)], na ordem do arquivo (= ordem das páginas do PDF)."""
    achados = list(PARTE.finditer(texto))
    fim_corpo = texto.rindex("</body>")
    return [(m.group(1), m.group(2), m.start(), achados[i + 1].start() if i + 1 < len(achados) else fim_corpo)
            for i, m in enumerate(achados)]


def nome_da_parte(doc, id_parte):
    return Path(arquivo_principal(doc)).stem + "-" + id_parte + ".html"


def gravar_partes(doc, texto, saida):
    """Grava um HTML por lâmina, com o mesmo <head> e sem o índice de navegação."""
    partes = partes_do_html(texto)
    if not partes:
        return
    cabeca = re.sub(r'<nav class="indice".*?</nav>\s*', "", texto[:partes[0][2]], flags=re.S)
    for id_parte, nome, ini, fim in partes:
        html_parte = cabeca.replace("<title>", "<title>" + html.escape(nome) + " · ", 1) + texto[ini:fim] + "</body>\n</html>\n"
        (saida / nome_da_parte(doc, id_parte)).write_text(html_parte, encoding="utf-8", newline="")


def chave_real(doc, chave):
    """doc.<nome> aponta para a chave da fonte escolhida em `variaveis` (ver documentos.yml)."""
    if chave.startswith("doc."):
        return doc.get("variaveis", {}).get(chave[4:], chave)
    return chave


def dados_do_doc(doc, dados):
    """Dados da fonte + `doc`: as variáveis (chaves da fonte) e os textos fixos da versão do documento."""
    extra = {**doc.get("textos", {}), **{k: buscar(dados, v) for k, v in doc.get("variaveis", {}).items()}}
    return {**dados, "doc": extra} if extra else dados


def gerar_documento(doc, dados, saida, utm):
    """Gera um documento em saida/. Devolve (erros, avisos)."""
    dados = dados_do_doc(doc, dados)
    pasta = RAIZ / doc["pasta"]
    erros, avisos = [], []
    if doc.get("modo") == "site":
        shutil.copytree(pasta, saida, ignore=shutil.ignore_patterns("README.md"), dirs_exist_ok=True)
    for nome in doc["templates"]:
        arq = pasta / nome
        texto = arq.read_text(encoding="utf-8")
        rel = f"{doc['pasta']}/{nome}"
        resultado, errs = renderizar(texto, arq.parent, dados, utm, arq.suffix, rel)
        erros += errs
        avisos += verificar_valores_fixos(texto, dados, rel)
        resultado = com_aviso_de_gerado(resultado, arq.suffix, rel)
        alvo = saida / doc.get("renomear", {}).get(nome, nome)
        alvo.parent.mkdir(parents=True, exist_ok=True)
        alvo.write_text(resultado, encoding="utf-8", newline="")
        if doc.get("partes") and nome == doc["templates"][0]:
            gravar_partes(doc, resultado, saida)
    return erros, avisos


def marcas_do_documento(doc):
    """(tipo, chave) de cada marcação de fonte nos templates do documento, na ordem em que aparecem."""
    vistas = []
    for nome in doc["templates"]:
        for m in MARCA.finditer((RAIZ / doc["pasta"] / nome).read_text(encoding="utf-8")):
            if m.group(1) in (None, "link", "qr") and (m.group(1), m.group(2)) not in vistas:
                vistas.append((m.group(1), m.group(2)))
    return vistas


def rotulo_link(dados, chave):
    partes = chave.split(".")
    base = dados.get(partes[0], {})
    dono = base.get("nome") if isinstance(base, dict) else None
    ultimo = ROTULOS.get(partes[-1], partes[-1].replace("_", " ").capitalize())
    return f"{dono or partes[0].capitalize()} · {ultimo}"


def texto_puro(html_doc):
    s = re.sub(r"<!--.*?-->", " ", html_doc, flags=re.S)
    s = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", s, flags=re.S)
    s = re.sub(r"<(br|/p|/div|/h\d|/li|/tr|section|/section)[^>]*>", "\n", s)
    s = re.sub(r"<[^>]+>", " ", s)
    s = html.unescape(s)
    s = re.sub(r"[ \t]+", " ", s)
    return re.sub(r"\n\s*\n+", "\n", s).strip()


def hash_pasta(pasta):
    h = hashlib.sha256()
    # ordena pelo texto do caminho: o Windows compara Path sem diferenciar maiúsculas e o Linux (Vercel) diferencia
    for p in sorted((x for x in pasta.rglob("*") if x.is_file()), key=lambda x: x.relative_to(pasta).as_posix()):
        h.update(p.relative_to(pasta).as_posix().encode())
        h.update(p.read_bytes())
    return h.hexdigest()


# ---------------------------------------------------------------- jornada e conhecimento

def jornada_md(jornada, catalogo, dados):
    docs = catalogo["documentos"]
    linhas = [
        "# Jornada do cliente AUVP e documentos de cada etapa",
        "",
        "> **Gerado a partir de `jornada.yml` e `documentos.yml`. Não edite aqui:** edite o YAML e rode `python scripts/build.py`.",
        "> A mesma jornada aparece, navegável, na página inicial da plataforma.",
        "",
        "Toda etapa tem **objetivo**, **critério de entrada**, **critério de saída** e os **documentos** dela.",
        "As lacunas são documentos que ainda não existem: quando o material chegar, cadastre no `documentos.yml`.",
        "",
        "## Trilhas",
        "",
    ]
    for t in jornada["trilhas"].values():
        linhas.append(f"- **{t['nome']}**: {t['descricao']}")
    linhas += ["", "```", " → ".join(f"{i + 1}. {e['nome']}" for i, e in enumerate(jornada["etapas"])), "```", ""]
    for e in jornada["etapas"]:
        dd = [d for d in docs if e["id"] in d.get("etapas", [])]
        linhas += [f"## {e['nome']}", "", "| | |", "|---|---|",
                   f"| Trilhas | {', '.join(jornada['trilhas'][t]['nome'] for t in e['trilhas'])} |",
                   f"| Objetivo | {e['objetivo']} |", f"| Entrada | {e['entrada']} |", f"| Saída | {e['saida']} |"]
        if dd:
            linhas.append(f"| Documentos | {' · '.join(d['nome'] for d in dd)} |")
        if e.get("lacunas"):
            linhas.append(f"| Lacunas | {', '.join(map(nome_lacuna, e['lacunas']))} |")
        if e.get("fatos"):
            linhas.append("| Regras na fonte | " + " · ".join(f"`{k}` = {valor_legivel(buscar(dados, k))}" for k in e["fatos"]) + " |")
        if e.get("dica"):
            linhas.append(f"| Como usar | {e['dica']} |")
        linhas.append("")
    linhas += [
        "## Ao receber um documento novo",
        "",
        "1. Coloque o arquivo original em `originais/`.",
        "2. Compare os fatos dele (taxas, prazos, links, CNPJs, avisos) com a `fonte/` e registre o que divergir em `divergencias.md`.",
        "3. Crie a pasta em `documentos/<nome>/`, troque os fatos pelas marcações `{{ }}` e cadastre no `documentos.yml` com as etapas e a trilha.",
        "4. Se o documento preencher uma lacuna, tire-a do `jornada.yml`.",
        "5. Rode `python scripts/build.py` e, para PDF e miniatura, `python scripts/imprimir.py`.",
        "",
    ]
    return "\n".join(linhas)


def conhecimento_md(jornada, catalogo, dados, origem, textos, divergencias):
    """Base de conhecimento para o Claude: tudo que o closer pode precisar, num arquivo só."""
    gerado = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    l = [
        "# Base de conhecimento dos closers AUVP",
        "",
        f"Gerada automaticamente em {gerado} a partir do repositório documentos-closers (fonte/, jornada.yml, documentos/).",
        "Os fatos abaixo são a versão oficial e mais recente. Se algo aqui contradiz um documento antigo, vale o que está aqui.",
        "",
        "## 1. Fatos oficiais (fonte única)",
        "",
        "Cada linha é `chave` = valor. A chave diz de onde o fato vem (`credito.garantia_imovel.taxa_media` = arquivo `fonte/produtos/credito.yml`).",
        "",
    ]
    for stem in sorted(dados):
        if stem == "closers":
            continue
        l += [f"### {dados[stem].get('nome', stem) if isinstance(dados[stem], dict) else stem} (`{origem[stem]}`)", ""]
        for chave, valor in fatos_folha(dados[stem], f"{stem}."):
            l.append(f"- `{chave}` = {valor}")
        l.append("")
    l += ["## 2. Jornada do cliente", ""]
    for i, e in enumerate(jornada["etapas"], 1):
        docs = [d["nome"] for d in catalogo["documentos"] if e["id"] in d.get("etapas", [])]
        l += [f"### Etapa {i}: {e['nome']} ({', '.join(jornada['trilhas'][t]['nome'] for t in e['trilhas'])})",
              f"- Objetivo: {e['objetivo']}", f"- Entrada: {e['entrada']}", f"- Saída: {e['saida']}"]
        if docs:
            l.append(f"- Documentos: {'; '.join(docs)}")
        if e.get("lacunas"):
            l.append(f"- Ainda sem material: {', '.join(map(nome_lacuna, e['lacunas']))}")
        if e.get("dica"):
            l.append(f"- Como usar: {e['dica']}")
        l.append("")
    l += ["## 3. Pontos em aberto (não afirme ao cliente sem confirmar com a liderança)", "", divergencias.strip(), ""]
    l += ["## 4. Texto completo dos documentos", "",
          "Use para responder com as mesmas palavras dos materiais oficiais.", ""]
    ja_escritos = {}
    for d in catalogo["documentos"]:
        l += [f"### {d['nome']}", f"Público: {d.get('publico', '')}. Etapas: {', '.join(d.get('etapas', []))}.", ""]
        if d.get("externo"):
            l += [f"Página externa, aberta pelo closer: {d['externo']}", ""]
        elif d["pasta"] in ja_escritos:  # outra versão do mesmo template: muda só o que vem da fonte
            l += [f"Mesmo texto de \"{ja_escritos[d['pasta']]}\"; muda só o botão final ({d.get('descricao', '')}).", ""]
        else:
            ja_escritos[d["pasta"]] = d["nome"]
            l += ["```text", textos[d["id"]], "```", ""]
    return "\n".join(l)


# ---------------------------------------------------------------- site

def hash_externo(doc):
    return hashlib.sha256(doc["externo"].encode()).hexdigest()


def documento_externo(doc, destino, manifesto):
    """Página publicada em outro site (ex.: apresentação de vendas): só link, QR e miniatura."""
    impresso = manifesto.get(doc["id"], {})
    capa = None
    if impresso.get("capa") and (IMPRESSOS / impresso["capa"]).exists():
        (destino / "impressos").mkdir(exist_ok=True)
        shutil.copy2(IMPRESSOS / impresso["capa"], destino / "impressos" / impresso["capa"])
        capa = f"impressos/{impresso['capa']}"
    qr = f"qr/{doc['id']}/pagina.png"
    (destino / qr).parent.mkdir(parents=True, exist_ok=True)
    (destino / qr).write_bytes(qr_png(doc["externo"]))
    return {
        "id": doc["id"], "nome": doc["nome"], "publico": doc.get("publico", ""),
        "etapas": doc.get("etapas", []), "trilhas": doc.get("trilhas", []),
        "descricao": doc.get("descricao", ""), "arquivo": doc["externo"], "externo": True,
        "destaque": bool(doc.get("destaque")), "personalizavel": False, "pdf": None, "capa": capa,
        "impresso_em_dia": not capa or impresso.get("hash") == hash_externo(doc),
        "links": [{"chave": "pagina", "rotulo": "Link da apresentação", "url": doc["externo"], "sem_utm": True, "qr": qr}],
        "partes": [],
    }


def gerar_site(destino, dados, origem, catalogo, jornada, closers):
    erros, avisos = [], []
    docs_dir = destino / "docs"
    usos, textos, documentos = {}, {}, []
    manifesto = json.loads((IMPRESSOS / "manifesto.json").read_text(encoding="utf-8")) if (IMPRESSOS / "manifesto.json").exists() else {}

    for doc in catalogo["documentos"]:
        if doc.get("externo"):
            documentos.append(documento_externo(doc, destino, manifesto))
            continue
        saida = docs_dir / doc["id"]
        e, a = gerar_documento(doc, dados, saida, doc.get("utm"))
        erros += e
        avisos += a
        if e:
            continue
        principal = saida / arquivo_principal(doc)
        textos[doc["id"]] = texto_puro(principal.read_text(encoding="utf-8"))
        marcas = [(t, chave_real(doc, c)) for t, c in marcas_do_documento(doc)]
        for _, chave in marcas:
            usos.setdefault(chave, set()).add(doc["id"])
        links = []
        for chave in dict.fromkeys(c for t, c in marcas if t in ("link", "qr")):
            valor = buscar(dados, chave)
            url = url_do_link(valor, doc.get("utm"))
            sem_utm = bool(isinstance(valor, dict) and valor.get("sem_utm"))
            qr = f"qr/{doc['id']}/{chave}.png"
            (destino / qr).parent.mkdir(parents=True, exist_ok=True)
            (destino / qr).write_bytes(qr_png(url))
            links.append({"chave": chave, "rotulo": rotulo_link(dados, chave), "url": url, "sem_utm": sem_utm, "qr": qr})
        # versões por closer: mesmas UTMs do documento + utm_content=<closer>
        if doc.get("utm"):
            for c in closers:
                utm_c = {**doc["utm"], "utm_content": c["id"]}
                gerar_documento(doc, dados, destino / "c" / c["id"] / "docs" / doc["id"], utm_c)
                for ln in links:
                    if not ln["sem_utm"]:
                        q = destino / "c" / c["id"] / ln["qr"]
                        q.parent.mkdir(parents=True, exist_ok=True)
                        q.write_bytes(qr_png(url_do_link(buscar(dados, ln["chave"]), utm_c)))
        # PDF e miniatura gerados por scripts/imprimir.py
        impresso = manifesto.get(doc["id"], {})
        atual = hash_pasta(saida)
        if impresso and impresso.get("hash") != atual:
            avisos.append(f"impressos/{doc['id']}: PDF/miniatura desatualizados; rode python scripts/imprimir.py")
        def copiar_impresso(arq):
            if arq and (IMPRESSOS / arq).exists():
                (destino / "impressos").mkdir(exist_ok=True)
                shutil.copy2(IMPRESSOS / arq, destino / "impressos" / arq)
                return f"impressos/{arq}"
            return None
        for chave_arq in ("pdf", "capa"):
            copiar_impresso(impresso.get(chave_arq))
        partes = []
        if doc.get("partes"):
            for id_parte, nome, _, _ in partes_do_html(principal.read_text(encoding="utf-8")):
                imp = impresso.get("partes", {}).get(id_parte, {})
                partes.append({"id": id_parte, "nome": nome, "arquivo": f"docs/{doc['id']}/{nome_da_parte(doc, id_parte)}",
                               "pdf": copiar_impresso(imp.get("pdf")), "capa": copiar_impresso(imp.get("capa"))})
        documentos.append({
            "id": doc["id"], "nome": doc["nome"], "publico": doc.get("publico", ""),
            "etapas": doc.get("etapas", []), "trilhas": doc.get("trilhas", []),
            "descricao": doc.get("descricao", ""), "versao": doc.get("versao", ""),
            "arquivo": f"docs/{doc['id']}/{arquivo_principal(doc)}",
            "personalizavel": bool(doc.get("utm")),
            "pdf": f"impressos/{impresso['pdf']}" if impresso.get("pdf") else None,
            "capa": f"impressos/{impresso['capa']}" if impresso.get("capa") else None,
            "impresso_em_dia": bool(impresso) and impresso.get("hash") == atual,
            "links": links,
            "partes": partes,
        })

    fatos = [{"chave": k, "valor": v, "arquivo": origem[k.split(".")[0]], "usos": sorted(usos.get(k, []))}
             for stem in sorted(dados) if stem != "closers" for k, v in fatos_folha(dados[stem], f"{stem}.")]
    etapas = []
    for e in jornada["etapas"]:
        etapas.append({**e, "documentos": [d["id"] for d in catalogo["documentos"] if e["id"] in d.get("etapas", [])],
                       "fatos": [{"chave": k, "valor": valor_legivel(buscar(dados, k))} for k in e.get("fatos", [])]})
    divergencias = (RAIZ / "divergencias.md").read_text(encoding="utf-8")
    pacote = {
        "gerado_em": datetime.now(timezone.utc).isoformat(timespec="minutes"),
        "trilhas": jornada["trilhas"], "etapas": etapas, "documentos": documentos,
        "closers": [{"id": c["id"], "nome": c["nome"]} for c in closers],
        "fatos": fatos,
    }
    (destino / "dados.json").write_text(json.dumps(pacote, ensure_ascii=False, indent=1), encoding="utf-8")
    shutil.copytree(PLATAFORMA, destino, dirs_exist_ok=True)
    return erros, avisos, textos, divergencias


# ---------------------------------------------------------------- principal

def gerar_tudo(destino):
    dados, origem = carregar_fonte()
    closers = closers_validos(dados)
    catalogo = carregar_yaml("documentos.yml")
    jornada = carregar_yaml("jornada.yml")
    erros, avisos, textos, divergencias = gerar_site(destino, dados, origem, catalogo, jornada, closers)
    gerados = {}
    if not erros:
        gerados["jornada.md"] = jornada_md(jornada, catalogo, dados)
        gerados["conhecimento/CONHECIMENTO.md"] = conhecimento_md(jornada, catalogo, dados, origem, textos, divergencias)
        for nome in ("conhecimento.md",):
            (destino / nome).write_text(gerados["conhecimento/CONHECIMENTO.md"], encoding="utf-8")
        shutil.copy2(CONHECIMENTO / "PROMPT.md", destino / "prompt.md")
    return erros, avisos, gerados


def sem_data(texto):
    return re.sub(r"Gerada automaticamente em \d{4}-\d{2}-\d{2}", "", texto)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--checar", action="store_true", help="não grava; falha se algo gerado estiver desatualizado")
    args = ap.parse_args()

    # subpasta nova a cada build: sobras presas de uma execução anterior não atrapalham
    (RAIZ / ".build-tmp").mkdir(exist_ok=True)
    temp = Path(tempfile.mkdtemp(prefix="build-", dir=RAIZ / ".build-tmp"))
    try:
        try:
            erros, avisos, gerados = gerar_tudo(temp)
        except (ErroBuild, yaml.YAMLError, KeyError) as e:
            sys.exit(f"Erro: {e}")
        for a in avisos:
            print("AVISO", a)
        if erros:
            for e in erros:
                print("ERRO ", e)
            sys.exit(f"\n{len(erros)} erro(s). Nada foi gravado.")
        if args.checar:
            velhos = [n for n, t in gerados.items()
                      if not (RAIZ / n).exists() or sem_data((RAIZ / n).read_text(encoding="utf-8")) != sem_data(t)]
            if velhos:
                sys.exit("Desatualizado: " + ", ".join(velhos) + ". Rode python scripts/build.py e faça o commit.")
            print("OK: jornada.md e conhecimento/ estão em dia com a fonte.")
            return
        for nome, texto in gerados.items():
            (RAIZ / nome).parent.mkdir(parents=True, exist_ok=True)
            (RAIZ / nome).write_text(texto, encoding="utf-8", newline="\n")
        shutil.rmtree(SITE, ignore_errors=True)
        shutil.copytree(temp, SITE)
        print(f"OK: site/ gerado, jornada.md e conhecimento/ atualizados. {len(avisos)} aviso(s).")
    finally:
        shutil.rmtree(temp, ignore_errors=True)


if __name__ == "__main__":
    main()
