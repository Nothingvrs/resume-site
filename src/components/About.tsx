import styles from './About.module.css'

const certificates = [
	{ name: 'HTML Academy — HTML и CSS', file: 'certificates/479791 (1).pdf' },
	{ name: 'HTML Academy — HTML и CSS. Продвинутый уровень', file: 'certificates/479791(5).pdf' },
	{ name: 'HTML Academy — JavaScript. Базовый уровень', file: 'certificates/479791.pdf' },
	{ name: 'HTML Academy — Архитектура на чистом JavaScript (MVC/MVP)', file: 'certificates/479791 (3).pdf' },
	{ name: 'HTML Academy — React', file: 'certificates/479791 (2).pdf' },
	{ name: 'HTML Academy — PHP. Базовый уровень', file: 'certificates/479791 (4).pdf' },
	{ name: 'PurpleSchool — React и Redux Toolkit', file: 'certificates/purpleschool-react.png' },
]

export default function About() {
	const base = import.meta.env.BASE_URL

	return (
		<section className={`section ${styles.section}`} id='about'>
			<div className={`container ${styles.grid}`}>
				<div>
					<h2 className='section-title'>Обо мне</h2>
					<p>
						Начинал с самостоятельной вёрстки и сайтов на WordPress. Потом —
						системное обучение (HTML Academy) и работа в крупных онлайн-школах:
						лендинги, автоматизация, интеграции.
					</p>
					<p>
						Работая, продолжал учиться — курсы (HTML Academy, PurpleSchool) и свои
						проекты как хобби. Потом заинтересовался ИИ: дообучал CNN-модель на
						своём железе (MyFonts), упёрся в мощность GPU, но довёл проект до
						рабочего сервиса.
					</p>
					<p>
						Сейчас целенаправленно иду во фронтенд: хочу делать интерфейсы, а не
						только их подключать и автоматизировать вокруг. Из рабочего опыта
						приношу дисциплину сроков, ответственность за прод и понимание, как
						продукт живёт после деплоя.
					</p>
				</div>

				<aside className={styles.aside}>
					<div className={styles.photo}>
						<img src={`${base}photo.jpg`} alt='Роман Верещагин' />
					</div>
					<h3>Сертификаты</h3>
					<ul className={styles.certs}>
						{certificates.map((cert) => (
							<li key={cert.file}>
								<a
									href={`${base}${encodeURI(cert.file)}`}
									target='_blank'
									rel='noreferrer'
								>
									{cert.name}
								</a>
							</li>
						))}
					</ul>
				</aside>
			</div>
		</section>
	)
}
