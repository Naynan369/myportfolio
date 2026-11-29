import { getTranslationPageProps } from '../lib/googleTranslate'
import ProjectDetail from '../components/ProjectDetail'
import { projects } from '../lib/projects'

export default function JwstAnalysis() {
  return <ProjectDetail project={projects.find(project => project.slug === 'jwst-analysis')} />
}

export async function getServerSideProps(context) {
  return getTranslationPageProps(context)
}
