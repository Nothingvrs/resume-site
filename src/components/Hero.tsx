import styles from './Hero.module.css'

const stack = ['React', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Vite']

export default function Hero() {
	return (
		<section className={styles.hero} id='top'>
			<div className={`container ${styles.inner}`}>
				<p className={styles.badge}>Frontend-разработчик</p>
				<h1 className={styles.title}>
					Создаю адаптивные интерфейсы на React:
					<br />
					от макета до деплоя
				</h1>
				<p className={styles.lead}>
					Мои проекты вы можете увидеть ниже. У каждого проекта есть демо и код —
					можно посмотреть вживую.
				</p>
				<div className={styles.actions}>
					<a href='#projects' className={styles.primary}>
						Смотреть проекты
					</a>
					<a
						href={`${import.meta.env.BASE_URL}resume.pdf`}
						className={styles.secondary}
						download
					>
						Скачать резюме PDF
					</a>
				</div>
				<ul className={styles.stack} aria-label='Стек'>
					{stack.map((item) => (
						<li key={item}>{item}</li>
					))}
				</ul>
			</div>
		</section>
	)
}
