import { FaWhatsapp, FaInstagram, FaLinkedinIn } from 'react-icons/fa6';
import { FiMail, FiMapPin, FiArrowUpRight } from 'react-icons/fi';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

const SOCIAL_CHANNELS = [
  {
    label: 'WhatsApp',
    value: '+91 8080114305',
    href: 'https://wa.me/918080114305',
    icon: FaWhatsapp,
    accent: '#25D366',
  },
  {
    label: 'Instagram',
    value: 'Instagram Profile',
    href: 'https://www.instagram.com',
    icon: FaInstagram,
    accent: '#E1306C',
  },
  {
    label: 'LinkedIn',
    value: 'Piyush Gawade',
    href: 'https://www.linkedin.com/in/piyush-gawade-78164b266/',
    icon: FaLinkedinIn,
    accent: '#D6A45F',
  },
  {
    label: 'Email',
    value: 'gawadepiyush07@gmail.com',
    href: 'mailto:gawadepiyush07@gmail.com',
    icon: FiMail,
    accent: '#B9784D',
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative pt-16 sm:pt-24 lg:pt-28 pb-8 bg-[#0B0B0A] border-t border-[rgba(214,164,95,0.20)] overflow-x-clip"
    >
      {/* Subtle blueprint grid + warm ambient light */}
      <div className="absolute inset-0 viewport-grid opacity-55 pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[10%] top-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(214,164,95,0.08)_0%,transparent_70%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Column — Editorial CTA + Real Social Links */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.04em] text-[#F4F0E8] leading-[1.0]">
                Have a Vision?
                <span className="block mt-1 font-editorial italic font-medium gradient-text-gold tracking-[-0.02em]">
                  Let&apos;s Bring It to Life.
                </span>
              </h2>

              <p className="text-[#A5A096] text-sm sm:text-[15px] leading-[1.8] max-w-md">
                Open for architectural visualization, 3D modeling, environments, and creative
                studio collaborations.
              </p>
            </div>

            {/* Clean Editorial Social Rows with Real React Icons */}
            <div className="border-t border-[rgba(214,164,95,0.18)] divide-y divide-[rgba(214,164,95,0.14)]">
              {SOCIAL_CHANNELS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="group py-4 flex items-center justify-between gap-4 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className="w-10 h-10 rounded-full bg-[#141310] border border-[rgba(214,164,95,0.22)] flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:border-[#D6A45F]"
                        style={{ color: item.accent }}
                      >
                        <Icon className="w-[18px] h-[18px]" />
                      </span>
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A5A096]">
                          {item.label}
                        </div>
                        <div className="text-sm font-medium text-[#F4F0E8] group-hover:text-[#D6A45F] transition-colors">
                          {item.value}
                        </div>
                      </div>
                    </div>

                    <FiArrowUpRight className="w-4 h-4 text-[#A5A096] group-hover:text-[#D6A45F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                  </a>
                );
              })}

              <div className="py-4 flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-[#141310] border border-[rgba(214,164,95,0.22)] flex items-center justify-center text-[#D6A45F]">
                  <FiMapPin className="w-[18px] h-[18px]" />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A5A096]">
                    Location
                  </div>
                  <div className="text-sm font-medium text-[#F4F0E8]">
                    Pune, Maharashtra, India
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column — Clean Enquiry Form */}
          <div
            id="contact-form"
            className="studio-card lg:col-span-7 p-6 sm:p-9 rounded-2xl"
          >
            <ContactForm />
          </div>
        </div>

        <Footer />
      </div>
    </section>
  );
}
