import { projects, compactProjects } from '../data/projects'
import ProjectCard from './ProjectCard'
import styles from './Projects.module.css'

export default function Projects() {
	return (
		<section className='section' id='projects'>
			<div className='container'>
				<h2 className='section-title'>Проекты</h2>
				<p className='section-lead'>
					Кейсы с задачей, решением и результатом. Сначала сильные — с живыми демо и
					видимым кодом.
				</p>

				<div className={styles.list}>
					{projects.map((project) => (
						<ProjectCard key={project.id} project={project} />
					))}
				</div>

				<h3 className={styles.moreTitle}>Ещё проекты</h3>
				<ul className={styles.compact}>
					{compactProjects.map((project) => (
						<li key={project.id}>
							<strong>{project.title}</strong> — {project.tagline}{' '}
							{project.demoUrl && (
								<a href={project.demoUrl} target='_blank' rel='noreferrer'>
									Demo
								</a>
							)}
							{project.demoUrl && project.codeUrl && ' · '}
							{project.codeUrl && (
								<a href={project.codeUrl} target='_blank' rel='noreferrer'>
									Code
								</a>
							)}
						</li>
					))}
				</ul>
			</div>
		</section>
	)
}
