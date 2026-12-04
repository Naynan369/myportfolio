import { useRouter } from 'next/router'
import { useTranslationBundle } from './TranslationContext'

const messages = {
  en: {
    nav: {
      skip: 'Skip to content', home: 'Home', about: 'About', work: 'Selected work', skills: 'Capabilities', resume: 'Résumé', contact: 'Contact',
      explore: 'EXPLORE', displays: ['HOME', 'WORK', 'ABOUT', 'SKILLS', 'RÉSUMÉ', 'CONTACT'],
      subtitle: 'Developer & data analyst', signature: 'Web / Data / Interaction', navigation: 'Navigation',
      posterLine: 'Software · Data · Interaction', byline: 'Software / Data', inside: 'Inside this portfolio',
      note: 'Software, data, and the thinking behind the work.', availability: 'Open to internships and junior roles',
      email: 'Email', light: 'Switch to light mode', dark: 'Switch to dark mode', close: 'Close', menu: 'Menu', mainNav: 'Main navigation', language: 'Site language',
    },
    home: {
      title: 'Samuel Z. Tadesse — Software Developer & Data Analysis Student',
      description: 'Portfolio of Samuel Z. Tadesse, a software developer and data analysis student. Explore web applications, analytics projects, and ways to connect.',
      role: 'Data Analysis Student & Software Developer',
      intro: 'I build web apps with React and Next.js and use Python, SQL, and Power BI to explore data.',
      availability: 'Based in Messina. Open to internships and junior roles, with relocation across Italy and remote work across Italy and the EU.',
      explore: 'View projects', cv: 'Download CV (PDF)',
      animatedTools: 'Animated data tools',
    },
    about: {
      label: 'About me', heading: 'Curious by default.', emphasis: 'Building by choice.', photo: 'Samuel Z. Tadesse outdoors',
      lead: 'I find the story in data and build software that brings it to life.',
      body: 'That curiosity takes me from Power BI dashboards to React apps and the occasional browser game. I’m happiest when the result is useful and a little fun to explore.',
      interests: 'Interests', tags: ['Find the pattern', 'Build the experience', 'Keep learning'], resume: 'Read my résumé',
    },
    work: {
      heading: 'Featured projects', more: 'More projects',
      intro: 'Web applications, retail analytics and a JWST galaxy recovery study.', tools: 'Tools used',
      explore: 'View case study',
    },
    skills: {
      label: 'Capabilities', heading: 'Built to keep', emphasis: 'learning.', intro: 'Tools I use to build web apps and analyze data.',
      groups: ['Frontend', 'Backend & tools', 'Data & analysis', 'Databases'], rfm: 'RFM analysis', modelling: 'Statistical modelling',
    },
    contact: {
      label: 'Get in touch', heading: 'Let’s talk', emphasis: 'about your team.',
      intro: 'I’m open to internships and junior roles in data analysis and software development. Reach me by email or connect on LinkedIn.',
      email: 'Email me', top: 'Back to top',
    },
    notFound: { title: 'Page not found — Samuel Z. Tadesse', heading: 'Page not found', body: 'The page may have moved, or the address may be incorrect. Explore my projects from the homepage.', back: 'Back to home' },
    detail: {
      back: 'Back to projects', screens: 'More project screens', built: 'What I built', walkthrough: 'How to explore',
      features: 'Key features', tools: 'Tools & technologies', more: 'More to explore', all: 'See all projects',
    },
    resume: {
      title: 'Résumé — Samuel Z. Tadesse', description: 'Education, skills, and selected projects of Samuel Z. Tadesse, data analysis student and software developer.',
      back: 'Back to home', label: 'Résumé / Samuel Z. Tadesse', heading: 'Data, software,', emphasis: 'and curiosity.',
      intro: 'Data Analysis undergraduate at the University of Messina, seeking frontend development or data analysis internships and junior roles.',
      download: 'Download CV (PDF, English)', downloadItalian: 'Download CV (PDF, Italian)', profileLabel: '01 / Profile', profile: 'What I bring',
      profile1: 'Data Analysis undergraduate at the University of Messina (expected graduation: 2027) with project experience in React, TypeScript, Next.js and Three.js. Built event and marketplace applications, analyzed retail transactions with Python and pandas, and created Power BI dashboards with customer segmentation. Seeking frontend development or data analysis internships and junior roles.',
      profile2: 'Based in Messina. Willing to relocate across Italy and available for remote work across Italy and the EU.',
      educationLabel: '02 / Education', education: 'Studies', present: '2023 – present',
      messina: 'University of Messina', messinaDegree: 'B.Sc. Data Analysis · Messina, Italy · Expected graduation 2027',
      messinaCourses: 'Statistical Methods & Models, Machine Learning, Data Structures & Algorithms, Databases, and Programming Languages.',
      act: 'American College of Technology', actDegree: 'Computer Science · Addis Ababa, Ethiopia',
      actCourses: 'Completed one year before transferring to the University of Messina. Coursework included Web Programming, Databases, Computer Networks and Programming Languages.',
      frontendProjectsLabel: '03 / Frontend development projects', frontendProjects: 'Frontend development',
      dataProjectsLabel: '04 / Data analysis projects', dataProjects: 'Data analysis',
      projectDescriptions: {
        evently: 'Built event discovery, sample reservations, QR tickets and organizer tools with Next.js, plus 3D animation using Three.js.',
        'food-delivery': 'Built a React and TypeScript grocery replacement prototype with a FastAPI backend. Ranked compatible alternatives against shopper requirements, explained matches and saved selections.',
        'habesha-brokers': 'Developed a Next.js marketplace with searchable listings, seller accounts, saved items and review before publication. Added a Three.js 3D showroom; checkout runs in test mode.',
        ecommerce: 'Cleaned Online Retail II transactions with Python and pandas and built a Power BI dashboard covering 5,939 customers. Used recency, frequency and monetary (RFM) segmentation; Lost Customers was the largest group (32.31%).',
        'jwst-analysis': 'Compared three artificial-galaxy injection methods across six brightness and size groups in JWST data using 120 reproducible paired trials. Twelve simultaneous 95% confidence intervals did not establish agreement within five percentage points.',
      },
      all: 'Explore all projects', capabilities: '05 / Capabilities',
      groups: ['Frontend', 'Data & analytics', 'Backend', 'Databases & tools'], languages: 'Languages', languageList: 'Amharic: native · English: C1 · Italian: B1', connect: 'Connect',
      skillItems: [
        'JavaScript, TypeScript, React, Next.js, HTML, CSS, Tailwind CSS, Three.js, responsive design',
        'Python, pandas, NumPy, SciPy, Astropy, Matplotlib, Jupyter, SQL, Power BI, Excel, data cleaning, exploratory data analysis (EDA), data visualization, RFM segmentation, statistical modelling',
        'Java, Node.js, Express.js, FastAPI, REST APIs, Firebase',
        'PostgreSQL, MySQL, Microsoft SQL Server, MongoDB, Neo4j, Git, GitHub Actions, Docker, Linux',
      ],
    },
  },
  it: {
    nav: {
      skip: 'Vai al contenuto', home: 'Home', about: 'Chi sono', work: 'Progetti selezionati', skills: 'Competenze', resume: 'Curriculum', contact: 'Contatti',
      explore: 'ESPLORA', displays: ['HOME', 'PROGETTI', 'CHI SONO', 'COMPETENZE', 'CV', 'CONTATTI'],
      subtitle: 'Sviluppatore e analista dati', signature: 'Web / Dati / Interazione', navigation: 'Navigazione',
      posterLine: 'Software · Dati · Interazione', byline: 'Software / Dati', inside: 'In questo portfolio',
      note: 'Software, dati e le idee alla base dei progetti.', availability: 'Disponibile per tirocini e ruoli junior',
      email: 'Email', light: 'Passa alla modalità chiara', dark: 'Passa alla modalità scura', close: 'Chiudi', menu: 'Menu', mainNav: 'Navigazione principale', language: 'Lingua del sito',
    },
    home: {
      title: 'Samuel Z. Tadesse — Sviluppatore software e studente di Analisi dei dati',
      description: 'Portfolio di Samuel Z. Tadesse, sviluppatore software e studente di Analisi dei dati. Scopri applicazioni web, progetti di analisi e come contattarmi.',
      role: 'Studente di Analisi dei dati e sviluppatore software',
      intro: 'Sviluppo applicazioni web con React e Next.js e analizzo dati con Python, SQL e Power BI.',
      availability: 'Vivo a Messina. Sono disponibile per tirocini e ruoli junior, a trasferirmi in tutta Italia e a lavorare da remoto in Italia e nell’UE.',
      explore: 'Vedi i progetti', cv: 'Scarica il CV (PDF, italiano)',
      animatedTools: 'Strumenti di analisi dei dati animati',
    },
    about: {
      label: 'Chi sono', heading: 'Curioso per natura.', emphasis: 'Creo per scelta.', photo: 'Samuel Z. Tadesse all’aperto',
      lead: 'Trovo la storia nei dati e creo software che la porta alla luce.',
      body: 'Questa curiosità mi porta dalle dashboard di Power BI alle app React, fino a qualche gioco per browser. Mi piace soprattutto creare qualcosa di utile e piacevole da esplorare.',
      interests: 'Interessi', tags: ['Trova lo schema', 'Crea l’esperienza', 'Continua a imparare'], resume: 'Leggi il mio curriculum',
    },
    work: {
      heading: 'Progetti in evidenza', more: 'Altri progetti',
      intro: 'Applicazioni web, analisi delle vendite e uno studio sul recupero delle galassie nei dati JWST.', tools: 'Strumenti utilizzati',
      explore: 'Vedi il caso studio',
    },
    skills: {
      label: 'Competenze', heading: 'Sempre pronto a', emphasis: 'imparare.', intro: 'Gli strumenti che uso per sviluppare applicazioni web e analizzare dati.',
      groups: ['Frontend', 'Backend e strumenti', 'Dati e analisi', 'Database'], rfm: 'Analisi RFM', modelling: 'Modellazione statistica',
    },
    contact: {
      label: 'Contattami', heading: 'Parliamo', emphasis: 'del tuo team.',
      intro: 'Sono disponibile per tirocini e ruoli junior nell’analisi dei dati e nello sviluppo software. Scrivimi via email o contattami su LinkedIn.',
      email: 'Scrivimi', top: 'Torna su',
    },
    notFound: { title: 'Pagina non trovata — Samuel Z. Tadesse', heading: 'Pagina non trovata', body: 'La pagina potrebbe essere stata spostata oppure l’indirizzo non è corretto. Puoi esplorare i miei progetti dalla home.', back: 'Torna alla home' },
    detail: {
      back: 'Torna ai progetti', screens: 'Altre schermate del progetto', built: 'Cosa ho realizzato', walkthrough: 'Come esplorare il progetto',
      features: 'Funzionalità principali', tools: 'Strumenti e tecnologie', more: 'Altri progetti', all: 'Vedi tutti i progetti',
    },
    resume: {
      title: 'Curriculum — Samuel Z. Tadesse', description: 'Formazione, competenze e progetti selezionati di Samuel Z. Tadesse, studente di Analisi dei dati e sviluppatore software.',
      back: 'Torna alla home', label: 'Curriculum / Samuel Z. Tadesse', heading: 'Dati, software', emphasis: 'e curiosità.',
      intro: 'Studente di Analisi dei dati all’Università di Messina, cerco un tirocinio o un ruolo junior nello sviluppo frontend o nell’analisi dei dati.',
      download: 'Scarica il CV (PDF, inglese)', downloadItalian: 'Scarica il CV (PDF, italiano)', profileLabel: '01 / Profilo', profile: 'Cosa posso offrire',
      profile1: 'Studente del corso di laurea triennale in Analisi dei dati all’Università di Messina (laurea prevista nel 2027), con esperienza progettuale in React, TypeScript, Next.js e Three.js. Ho sviluppato applicazioni per eventi e marketplace, analizzato transazioni di vendita con Python e pandas e creato dashboard Power BI con segmentazione della clientela. Cerco un tirocinio o un ruolo junior nello sviluppo frontend o nell’analisi dei dati.',
      profile2: 'Vivo a Messina. Sono disponibile a trasferirmi in tutta Italia e a lavorare da remoto in Italia e nell’UE.',
      educationLabel: '02 / Formazione', education: 'Studi', present: '2023 – oggi',
      messina: 'Università di Messina', messinaDegree: 'Laurea triennale in Analisi dei dati · Messina, Italia · Laurea prevista nel 2027',
      messinaCourses: 'Metodi e modelli statistici, Machine Learning, Strutture dati e algoritmi, Basi di dati e Linguaggi di programmazione.',
      act: 'American College of Technology', actDegree: 'Informatica · Addis Abeba, Etiopia',
      actCourses: 'Ho completato un anno prima di trasferirmi all’Università di Messina. I corsi includevano Programmazione web, Basi di dati, Reti informatiche e Linguaggi di programmazione.',
      frontendProjectsLabel: '03 / Progetti di sviluppo frontend', frontendProjects: 'Sviluppo frontend',
      dataProjectsLabel: '04 / Progetti di analisi dei dati', dataProjects: 'Analisi dei dati',
      projectDescriptions: {
        evently: 'Ho sviluppato funzionalità di ricerca di eventi, prenotazioni dimostrative, biglietti con codice QR e strumenti per gli organizzatori con Next.js, oltre ad animazioni 3D con Three.js.',
        'food-delivery': 'Ho sviluppato un prototipo in React e TypeScript per la sostituzione di prodotti alimentari, con backend FastAPI. Il sistema ordina le alternative compatibili con le esigenze dell’utente, spiega le corrispondenze e salva le selezioni.',
        'habesha-brokers': 'Ho sviluppato un marketplace Next.js con ricerca di annunci, account dei venditori, elementi salvati e revisione prima della pubblicazione. Ho aggiunto uno showroom 3D con Three.js; il checkout è in modalità di test.',
        ecommerce: 'Ho pulito le transazioni di Online Retail II con Python e pandas e realizzato una dashboard Power BI su 5.939 clienti. Ho applicato la segmentazione RFM (recenza, frequenza e valore monetario); il segmento dei clienti persi era il più numeroso (32,31%).',
        'jwst-analysis': 'Ho confrontato tre metodi di inserimento di galassie artificiali nei dati JWST, in sei gruppi per luminosità e dimensione, con 120 prove appaiate e riproducibili. Dodici intervalli di confidenza simultanei al 95% non hanno dimostrato un accordo entro cinque punti percentuali.',
      },
      all: 'Scopri tutti i progetti', capabilities: '05 / Competenze',
      groups: ['Frontend', 'Dati e analisi', 'Backend', 'Database e strumenti'], languages: 'Lingue', languageList: 'Amarico: madrelingua · Inglese: C1 · Italiano: B1', connect: 'Contatti',
      skillItems: [
        'JavaScript, TypeScript, React, Next.js, HTML, CSS, Tailwind CSS, Three.js, design responsive',
        'Python, pandas, NumPy, SciPy, Astropy, Matplotlib, Jupyter, SQL, Power BI, Excel, pulizia dei dati, analisi esplorativa dei dati (EDA), visualizzazione dei dati, segmentazione RFM, modellazione statistica',
        'Java, Node.js, Express.js, FastAPI, API REST, Firebase',
        'PostgreSQL, MySQL, Microsoft SQL Server, MongoDB, Neo4j, Git, GitHub Actions, Docker, Linux',
      ],
    },
  },
}

export const englishMessages = messages.en

export function useMessages() {
  const { locale } = useRouter()
  const bundle = useTranslationBundle()
  return locale === 'it' && bundle?.source === 'google' ? bundle.messages : messages[locale] || messages.en
}
