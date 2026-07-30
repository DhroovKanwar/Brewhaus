import { useState } from 'react';
import { FaCalendarCheck, FaUsers, FaClock, FaCheckCircle } from 'react-icons/fa';
import { usePageMeta } from '../hooks/usePageMeta';
import { reservationService } from '../services/reservationService';
import { useToast } from '../context';
import { validateReservationForm } from '../utils/validators';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';

const initialForm = { name: '', email: '', phone: '', date: '', time: '', guests: '2', notes: '' };
const TIME_SLOTS = ['08:00', '09:00', '10:00', '12:00', '13:00', '15:00', '17:00', '18:30', '20:00'];

export default function Reservation() {
  usePageMeta('Reservation', 'Book a table at Brewhaus & Co. — pick a date, time, and party size.');

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  const { showToast } = useToast();

  const handleChange = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateReservationForm(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setIsSubmitting(true);
    try {
      const res = await reservationService.create(form);
      setConfirmation(res);
      showToast(res.message);
      setForm(initialForm);
    } catch (err) {
      showToast(err.message || 'Could not complete your reservation right now.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const todayISO = new Date().toISOString().split('T')[0];

  return (
    <>
      <PageHeader
        eyebrow="Book a Table"
        title="Reserve Your Spot"
        description="Weekend mornings fill up fast — reserve ahead and we'll have your table ready when you arrive."
        breadcrumbItems={[{ label: 'Reservation' }]}
      />

      <section className="container-cafe py-16">
        <div className="mx-auto max-w-2xl">
          {confirmation ? (
            <div className="card-surface flex flex-col items-center gap-4 p-10 text-center">
              <FaCheckCircle className="text-4xl text-emerald-500" />
              <h2 className="font-display text-2xl font-semibold">Reservation Confirmed</h2>
              <p className="text-espresso-400">{confirmation.message}</p>
              <p className="font-mono text-xs uppercase tracking-wide text-caramel">
                Confirmation ID: {confirmation.confirmationId}
              </p>
              <Button variant="secondary" onClick={() => setConfirmation(null)} className="mt-4">
                Book Another Table
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="card-surface flex flex-col gap-5 p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-espresso-700">Full Name</label>
                  <input id="name" value={form.name} onChange={handleChange('name')} className="input-field" placeholder="Jane Doe" />
                  {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-espresso-700">Email Address</label>
                  <input id="email" type="email" value={form.email} onChange={handleChange('email')} className="input-field" placeholder="jane@example.com" />
                  {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-espresso-700">Phone Number</label>
                <input id="phone" value={form.phone} onChange={handleChange('phone')} className="input-field" placeholder="+1 (555) 000-0000" />
                {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div>
                  <label htmlFor="date" className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-espresso-700">
                    <FaCalendarCheck size={12} className="text-caramel" /> Date
                  </label>
                  <input id="date" type="date" min={todayISO} value={form.date} onChange={handleChange('date')} className="input-field" />
                  {errors.date && <p className="mt-1 text-xs text-red-600">{errors.date}</p>}
                </div>
                <div>
                  <label htmlFor="time" className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-espresso-700">
                    <FaClock size={12} className="text-caramel" /> Time
                  </label>
                  <select id="time" value={form.time} onChange={handleChange('time')} className="input-field">
                    <option value="">Select</option>
                    {TIME_SLOTS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  {errors.time && <p className="mt-1 text-xs text-red-600">{errors.time}</p>}
                </div>
                <div>
                  <label htmlFor="guests" className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-espresso-700">
                    <FaUsers size={12} className="text-caramel" /> Guests
                  </label>
                  <select id="guests" value={form.guests} onChange={handleChange('guests')} className="input-field">
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="notes" className="mb-1.5 block text-sm font-medium text-espresso-700">
                  Special Requests <span className="font-normal text-espresso-300">(optional)</span>
                </label>
                <textarea
                  id="notes"
                  rows={3}
                  value={form.notes}
                  onChange={handleChange('notes')}
                  className="input-field resize-none"
                  placeholder="Window seat, dietary notes, celebration details\u2026"
                />
              </div>

              <Button type="submit" isLoading={isSubmitting} icon={FaCalendarCheck} className="self-start">
                Confirm Reservation
              </Button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
