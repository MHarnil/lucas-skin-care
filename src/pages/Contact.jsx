import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

const FAQS = [
  {
    q: 'How do I purchase products on Lucas Skin Care?',
    a: 'Simply open any product page and click "BUY ON AMAZON". You will be redirected directly to our official Amazon India product listing in a new tab to complete your order safely with Amazon delivery and buyer protection.',
  },
  {
    q: 'Are all products authentic Lucas Skin Care items?',
    a: 'Yes, 100%! Every link on this catalog directs straight to our verified Amazon merchant storefront (LUCAS SKIN CARE), ensuring genuine products and official warranty.',
  },
  {
    q: 'Do you offer bulk, wholesale, or corporate gifting orders?',
    a: 'Yes. For bulk wholesale inquiries or corporate gifting of our Kasturi Paste Attars and Skincare hampers, please reach out via the contact form on this page.',
  },
  {
    q: 'How do deliveries and returns work?',
    a: 'All shipping, deliveries, cash on delivery (COD), and return/refund requests are handled directly by Amazon India under their standard customer-friendly fulfillment policies.',
  },
];

export default function Contact() {
  useSEO({
    title: 'Contact Us',
    description:
      'Get in touch with Lucas Skin Care for product inquiries, customer support, or bulk orders.',
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Product Recommendation',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B76E79]">
          Get in Touch
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#292526] mt-2">
          Contact Us
        </h1>
        <p className="text-sm sm:text-base text-[#665E62] mt-3 leading-relaxed">
          Have a question about a beauty routine, want to suggest a product for our
          catalog, or interested in collaborating? We’d love to hear from you.
        </p>
      </div>

      {/* Main Contact Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Contact Details */}
        <div className="lg:col-span-5 space-y-5">
          {[
            {
              icon: Mail,
              title: 'Email Us',
              line1: 'care@lucasskincare.in',
              line2: 'We respond within 24 business hours.',
              href: 'mailto:care@lucasskincare.in',
            },
            {
              icon: Phone,
              title: 'Call or WhatsApp',
              line1: '+91 98765 43210',
              line2: 'Monday to Saturday, 10:00 AM – 6:30 PM IST',
              href: 'tel:+919876543210',
            },
            {
              icon: MapPin,
              title: 'Editorial Studio',
              line1: 'Suite 402, Rose Galleria, Bandra West',
              line2: 'Mumbai, Maharashtra 400050, India',
            },
            {
              icon: Clock,
              title: 'Curation Support Hours',
              line1: 'Mon – Sat: 10:00 AM – 6:30 PM',
              line2: 'Sunday: Closed',
            },
          ].map(({ icon: Icon, title, line1, line2, href }) => (
            <div
              key={title}
              className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#F3E5E0] shadow-2xs"
            >
              <div className="w-11 h-11 rounded-xl bg-[#FDF1F4] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-[#B76E79]" />
              </div>
              <div>
                <h2 className="font-serif text-base font-semibold text-[#292526]">
                  {title}
                </h2>
                {href ? (
                  <a
                    href={href}
                    className="text-sm font-medium text-[#B76E79] hover:text-[#9A535E] transition-colors block mt-0.5"
                  >
                    {line1}
                  </a>
                ) : (
                  <p className="text-sm font-medium text-[#292526] mt-0.5">{line1}</p>
                )}
                <p className="text-xs text-[#8F8489] mt-0.5">{line2}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#F3E5E0] p-6 sm:p-8 lg:p-10 shadow-sm">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9 text-emerald-600" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-[#292526]">
                Thank You, {formData.name}!
              </h2>
              <p className="text-sm text-[#665E62] max-w-md mx-auto">
                Your message has been received by our beauty curation team. We will reply to{' '}
                <strong className="text-[#292526]">{formData.email}</strong> shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    name: '',
                    email: '',
                    subject: 'Product Recommendation',
                    message: '',
                  });
                }}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#B76E79] hover:bg-[#9A535E] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#292526]">
                  Send Us a Message
                </h2>
                <p className="text-xs sm:text-sm text-[#665E62] mt-1">
                  For order tracking or returns, please contact Amazon or Flipkart directly via
                  your account.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#292526] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ananya Sharma"
                    className="w-full px-4 py-3 rounded-xl bg-[#FFF9F7] border border-[#F3E5E0] focus:border-[#B76E79] focus:bg-white focus:outline-none text-sm text-[#292526]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#292526] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="ananya@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#FFF9F7] border border-[#F3E5E0] focus:border-[#B76E79] focus:bg-white focus:outline-none text-sm text-[#292526]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#292526] mb-1.5"
                >
                  Topic
                </label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-[#FFF9F7] border border-[#F3E5E0] focus:border-[#B76E79] focus:bg-white focus:outline-none text-sm text-[#292526]"
                >
                  <option value="Product Recommendation">Product Recommendation</option>
                  <option value="Suggest a Product / Brand">Suggest a Product / Brand</option>
                  <option value="Report a Broken Link">Report a Broken Marketplace Link</option>
                  <option value="Brand Collaboration">Brand Collaboration</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#292526] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help..."
                  className="w-full px-4 py-3 rounded-xl bg-[#FFF9F7] border border-[#F3E5E0] focus:border-[#B76E79] focus:bg-white focus:outline-none text-sm text-[#292526] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#B76E79] hover:bg-[#9A535E] text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* FAQ Accordion */}
      <section className="max-w-3xl mx-auto pt-4">
        <div className="text-center mb-8">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B76E79]">
            Quick Answers
          </span>
          <h2 className="font-serif text-3xl font-bold text-[#292526] mt-1.5">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-[#F3E5E0] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left cursor-pointer hover:bg-[#FFF9F7] transition-colors"
                >
                  <span className="font-serif text-base font-semibold text-[#292526]">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#B76E79] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 text-sm text-[#665E62] leading-relaxed border-t border-[#F3E5E0]/70 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
