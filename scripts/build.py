"""Gera os documentos finais (dist/) a partir da fonte única (fonte/) e dos templates (documentos/).

Uso:
  python scripts/build.py            gera dist/ e mostra os avisos do verificador
  python scripts/build.py --checar   só verifica; falha se dist/ estiver desatualizado

Marcações aceitas nos templates (ver README):
  {{ credito.taxa_minima }}             texto da fonte
  {{ link credito.cta }}                URL da fonte + UTMs do documento
  {{ qr credito.cta }}                  QR Code (PNG em base64) do mesmo link
  {{ arquivo assets/logo.png }}         arquivo embutido em base64 (data URI)
"""
import argparse
import base64
import html
import io
import json
import mimetypes
import re
import shutil
import sys
from pathlib import Path
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit

try:
    import yaml
    import segno
except ImportError:
    sys.exit("Faltam dependências. Rode: python -m pip install -r requirements.txt")

RAIZ = Path(__file__).resolve().parent.parent
FONTE = RAIZ / "fonte"
DIST = RAIZ / "dist"
MARCA = re.compile(r"\{\{\s*(?:(link|qr|arquivo)\s+)?([^\s{}]+)\s*\}\}")
mimetypes.add_type("font/woff2", ".woff2")


class ErroBuild(Exception):
    pass


def carregar_fonte():
    """Cada .yml de fonte/ vira uma chave com o nome do arquivo (credito.yml -> credito)."""
    dados, origem = {}, {}
    for arq in sorted(FONTE.rglob("*.yml")):
        chave = arq.stem
        if chave in dados:
            raise ErroBuild(f"Dois arquivos com o mesmo nome na fonte: {origem[chave]} e {arq}")
        dados[chave] = yaml.safe_load(arq.read_text(encoding="utf-8")) or {}
        origem[chave] = arq.relative_to(RAIZ)
    return dados


def buscar(dados, caminho):
    atual = dados
    for parte in caminho.split("."):
        if not isinstance(atual, dict) or parte not in atual:
            raise KeyError(caminho)
        atual = atual[parte]
    return atual


def com_utm(url, utm):
    """Acrescenta as UTMs do documento sem sobrescrever parâmetros que o link já tenha."""
    if not utm:
        return url
    p = urlsplit(url)
    params = parse_qsl(p.query, keep_blank_values=True)
    existentes = {k for k, _ in params}
    params += [(k, v) for k, v in utm.items() if k not in existentes]
    return urlunsplit(p._replace(query=urlencode(params)))


def qr_data_uri(texto):
    buf = io.BytesIO()
    segno.make(texto, error="m", boost_error=False).save(buf, kind="png", scale=12, border=2)
    return "data:image/png;base64," + base64.b64encode(buf.getvalue()).decode()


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
        if tipo == "arquivo":
            caminho = pasta_doc / alvo
            if not caminho.is_file():
                erros.append(f"{nome_arq}:{linha}: arquivo não encontrado: {alvo}")
                return m.group(0)
            mime = mimetypes.guess_type(caminho.name)[0] or "application/octet-stream"
            return f"data:{mime};base64," + base64.b64encode(caminho.read_bytes()).decode()
        try:
            valor = buscar(dados, alvo)
        except KeyError:
            erros.append(f"{nome_arq}:{linha}: chave inexistente na fonte: {alvo}")
            return m.group(0)
        if tipo in ("link", "qr"):
            url = valor.get("url") if isinstance(valor, dict) else valor
            if not isinstance(url, str) or not url.startswith("http"):
                erros.append(f"{nome_arq}:{linha}: {alvo} não é um link")
                return m.group(0)
            url = com_utm(url, utm)
            return qr_data_uri(url) if tipo == "qr" else escapar(url, extensao)
        if isinstance(valor, (dict, list)):
            erros.append(f"{nome_arq}:{linha}: {alvo} é um grupo; use uma das chaves dentro dele")
            return m.group(0)
        return escapar(str(valor), extensao)

    return MARCA.sub(troca, template), erros


def fatos_com_numero(dados, prefixo=""):
    """Valores da fonte que têm dígito (taxas, prazos, CNPJs, valores, links)."""
    if isinstance(dados, dict):
        for k, v in dados.items():
            yield from fatos_com_numero(v, f"{prefixo}{k}." if prefixo or k else k)
    elif isinstance(dados, str) and re.search(r"\d", dados) and len(dados) >= 3:
        yield prefixo.rstrip("."), dados


def verificar_valores_fixos(template, dados, nome_arq):
    """Acusa valores da fonte escritos direto no template, em vez da marcação {{ }}."""
    avisos = []
    sem_marcas = MARCA.sub("", template)
    for chave, valor in fatos_com_numero(dados):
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


def gerar(dados, destino):
    catalogo = yaml.safe_load((RAIZ / "documentos.yml").read_text(encoding="utf-8"))
    erros, avisos = [], []
    for doc in catalogo["documentos"]:
        pasta = RAIZ / doc["pasta"]
        saida = destino / doc["id"]
        templates = set(doc["templates"])
        if doc.get("modo") == "site":
            shutil.copytree(pasta, saida, ignore=shutil.ignore_patterns("README.md"))
        for nome in templates:
            arq = pasta / nome
            texto = arq.read_text(encoding="utf-8")
            rel = f"{doc['pasta']}/{nome}"
            resultado, errs = renderizar(texto, arq.parent, dados, doc.get("utm"), arq.suffix, rel)
            erros += errs
            avisos += verificar_valores_fixos(texto, dados, rel)
            resultado = com_aviso_de_gerado(resultado, arq.suffix, rel)
            alvo = saida / doc.get("renomear", {}).get(nome, nome)
            alvo.parent.mkdir(parents=True, exist_ok=True)
            alvo.write_text(resultado, encoding="utf-8", newline="")
    return erros, avisos


def comparar(a, b):
    arqs_a = {p.relative_to(a) for p in a.rglob("*") if p.is_file()}
    arqs_b = {p.relative_to(b) for p in b.rglob("*") if p.is_file()} if b.exists() else set()
    return sorted(str(p) for p in arqs_a ^ arqs_b) + sorted(
        str(p) for p in arqs_a & arqs_b if (a / p).read_bytes() != (b / p).read_bytes()
    )


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--checar", action="store_true", help="não grava; falha se dist/ estiver desatualizado")
    args = ap.parse_args()

    try:
        dados = carregar_fonte()
    except (ErroBuild, yaml.YAMLError) as e:
        sys.exit(f"Erro na fonte: {e}")

    temp = RAIZ / ".build-tmp"
    shutil.rmtree(temp, ignore_errors=True)
    try:
        erros, avisos = gerar(dados, temp)
        for a in avisos:
            print("AVISO", a)
        if erros:
            for e in erros:
                print("ERRO ", e)
            sys.exit(f"\n{len(erros)} erro(s). Nada foi gravado em dist/.")
        if args.checar:
            dif = comparar(temp, DIST)
            if dif:
                sys.exit("dist/ desatualizado. Rode python scripts/build.py. Diferenças: " + ", ".join(dif))
            print("OK: dist/ está em dia com a fonte.")
        else:
            shutil.rmtree(DIST, ignore_errors=True)
            shutil.copytree(temp, DIST)
            print(f"OK: dist/ gerado. {len(avisos)} aviso(s).")
    finally:
        shutil.rmtree(temp, ignore_errors=True)


if __name__ == "__main__":
    main()
