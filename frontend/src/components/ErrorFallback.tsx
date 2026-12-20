import LittleJason from './cartoon/LittleJason';
import Weather from './cartoon/Weather';

interface ErrorFallbackProps {
  error: string;
  onRetry: () => void;
}

/** When the data can't load: a rained-out cartoon and a retry button. */
export default function ErrorFallback({ error, onRetry }: ErrorFallbackProps) {
  return (
    <div className="min-h-screen bg-paper text-ink flex items-center">
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-12 text-center pop-in">
        <div className="relative mx-auto w-[260px] h-[300px]">
          <Weather weather="rainy" className="absolute top-0 left-0 w-full" />
          <LittleJason m={0.3} weather="rainy" title="confused" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[170px]" />
        </div>
        <h1 className="font-display text-4xl sm:text-5xl mt-4">Game delayed</h1>
        <p className="mt-3 text-lg">The feelings feed didn&apos;t load. Even the dashboard needs a minute sometimes.</p>
        <p className="mt-4 font-receipt text-sm text-tomato">{error}</p>
        <button type="button" onClick={onRetry} className="chunky-btn bg-sun mt-6">
          Try again
        </button>
        <p className="mt-8">
          <a href="https://www.jasonindata.com" className="hand text-xl underline decoration-wavy decoration-tomato underline-offset-4">
            back to jasonindata.com
          </a>
        </p>
      </div>
    </div>
  );
}
