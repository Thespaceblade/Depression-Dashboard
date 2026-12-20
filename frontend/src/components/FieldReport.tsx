import { useMemo, useState } from 'react';
import { moodFor, photosFor } from '../mood';

/**
 * "Live from the couch": one of Jason's real reaction photos for the current
 * mood, as a taped polaroid next to a speech bubble. Tap it for another.
 */
export default function FieldReport({ score, level }: { score: number; level: string }) {
  const mood = moodFor(score, level);
  const photos = useMemo(() => photosFor(mood.band), [mood.band]);
  const [i, setI] = useState(() => Math.floor(Math.random() * Math.max(1, photos.length)));
  const [flip, setFlip] = useState(false);
  if (photos.length === 0) return null;
  const src = photos[i % photos.length];

  const next = () => {
    if (photos.length < 2) return;
    setFlip(true);
    window.setTimeout(() => {
      setI((v) => (v + 1) % photos.length);
      setFlip(false);
    }, 160);
  };

  return (
    <section className="grid md:grid-cols-[auto_1fr] gap-10 md:gap-14 items-center">
      <button
        type="button"
        onClick={next}
        className={`polaroid mx-auto ${flip ? 'polaroid-flip' : ''}`}
        aria-label="Show another reaction photo"
        title={photos.length > 1 ? 'Tap for another one' : undefined}
      >
        <span className="tape tape-l" aria-hidden="true" />
        <span className="tape tape-r" aria-hidden="true" />
        <img src={src} alt={`Jason, looking ${mood.title.toLowerCase()}`} className="block w-[190px] h-[220px] sm:w-[210px] sm:h-[240px] object-cover" />
        <span className="hand block text-center text-xl mt-2 text-ink">actual footage ✶ right now</span>
      </button>

      <div>
        <p className="kicker">Live from the couch</p>
        <h2 className="section-title">Field report</h2>
        <div className="speech-bubble mt-5 max-w-xl">
          <p className="hand text-2xl sm:text-3xl leading-snug">&ldquo;{mood.monologue}&rdquo;</p>
        </div>
        <p className="mt-6 text-sm text-ink/70 max-w-md">
          A real photo of Jason at roughly this level of {mood.title.toLowerCase()}.
          {photos.length > 1 ? ' Tap it for another one.' : ''}
        </p>
      </div>
    </section>
  );
}
