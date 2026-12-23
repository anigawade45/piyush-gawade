import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

const PROJECT_TYPES = [
  'Architectural Visualization',
  '3D Modeling',
  'Product Visualization',
  '3D Environment Creation',
  'Lighting & Rendering',
];

export default function ContactForm() {
  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budget: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    const mailtoSubject = encodeURIComponent(`[Portfolio Enquiry] ${selectedType} — ${formData.name}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nProject Type: ${selectedType}\nBudget: ${formData.budget || 'Not specified'}\n\nMessage:\n${formData.message}`
    );

    return (
      <div className="py-12 text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-[#D6A45F]/15 border border-[rgba(214,164,95,0.40)] flex items-center justify-center mx-auto text-[#D6A45F]">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="font-display text-2xl font-bold text-[#F4F0E8]">
          Enquiry Prepared
        </h3>
        <p className="text-sm text-[#A5A096] max-w-md mx-auto">
          Your <span className="text-[#D6A45F]">{selectedType}</span> brief is validated and ready.
          Click below to send it directly via your email client to{' '}
          <span className="text-[#F4F0E8]">gawadepiyush07@gmail.com</span>.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={`mailto:gawadepiyush07@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#D6A45F] text-[#0B0B0A] font-semibold text-xs uppercase tracking-wider"
          >
            Open in Email App
            <Send className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setFormData({ name: '', email: '', budget: '', message: '' });
            }}
            className="px-5 py-2.5 rounded-full bg-[#1C1A16] border border-[rgba(214,164,95,0.20)] font-mono text-xs text-[#A5A096] hover:text-[#F4F0E8] transition-colors cursor-pointer"
          >
            Edit / New Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block font-mono text-xs uppercase tracking-wider text-[#D6A45F] mb-3">
          Project Type *
        </label>
        <div className="flex flex-wrap gap-2">
          {PROJECT_TYPES.map((type) => {
            const active = selectedType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={`px-3.5 py-2 rounded-lg font-mono text-xs border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#D6A45F] text-[#0B0B0A] border-[#D6A45F] font-semibold'
                    : 'bg-[#1C1A16] text-[#A5A096] border-[rgba(214,164,95,0.20)] hover:text-[#F4F0E8]'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-mono text-xs text-[#A5A096] mb-1.5">Name *</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Your full name"
            className="w-full px-4 py-3 rounded-xl bg-[#0B0B0A] border border-[rgba(214,164,95,0.20)] focus:border-[#D6A45F] focus:outline-none text-sm text-[#F4F0E8] placeholder:text-[#A5A096]/50"
          />
        </div>
        <div>
          <label className="block font-mono text-xs text-[#A5A096] mb-1.5">Email *</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="you@studio.com"
            className="w-full px-4 py-3 rounded-xl bg-[#0B0B0A] border border-[rgba(214,164,95,0.20)] focus:border-[#D6A45F] focus:outline-none text-sm text-[#F4F0E8] placeholder:text-[#A5A096]/50"
          />
        </div>
      </div>

      <div>
        <label className="block font-mono text-xs text-[#A5A096] mb-1.5">
          Budget Range (Optional)
        </label>
        <input
          type="text"
          value={formData.budget}
          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
          placeholder="e.g., $1,000 – $3,000 / Project Retainer"
          className="w-full px-4 py-3 rounded-xl bg-[#0B0B0A] border border-[rgba(214,164,95,0.20)] focus:border-[#D6A45F] focus:outline-none text-sm text-[#F4F0E8] placeholder:text-[#A5A096]/50"
        />
      </div>

      <div>
        <label className="block font-mono text-xs text-[#A5A096] mb-1.5">Message *</label>
        <textarea
          rows={4}
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Tell me about your project, deliverables, and timeline..."
          className="w-full px-4 py-3 rounded-xl bg-[#0B0B0A] border border-[rgba(214,164,95,0.20)] focus:border-[#D6A45F] focus:outline-none text-sm text-[#F4F0E8] placeholder:text-[#A5A096]/50 resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D6A45F] to-[#B9784D] text-[#0B0B0A] font-semibold text-xs sm:text-sm uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer"
      >
        Send Enquiry
        <Send className="w-4 h-4" />
      </button>
    </form>
  );
}
