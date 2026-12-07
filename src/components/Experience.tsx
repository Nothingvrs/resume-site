import styles from './Experience.module.css'

const jobs = [
	{
		company: 'Skillberry, ChessFord, НИИ Эврика, Айтик',
		period: 'Февраль 2020 — сейчас',
		role: 'Автоматизация и интеграции в онлайн-школах',
		points: [
			'Подключение и сопровождение лендингов (PlatformLP) к процессам школ',
			'Автоматизация на GetCourse: импорты, процессы, сценарии',
			'Интеграции сервисов через API и веб-хуки (Albato и др.)',
			'Через автоматизированные процессы прошли десятки тысяч заказов',
			'Единственный фронтенд в проде: личный кабинет «АртРаскраски»',
		],
	},
	{
		company: 'HTML Academy',
		period: 'Обучение',
		role: 'Системная подготовка по фронтенду',
		points: [
			'Интенсивы и практика по HTML, CSS, JavaScript, React',
			'Учебные проекты выросли в портфолио с демо и тестами',
		],
	},
]

export default function Experience() {
	return (
		<section className={`section ${styles.section}`} id='experience'>
			<div className='container'>
				<h2 className='section-title'>Опыт</h2>
				<p className='section-lead'>
					Онлайн-школы дали продакшен-дисциплину. Фронтенд — то, куда иду
					целенаправленно, и проекты выше это подтверждают.
				</p>
				<div className={styles.list}>
					{jobs.map((job) => (
						<article key={job.company} className={styles.job}>
							<header>
								<h3>{job.company}</h3>
								<p className={styles.period}>{job.period}</p>
							</header>
							<p className={styles.role}>{job.role}</p>
							<ul>
								{job.points.map((point) => (
									<li key={point}>{point}</li>
								))}
							</ul>
						</article>
					))}
				</div>
			</div>
		</section>
	)
}
