"""Build the four one-page role CVs. Requires reportlab, pypdf and fonttools[woff]."""

from html import escape
import os
from pathlib import Path
from tempfile import TemporaryDirectory

from pypdf import PdfReader
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import HRFlowable, KeepTogether, Paragraph, SimpleDocTemplate, Spacer


ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
NAVY = colors.HexColor("#1c3659")
INK = colors.HexColor("#283c59")
MUTED = colors.HexColor("#51627b")
BLUE = colors.HexColor("#27639e")
LINE = colors.HexColor("#b9ccdf")
SITE = "https://myportfolio-7g53.vercel.app"


CONTENT = {
    "en": {
        "availability": "Open to relocation and remote work · Flexible schedule, including weekends",
        "location": "Messina, Italy",
        "role": {"frontend": "Frontend Developer", "analyst": "Data Analyst"},
        "profile_heading": "PROFILE",
        "projects_heading": "INDEPENDENT PROJECTS",
        "experience_heading": "EXPERIENCE",
        "skills_heading": "TECHNICAL SKILLS",
        "education_heading": "EDUCATION",
        "languages_heading": "LANGUAGES",
        "profile": {
            "frontend": "Frontend developer studying Data Analysis at the University of Messina. I build responsive interfaces with React and TypeScript and use browser tests to check how people navigate, submit forms and recover from errors.",
            "analyst": "Data Analysis undergraduate at the University of Messina with a foundation in statistics and databases. I use SQL and Python to check data quality, define metrics and explain what the results support.",
        },
        "experience": "Completed curricular internship · MIFT, University of Messina",
        "skills": {
            "frontend": [
                ("Frontend", "React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, Three.js"),
                ("Testing and integration", "Playwright, REST APIs, Git, GitHub Actions, PostgreSQL"),
            ],
            "analyst": [
                ("Analysis and reporting", "PostgreSQL, SQL joins and window functions, Power BI, Excel"),
                ("Statistical computing", "Python, pandas, NumPy, SciPy, Matplotlib, Jupyter, TF-IDF, confidence intervals"),
            ],
        },
        "messina": "B.Sc. Data Analysis, University of Messina",
        "degree_date": "2023–present · Target graduation: January 2027 (tentative)",
        "coursework": {
            "frontend": "Coursework: Data Structures and Algorithms, Databases, Programming Languages",
            "analyst": "Coursework: Statistical Methods and Models, Databases, Machine Learning",
        },
        "college": "American College of Technology, Addis Ababa · Computer Science",
        "college_date": "2022–2023 · One year completed before transfer to Messina",
        "languages": "English C1 · Italian B1 · Amharic (native)",
        "projects": {
            "evently": {
                "title": "Evently", "stack": "Next.js, React, Playwright",
                "bullets": [
                    "Built event search and a sample booking flow with QR tickets. Organizers can publish listings and manage guest reservations.",
                    "Wrote end-to-end browser tests for mobile navigation, sample bookings and cancellations.",
                    "Built discovery and event pages with city, category, date and price filters, saved events and organizer guest lists.",
                ],
                "links": [("Live demo", "https://evently-beige-omega.vercel.app/"), ("Browser tests", "https://github.com/Naynan369/evently/blob/main/tests/e2e/evently.spec.ts")],
            },
            "habesha-brokers": {
                "title": "Habesha Brokers", "stack": "Next.js, Three.js, PostgreSQL",
                "bullets": [
                    "Built responsive listing search, filters and a Three.js showroom. New and edited listings enter an approval queue before appearing in public search.",
                    "Added seller accounts and saved listings. Checkout is configured for Stripe test mode.",
                ],
                "links": [("Live demo", "https://habesha-broker.vercel.app/"), ("Source code", "https://github.com/Naynan369/habesha_broker")],
            },
            "netflix": {
                "title": "MovieSphere", "stack": "React, Tailwind CSS, Firebase",
                "bullets": [
                    "Built a movie discovery interface with search, genre and year filters, sorting, film details and trailers.",
                    "Used Firebase for account features and saved favorites in a responsive React app.",
                ],
                "links": [("Live demo", "https://myproject-beta-cyan.vercel.app/"), ("Source code", "https://github.com/Naynan369/myproject")],
            },
            "ecommerce": {
                "title": "E-commerce Analytics", "stack": "PostgreSQL, pandas, Power BI, Excel",
                "bullets": [
                    "Queried 1,027,017 retail transaction lines. Used SQL LAG to calculate month-over-month net revenue growth and a LEFT JOIN to rank products by revenue, excluding postage.",
                    "Built a Power BI dashboard covering 5,939 customers. Recency, frequency and monetary value (RFM) rules flagged 1,919 (32.31%) for retention review.",
                    "Removed duplicates, retained cancellations in net revenue and checked the product ranking in SQL and pandas. Exported sales, customer and product tables to Excel.",
                ],
                "links": [("Analysis PDF", f"{SITE}/assets/projects/retail-analysis.pdf"), ("Revenue charts", f"{SITE}/assets/projects/retail-analysis-en.png"), ("Segment transitions (CSV)", f"{SITE}/assets/projects/retail-segment-transitions.csv")],
            },
            "food-delivery": {
                "title": "Pantry", "stack": "Python, pandas, TF-IDF, FastAPI",
                "bullets": [
                    "Prepared a 5,688-product historical catalog across nine grocery types. Built a content-based recommender with TF-IDF retrieval, compatibility checks, weighted ranking and explanations.",
                    "Audited a baseline on 90 test queries: 84 returned suggestions with no eligibility-rule violations. Human relevance and customer acceptance remain unmeasured.",
                ],
                "links": [("Project case study", f"{SITE}/food-delivery")],
            },
            "jwst-analysis": {
                "title": "JWST Galaxy Recovery", "stack": "Python, NumPy, SciPy, Astropy",
                "bullets": [
                    "Designed a paired comparison to test whether a simpler image-processing method could reproduce galaxy detections. Ran 120 trials across six groups defined by brightness and size.",
                    "One method matched the reference in all 120 trials. The 95% confidence intervals were too wide to establish agreement within five percentage points.",
                ],
                "links": [("Results chart", f"{SITE}/assets/projects/jwst-recovery-comparison.png"), ("Results table (CSV)", f"{SITE}/assets/projects/jwst-recovery-counts.csv")],
            },
        },
    },
    "it": {
        "availability": "Disponibile al trasferimento e al lavoro da remoto · Orari flessibili, anche nel fine settimana",
        "location": "Messina, Italia",
        "role": {"frontend": "Sviluppatore frontend", "analyst": "Analista dati"},
        "profile_heading": "PROFILO",
        "projects_heading": "PROGETTI PERSONALI",
        "experience_heading": "ESPERIENZA",
        "skills_heading": "COMPETENZE TECNICHE",
        "education_heading": "FORMAZIONE",
        "languages_heading": "LINGUE",
        "profile": {
            "frontend": "Studio Analisi dei dati all’Università di Messina e sviluppo interfacce responsive con React e TypeScript. Uso test nel browser per verificare la navigazione, l’invio dei moduli e la gestione degli errori.",
            "analyst": "Studio Analisi dei dati all’Università di Messina, con una formazione in statistica e basi di dati. Uso SQL e Python per verificare la qualità dei dati, definire indicatori e spiegare quali conclusioni si possono trarre dai risultati.",
        },
        "experience": "Tirocinio curriculare completato · MIFT, Università di Messina",
        "skills": {
            "frontend": [
                ("Frontend", "React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, Three.js"),
                ("Test e integrazione", "Playwright, API REST, Git, GitHub Actions, PostgreSQL"),
            ],
            "analyst": [
                ("Analisi e reportistica", "PostgreSQL, join SQL e funzioni finestra, Power BI, Excel"),
                ("Calcolo statistico", "Python, pandas, NumPy, SciPy, Matplotlib, Jupyter, TF-IDF, intervalli di confidenza"),
            ],
        },
        "messina": "Laurea triennale in Analisi dei dati, Università di Messina",
        "degree_date": "2023–in corso · Obiettivo di laurea: gennaio 2027 (da confermare)",
        "coursework": {
            "frontend": "Insegnamenti: Strutture dati e algoritmi, Basi di dati, Linguaggi di programmazione",
            "analyst": "Insegnamenti: Metodi e modelli statistici, Basi di dati, Machine learning",
        },
        "college": "American College of Technology, Addis Abeba · Informatica",
        "college_date": "2022–2023 · Un anno completato prima del trasferimento a Messina",
        "languages": "Inglese C1 · Italiano B1 · Amarico (madrelingua)",
        "projects": {
            "evently": {
                "title": "Evently", "stack": "Next.js, React, Playwright",
                "bullets": [
                    "Ho sviluppato la ricerca eventi, le prenotazioni dimostrative con biglietti QR e gli strumenti di gestione per gli organizzatori.",
                    "Ho scritto test end-to-end per navigazione da mobile, prenotazioni e cancellazioni.",
                    "Ho realizzato pagine per la ricerca e i dettagli con filtri per città, categoria, data e prezzo, eventi salvati e liste ospiti per gli organizzatori.",
                ],
                "links": [("Demo online", "https://evently-beige-omega.vercel.app/"), ("Test nel browser", "https://github.com/Naynan369/evently/blob/main/tests/e2e/evently.spec.ts")],
            },
            "habesha-brokers": {
                "title": "Habesha Brokers", "stack": "Next.js, Three.js, PostgreSQL",
                "bullets": [
                    "Ho sviluppato la ricerca degli annunci, i filtri per dispositivi mobili e uno showroom con Three.js. Gli annunci nuovi o modificati passano in revisione prima di apparire nei risultati pubblici.",
                    "Ho aggiunto account venditore e annunci salvati. Il checkout è configurato in modalità test di Stripe.",
                ],
                "links": [("Demo online", "https://habesha-broker.vercel.app/"), ("Codice sorgente", "https://github.com/Naynan369/habesha_broker")],
            },
            "netflix": {
                "title": "MovieSphere", "stack": "React, Tailwind CSS, Firebase",
                "bullets": [
                    "Ho sviluppato un’interfaccia per scoprire film con ricerca, filtri per genere e anno, ordinamento, schede dettagliate e trailer.",
                    "Ho usato Firebase per gli account e i preferiti salvati in un’applicazione React responsive.",
                ],
                "links": [("Demo online", "https://myproject-beta-cyan.vercel.app/"), ("Codice sorgente", "https://github.com/Naynan369/myproject")],
            },
            "ecommerce": {
                "title": "Analisi delle vendite e-commerce", "stack": "PostgreSQL, pandas, Power BI, Excel",
                "bullets": [
                    "Ho analizzato 1.027.017 righe di transazioni. Ho usato LAG in SQL per calcolare la variazione mensile dei ricavi netti e una LEFT JOIN per classificare i prodotti per ricavi, escluse le spese di spedizione.",
                    "Ho creato una dashboard Power BI su 5.939 clienti. La segmentazione per recenza, frequenza e valore monetario (RFM) ha individuato 1.919 clienti (32,31%) per un’analisi della fidelizzazione.",
                    "Ho eliminato i duplicati, mantenuto gli storni nei ricavi netti e verificato la classifica dei prodotti in SQL e pandas. Ho esportato in Excel le tabelle di vendite, clienti e prodotti.",
                ],
                "links": [("Analisi PDF", f"{SITE}/assets/projects/retail-analysis.pdf"), ("Grafici dei ricavi", f"{SITE}/assets/projects/retail-analysis-it.png"), ("Passaggi RFM (CSV)", f"{SITE}/assets/projects/retail-segment-transitions.csv")],
            },
            "food-delivery": {
                "title": "Pantry", "stack": "Python, pandas, TF-IDF, FastAPI",
                "bullets": [
                    "Ho preparato un catalogo storico di 5.688 prodotti in nove categorie. Ho sviluppato un sistema di raccomandazione con ricerca TF-IDF, controlli di compatibilità, punteggi espliciti e spiegazioni.",
                    "Nell’audit iniziale di 90 richieste, 84 hanno prodotto suggerimenti senza violazioni delle regole. La pertinenza valutata da persone e l’accettazione reale non sono state misurate.",
                ],
                "links": [("Caso studio", f"{SITE}/it/food-delivery")],
            },
            "jwst-analysis": {
                "title": "Rilevamento di galassie nei dati JWST", "stack": "Python, NumPy, SciPy, Astropy",
                "bullets": [
                    "Ho verificato se un metodo semplificato di elaborazione delle immagini riproducesse i rilevamenti di galassie del metodo di riferimento. Ho condotto 120 prove appaiate in sei gruppi per luminosità e dimensione.",
                    "Un metodo ha dato lo stesso esito del riferimento in tutte le 120 prove. Gli intervalli di confidenza al 95% erano troppo ampi per stabilire un accordo entro cinque punti percentuali.",
                ],
                "links": [("Grafico dei risultati", f"{SITE}/assets/projects/jwst-recovery-comparison.png"), ("Tabella dei risultati (CSV)", f"{SITE}/assets/projects/jwst-recovery-counts.csv")],
            },
        },
    },
}


