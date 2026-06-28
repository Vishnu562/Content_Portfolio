import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { Linkedin, Instagram, Youtube } from '../components/SocialIcons';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email is invalid';
    }
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1200);
  };

  const contactInfo = [
    {
      label: 'Email',
      value: 'atulwaghmare239@gmail.com',
      href: 'mailto:atulwaghmare239@gmail.com',
      icon: Mail
    },
    {
      label: 'Phone',
      value: '+91 9579134933',
      href: 'tel:+919579134933',
      icon: Phone
    },
    {
      label: 'Location',
      value: 'Pune, Maharashtra, India',
      href: 'https://maps.google.com/?q=Pune,Maharashtra,India',
      icon: MapPin
    }
  ];

  const socials = [
    { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/atul-waghmare-6647351a0?utm_source=share_via&utm_content=profile&utm_medium=member_ios', color: 'hover:text-[#0077B5]' },
    { name: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/who.atul?igsh=MXV2a2FjNm5rZWcwZA%3D%3D&utm_source=qr', color: 'hover:text-[#E1306C]' },
    { name: 'YouTube', icon: Youtube, href: 'https://youtube.com/playlist?list=PLS6rOjmQNxpecyrul1-AYxoznXDLwosm8&si=tDdUc93CaZgdO4Lt', color: 'hover:text-[#FF0000]' }
  ];

  return (
    <section
      id="contact"
      className="relative py-24 px-6 sm:px-8 bg-[#0B1120] overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono tracking-[0.3em] text-[#38BDF8] uppercase block mb-3 font-semibold">
            Inquiries
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white">
            Let's Connect
          </h2>
          <div className="h-[3px] bg-gradient-to-r from-[#2563EB] to-[#38BDF8] mx-auto mt-4 rounded-full w-[80px]" />
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mt-5 font-light">
            Have a project in mind, need scripts written, or want to discuss anchor roles? Drop a message below or contact me directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Side: Contact Information */}
          <div className="lg:col-span-5 flex flex-col justify-between text-left">
            <div>
              <h3 className="text-2xl font-bold font-display text-white mb-6">
                Contact Information
              </h3>
              
              <div className="space-y-6">
                {contactInfo.map((info, idx) => {
                  const Icon = info.icon;
                  return (
                    <a
                      key={idx}
                      href={info.href}
                      target={info.label === 'Location' ? '_blank' : undefined}
                      rel={info.label === 'Location' ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-4 group p-4 rounded-xl border border-white/5 bg-slate-950/20 hover:border-[#38BDF8]/20 transition-all duration-300"
                    >
                      <div className="p-3 rounded-lg bg-blue-500/10 text-[#38BDF8] group-hover:scale-110 transition-transform">
                        <Icon size={20} />
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 font-medium block uppercase tracking-wider">
                          {info.label}
                        </span>
                        <span className="text-sm font-semibold text-[#CBD5E1] group-hover:text-white transition-colors">
                          {info.value}
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-12 lg:mt-0">
              <h4 className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] mb-4 font-bold">
                Follow My Work
              </h4>
              <div className="flex gap-4">
                {socials.map((social, idx) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={idx}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-12 h-12 rounded-xl border border-white/5 bg-slate-950/20 flex items-center justify-center text-[#CBD5E1] ${social.color} hover:border-[#38BDF8]/30 hover:scale-110 transition-all duration-300`}
                      aria-label={`Visit Atul's ${social.name}`}
                    >
                      <Icon size={20} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Side: Professional Contact Form */}
          <div className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-2xl border border-white/5 relative">
            <h3 className="text-2xl font-bold font-display text-white text-left mb-6">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="text-xs font-semibold text-slate-400 block mb-2 uppercase tracking-wide">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-900/60 border ${
                      errors.name ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-[#38BDF8]'
                    } text-white focus:outline-none transition-colors text-sm`}
                    placeholder="Enter your name"
                  />
                  {errors.name && (
                    <span className="text-xs text-red-400 mt-1 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.name}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="text-xs font-semibold text-slate-400 block mb-2 uppercase tracking-wide">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-900/60 border ${
                      errors.email ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-[#38BDF8]'
                    } text-white focus:outline-none transition-colors text-sm`}
                    placeholder="Enter your email"
                  />
                  {errors.email && (
                    <span className="text-xs text-red-400 mt-1 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="text-xs font-semibold text-slate-400 block mb-2 uppercase tracking-wide">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-xl bg-slate-900/60 border ${
                    errors.subject ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-[#38BDF8]'
                  } text-white focus:outline-none transition-colors text-sm`}
                  placeholder="Enter message subject"
                />
                {errors.subject && (
                  <span className="text-xs text-red-400 mt-1 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.subject}
                  </span>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="text-xs font-semibold text-slate-400 block mb-2 uppercase tracking-wide">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={5}
                  className={`w-full px-4 py-3 rounded-xl bg-slate-900/60 border ${
                    errors.message ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-[#38BDF8]'
                  } text-white focus:outline-none transition-colors text-sm resize-none`}
                  placeholder="Tell me about your project..."
                />
                {errors.message && (
                  <span className="text-xs text-red-400 mt-1 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.message}
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#38BDF8] hover:from-[#2563EB] hover:to-sky-500 text-white font-bold text-sm shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 transition-all duration-300 hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={15} />
                  </>
                )}
              </button>
            </form>

            {/* Success Banner */}
            <AnimatePresence>
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute inset-0 bg-[#0B1120] rounded-2xl border border-[#10B981] flex flex-col items-center justify-center p-8 z-20 text-center"
                >
                  <div className="p-3.5 rounded-full bg-[#10B981]/15 text-[#10B981] mb-4 animate-bounce">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="text-2xl font-bold font-display text-white mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-slate-400 text-sm max-w-xs font-light leading-relaxed">
                    Thank you for reaching out. I'll review your inquiry and get back to you shortly.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
