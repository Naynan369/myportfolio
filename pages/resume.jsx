import { getTranslationPageProps } from '../lib/googleTranslate'
import Seo from '../components/Seo'
import Link from 'next/link'
import { useRouter } from 'next/router'
import Contact from '../components/Contact'
import { useProjects } from '../lib/TranslationContext'
import { useMessages } from '../lib/i18n'
import { resumeFiles } from '../lib/resumeFiles'

const frontendProjectSlugs = ['evently', 'habesha-brokers', 'netflix']
const dataProjectSlugs = ['ecommerce', 'food-delivery', 'jwst-analysis']

export default function Resume() {
  const t = useMessages().resume
  const { locale } = useRouter()
  const projects = useProjects()
  const languages = locale === 'it' ? ['it', 'en'] : ['en', 'it']
  const downloads = [
    { title: t.frontendCv, files: resumeFiles.frontend },
    { title: t.analystCv, files: resumeFiles.analyst },
  ]
  const projectGroups = [
    { slugs: frontendProjectSlugs, label: t.frontendProjectsLabel, heading: t.frontendProjects },
    { slugs: dataProjectSlugs, label: t.dataProjectsLabel, heading: t.dataProjects },
  ]

  return <>
    <Seo title={t.title} description={t.description} path='/resume' />
    <main id='main-content' tabIndex={-1} className='resume-page'>
      <div className='container'>
        <Link href='/' className='back-link'>{t.back}</Link>
        <div className='resume-header'>
          <div>
            <p className='eyebrow'>{t.label}</p>
            <h1>{t.heading} <em>{t.emphasis}</em></h1>
          </div>
          <div className='resume-header-aside'>
            <p>{t.intro}</p>
            <div className='resume-downloads'>
              {downloads.map(({ title, files }) => <div key={title} className='resume-download-group'>
                <h2>{title}</h2>
                <div className='resume-download-links'>
                  {languages.map(lang => <a key={lang} href={files[lang]} hrefLang={lang} download
                    aria-label={`${title} (${t.pdfLanguages[lang]})`}>{t.pdfLanguages[lang]}</a>)}
                </div>
              </div>)}
            </div>
          </div>
        </div>
        <div className='resume-layout'>
          <div className='resume-main'>
            <section>
              <p className='eyebrow'>{t.profileLabel}</p>
              <h2>{t.profile}</h2>
              <p>{t.profile1}</p>
              <p>{t.profile2}</p>
            </section>
            <section>
              <p className='eyebrow'>{t.educationLabel}</p>
              <h2>{t.education}</h2>
              <div className='resume-education'>
                <div><div className='resume-education-head'><h3>{t.messina}</h3><span>{t.present}</span></div><p>{t.messinaDegree}</p><p>{t.messinaCourses}</p><p>{t.internship}</p></div>
                <div><div className='resume-education-head'><h3>{t.act}</h3><span>2022 – 2023</span></div><p>{t.actDegree}</p><p>{t.actCourses}</p></div>
              </div>
            </section>
            {projectGroups.map(group => <section key={group.heading}>
              <p className='eyebrow'>{group.label}</p>
              <h2>{group.heading}</h2>
              <div className='resume-projects'>
                {group.slugs.map(slug => {
                  const project = projects.find(item => item.slug === slug)
                  return <div key={slug}><Link href={project.route}>{project.title}</Link><p>{t.projectDescriptions[slug]}</p></div>
                })}
              </div>
            </section>)}
            <Link href='/#projects' className='text-link'>{t.all}</Link>
          </div>
          <aside>
            <p className='eyebrow'>{t.capabilities}</p>
            {t.groups.map((group, index) => <div className='resume-skills' key={group}><h3>{group}</h3><p>{t.skillItems[index]}</p></div>)}
            <div className='resume-skills'><h3>{t.languages}</h3><p>{t.languageList}</p></div>
            <div className='resume-connect'>
              <p className='eyebrow'>{t.connect}</p>
              <a href='mailto:samuel.zewge@icloud.com'>samuel.zewge@icloud.com</a>
              <a href='https://github.com/Naynan369' target='_blank' rel='noopener noreferrer'>GitHub</a>
              <a href='https://www.linkedin.com/in/samuel369' target='_blank' rel='noopener noreferrer'>LinkedIn</a>
            </div>
          </aside>
        </div>
      </div>
    </main>
    <Contact />
  </>
}

export async function getServerSideProps(context) {
  return getTranslationPageProps(context)
}