def load_fonts(directory):
    font_directory = os.environ.get("CV_TTF_DIR")
    for weight, name in [(400, "Space"), (500, "SpaceMedium"), (600, "SpaceSemibold"), (700, "SpaceBold")]:
        if font_directory:
            target = Path(font_directory) / f"space-{weight}.ttf"
        else:
            from fontTools.ttLib import TTFont as FontToolsFont

            source = PUBLIC / "assets" / "fonts" / f"space-grotesk-latin-{weight}-normal.woff2"
            font = FontToolsFont(source)
            font.flavor = None
            target = directory / f"space-{weight}.ttf"
            font.save(target)
        pdfmetrics.registerFont(TTFont(name, str(target)))
    pdfmetrics.registerFontFamily("Space", normal="Space", bold="SpaceBold")


def stylesheet():
    return {
        "name": ParagraphStyle("name", fontName="SpaceBold", fontSize=24, leading=27, textColor=NAVY, spaceAfter=2),
        "role": ParagraphStyle("role", fontName="SpaceBold", fontSize=15, leading=18, textColor=NAVY, spaceAfter=3),
        "availability": ParagraphStyle("availability", fontName="SpaceSemibold", fontSize=9.0, leading=12, textColor=MUTED, spaceAfter=3),
        "contact": ParagraphStyle("contact", fontName="Space", fontSize=9.1, leading=12.4, textColor=INK, spaceAfter=1),
        "section": ParagraphStyle("section", fontName="SpaceBold", fontSize=8.5, leading=10.4, textColor=NAVY, spaceBefore=9, spaceAfter=4),
        "body": ParagraphStyle("body", fontName="Space", fontSize=9.35, leading=12.6, textColor=INK),
        "project": ParagraphStyle("project", fontName="SpaceBold", fontSize=11.4, leading=13.7, textColor=NAVY, spaceAfter=1),
        "stack": ParagraphStyle("stack", fontName="SpaceSemibold", fontSize=8.65, leading=11.3, textColor=MUTED, spaceAfter=4),
        "bullet": ParagraphStyle("bullet", fontName="Space", fontSize=9.2, leading=12.4, textColor=INK, leftIndent=12, firstLineIndent=-12, spaceAfter=3),
        "links": ParagraphStyle("links", fontName="Space", fontSize=8.5, leading=11.3, textColor=BLUE, spaceBefore=2),
        "education": ParagraphStyle("education", fontName="SpaceBold", fontSize=9.3, leading=12.0, textColor=NAVY, spaceAfter=2),
        "secondary": ParagraphStyle("secondary", fontName="Space", fontSize=8.9, leading=11.7, textColor=MUTED, spaceAfter=1),
        "skills": ParagraphStyle("skills", fontName="Space", fontSize=8.9, leading=11.9, textColor=INK, spaceAfter=1),
    }


