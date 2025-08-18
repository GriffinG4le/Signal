import { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Landing() {
  useEffect(() => {
    const onScroll = () => {
      document.querySelectorAll('.reveal').forEach(el => {
        const rect = (el as HTMLElement).getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.9) el.classList.add('visible')
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="container">
            <h1 className="reveal">Coordinate. Contribute. Compound.</h1>
            <p className="subtitle reveal">No‑BS app for Kenyan chamas to run funds like pros — transparent, automated, and fast.</p>
            <div className="cta-row reveal">
              <a href="/about" className="cta">Learn More</a>
              <a href="/contact" className="cta secondary">Print Money</a>
            </div>
          </div>
        </section>

        <section id="features" className="features">
          <div className="container">
            <div className="section-header reveal">
              <h2>Why SIGNAL</h2>
              <p>Built for member groups managing real money, not vanity dashboards.</p>
            </div>
            <div className="grid">
              <div className="feature-card reveal">
                <h3>Automation</h3>
                <p>Collections, reminders, and payouts that just work — no chasing, no spreadsheets.</p>
              </div>
              <div className="feature-card reveal">
                <h3>Transparency</h3>
                <p>Every shilling tracked. Real‑time ledgers, immutable receipts, role‑based access.</p>
              </div>
              <div className="feature-card reveal">
                <h3>Speed</h3>
                <p>STK push, bank rails, and bulk actions — optimized for low friction operations.</p>
              </div>
              <div className="feature-card reveal">
                <h3>Playbooks</h3>
                <p>Contribution cycles, investment splits, fines, and exits modeled as reusable flows.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="parallax-callout">
          <div className="container reveal">
            <h2>Minimal by design. Ruthless about outcomes.</h2>
            <p>Black. White. Chartreuse. Fewer clicks. More signal. Less noise.</p>
          </div>
        </section>

        <section className="cta-final">
          <div className="container reveal">
            <h2>Ready to run your chama like a fund?</h2>
            <p>Tell us a bit about your group and we’ll get you set up.</p>
            <div className="cta-row">
              <a href="/contact" className="cta">Print Money</a>
              <a href="/services" className="cta secondary">See the Stack</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}



