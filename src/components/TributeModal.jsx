import { useState, useEffect, useRef } from 'react';
import { supabase } from '../lib/supabaseClient';

const TributeModal = ({ isOpen, onClose }) => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    relationship: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');
  const modalRef = useRef(null);

  // Reset form when opening
  useEffect(() => {
    if (isOpen) {
      setForm({ name: '', email: '', relationship: '', message: '' });
      setStatus('idle');
      setErrorMessage('');
    }
  }, [isOpen]);

  // Lock scroll + Escape key
  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape' && status !== 'submitting') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose, status]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');
    setErrorMessage('');

    const { error } = await supabase.from('tributes').insert([
      {
        name: form.name.trim(),
        email: form.email.trim() || null,
        relationship: form.relationship.trim() || null,
        message: form.message.trim(),
        status: 'pending',
      },
    ]);

    if (error) {
      setStatus('error');
      setErrorMessage(error.message || 'Something went wrong. Please try again.');
      return;
    }

    setStatus('success');
  };

  if (!isOpen) return null;

  const handleOverlay = (e) => {
    if (e.target === modalRef.current && status !== 'submitting') onClose();
  };

  return (
    <div
      ref={modalRef}
      onClick={handleOverlay}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tribute-modal-title"
    >
      <div className="w-full max-w-2xl max-h-[94vh] overflow-y-auto rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-gray-200 px-6 py-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#96763a]">
              The Community Tribute Book
            </p>
            <h2
              id="tribute-modal-title"
              className="mt-2 font-serif text-2xl font-bold text-gray-900"
            >
              Write a Tribute to Kofi Kapito
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Your message will be reviewed before publication.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={status === 'submitting'}
            aria-label="Close tribute form"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gray-100 text-2xl text-gray-600 transition hover:bg-gray-200 hover:text-gray-900 disabled:opacity-50"
          >
            ×
          </button>
        </div>

        {status === 'success' ? (
          <div className="px-6 py-12 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-teal-100 text-3xl text-teal-700">
              ✓
            </div>
            <h3 className="mt-6 font-serif text-2xl text-gray-900">
              Thank you for your tribute
            </h3>
            <p className="mt-3 text-gray-600 leading-7 max-w-md mx-auto">
              Your message has been received. It will appear on the tribute
              page once approved by our team.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-8 rounded-full bg-teal-800 px-6 py-3 text-sm font-bold text-white hover:bg-teal-900"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="px-6 py-6 space-y-5">
            {/* Name */}
            <div>
              <label htmlFor="tribute-name" className="block text-sm font-semibold text-gray-800 mb-2">
                Your name <span className="text-red-600">*</span>
              </label>
              <input
                id="tribute-name"
                name="name"
                type="text"
                required
                maxLength={120}
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Ama Mensah"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </div>

            {/* Email + Relationship side by side on larger screens */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="tribute-email" className="block text-sm font-semibold text-gray-800 mb-2">
                  Email <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <input
                  id="tribute-email"
                  name="email"
                  type="email"
                  maxLength={160}
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />
              </div>
              <div>
                <label htmlFor="tribute-relationship" className="block text-sm font-semibold text-gray-800 mb-2">
                  Relationship <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <input
                  id="tribute-relationship"
                  name="relationship"
                  type="text"
                  maxLength={80}
                  value={form.relationship}
                  onChange={handleChange}
                  placeholder="e.g. Friend, Colleague"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="tribute-message" className="block text-sm font-semibold text-gray-800 mb-2">
                Your tribute <span className="text-red-600">*</span>
              </label>
              <textarea
                id="tribute-message"
                name="message"
                required
                rows={6}
                maxLength={2000}
                value={form.message}
                onChange={handleChange}
                placeholder="Share a memory, a message, or a reflection on Kofi Kapito's life and legacy..."
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100 resize-y"
              />
              <p className="mt-1 text-xs text-gray-400 text-right">
                {form.message.length} / 2000
              </p>
            </div>

            {/* Error */}
            {status === 'error' && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                <strong className="font-semibold">Could not submit: </strong>
                {errorMessage}
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                disabled={status === 'submitting'}
                className="rounded-full border border-gray-300 px-6 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="rounded-full bg-teal-800 px-6 py-3 text-sm font-bold text-white hover:bg-teal-900 disabled:opacity-60 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
              >
                {status === 'submitting' ? (
                  <>
                    <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Submitting…
                  </>
                ) : (
                  <>Submit Tribute →</>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default TributeModal;