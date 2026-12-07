import styles from './Header.module.css'

const nav = [
	{ href: '#projects', label: 'Проекты' },
	{ href: '#about', label: 'Обо мне' },
	{ href: '#skills', label: 'Навыки' },
	{ href: '#experience', label: 'Опыт' },
	{ href: '#contacts', label: 'Контакты' },
]

export default function Header() {
	return (
		<header className={styles.header}>
			<div className={`container ${styles.inner}`}>
				<a href='#top' className={styles.logo}>
					Роман Верещагин
				</a>
				<nav className={styles.nav} aria-label='Основная навигация'>
					{nav.map((item) => (
						<a key={item.href} href={item.href}>
							{item.label}
						</a>
					))}
				</nav>
				<a href='#contacts' className={styles.cta}>
					Связаться
				</a>
			</div>
		</header>
	)
}
