import styles from './About.module.css'

const certificates = [
	{ name: 'HTML Academy — интенсив по фронтенду', file: '/certificates/cert-1.png' },
	{ name: 'HTML Academy — дополнительные курсы', file: '/certificates/cert-2.png' },
]

export default function About() {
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
						Работая, продолжал учиться на курсах и самостоятельно. Заинтересовался
						ИИ — дообучал CNN-модель на своём железе (MyFonts), упёрся в мощность
						GPU, но довёл проект до рабочего сервиса.
					</p>
					<p>
						Сейчас целенаправленно иду во фронтенд: хочу делать интерфейсы, а не
						только их подключать и автоматизировать вокруг. Из рабочего опыта
						приношу дисциплину сроков, ответственность за прод и понимание, как
						продукт живёт после деплоя.
					</p>
				</div>

				<aside className={styles.aside}>
					<div className={styles.photo} aria-hidden='true'>
						<span>Фото</span>
					</div>
					<h3>Сертификаты</h3>
					<ul className={styles.certs}>
						{certificates.map((cert) => (
							<li key={cert.file}>
								<a href={cert.file} target='_blank' rel='noreferrer'>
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
