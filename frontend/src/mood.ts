/**
 * The mood model behind the cartoon: turns the 0-100 depression score
 * (0 = elated, 100 = devastated) into weather, colors, a face and copy.
 */
import type { Team } from './types';

export type Weather = 'sunny' | 'fair' | 'cloudy' | 'rainy' | 'stormy';

export const INK = '#1d1a2b';

const TITLES = [
  'Elated', 'Thrilled', 'Happy', 'Content', 'Neutral',
  'Disappointed', 'Sad', 'Depressed', 'Miserable', 'Devastated',
];

/** Real reaction photos in public/emotional states/<band>/. */
const PHOTOS: Record<number, string[]> = {
  1: ['IMG_9402.JPG', 'IMG_9683.JPG'],
  2: ['2.PNG', '2.jpg', '22.jpeg'],
  3: ['33.jpg', 'IMG_9665.JPG', 'IMG_9691.JPG'],
  4: ['4.jpg', '44.jpg', '444.jpg', 'IMG_9578.JPG'],
  5: ['5.jpg', 'IMG_9402.JPG'],
  6: ['IMG_0894.jpg', 'IMG_0895.jpg', 'IMG_9480.JPG'],
  7: ['7.jpg', 'IMG_0893.jpg', 'IMG_9698.JPG'],
  8: ['88.jpg', 'IMG_8470.jpeg', 'IMG_9629.JPG'],
  9: ['9.jpg', '99.JPG', 'IMG_9448.JPG'],
  10: ['10.JPG', 'IMG_0892.jpg', 'IMG_9397.JPG'],
};

const SKY: Record<Weather, [string, string]> = {
  sunny: ['#7fd0ff', '#fff3c4'],
  fair: ['#a6dcf7', '#fff4df'],
  cloudy: ['#c3ccd8', '#f6f0e3'],
  rainy: ['#8e9cb3', '#e2e5ec'],
  stormy: ['#4a4d6a', '#a3a7bd'],
};

const HILLS: Record<Weather, [string, string]> = {
  sunny: ['#6fd38a', '#4fbf72'],
  fair: ['#7dd394', '#5cbf7a'],
  cloudy: ['#9cc9a2', '#7fb489'],
  rainy: ['#8fae96', '#71947c'],
  stormy: ['#6c7f73', '#56685d'],
};

/** Sticker color for the mood word. */
const STICKER: Record<Weather, string> = {
  sunny: '#ffcf3f',
  fair: '#9be7a8',
  cloudy: '#e8e2d4',
  rainy: '#9fc9ff',
  stormy: '#c6b4ff',
};

const MONOLOGUE: Record<number, string> = {
  1: "I love sports. I love my teams. I love everyone. Who wants a hug?",
  2: "Honestly? I knew they had it in them. I never doubted. Not once.",
  3: "Life is good. The vibes are immaculate. Let's not jinx it.",
  4: "Things are fine. I'm fine. Everything is basically fine.",
  5: "I'm choosing to feel nothing until the next game.",
  6: "It's not the losing. It's the hope. The hope is what gets you.",
  7: "I'm not talking about it. Please don't bring it up.",
  8: "Why do I do this to myself every single season.",
  9: "I have muted the group chat. I have muted my own thoughts.",
  10: "Wake me up when the offseason ends. Or don't.",
};

export interface Mood {
  score: number;
  band: number;
  title: string;
  weather: Weather;
  /** -1 (overjoyed) to 1 (inconsolable). Drives the cartoon face. */
  m: number;
  sky: [string, string];
  hills: [string, string];
  sticker: string;
  monologue: string;
}

export function moodFor(score: number, level?: string): Mood {
  const s = Math.max(0, Math.min(100, score));
  const band = s >= 100 ? 10 : Math.floor(s / 10) + 1;
  const weather: Weather =
    s < 20 ? 'sunny' : s < 40 ? 'fair' : s < 55 ? 'cloudy' : s < 75 ? 'rainy' : 'stormy';
  return {
    score: s,
    band,
    title: level || TITLES[band - 1],
    weather,
    m: (s - 50) / 50,
    sky: SKY[weather],
    hills: HILLS[weather],
    sticker: STICKER[weather],
    monologue: MONOLOGUE[band],
  };
}

export function photosFor(band: number): string[] {
  return (PHOTOS[band] || []).map((f) => encodeURI(`/emotional states/${band}/${f}`));
}

const short = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes('cowboys')) return 'Cowboys';
  if (n.includes('mavericks')) return 'Mavs';
  if (n.includes('warriors')) return 'Warriors';
  if (n.includes('rangers')) return 'Rangers';
  if (n.includes('tar heels')) return 'Tar Heels';
  if (n.includes('verstappen')) return 'Max';
  if (n.includes('supreme') || n.includes('fantasy')) return 'fantasy football';
  return name;
};

export const shortName = short;

/** One-line forecast that names whoever is making it worse (and better). */
export function forecast(weather: Weather, teams: Team[]): string {
  const ranked = [...teams].sort((a, b) => (b.depression_points ?? 0) - (a.depression_points ?? 0));
  const worst = ranked[0];
  const best = ranked[ranked.length - 1];
  const w = worst && (worst.depression_points ?? 0) > 1 ? short(worst.name) : null;
  const b = best && (best.depression_points ?? 0) < -1 ? short(best.name) : null;
  switch (weather) {
    case 'sunny':
      return b ? `Clear skies all day, courtesy of the ${b}.` : 'Clear skies all day. Enjoy it while it lasts.';
    case 'fair':
      return w
        ? `Mostly sunny, with a chance of ${w}.${b ? ` The ${b} are holding the clouds back.` : ''}`
        : 'Mostly sunny. Nothing to worry about. Yet.';
    case 'cloudy':
      return w ? `Overcast. A low-pressure system named the ${w} is moving in.` : 'Overcast and unbothered. Mostly.';
    case 'rainy':
      return w ? `Steady showers, mostly the ${w}'s fault. Bring an umbrella.` : 'Steady showers. Bring an umbrella.';
    default:
      return w ? `Severe storm warning. The ${w} have done it again.` : 'Severe storm warning. Seek shelter.';
  }
}

/** How a team is affecting the mood right now. */
export function effectOf(points: number): { label: string; tone: 'worse' | 'better' | 'meh' } {
  if (points > 1) return { label: 'making it worse', tone: 'worse' };
  if (points < -1) return { label: 'cheering him up', tone: 'better' };
  return { label: 'not a factor', tone: 'meh' };
}
