'use client'

import type { Metadata } from 'next'
import { useState } from 'react'
import Container from '@/components/Container'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // For now, just show success message
    // Backend integration will be added later
    setIsSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      })
    }, 3000)
  }

  return (
    <div className="py-16 bg-slate-950">
      <Container>
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-100 mb-6">
            Get in Touch
          </h1>
          <p className="text-xl text-slate-300 mb-12">
            Have questions about Cloud, SRE, or DevOps? Want to collaborate? 
            Drop me a message and I&apos;ll get back to you soon.
          </p>

          {/* Contact Form */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-8">
            {isSubmitted ? (
              <div className="text-center py-8">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-2xl font-bold text-slate-100 mb-2">
                  Message Sent!
                </h3>
                <p className="text-slate-300">
                  Thanks for reaching out. I&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="space-y-6">
                  {/* Name Field */}
                  <div>
                    <label htmlFor="name" className="block text-slate-100 font-medium mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500 transition-colors"
                      placeholder="Your name"
                    />
                  </div>

                  {/* Email Field */}
                  <div>
                    <label htmlFor="email" className="block text-slate-100 font-medium mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500 transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  {/* Subject Field */}
                  <div>
                    <label htmlFor="subject" className="block text-slate-100 font-medium mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500 transition-colors"
                      placeholder="What's this about?"
                    />
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="message" className="block text-slate-100 font-medium mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                      placeholder="Your message..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Alternative Contact Methods */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href="https://youtube.com/@letscrackitwithkd"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900 border border-slate-800 rounded-lg p-6 text-center hover:border-indigo-500 transition-colors"
            >
              <div className="text-3xl mb-2">📺</div>
              <h3 className="text-lg font-semibold text-slate-100 mb-1">YouTube</h3>
              <p className="text-slate-400 text-sm">Watch tutorials</p>
            </a>
            <a
              href="https://www.linkedin.com/in/kalpesh-dalavi-devops-sre-aws-gcp-federated-architect-ai-30a1b419a"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900 border border-slate-800 rounded-lg p-6 text-center hover:border-indigo-500 transition-colors"
            >
              <div className="text-3xl mb-2">💼</div>
              <h3 className="text-lg font-semibold text-slate-100 mb-1">LinkedIn</h3>
              <p className="text-slate-400 text-sm">Connect professionally</p>
            </a>
            <a
              href="https://github.com/dalvikal"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900 border border-slate-800 rounded-lg p-6 text-center hover:border-indigo-500 transition-colors"
            >
              <div className="text-3xl mb-2">💻</div>
              <h3 className="text-lg font-semibold text-slate-100 mb-1">GitHub</h3>
              <p className="text-slate-400 text-sm">Check out code</p>
            </a>
          </div>
        </div>
      </Container>
    </div>
  )
}
