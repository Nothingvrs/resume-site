import styles from './Experience.module.css'

const jobs = [
	{
		company: 'Skillberry, ChessFord, НИИ Эврика, Айтик',
		period: 'Февраль 2020 — сейчас',
		role: 'Автоматизация и интеграции в онлайн-школах',
		points: [
			'Разработка и сопровождение лендингов, подключение к процессам школ',
			'Автоматизация на GetCourse: импорты, процессы, сценарии',
			'Интеграции сервисов через API и веб-хуки (Albato, Telegram-боты и др.)',
			'Через автоматизированные процессы прошли десятки тысяч заказов',
			'Единственный фронтенд в проде: личный кабинет «АртРаскраски»',
		],
	},
	{
		company: 'PurpleSchool',
		period: 'Обучение',
		role: 'React и Redux Toolkit (курс с наставником)',
		points: [
			'Углубился в React и Redux Toolkit, практика с наставником',
		],
	},
	{
		company: 'HTML Academy',
		period: 'Обучение',
		role: 'Курсы по вёрстке, JavaScript, React и PHP',
		points: [
			'HTML и CSS: базовый и продвинутый уровни',
			'JavaScript: от основ до архитектуры приложений (MVC/MVP на чистом JS)',
			'React',
			'PHP: базовый уровень',
		],
	},
]

export default function Experience() {
	return (
		<section className={`section ${styles.section}`} id='experience'>
			<div className='container'>
				<h2 className='section-title'>Опыт</h2>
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
