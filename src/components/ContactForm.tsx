import { createSignal } from 'solid-js';

export default function ContactForm() {
  const [formData, setFormData] = createSignal({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = createSignal<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    setStatus('sending');
    const { name, email, phone, message } = formData();
    const subject = encodeURIComponent(`Website Enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`);
    window.location.href = `mailto:jpdtechnicalservices@outlook.com?subject=${subject}&body=${body}`;
    setStatus('sent');
  };

  return (
    <form onSubmit={handleSubmit} class="space-y-5">
      <div class="grid sm:grid-cols-2 gap-5">
        <div>
          <label for="name" class="block text-sm font-medium text-brand-charcoal mb-1">Name</label>
          <input
            id="name"
            type="text"
            required
            value={formData().name}
            onInput={(e) => setFormData({ ...formData(), name: e.currentTarget.value })}
            class="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-colors text-sm"
            placeholder="Your name"
          />
        </div>
        <div>
          <label for="email" class="block text-sm font-medium text-brand-charcoal mb-1">Email</label>
          <input
            id="email"
            type="email"
            required
            value={formData().email}
            onInput={(e) => setFormData({ ...formData(), email: e.currentTarget.value })}
            class="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-colors text-sm"
            placeholder="your@email.com"
          />
        </div>
      </div>

      <div>
        <label for="phone" class="block text-sm font-medium text-brand-charcoal mb-1">Phone</label>
        <input
          id="phone"
          type="tel"
          value={formData().phone}
          onInput={(e) => setFormData({ ...formData(), phone: e.currentTarget.value })}
          class="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-colors text-sm"
          placeholder="07700 900000"
        />
      </div>

      <div>
        <label for="message" class="block text-sm font-medium text-brand-charcoal mb-1">Message</label>
        <textarea
          id="message"
          required
          rows={4}
          value={formData().message}
          onInput={(e) => setFormData({ ...formData(), message: e.currentTarget.value })}
          class="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 outline-none transition-colors text-sm resize-none"
          placeholder="Tell us about your drainage requirements..."
        />
      </div>

      <button
        type="submit"
        disabled={status() === 'sending'}
        class="btn-primary w-full py-3.5 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status() === 'sending' ? 'Opening Email...' : 'Send Message'}
      </button>

      {status() === 'sent' && (
        <div class="p-4 bg-green-50 border border-green-200 rounded-lg text-sm text-green-700">
          Your email client has been opened. Please send the message and we'll get back to you shortly.
        </div>
      )}
    </form>
  );
}
