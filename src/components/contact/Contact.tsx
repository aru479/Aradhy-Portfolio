import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, Copy, Check, Sparkles, MessageSquare, AlertCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/Icons';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { SectionHeading } from '../common/SectionHeading';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please provide your name';
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email address';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters long';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Build mailto link with prefilled subject and body
    const subject = encodeURIComponent(formData.subject || 'Portfolio Inquiry');
    const bodyLines = [];
    if (formData.name) bodyLines.push(`Name: ${formData.name}`);
    if (formData.email) bodyLines.push(`Email: ${formData.email}`);
    if (formData.message) bodyLines.push('', formData.message);
    const body = encodeURIComponent(bodyLines.join('\n'));
    const mailto = `mailto:${PERSONAL_INFO.socials.email}?subject=${subject}&body=${body}`;

    // Open default email client
    window.location.href = mailto;

    // Show UI feedback indicating the action
    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after a short delay (in case user returns)
    // Keep the values visible until the user chooses to start another message.
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.socials.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-stone-50/60 dark:bg-[#0E131F]/40 border-t border-stone-200/60 dark:border-stone-800/60 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="Initiate Contact"
          title="Let's Build Something Exceptional"
          subtitle="Open to conversations about internships, hackathon collaborations, and software or AI/ML projects."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto items-start">
          
          {/* Left Column: Direct Contact Info & Verified Profiles */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="bg-white dark:bg-stone-900 rounded-3xl p-6 sm:p-8 border border-stone-200/90 dark:border-stone-800/90 shadow-sm">
              <h3 className="text-xl font-bold text-stone-900 dark:text-white mb-2">
                Get in Touch Directly
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed mb-6">
                Whether you have an internship opportunity, want to talk about neural networks and systems, or team up for the next hackathon—I'd love to hear from you.
              </p>

              {/* Email Copy Card */}
              <div className="p-4 rounded-2xl bg-warm-50 dark:bg-stone-800/60 border border-stone-200/80 dark:border-stone-700/80 mb-6">
                <span className="text-[11px] font-mono uppercase tracking-wider text-stone-400 font-semibold block mb-1">
                  Primary Email
                </span>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PERSONAL_INFO.socials.email}`}
                    className="text-xs sm:text-sm font-mono font-bold text-stone-800 dark:text-stone-200 hover:text-cobalt-600 dark:hover:text-cobalt-400 transition-colors truncate"
                  >
                    {PERSONAL_INFO.socials.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-2 rounded-xl bg-white dark:bg-stone-700 hover:bg-stone-100 dark:hover:bg-stone-600 border border-stone-200 dark:border-stone-600 text-stone-700 dark:text-stone-200 transition-colors shrink-0"
                    title="Copy email to clipboard"
                    aria-label="Copy email"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                {copied && (
                  <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold mt-1 block">
                    ✓ Copied to clipboard!
                  </span>
                )}
              </div>

              {/* Social Channels */}
              <div className="space-y-3">
                <span className="text-[11px] font-mono uppercase tracking-wider text-stone-400 font-semibold block">
                  Verified Developer Profiles
                </span>

                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 hover:border-cobalt-400 dark:hover:border-cobalt-600 group transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-stone-100 dark:bg-stone-700 text-stone-800 dark:text-stone-200 group-hover:bg-black group-hover:text-white transition-colors">
                      <GithubIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-stone-900 dark:text-white block">
                        GitHub Profile
                      </span>
                      <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
                        @aru479
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-stone-400 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </a>

                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 hover:border-cobalt-400 dark:hover:border-cobalt-600 group transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-cobalt-50 dark:bg-cobalt-950/80 text-cobalt-600 dark:text-cobalt-400 group-hover:bg-cobalt-600 group-hover:text-white transition-colors">
                      <LinkedinIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-stone-900 dark:text-white block">
                        LinkedIn Network
                      </span>
                      <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
                        Aradhy Singhal
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-stone-400 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Working Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="bg-white dark:bg-stone-900 rounded-3xl p-6 sm:p-8 border border-stone-200/90 dark:border-stone-800/90 shadow-sm relative">
              <h3 className="text-xl font-bold text-stone-900 dark:text-white mb-1">
                Send a Message
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 mb-6">
                Submitting opens your default email app with a prefilled draft. You’ll send it from there.
              </p>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-3"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-sm">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-emerald-900 dark:text-emerald-200">
                    Your email client has been opened. Send the email to complete your message.
                  </h4>
                  <p className="text-xs text-emerald-700 dark:text-emerald-300 max-w-md mx-auto">
                    Your draft is ready in your email app. Review it and press Send to complete the message. This website does not send or store contact submissions.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4 px-4 py-2 rounded-xl text-xs font-bold bg-white dark:bg-stone-900 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 hover:bg-emerald-100 transition-colors"
                  >
                    Send Another Note
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        placeholder="e.g. Maya Lin"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-stone-50 dark:bg-stone-800/80 border ${
                          errors.name ? 'border-rose-500 focus:ring-rose-500' : 'border-stone-200 dark:border-stone-700 focus:border-cobalt-500 focus:ring-cobalt-500/20'
                        } text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:ring-2 transition-all`}
                      />
                      {errors.name && (
                        <span className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.name}
                        </span>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                        Your Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="name@domain.com"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-stone-50 dark:bg-stone-800/80 border ${
                          errors.email ? 'border-rose-500 focus:ring-rose-500' : 'border-stone-200 dark:border-stone-700 focus:border-cobalt-500 focus:ring-cobalt-500/20'
                        } text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:ring-2 transition-all`}
                      />
                      {errors.email && (
                        <span className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                      Subject
                    </label>
                    <input
                      id="subject"
                      type="text"
                      placeholder="Internship opportunity / Collaboration / Quick Question"
                      value={formData.subject}
                      onChange={e => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-stone-50 dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700 focus:border-cobalt-500 focus:ring-2 focus:ring-cobalt-500/20 text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none transition-all"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Write your note, inquiry, or challenge here..."
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-stone-50 dark:bg-stone-800/80 border ${
                        errors.message ? 'border-rose-500 focus:ring-rose-500' : 'border-stone-200 dark:border-stone-700 focus:border-cobalt-500 focus:ring-cobalt-500/20'
                      } text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:ring-2 transition-all`}
                    />
                    {errors.message && (
                      <span className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.message}
                      </span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-2xl text-xs sm:text-sm font-bold bg-cobalt-600 hover:bg-cobalt-700 active:bg-cobalt-800 text-white shadow-md hover:shadow-cobalt-glow transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Transmitting Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Contact;
