import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CHAPTER_INFO } from '../data/events';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const Footer = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return undefined;
    const ctx = canvas.getContext('2d');

    let particles = [];
    let animationId;
    const mouse = { x: null, y: null, radius: 140 };

    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 1.8 + 0.8;
        this.baseX = x;
        this.baseY = y;
        this.density = Math.random() * 24 + 1;
      }

      draw() {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
      }

      update() {
        if (mouse.x !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < mouse.radius && distance > 0) {
            const force = (mouse.radius - distance) / mouse.radius;
            this.x -= (dx / distance) * force * this.density;
            this.y -= (dy / distance) * force * this.density;
            return;
          }
        }
        this.x -= (this.x - this.baseX) / 10;
        this.y -= (this.y - this.baseY) / 10;
      }
    }

    const initParticles = () => {
      particles = [];
      const count = Math.min(70, Math.floor((canvas.width * canvas.height) / 12000));
      for (let i = 0; i < count; i += 1) {
        particles.push(new Particle(Math.random() * canvas.width, Math.random() * canvas.height));
      }
    };

    const initCanvas = () => {
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
      initParticles();
    };

    const connect = () => {
      for (let a = 0; a < particles.length; a += 1) {
        for (let b = a + 1; b < particles.length; b += 1) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const distance = dx * dx + dy * dy;
          if (distance < 16000) {
            const alpha = Math.max(0, 0.25 - distance / 64000);
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i += 1) {
        particles[i].draw();
        particles[i].update();
      }
      connect();
      animationId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('resize', initCanvas);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    initCanvas();
    animate();

    return () => {
      window.removeEventListener('resize', initCanvas);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationId);
    };
  }, [prefersReducedMotion]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer
      ref={containerRef}
      className="relative w-full overflow-hidden bg-transparent pt-20 pb-10 mt-12 border-t border-white/10"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-auto"
      />

      <div className="container mx-auto px-6 max-w-7xl relative z-10 pointer-events-none">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-14">
          <div className="col-span-1 md:col-span-2 pointer-events-auto">
            <Link to="/" className="inline-flex items-center gap-3 mb-5">
              <img
                src="/logo.png"
                alt="Shivalik College ACM Logo"
                className="h-12 w-auto object-contain"
              />
              <div className="flex flex-col justify-center text-left">
                <span className="text-xl font-heading font-black tracking-widest text-white leading-none">
                  ACM
                </span>
                <span className="text-[11px] font-mono font-bold tracking-[0.2em] text-secondary leading-none mt-1 uppercase">
                  Shivalik
                </span>
              </div>
            </Link>
            <p className="text-muted text-sm max-w-md leading-relaxed mb-3">
              {CHAPTER_INFO.name}. Established {CHAPTER_INFO.establishedLabel} — empowering students through technical learning, hackathons, research and collaboration.
            </p>
            <p className="text-xs font-mono text-secondary/90">
              {CHAPTER_INFO.location}
            </p>
          </div>

          <div className="pointer-events-auto">
            <h4 className="font-bold mb-5 font-heading tracking-wider text-sm text-white">
              NAVIGATION
            </h4>
            <ul className="space-y-3 text-sm text-muted">
              <li>
                <Link to="/#about" className="hover:text-secondary transition-colors">
                  About ACM
                </Link>
              </li>
              <li>
                <Link to="/#our-journey" className="hover:text-secondary transition-colors">
                  Our Journey
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-secondary transition-colors">
                  Events &amp; Activities
                </Link>
              </li>
              <li>
                <Link to="/#achievements" className="hover:text-secondary transition-colors">
                  Student Achievements
                </Link>
              </li>
            </ul>
          </div>

          <div className="pointer-events-auto">
            <h4 className="font-bold mb-5 font-heading tracking-wider text-sm text-white">
              CHAPTER &amp; UPDATES
            </h4>
            <ul className="space-y-3 text-sm text-muted mb-6">
              <li>
                <Link to="/our-team" className="hover:text-secondary transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link to="/#gallery" className="hover:text-secondary transition-colors">
                  Moments That Matter
                </Link>
              </li>
              <li>
                <Link to="/#contact" className="hover:text-secondary transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>

            <p className="text-muted text-xs mb-2">Stay informed on chapter updates</p>
            {subscribed ? (
              <p className="text-xs text-secondary font-medium py-2">
                Thank you — update preference noted!
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Email address"
                  className="bg-white/5 border border-white/15 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-primary w-full"
                />
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary/85 px-4 py-2 rounded-lg text-xs font-bold text-white transition-colors cursor-pointer shrink-0"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-7 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-muted">
          <p>&copy; {new Date().getFullYear()} {CHAPTER_INFO.name}. All rights reserved.</p>
          <p className="font-mono text-white/60">
            Established {CHAPTER_INFO.establishedLabel}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
