import Header from '../components/Header'
import Footer from '../components/Footer'
import { useState } from 'react'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`Thanks ${name}, we will reach out at ${email}.`)
  }
  return (
    <>
      <Header />
      <main className="container" style={{ padding: '48px 0' }}>
        <h1>Contact</h1>
        <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12, maxWidth: 520 }}>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" required />
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required />
          <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Tell us about your chama" rows={5} />
          <button className="cta" type="submit">Print Money</button>
        </form>
      </main>
      <Footer />
    </>
  )
}



