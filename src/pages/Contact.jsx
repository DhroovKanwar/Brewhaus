import { useState } from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaPaperPlane } from 'react-icons/fa';
import { usePageMeta } from '../hooks/usePageMeta';
import { contactService } from '../services/contactService';
import { useToast } from '../context';
import { validateContactForm } from '../utils/validators';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import { SITE } from '../constants/site';

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  usePageMeta('Contact', 'Get in touch with Brewhaus & Co. — questions, feedback, or private event inquiries.');

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast } = useToast();

  const handleChange = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateContactForm(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setIsSubmitting(true);
    try {
      const res = await contactService.sendMessage(form);
      showToast(res.message);
      setForm(initialForm);
    } catch (err) {
      showToast(err.message || 'Could not send your message right now.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="We'd Love to Hear From You"
        description="Questions, feedback, or private event inquiries — send us a note and we'll reply within a business day."
        breadcrumbItems={[{ label: 'Contact' }]}
      />

      <section className="container-cafe grid grid-cols-1 gap-12 py-16 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="space-y-5">
            {[
              { icon: FaMapMarkerAlt, label: 'Visit Us', value: SITE.address },
              { icon: FaPhoneAlt, label: 'Call Us', value: SITE.phone },
              { icon: FaEnvelope, label: 'Email Us', value: SITE.email },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="card-surface flex items-start gap-4 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold-dark">
                  <Icon size={15} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-espresso-800">{label}</p>
                  <p className="text-sm text-espresso-400">{value}</p>
                </div>
              </div>
            ))}
            <div className="card-surface flex items-start gap-4 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold-dark">
                <FaClock size={15} />
              </span>
              <div>
                <p className="text-sm font-semibold text-espresso-800">Hours</p>
                {SITE.hours.map((h) => (
                  <p key={h.day} className="text-sm text-espresso-400">
                    {h.day}: {h.time}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-3xl border border-espresso-700/10">
            <iframe
              title="Brewhaus location map"
              src="https://maps.google.com/maps?q=downtown%20coffee%20shop&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="h-64 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="card-surface lg:col-span-3 flex flex-col gap-5 p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-espresso-700">
                Full Name
              </label>
              <input id="name" value={form.name} onChange={handleChange('name')} className="input-field" placeholder="Jane Doe" />
              {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-espresso-700">
                Email Address
              </label>
              <input id="email" type="email" value={form.email} onChange={handleChange('email')} className="input-field" placeholder="jane@example.com" />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>
          </div>
          <div>
            <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-espresso-700">
              Subject
            </label>
            <input id="subject" value={form.subject} onChange={handleChange('subject')} className="input-field" placeholder="What's this about?" />
          </div>
          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-espresso-700">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              value={form.message}
              onChange={handleChange('message')}
              className="input-field resize-none"
              placeholder="Tell us what's on your mind\u2026"
            />
            {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
          </div>
          <Button type="submit" isLoading={isSubmitting} icon={FaPaperPlane} className="self-start">
            Send Message
          </Button>
        </form>
      </section>
    </>
  );
}
