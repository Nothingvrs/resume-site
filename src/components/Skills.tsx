import styles from './Skills.module.css'

const groups = [
	{
		title: 'Языки',
		items: [
			{ name: 'HTML / CSS', level: 'владею' },
			{ name: 'JavaScript', level: 'владею' },
			{ name: 'TypeScript', level: 'использую' },
		],
	},
	{
		title: 'Фронтенд',
		items: [
			{ name: 'React', level: 'владею' },
			{ name: 'Redux / RTK', level: 'использую' },
			{ name: 'React Router', level: 'использую' },
			{ name: 'Vite', level: 'использую' },
			{ name: 'CSS Modules / Tailwind', level: 'использую' },
		],
	},
	{
		title: 'Инструменты',
		items: [
			{ name: 'Git / GitHub', level: 'владею' },
			{ name: 'Jest', level: 'использую' },
			{ name: 'Webpack / Gulp', level: 'знаком' },
			{ name: 'Node.js', level: 'использую' },
		],
	},
	{
		title: 'Практики',
		items: [
			{ name: 'Адаптив', level: 'владею' },
			{ name: 'Доступность (a11y)', level: 'использую' },
			{ name: 'Тесты', level: 'использую' },
			{ name: 'REST API', level: 'использую' },
		],
	},
]

export default function Skills() {
	return (
		<section className='section' id='skills'>
			<div className='container'>
				<h2 className='section-title'>Навыки</h2>
				<p className='section-lead'>
					Без процентов — только то, чем реально пользуюсь. Маркировка: владею /
					использую / знаком.
				</p>
				<div className={styles.grid}>
					{groups.map((group) => (
						<div key={group.title} className={styles.group}>
							<h3>{group.title}</h3>
							<ul>
								{group.items.map((item) => (
									<li key={item.name}>
										<span>{item.name}</span>
										<em>{item.level}</em>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}
