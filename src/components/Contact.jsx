import './Contact.css'
import { useState, useEffect } from 'react'
import emailjs from '@emailjs/browser'

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    // Initialize EmailJS with your public key
    emailjs.init('6BXQMyc53UAxJ7OVr')
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
      to_email: 'shahed.33cse@gmail.com'
    }

    emailjs.send('service_x32a52m', 'template_vbcreqc', templateParams)
      .then(() => {
        setSubmitted(true)
        setFormData({ name: '', email: '', message: '' })
        setTimeout(() => setSubmitted(false), 3000)
      })
      .catch(err => {
        setError('Failed to send message. Please try again.')
        console.error('EmailJS error:', err)
      })
  }

  return (
    <section id="contact" className="contact">
      <div className="container contact-content">
        <h2>Get In Touch</h2>
        <p className="contact-intro">Have a project in mind? Let's work together!</p>

        <div className="contact-grid">
          <form onSubmit={handleSubmit} className="contact-form">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your message here..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
            <button type="submit" className="btn btn-primary">Send Message</button>
            {submitted && <p className="success">Message sent! I'll get back to you soon.</p>}
            {error && <p className="error">{error}</p>}
          </form>

          <div className="contact-info">
            <div className="info-item">
              <h3>Email</h3>
              <a href="mailto:shahed.33cse@gmail.com">shahed.33cse@gmail.com</a>
            </div>
            <div className="info-item">
              <h3>LinkedIn</h3>
              <a href="https://www.linkedin.com/in/shahed-chowdhury-801b5011b/" target="_blank" rel="noopener noreferrer">Shahed Chowdhury</a>
            </div>
            <div className="info-item">
              <h3>GitHub</h3>
              <a href="https://github.com/shahed92" target="_blank" rel="noopener noreferrer">shahed</a>
            </div>
            <div className="info-item">
              <h3>Twitter</h3>
              <a href="https://x.com/AmiShahed" target="_blank" rel="noopener noreferrer">@AmiShahed</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
