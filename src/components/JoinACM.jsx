import { useState } from 'react';
import { FiCheckCircle, FiSend } from 'react-icons/fi';

const BENEFITS = [
  'Collaborate in campus hackathons and coding sprints',
  'Learn through focused technical workshops and seminars',
  'Connect with faculty mentors and student coordinators',
  'Engage with computing research and project initiatives',
  'Contribute across Technical, Research, Design, Content & Innovation',
];

const JoinACM = () => {
  const [formData, setFormData] = useState({ name: '', email: '', domain: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.domain) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', domain: '' });
    setSubmitted(false);
  };

  return (
    <section id="join" aria-labelledby="join-acm-heading" className="py-24 md:py-32 relative overflow-hidden scroll-mt-24">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="glass-card p-1 relative overflow-hidden rounded-3xl border border-white/15">
          <div className="bg-[#060913]/95 backdrop-blur-2xl rounded-[22px] p-7 md:p-14 flex flex-col lg:flex-row gap-12 relative z-10">
            <div className="lg:w-1/2">
              <span className="text-secondary font-mono tracking-widest text-xs uppercase mb-3 block">
                Chapter Membership
              </span>
              <h2 id="join-acm-heading" className="text-3xl md:text-5xl font-heading font-bold mb-5 text-white">
                Become a <span className="text-gradient">Member</span>
              </h2>
              <p className="text-muted mb-7 text-base md:text-lg leading-relaxed">
                Join the ACM Student Chapter at Shivalik College of Engineering and collaborate with fellow students exploring computing and technology.
              </p>

              <ul className="space-y-3.5">
                {BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm md:text-base text-white/90">
                    <FiCheckCircle className="text-secondary mt-1 shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:w-1/2">
              {submitted ? (
                <div className="h-full min-h-[320px] flex flex-col items-center justify-center text-center bg-white/[0.04] p-8 rounded-2xl border border-secondary/35">
                  <div className="w-14 h-14 rounded-full bg-secondary/15 border border-secondary/35 flex items-center justify-center text-secondary text-2xl mb-4">
                    <FiCheckCircle />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-white mb-2">
                    Interest Recorded
                  </h3>
                  <p className="text-sm text-muted max-w-sm mb-6">
                    Thank you, {formData.name}. Please connect with our student coordinators on campus at Shivalik College of Engineering to complete your ACM chapter onboarding in the {formData.domain} domain.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 rounded-full glass border border-white/15 text-xs font-semibold text-white hover:border-secondary cursor-pointer"
                  >
                    Submit Another Response
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-4 bg-white/[0.04] p-6 md:p-8 rounded-2xl border border-white/10"
                >
                  <h3 className="text-xl md:text-2xl font-bold mb-2 font-heading text-white">
                    Express Membership Interest
                  </h3>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="join-name" className="text-xs font-medium text-muted ml-1">
                      Full Name
                    </label>
                    <input
                      id="join-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-background/70 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-secondary transition-colors"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="join-email" className="text-xs font-medium text-muted ml-1">
                      College Email Address
                    </label>
                    <input
                      id="join-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-background/70 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-secondary transition-colors"
                      placeholder="you@example.edu"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="join-domain" className="text-xs font-medium text-muted ml-1">
                      Domain of Interest
                    </label>
                    <select
                      id="join-domain"
                      required
                      value={formData.domain}
                      onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                      className="bg-background/70 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-secondary transition-colors"
                    >
                      <option value="" disabled>
                        Select a domain
                      </option>
                      <option value="Technical">Technical</option>
                      <option value="Research">Research</option>
                      <option value="Design">Design</option>
                      <option value="Content">Content</option>
                      <option value="Innovation">Innovation</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="mt-3 w-full bg-gradient-premium py-3.5 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    <span>Submit Interest</span>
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

export default JoinACM;
