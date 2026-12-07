import styles from './Contacts.module.css'

const contacts = [
	{ label: 'Email', value: 'b00M_vrs@mail.ru', href: 'mailto:b00M_vrs@mail.ru' },
	{ label: 'Telegram', value: '@nothingvrs', href: 'https://t.me/nothingvrs' },
	{ label: 'GitHub', value: 'Nothingvrs', href: 'https://github.com/Nothingvrs' },
	{
		label: 'HH',
		value: 'Резюме на hh.ru',
		href: 'https://kirov.hh.ru/resume/72adc64cff058d6fef0039ed1f4e397635446d?hhtmFrom=profile',
	},
]

export default function Contacts() {
	return (
		<section className='section' id='contacts'>
			<div className={`container ${styles.inner}`}>
				<h2 className='section-title'>Контакты</h2>
				<p className='section-lead'>
					Открыт к предложениям по фронтенд-разработке. Пишите — отвечу в течение дня.
				</p>

				<ul className={styles.list}>
					{contacts.map((contact) => (
						<li key={contact.label}>
							<span className={styles.label}>{contact.label}</span>
							<a href={contact.href} target={contact.href.startsWith('http') ? '_blank' : undefined} rel='noreferrer'>
								{contact.value}
							</a>
						</li>
					))}
				</ul>

				<div className={styles.actions}>
					<a href='mailto:b00M_vrs@mail.ru' className={styles.primary}>
						Написать на почту
					</a>
					<a
						href={`${import.meta.env.BASE_URL}resume.pdf`}
						className={styles.secondary}
						download
					>
						Скачать PDF-резюме
					</a>
				</div>
			</div>
		</section>
	)
}
