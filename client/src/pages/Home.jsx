import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Services from '../components/Services'
import Fleet from '../components/Fleet'
import Clients from '../components/Clients'
import Commitment from '../components/Commitment'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <Fleet />
      <Clients />
      <Commitment />
      <Contact />
      <Footer />
    </div>
  )
}
