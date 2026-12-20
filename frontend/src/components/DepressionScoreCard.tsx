import { useState } from 'react';
import type { DepressionData, Team } from '../types';
import { forecast, moodFor } from '../mood';
import LittleJason from './cartoon/LittleJason';
import MoodMeter from './cartoon/MoodMeter';
import Weather from './cartoon/Weather';

interface Props {
  data: DepressionData;
  teams: Team[];
}

/** Rolling hills along the bottom of the hero; they lose color as the mood drops. */
function Hills({ colors }: { colors: [string, string] }) {
  return (
    <svg
      className="absolute bottom-0 left-0 w-full h-[90px] sm:h-[120px]"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 70 C240 10 420 20 640 60 C860 100 1100 30 1440 50 V120 H0 Z" fill={colors[0]} stroke="#1d1a2b" strokeWidth="4" />
      <path d="M0 96 C300 60 520 70 760 92 C1000 114 1240 72 1440 84 V120 H0 Z" fill={colors[1]} stroke="#1d1a2b" strokeWidth="4" />
    </svg>
  );
}

export default function DepressionScoreCard({ data, teams }: Props) {
  const [showInfo, setShowInfo] = useState(false);
  const mood = moodFor(data.score, data.level);
  const dark = mood.weather === 'stormy';

  return (
    <>
      <section
        className="relative overflow-hidden border-b-4 border-ink"
        style={{ background: `linear-gradient(180deg, ${mood.sky[0]} 0%, ${mood.sky[1]} 100%)` }}
      >
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 grid lg:grid-cols-[1.05fr_0.95fr] gap-2 lg:gap-6 items-end">
          <div className="pb-6 lg:pb-32 pop-in">
            <p className={`hand text-xl sm:text-2xl ${dark ? 'text-paper' : 'text-ink'}`}>
              Today&apos;s emotional forecast
            </p>
            <h1 className="title-sticker mt-1 font-display text-[2.9rem] leading-[0.92] sm:text-7xl lg:text-[5.4rem]">
              Depression
              <br />
              Dashboard
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className={`hand text-2xl sm:text-3xl ${dark ? 'text-paper' : 'text-ink'}`}>Jason is feeling</span>
              <span className="mood-sticker wiggle-hover" style={{ background: mood.sticker }}>
                {mood.title}
              </span>
            </div>

            <p className={`mt-4 max-w-md text-lg leading-snug ${dark ? 'text-paper' : 'text-ink'}`}>
              {forecast(mood.weather, teams)}
            </p>

            <div className="mt-6 sticker-card inline-flex items-end gap-3 sm:gap-5 px-4 pt-3 pb-4 bg-paper">
              <MoodMeter score={data.score} className="w-[170px] sm:w-[210px]" />
              <div className="pb-1">
                <p className="font-display text-5xl sm:text-6xl leading-none tabular-nums">{data.score.toFixed(1)}</p>
                <p className="hand text-lg leading-tight mt-1">
                  out of 100 on
                  <br />
                  the misery scale
                </p>
              </div>
            </div>

            <div>
              <button type="button" onClick={() => setShowInfo(true)} className="chunky-btn mt-5 bg-white">
                How does this work?
              </button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[460px] h-[400px] sm:h-[500px] lg:h-[580px] -mb-1">
            <Weather weather={mood.weather} className="absolute -top-2 left-1/2 -translate-x-1/2 w-full" />
            <LittleJason
              m={mood.m}
              weather={mood.weather}
              title={mood.title}
              className="absolute bottom-[34px] sm:bottom-[50px] left-1/2 -translate-x-1/2 w-[210px] sm:w-[250px] lg:w-[280px] z-10"
            />
          </div>
        </div>
        <Hills colors={mood.hills} />
      </section>

      {showInfo && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-ink/50"
          onClick={() => setShowInfo(false)}
        >
          <div
            className="note-card w-full sm:max-w-lg max-h-[85vh] overflow-y-auto p-6 sm:p-8 pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <h3 className="font-display text-3xl">How the misery is measured</h3>
              <button type="button" onClick={() => setShowInfo(false)} className="chunky-btn bg-white !px-3" aria-label="Close">
                ✕
              </button>
            </div>
            <div className="space-y-4 text-base leading-relaxed">
              <p>
                <span className="hand text-2xl">The short version:</span> 0 means Jason is floating on air. 100 means
                someone should check on him. Every 10 points is a new emotional state, from Elated down to Devastated.
              </p>
              <p>
                Recent games, losses, rivalries, blowouts, and the gap between what Jason expected and what actually
                happened all feed the score. Newer results count more. Wins pull it back down, especially the ones
                nobody saw coming.
              </p>
              <p className="hand text-xl">The data refreshes every 6 hours. The feelings are constant.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
