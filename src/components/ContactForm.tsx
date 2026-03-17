'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-[#1f1f35] rounded-xl p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center">
          <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-white font-semibold text-xl mb-2">Message Sent!</h3>
        <p className="text-[#a0a0b0]">We'll get back to you soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-[#1f1f35] rounded-xl p-8 border border-white/5">
      <h3 className="text-white font-semibold text-xl mb-6">Send us a Message</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-[#a0a0b0] text-sm mb-2">Name</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 bg-[#1a1a2e] border border-white/10 rounded-lg text-white placeholder-[#a0a0b0] focus:outline-none focus:border-[#c9a959]"
            placeholder="Your name"
          />
        </div>

        <div>
          <label className="block text-[#a0a0b0] text-sm mb-2">Email</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-3 bg-[#1a1a2e] border border-white/10 rounded-lg text-white placeholder-[#a0a0b0] focus:outline-none focus:border-[#c9a959]"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label className="block text-[#a0a0b0] text-sm mb-2">Phone</label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-3 bg-[#1a1a2e] border border-white/10 rounded-lg text-white placeholder-[#a0a0b0] focus:outline-none focus:border-[#c9a959]"
            placeholder="+1 (555) 000-0000"
          />
        </div>

        <div>
          <label className="block text-[#a0a0b0] text-sm mb-2">Message</label>
          <textarea
            required
            rows={4}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full px-4 py-3 bg-[#1a1a2e] border border-white/10 rounded-lg text-white placeholder-[#a0a0b0] focus:outline-none focus:border-[#c9a959] resize-none"
            placeholder="How can we help you?"
          />
        </div>

        <button
          type="submit"
          className="w-full px-6 py-3 bg-gradient-to-r from-[#c9a959] to-[#d4b86a] text-[#1a1a2e] font-semibold rounded-lg hover:shadow-lg hover:shadow-[#c9a959]/20 transition-all duration-200"
        >
          Send Message
        </button>
      </div>
    </form>
  );
}
