import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Services() {
  return (
    <>
      <Header />
      <main className="container" style={{ padding: '48px 0' }}>
        <h1>Tech Stack</h1>
        <ul>
          <li>Frontend: React + Vite</li>
          <li>Mobile: PWA-first responsive design</li>
          <li>Backend: (existing Flask) or API of choice</li>
        </ul>
      </main>
      <Footer />
    </>
  )
}



