import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiExternalLink, FiMapPin, FiSend, FiUser, FiFlag } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { CHAPTER_INFO } from '../data/events';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const ContactSection = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;
    setSent(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-24 md:py-32 relative overflow-hidden bg-transparent scroll-mt-24"
    >
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-secondary font-mono tracking-widest text-xs uppercase mb-3 block">
            Connect With Us
          </span>
          <h2 id="contact-heading" className="text-4xl md:text-5xl font-heading font-bold mb-4 text-white">
            Get in <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-muted max-w-xl mx-auto text-base">
            Have questions about chapter events, collaborations or student initiatives at Shivalik College of Engineering? Reach out below.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column: Verified Chapter Information & Campus Card */}
          <div className="w-full lg:w-5/12 flex flex-col gap-6">
            <div className="glass-card p-7 md:p-8 border border-white/15 flex-grow flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-heading font-bold text-white mb-6">
                  Chapter Directory
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-secondary shrink-0">
                      <FiMapPin className="text-lg" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-muted mb-1">
                        Campus Location
                      </p>
                      <p className="font-medium text-white/95 text-sm md:text-base">
                        {CHAPTER_INFO.institution}
                        <br />
                        {CHAPTER_INFO.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary shrink-0">
                      <FiFlag className="text-lg" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-muted mb-1">
                        Official Chapter
                      </p>
                      <p className="font-medium text-white/95 text-sm md:text-base">
                        {CHAPTER_INFO.name}
                      </p>
                      <p className="text-xs text-secondary mt-0.5">
                        Established {CHAPTER_INFO.establishedLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-secondary shrink-0">
                      <FiUser className="text-lg" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-muted mb-1">
                        Chapter Coordination
                      </p>
                      <p className="font-medium text-white/95 text-sm">
                        Er. Kshitij Jain — ACM Faculty Coordinator
                      </p>
                      <Link
                        to="/our-team"
                        className="text-xs text-secondary hover:text-white transition-colors inline-block mt-1"
                      >
                        View all Faculty &amp; Student Coordinators &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Shivalik+College+of+Engineering+Dehradun"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl glass border border-white/15 hover:border-secondary/50 flex items-center justify-between text-sm font-medium text-white transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <FiMapPin className="text-secondary" />
                    Open Campus Location in Maps
                  </span>
                  <FiExternalLink className="text-muted" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div className="w-full lg:w-7/12">
            <div className="glass-card p-7 md:p-10 border border-white/15 h-full">
              {sent ? (
                <div className="h-full min-h-[340px] flex flex-col items-center justify-center text-center">
                  <div className="w-14 h-14 rounded-full bg-secondary/15 border border-secondary/35 flex items-center justify-center text-secondary text-2xl mb-4">
                    <FiCheckCircle />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-white mb-2">
                    Message Received
                  </h3>
                  <p className="text-sm text-muted max-w-md mb-6">
                    Thank you for reaching out, {formState.name}. Your inquiry has been noted in your browser session. For immediate campus assistance, please reach out directly to our ACM coordinators at Shivalik College of Engineering.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormState({ name: '', email: '', subject: '', message: '' });
                      setSent(false);
                    }}
                    className="px-6 py-2.5 rounded-full glass border border-white/15 text-xs font-semibold text-white hover:border-secondary cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-name" className="text-xs font-medium text-muted ml-1">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full bg-background/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary transition-colors"
                        placeholder="Full name"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-email" className="text-xs font-medium text-muted ml-1">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full bg-background/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary transition-colors"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-subject" className="text-xs font-medium text-muted ml-1">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      className="w-full bg-background/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary transition-colors"
                      placeholder="Event collaboration, membership or query"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-message" className="text-xs font-medium text-muted ml-1">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows="4"
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full bg-background/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary transition-colors resize-none"
                      placeholder="Write your message..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-premium py-3.5 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    <span>Send Message</span>
                    <FiSend />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
