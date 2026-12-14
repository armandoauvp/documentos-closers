"""Gera o PDF e a miniatura de cada documento em impressos/, usando Chrome ou Edge sem janela.

Uso:
  python scripts/imprimir.py              gera só o que mudou desde a última vez
  python scripts/imprimir.py --todos      gera tudo de novo

Precisa de Chrome ou Edge instalado (ou do caminho na variável CHROME) e de
python -m pip install -r requirements-imprimir.txt. Os arquivos de impressos/ vão para o Git:
a Vercel não tem navegador e só copia o que estiver lá.
"""
import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build  # noqa: E402

try:
    import pymupdf
except ImportError:
    sys.exit("Falta o PyMuPDF. Rode: python -m pip install -r requirements-imprimir.txt")

CAMINHOS = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
]
# os cards da Central chegam a ~560 px; o dobro deixa a capa nítida em telas de alta densidade
LARGURA_CAPA = 1200
LARGURA_PARTE = 800  # lâminas avulsas, em cards menores
LARGURA_DESTAQUE = 1600  # capa grande do material em evidência no topo de Documentos


def achar_navegador():
    if os.environ.get("CHROME"):
        return os.environ["CHROME"]
    for c in CAMINHOS:
        if Path(c).exists():
            return c
    for nome in ("google-chrome", "chromium", "chromium-browser", "microsoft-edge"):
        if shutil.which(nome):
            return shutil.which(nome)
    sys.exit("Não achei Chrome nem Edge. Informe o caminho na variável de ambiente CHROME.")


