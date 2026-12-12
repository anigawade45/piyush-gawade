import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-[#0E0C0A] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#EBA487]">
              Section 08 // Let&apos;s Work Together
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5EFE6] leading-[1.08]">
              Have a vision?{' '}
              <span className="gradient-text-sunset">Let&apos;s bring it to life.</span>
            </h2>
            <p className="text-[#9E9389] text-sm sm:text-base leading-relaxed">
              Open for architectural visualization commissions, 3D modeling &amp; environment
              projects, and studio collaborations worldwide.
            </p>

            <div className="space-y-3.5 pt-2">
              <a
                href="mailto:gawadepiyush07@gmail.com"
                className="flex items-center gap-3.5 p-4 rounded-xl bg-[#13110F] border border-white/10 hover:border-[#F5A039]/50 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#DE6828]/15 flex items-center justify-center text-[#F5A039]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-[11px] text-[#9E9389] uppercase">Email</div>
                  <div className="text-sm font-medium text-[#F5EFE6] group-hover:text-[#F1DBA0]">
                    gawadepiyush07@gmail.com
                  </div>
                </div>
              </a>

              <a
                href="tel:+918080114305"
                className="flex items-center gap-3.5 p-4 rounded-xl bg-[#13110F] border border-white/10 hover:border-[#F5A039]/50 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#EBA487]/15 flex items-center justify-center text-[#EBA487]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-[11px] text-[#9E9389] uppercase">Phone</div>
                  <div className="text-sm font-medium text-[#F5EFE6] group-hover:text-[#F1DBA0]">
                    +91 8080114305
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-3.5 p-4 rounded-xl bg-[#13110F] border border-white/10">
                <div className="w-10 h-10 rounded-lg bg-[#F1DBA0]/10 flex items-center justify-center text-[#F1DBA0]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-[11px] text-[#9E9389] uppercase">Location</div>
                  <div className="text-sm font-medium text-[#F5EFE6]">Maharashtra, India</div>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="https://www.linkedin.com/in/piyush-gawade-78164b266/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#13110F] border border-[#F1DBA0]/25 hover:border-[#F5A039] font-mono text-xs text-[#F1DBA0] hover:text-[#F5EFE6] transition-colors"
              >
                LinkedIn — Piyush Gawade
                <ArrowUpRight className="w-3.5 h-3.5 text-[#F5A039]" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#13110F] border border-white/10 sunset-border-glow">
            <ContactForm />
          </div>
        </div>

        <Footer />
      </div>
    </section>
  );
}
