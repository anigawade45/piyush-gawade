import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

const PROJECT_TYPES = [
  'Architectural Visualization',
  'Interior Visualization',
  'Exterior Visualization',
  '3D Modeling',
  'Environment Design',
  'Studio Role / Retainer',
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
    return (
      <div className="py-12 text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-[#F5A039]/15 border border-[#F5A039]/40 flex items-center justify-center mx-auto text-[#F5A039]">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="font-display text-2xl font-bold text-[#F5EFE6]">Message Received</h3>
        <p className="text-sm text-[#9E9389] max-w-md mx-auto">
          Thank you, <span className="text-[#F1DBA0]">{formData.name || 'there'}</span>. Your{' '}
          <span className="text-[#EBA487]">{selectedType}</span> enquiry has been logged. Piyush
          will get back to you shortly.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFormData({ name: '', email: '', budget: '', message: '' });
          }}
          className="mt-4 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 font-mono text-xs text-[#F1DBA0] transition-colors cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block font-mono text-xs uppercase tracking-wider text-[#F1DBA0] mb-3">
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
                    ? 'bg-[#F5A039] text-[#0B0A09] border-[#F5A039] font-semibold'
                    : 'bg-[#1B1815] text-[#9E9389] border-white/10 hover:text-[#F5EFE6]'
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
          <label className="block font-mono text-xs text-[#9E9389] mb-1.5">Name *</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Your full name"
            className="w-full px-4 py-3 rounded-xl bg-[#0B0A09] border border-white/10 focus:border-[#F5A039] focus:outline-none text-sm text-[#F5EFE6] placeholder:text-[#9E9389]/50"
          />
        </div>
        <div>
          <label className="block font-mono text-xs text-[#9E9389] mb-1.5">Email *</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="you@studio.com"
            className="w-full px-4 py-3 rounded-xl bg-[#0B0A09] border border-white/10 focus:border-[#F5A039] focus:outline-none text-sm text-[#F5EFE6] placeholder:text-[#9E9389]/50"
          />
        </div>
      </div>

      <div>
        <label className="block font-mono text-xs text-[#9E9389] mb-1.5">
          Budget (Optional)
        </label>
        <input
          type="text"
          value={formData.budget}
          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
          placeholder="e.g., $1,000 – $3,000 / Project Retainer"
          className="w-full px-4 py-3 rounded-xl bg-[#0B0A09] border border-white/10 focus:border-[#F5A039] focus:outline-none text-sm text-[#F5EFE6] placeholder:text-[#9E9389]/50"
        />
      </div>

      <div>
        <label className="block font-mono text-xs text-[#9E9389] mb-1.5">Message *</label>
        <textarea
          rows={4}
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Tell me about your project, deliverables, and timeline..."
          className="w-full px-4 py-3 rounded-xl bg-[#0B0A09] border border-white/10 focus:border-[#F5A039] focus:outline-none text-sm text-[#F5EFE6] placeholder:text-[#9E9389]/50 resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#F5A039] to-[#DE6828] text-[#0B0A09] font-semibold text-sm hover:brightness-110 transition-all cursor-pointer"
      >
        Send Message
        <Send className="w-4 h-4" />
      </button>
    </form>
  );
}
