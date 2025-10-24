"use client"

import type React from "react"

import { useState } from "react"
import { Phone } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Liên Hệ Với Chúng Tôi</h2>
          <p className="text-lg text-muted-foreground">
            Có câu hỏi? Hãy gửi cho chúng tôi một tin nhắn hoặc gọi trực tiếp
          </p>
        </div>

        <div className="bg-primary/10 border border-primary rounded-lg p-6 mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Phone className="text-primary" size={24} />
            <div>
              <p className="text-sm text-muted-foreground">Gọi cho chúng tôi ngay:</p>
              <a href="tel:0964873431" className="text-2xl font-bold text-primary hover:opacity-80 transition">
                0964873431
              </a>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-card rounded-lg shadow-lg p-8 space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-card-foreground mb-2">
              Tên Của Bạn
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
              placeholder="Nhập tên của bạn"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-card-foreground mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
              placeholder="Nhập email của bạn"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-card-foreground mb-2">
              Tin Nhắn
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground resize-none"
              placeholder="Nhập tin nhắn của bạn"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition"
          >
            Gửi Tin Nhắn
          </button>
        </form>
      </div>
    </section>
  )
}