def section(title, styles):
    return [Paragraph(title, styles["section"]), HRFlowable(width="100%", thickness=0.55, color=LINE, spaceAfter=6)]


def project(data, styles):
    items = [Paragraph(f'{escape(data["title"])} <font size="8.5" color="#51627b">· 2026</font>', styles["project"]),
             Paragraph(escape(data["stack"]), styles["stack"])]
    items.extend(Paragraph("•  " + escape(bullet), styles["bullet"]) for bullet in data["bullets"])
    anchors = [f'<link href="{escape(url, quote=True)}" color="#27639e"><u>{escape(label)}</u></link>' for label, url in data["links"]]
    items.append(Paragraph("   ·   ".join(anchors), styles["links"]))
    items.append(Spacer(1, 5))
    return KeepTogether(items)


def make_cv(role, language):
    content = CONTENT[language]
    styles = stylesheet()
    suffix = "_IT" if language == "it" else ""
    role_slug = "Frontend_Developer" if role == "frontend" else "Data_Analyst"
    output = PUBLIC / f"Samuel_Tadesse_{role_slug}_CV{suffix}.pdf"
    doc = SimpleDocTemplate(str(output), pagesize=A4, leftMargin=45, rightMargin=45, topMargin=36, bottomMargin=20,
                            title=f"Samuel Zewge Tadesse — {content['role'][role]}", author="Samuel Zewge Tadesse")
    story = [Paragraph("Samuel Zewge Tadesse", styles["name"]), Paragraph(content["role"][role], styles["role"]),
             Paragraph(content["availability"], styles["availability"])]
    contact = [(content["location"], None), ("+39 351 393 2420", "tel:+393513932420"),
               ("samuel.zewge@icloud.com", "mailto:samuel.zewge@icloud.com")]
    profiles = [("myportfolio-7g53.vercel.app", SITE + ("/it" if language == "it" else "")),
                ("github.com/Naynan369", "https://github.com/Naynan369"),
                ("linkedin.com/in/samuel369", "https://www.linkedin.com/in/samuel369")]
    for group in (contact, profiles):
        labels = [escape(label) if target is None else f'<link href="{escape(target, quote=True)}" color="#27639e"><u>{escape(label)}</u></link>' for label, target in group]
        story.append(Paragraph("   ·   ".join(labels), styles["contact"]))

    story.extend(section(content["profile_heading"], styles))
    story.append(Paragraph(content["profile"][role], styles["body"]))
    story.extend(section(content["projects_heading"], styles))
    slugs = ("evently", "habesha-brokers", "netflix") if role == "frontend" else ("ecommerce", "food-delivery", "jwst-analysis")
    for slug in slugs:
        story.append(project(content["projects"][slug], styles))
    story.extend(section(content["experience_heading"], styles))
    story.append(Paragraph(f'<font name="SpaceBold">{escape(content["experience"])}</font>', styles["body"]))
    story.extend(section(content["skills_heading"], styles))
    for label, value in content["skills"][role]:
        story.append(Paragraph(f'<font name="SpaceBold">{escape(label)}</font>   {escape(value)}', styles["skills"]))
    story.extend(section(content["education_heading"], styles))
    story.extend([Paragraph(content["messina"], styles["education"]),
                  Paragraph(content["degree_date"], styles["secondary"]),
                  Paragraph(content["coursework"][role], styles["body"]), Spacer(1, 6),
                  Paragraph(content["college"], styles["education"]),
                  Paragraph(content["college_date"], styles["secondary"])])
    story.extend(section(content["languages_heading"], styles))
    story.append(Paragraph(content["languages"], styles["body"]))
    doc.build(story)

    reader = PdfReader(output)
    if len(reader.pages) != 1:
        raise ValueError(f"Expected a single page in {output.name}; got {len(reader.pages)}")
    text = reader.pages[0].extract_text()
    if ("Pantry" in text) != (role == "analyst"):
        raise ValueError(f"Project placement is incorrect in {output.name}")
    return output


if __name__ == "__main__":
    with TemporaryDirectory() as directory:
        load_fonts(Path(directory))
        for selected_role in ("frontend", "analyst"):
            for selected_language in ("en", "it"):
                print(make_cv(selected_role, selected_language))
