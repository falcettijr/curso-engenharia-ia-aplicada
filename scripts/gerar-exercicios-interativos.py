#!/usr/bin/env python3
"""Gera as páginas de exercícios interativos do site a partir de
exercicios/modulo-XX/aula-YY-exercicios.md + aula-YY-gabarito.md.

Cada exercício vira: enunciado, campo de resposta (salvo no navegador),
gabarito recolhido e autoavaliação (acertei / parcial / errei).
Rode de novo sempre que exercícios ou gabaritos mudarem.
"""
import pathlib, re, sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
MODULO = sys.argv[1] if len(sys.argv) > 1 else "modulo-01"
NUM_MODULO = MODULO.split("-")[1].lstrip("0") or "0"

def secoes(texto):
    """Retorna (titulo, {numero_do_exercicio: (cabecalho, corpo)})."""
    titulo = re.search(r"^# (.+)$", texto, re.M).group(1)
    partes = re.split(r"^## ", texto, flags=re.M)[1:]
    out = {}
    for parte in partes:
        cabecalho, _, corpo = parte.partition("\n")
        m = re.search(r"Exercício\s+(\d+)", cabecalho)
        if m:
            out[int(m.group(1))] = (cabecalho.strip(), corpo.strip())
    return titulo, out

def indentar(texto, prefixo="    "):
    return "\n".join(prefixo + linha if linha.strip() else "" for linha in texto.splitlines())

origem = RAIZ / "exercicios" / MODULO
destino = RAIZ / "docs" / MODULO / "exercicios"
destino.mkdir(parents=True, exist_ok=True)

for arq in sorted(origem.glob("aula-*-exercicios.md")):
    aula = arq.name.split("-")[1]
    gabarito_arq = origem / f"aula-{aula}-gabarito.md"
    titulo, exercicios = secoes(arq.read_text(encoding="utf-8"))
    _, gabaritos = secoes(gabarito_arq.read_text(encoding="utf-8"))
    titulo = titulo.replace("Exercícios —", "Exercícios interativos —")
    pagina = f"{MODULO}-aula-{aula}"
    linhas = [
        f"# {titulo}",
        "",
        "Responda aqui mesmo, com suas palavras. Suas respostas ficam salvas "
        "**neste navegador** (não vão para o GitHub). Tente antes de abrir o "
        "gabarito; depois compare e marque como foi.",
        "",
        f'<div class="exercicios-painel" data-exercicios-pagina="{pagina}">',
        '  <span class="exercicios-progresso"></span>',
        '  <span class="exercicios-acoes">',
        '    <button type="button" class="exercicios-exportar">Baixar minhas respostas (.md)</button>',
        '    <button type="button" class="exercicios-limpar">Limpar respostas</button>',
        "  </span>",
        "</div>",
        "",
    ]
    for numero in sorted(exercicios):
        cabecalho, corpo = exercicios[numero]
        gabarito = gabaritos.get(numero, ("", "_Gabarito não encontrado._"))[1]
        chave = f"aula-{aula}-ex{numero}"
        linhas += [
            f"## {cabecalho}",
            "",
            corpo,
            "",
            f'<div class="exercicio-form" data-exercicio="{chave}">',
            f'  <label class="exercicio-rotulo" for="{chave}-resposta">Sua resposta</label>',
            f'  <textarea id="{chave}-resposta" class="exercicio-resposta" rows="6" '
            f'placeholder="Escreva com suas palavras..."></textarea>',
            '  <fieldset class="exercicio-autoavaliacao">',
            "    <legend>Depois de conferir o gabarito, como foi?</legend>",
            f'    <label><input type="radio" name="{chave}-avaliacao" value="acertei"> Acertei</label>',
            f'    <label><input type="radio" name="{chave}-avaliacao" value="parcial"> Parcial</label>',
            f'    <label><input type="radio" name="{chave}-avaliacao" value="errei"> Errei / travei</label>',
            "  </fieldset>",
            "</div>",
            "",
            '??? success "Ver gabarito (só depois de tentar)"',
            "",
            indentar(gabarito),
            "",
        ]
    (destino / f"aula-{aula}.md").write_text("\n".join(linhas), encoding="utf-8")
    print(f"aula-{aula}: {len(exercicios)} exercícios")