def rodar(navegador, perfil, alvo, *args, limite=240):
    """Roda o navegador até `alvo` existir com tamanho estável e encerra o processo.

    O Chrome/Edge headless às vezes grava o arquivo e não fecha (ou fecha antes de
    terminar de gravar), então quem decide o fim é o arquivo, não o processo."""
    alvo.unlink(missing_ok=True)
    cmd = [navegador, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--user-data-dir={perfil}",
           "--virtual-time-budget=8000", *args]
    proc = subprocess.Popen(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    tamanho, estavel = -1, 0
    try:
        for _ in range(limite * 2):
            time.sleep(0.5)
            atual = alvo.stat().st_size if alvo.exists() else 0
            estavel = estavel + 1 if atual and atual == tamanho else 0
            tamanho = atual
            if estavel >= 4:  # 2 s sem mudar de tamanho
                return
        sys.exit(f"O navegador não gerou {alvo.name} em {limite} s.")
    finally:
        if proc.poll() is None:
            if os.name == "nt":
                subprocess.run(["taskkill", "/PID", str(proc.pid), "/T", "/F"], capture_output=True)
            else:
                proc.kill()
            try:
                proc.wait(timeout=10)
            except subprocess.TimeoutExpired:
                print(f"  aviso: o navegador não fechou depois de gerar {alvo.name}")


def miniatura(origem, destino, pagina=0, largura=LARGURA_CAPA):
    """Primeira página de um PDF ou PNG, reduzida para `largura` px de largura."""
    with pymupdf.open(origem) as d:
        p = d[pagina]
        escala = largura / p.rect.width
        p.get_pixmap(matrix=pymupdf.Matrix(escala, escala)).save(destino, jpg_quality=82)


def separar_partes(doc, saida, pdf):
    """Uma página do PDF por lâmina, cada uma com o seu PDF e a sua miniatura."""
    texto = (saida / build.arquivo_principal(doc)).read_text(encoding="utf-8")
    partes = build.partes_do_html(texto)
    item = {}
    with pymupdf.open(pdf) as d:
        if len(d) != len(partes):
            sys.exit(f"{doc['id']}: o PDF tem {len(d)} páginas para {len(partes)} lâminas.")
        for i, (id_parte, _, _, _) in enumerate(partes):
            base = f"{doc['id']}-{id_parte}"
            with pymupdf.open() as so:
                so.insert_pdf(d, from_page=i, to_page=i)
                so.save(build.IMPRESSOS / f"{base}.pdf", garbage=3, deflate=True)
            miniatura(build.IMPRESSOS / f"{base}.pdf", build.IMPRESSOS / f"{base}.jpg", largura=LARGURA_PARTE)
            item[id_parte] = {"pdf": f"{base}.pdf", "capa": f"{base}.jpg"}
    return item


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--todos", action="store_true", help="gera de novo mesmo o que não mudou")
    args = ap.parse_args()

    navegador = achar_navegador()
    dados, _ = build.carregar_fonte()
    catalogo = build.carregar_yaml("documentos.yml")
    build.IMPRESSOS.mkdir(exist_ok=True)
    arq_manifesto = build.IMPRESSOS / "manifesto.json"
    manifesto = json.loads(arq_manifesto.read_text(encoding="utf-8")) if arq_manifesto.exists() else {}

    # o navegador pode demorar a soltar o perfil; a sobra fica na pasta temporária do sistema
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        tmp = Path(tmp)
        for doc in catalogo["documentos"]:
            if doc.get("externo"):  # página de outro site: só a miniatura da primeira tela
                atual = build.hash_externo(doc)
                if not args.todos and manifesto.get(doc["id"], {}).get("hash") == atual:
                    print(f"= {doc['id']}: sem mudanças")
                    continue
                png = tmp / f"{doc['id']}-tela.png"
                rodar(navegador, tmp / f"perfil-{doc['id']}", png, "--window-size=1440,810",
                      # orçamento maior: espera as animações (contadores) terminarem
                      "--force-device-scale-factor=2", "--virtual-time-budget=20000",
                      f"--screenshot={png}", doc["externo"])
                item = {"hash": atual, "capa": f"{doc['id']}.jpg"}
                miniatura(png, build.IMPRESSOS / item["capa"], largura=LARGURA_DESTAQUE if doc.get("destaque") else LARGURA_CAPA)
                manifesto[doc["id"]] = item
                print(f"+ {doc['id']}: {item['capa']}")
                continue
            saida = tmp / doc["id"]
            erros, _ = build.gerar_documento(doc, dados, saida, doc.get("utm"))
            if erros:
                sys.exit("Erros no documento " + doc["id"] + ":\n" + "\n".join(erros))
            atual = build.hash_pasta(saida)
            if not args.todos and manifesto.get(doc["id"], {}).get("hash") == atual:
                print(f"= {doc['id']}: sem mudanças")
                continue
            url = (saida / build.arquivo_principal(doc)).resolve().as_uri()
            perfil = tmp / f"perfil-{doc['id']}"
            item = {"hash": atual, "capa": f"{doc['id']}.jpg"}
            capa = build.IMPRESSOS / item["capa"]
            if doc.get("pdf"):
                item["pdf"] = f"{doc['id']}.pdf"
                pdf = build.IMPRESSOS / item["pdf"]
                rodar(navegador, perfil, pdf, "--no-pdf-header-footer", f"--print-to-pdf={pdf}", url)
                miniatura(pdf, capa)
                if doc.get("partes"):
                    item["partes"] = separar_partes(doc, saida, pdf)
            else:
                png = tmp / f"{doc['id']}-tela.png"
                rodar(navegador, perfil, png, "--window-size=1280,720", f"--screenshot={png}", url)
                miniatura(png, capa)
            manifesto[doc["id"]] = item
            print(f"+ {doc['id']}: " + ", ".join(v for k, v in item.items() if isinstance(v, str) and k != "hash")
                  + (f" e {len(item['partes'])} lâminas" if item.get("partes") else ""))

    ids = {d["id"] for d in catalogo["documentos"]}
    for velho in set(manifesto) - ids:  # documento removido do catálogo
        arquivos = [manifesto[velho].get(k) for k in ("pdf", "capa")]
        arquivos += [p.get(k) for p in manifesto[velho].get("partes", {}).values() for k in ("pdf", "capa")]
        for arq in filter(None, arquivos):
            (build.IMPRESSOS / arq).unlink(missing_ok=True)
        del manifesto[velho]
    arq_manifesto.write_text(json.dumps(manifesto, indent=1, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")
    print("OK: impressos/ atualizado. Rode python scripts/build.py para levar ao site.")


if __name__ == "__main__":
    main()
