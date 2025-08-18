import Header from '../components/Header'
import Footer from '../components/Footer'

export default function About() {
  return (
    <>
      <Header />
      <main className="container" style={{ padding: '48px 0' }}>
        <h1>About</h1>
        <p>Signal helps Kenyan chamas operate like funds: structured, auditable, and fast.</p>
      </main>
      <Footer />
    </>
  )
}



