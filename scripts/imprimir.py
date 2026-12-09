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
LARGURA_CAPA = 480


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


def rodar(navegador, perfil, *args):
    cmd = [navegador, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--user-data-dir={perfil}",
           "--virtual-time-budget=8000", *args]
    subprocess.run(cmd, check=True, capture_output=True, timeout=180)


def miniatura(origem, destino, pagina=0):
    """Primeira página de um PDF ou PNG, reduzida para LARGURA_CAPA px de largura."""
    with pymupdf.open(origem) as d:
        p = d[pagina]
        escala = LARGURA_CAPA / p.rect.width
        p.get_pixmap(matrix=pymupdf.Matrix(escala, escala)).save(destino, jpg_quality=82)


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

    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        for doc in catalogo["documentos"]:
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
                rodar(navegador, perfil, "--no-pdf-header-footer", f"--print-to-pdf={pdf}", url)
                miniatura(pdf, capa)
            else:
                png = tmp / f"{doc['id']}-tela.png"
                rodar(navegador, perfil, "--window-size=1280,720", f"--screenshot={png}", url)
                miniatura(png, capa)
            manifesto[doc["id"]] = item
            print(f"+ {doc['id']}: " + ", ".join(v for k, v in item.items() if k != "hash"))

    ids = {d["id"] for d in catalogo["documentos"]}
    for velho in set(manifesto) - ids:  # documento removido do catálogo
        for k in ("pdf", "capa"):
            if manifesto[velho].get(k):
                (build.IMPRESSOS / manifesto[velho][k]).unlink(missing_ok=True)
        del manifesto[velho]
    arq_manifesto.write_text(json.dumps(manifesto, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    print("OK: impressos/ atualizado. Rode python scripts/build.py para levar ao site.")


if __name__ == "__main__":
    main()
