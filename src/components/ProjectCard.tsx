import type { Project } from '../data/projects'
import styles from './ProjectCard.module.css'

type Props = { project: Project }

export default function ProjectCard({ project }: Props) {
	return (
		<article className={styles.card}>
			<div className={styles.media}>
				{project.screenshot ? (
					<img
						src={project.screenshot}
						alt={`Скриншот проекта ${project.title}`}
						loading='lazy'
					/>
				) : (
					<div className={styles.placeholder} aria-hidden='true'>
						{project.title}
					</div>
				)}
			</div>
			<div className={styles.body}>
				<h3>{project.title}</h3>
				<p className={styles.tagline}>{project.tagline}</p>

				<dl className={styles.case}>
					<div>
						<dt>Задача</dt>
						<dd>{project.problem}</dd>
					</div>
					<div>
						<dt>Что сделал</dt>
						<dd>{project.solution}</dd>
					</div>
					<div>
						<dt>Результат</dt>
						<dd>{project.result}</dd>
					</div>
					<div>
						<dt>Роль</dt>
						<dd>{project.role}</dd>
					</div>
				</dl>

				<ul className={styles.stack}>
					{project.stack.map((tech) => (
						<li key={tech}>{tech}</li>
					))}
				</ul>

				<div className={styles.links}>
					{project.demoUrl && (
						<a
							href={project.demoUrl}
							target='_blank'
							rel='noreferrer'
							className={styles.primary}
						>
							Demo
						</a>
					)}
					{project.codeUrl && (
						<a
							href={project.codeUrl}
							target='_blank'
							rel='noreferrer'
							className={styles.secondary}
						>
							Code
						</a>
					)}
					{!project.demoUrl && (
						<span className={styles.note}>
							{project.id === 'myfonts'
								? 'Live-demo по запросу (нужен GPU-бэкенд)'
								: 'Демо закрыто авторизацией'}
						</span>
					)}
				</div>
			</div>
		</article>
	)
}
