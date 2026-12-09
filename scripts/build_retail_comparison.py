"""Build the portfolio's RFM comparison figures from the exported matrix."""

import csv
from pathlib import Path
from xml.sax.saxutils import escape


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "public/assets/projects/retail-segment-transitions.csv"
OUTPUT = ROOT / "public/assets/projects"

LABELS = {
    "en": {
        "title": "What changed when purchases define activity?",
        "subtitle": "Lost Customers under two RFM definitions · Online Retail II",
        "baseline": "All invoices · 1,919 Lost Customers",
        "comparison": "Purchase activity · 1,910 Lost Customers",
        "stable": "Stayed Lost: 1,722",
        "moved_out": "Moved to another segment: 136",
        "unscored": "No observed purchase: 61",
        "moved_in": "Moved into Lost: 188",
        "change": "536 of 5,878 customers with a purchase changed RFM segment (9.12%).",
        "note": "The comparison excludes 61 customers with only returns or adjustments. Scoring boundaries also change.",
        "source": "Source: exported RFM transition matrix · Daqing Chen, UCI Online Retail II · CC BY 4.0",
        "alt": "English RFM comparison chart",
    },
    "it": {
        "title": "Cosa cambia considerando solo gli acquisti?",
        "subtitle": "Clienti persi secondo due definizioni RFM · Online Retail II",
        "baseline": "Tutte le fatture · 1.919 clienti persi",
        "comparison": "Solo acquisti · 1.910 clienti persi",
        "stable": "Restano persi: 1.722",
        "moved_out": "Passano ad altri segmenti: 136",
        "unscored": "Nessun acquisto osservato: 61",
        "moved_in": "Entrano nei clienti persi: 188",
        "change": "536 clienti su 5.878 con acquisti cambiano segmento RFM (9,12%).",
        "note": "Il confronto esclude 61 clienti con soli resi o rettifiche. Cambiano anche le soglie di punteggio.",
        "source": "Fonte: matrice dei passaggi RFM · Daqing Chen, UCI Online Retail II · CC BY 4.0",
        "alt": "Grafico comparativo RFM in italiano",
    },
}


def metrics():
    with SOURCE.open(newline="", encoding="utf-8") as source:
        rows = list(csv.DictReader(source))
    categories = [key for key in rows[0] if key != "All invoice activity"]
    matrix = {
        row["All invoice activity"]: {key: int(row[key]) for key in categories}
        for row in rows
    }
    lost = matrix["Lost Customers"]
    stable = lost["Lost Customers"]
    unscored = lost["No observed purchase"]
    moved_out = sum(lost[key] for key in categories if key not in ("Lost Customers", "No observed purchase"))
    moved_in = sum(row["Lost Customers"] for name, row in matrix.items() if name != "Lost Customers")
    changed = sum(row[key] for name, row in matrix.items() for key in categories if key not in (name, "No observed purchase"))
    baseline = sum(lost.values())
    comparison = stable + moved_in
    scored = sum(value for row in matrix.values() for key, value in row.items() if key != "No observed purchase")
    assert (baseline, comparison, stable, moved_out, unscored, moved_in, changed, scored) == (
        1919, 1910, 1722, 136, 61, 188, 536, 5878
    ), "The analysis changed; review the comparison labels before publishing."
    return baseline, comparison, stable, moved_out, unscored, moved_in


def figure(language, values):
    t = LABELS[language]
    baseline, comparison, stable, moved_out, unscored, moved_in = values
    x, width = 64, 1072
    scale = width / max(baseline, comparison)

    def rect(offset, value, y, color):
        return f'<rect x="{x + offset * scale:.1f}" y="{y}" width="{value * scale:.1f}" height="54" fill="{color}" />'

    def legend(cx, cy, color, label):
        return f'<circle cx="{cx}" cy="{cy}" r="7" fill="{color}" /><text x="{cx + 16}" y="{cy + 5}" class="legend">{escape(label)}</text>'

    stable_color, move_color, excluded_color = "#087e71", "#e99539", "#7b8b99"
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="650" viewBox="0 0 1200 650" role="img" aria-label="{escape(t['alt'])}">
<style>
text {{ font-family: "Space Grotesk", Inter, Arial, sans-serif; fill: #18374a; }}
.title {{ font-size: 32px; font-weight: 700; }}
.subtitle {{ font-size: 17px; fill: #4a6374; }}
.heading {{ font-size: 20px; font-weight: 700; }}
.legend {{ font-size: 17px; }}
.callout {{ font-size: 24px; font-weight: 700; }}
.note {{ font-size: 15px; fill: #4a6374; }}
.source {{ font-size: 13px; fill: #4a6374; }}
</style>
<rect width="1200" height="650" fill="#fff" />
<text x="64" y="70" class="title">{escape(t['title'])}</text>
<text x="64" y="104" class="subtitle">{escape(t['subtitle'])}</text>
<text x="64" y="164" class="heading">{escape(t['baseline'])}</text>
{rect(0, stable, 184, stable_color)}
{rect(stable, moved_out, 184, move_color)}
{rect(stable + moved_out, unscored, 184, excluded_color)}
{legend(71, 262, stable_color, t['stable'])}
{legend(470, 262, move_color, t['moved_out'])}
{legend(880, 262, excluded_color, t['unscored'])}
<text x="64" y="335" class="heading">{escape(t['comparison'])}</text>
{rect(0, stable, 355, stable_color)}
{rect(stable, moved_in, 355, move_color)}
{legend(71, 433, stable_color, t['stable'])}
{legend(470, 433, move_color, t['moved_in'])}
<rect x="64" y="477" width="1072" height="96" rx="13" fill="#e9f4f1" />
<text x="84" y="515" class="callout">{escape(t['change'])}</text>
<text x="84" y="546" class="note">{escape(t['note'])}</text>
<text x="64" y="618" class="source">{escape(t['source'])}</text>
</svg>'''
    return svg


if __name__ == "__main__":
    values = metrics()
    for language in LABELS:
        path = OUTPUT / f"retail-rfm-comparison-{language}.svg"
        path.write_text(figure(language, values), encoding="utf-8")
        print(path)
