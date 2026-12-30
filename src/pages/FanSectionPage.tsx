import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Ornament } from '@/components/ui/Decorations';

interface Review {
  id: number;
  nickname: string | null;
  review: string;
}

const endpoint = '/api/fan-reviews';
const fieldClass = 'w-full rounded-sm bg-ink-950 border border-ink-700 p-3 text-ink-100';

export function FanSectionPage() {
  const [reviews, setReviews] = useState<Review[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const inFlight = useRef(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(endpoint, { signal: controller.signal })
      .then(async (result) => {
        if (!result.ok) throw new Error();
        const data = await result.json();
        if (!Array.isArray(data)) throw new Error();
        setReviews(data);
      })
      .catch(() => {
        if (!controller.signal.aborted) setLoadError(true);
      });
    return () => controller.abort();
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    const form = event.currentTarget;
    const fields = new FormData(form);
    setSending(true);
    setStatus('');
    try {
      const result = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nickname: fields.get('nickname'), review: fields.get('review') }),
      });
      const data = await result.json();
      if (result.status !== 201 || data.received !== true) {
        setStatus(data.error || 'Your review could not be saved. Please try again.');
        return;
      }
      form.reset();
      setStatus('Review received. It will appear here if approved.');
    } catch {
      setStatus('Your review could not be saved. Please try again later.');
    } finally {
      inFlight.current = false;
      setSending(false);
    }
  }

  return (
    <section className="section-padding pt-32">
      <div className="container-wide max-w-3xl space-y-10">
        <header className="text-center">
          <Ornament className="mb-6" />
          <h1 className="font-display text-4xl text-ink-50">Fan Section</h1>
          <p className="body-serif mt-4 text-ink-300">Share what you thought of The Vintervale Chronicles.</p>
        </header>
        <form onSubmit={submit} className="card-surface rounded-sm p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-2xl text-ink-50">Write a review</h2>
          <label className="block space-y-2">
            <span>Nickname (optional)</span>
            <input name="nickname" maxLength={40} className={fieldClass} placeholder="Leave blank to post as Anonymous" />
          </label>
          <label className="block space-y-2">
            <span>Your review</span>
            <textarea name="review" required minLength={10} maxLength={2000} rows={5} className={fieldClass} />
          </label>
          <p className="text-sm text-ink-300">Reviews are checked before publication.</p>
          <button type="submit" disabled={sending} className="rounded-sm bg-vintervale-400 px-5 py-3 text-ink-950 disabled:opacity-60">
            {sending ? 'Submitting…' : 'Submit review'}
          </button>
          <p role="status" className="text-sm text-ink-200">{status}</p>
        </form>
        <div className="space-y-4">
          <h2 className="font-display text-2xl text-ink-50">Fan reviews</h2>
          {loadError && <p>Reviews are temporarily unavailable.</p>}
          {!loadError && !reviews && <p>Loading reviews…</p>}
          {reviews?.length === 0 && <p>No published reviews yet.</p>}
          {reviews?.map((item) => (
            <article key={item.id} className="card-surface rounded-sm p-6">
              <h3 className="font-display text-lg text-ink-50 break-words">{item.nickname || 'Anonymous'}</h3>
              <p className="body-serif mt-2 whitespace-pre-wrap break-words">{item.review}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
