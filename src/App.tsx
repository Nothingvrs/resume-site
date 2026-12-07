import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Contacts from './components/Contacts'
import Footer from './components/Footer'

export default function App() {
	return (
		<>
			<a href='#main' className='skip-link'>
				Перейти к содержимому
			</a>
			<Header />
			<main id='main'>
				<Hero />
				<Projects />
				<About />
				<Skills />
				<Experience />
				<Contacts />
			</main>
			<Footer />
		</>
	)
}
