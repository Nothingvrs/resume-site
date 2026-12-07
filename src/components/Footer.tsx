import styles from './Footer.module.css'

export default function Footer() {
	return (
		<footer className={styles.footer}>
			<div className={`container ${styles.inner}`}>
				<p>© {new Date().getFullYear()} Роман Верещагин</p>
				<nav aria-label='Ссылки'>
					<a href='https://github.com/Nothingvrs' target='_blank' rel='noreferrer'>
						GitHub
					</a>
					<a href='https://t.me/nothingvrs' target='_blank' rel='noreferrer'>
						Telegram
					</a>
					<a
						href='https://kirov.hh.ru/resume/72adc64cff058d6fef0039ed1f4e397635446d?hhtmFrom=profile'
						target='_blank'
						rel='noreferrer'
					>
						HH
					</a>
				</nav>
			</div>
		</footer>
	)
}
