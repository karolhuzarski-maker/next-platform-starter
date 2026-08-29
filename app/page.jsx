const events = [
  { time: '10:42', type: 'UAV', area: 'Central Ukraine', confidence: 'HIGH', sources: 5, summary: 'Multiple public sources report overnight UAV activity. Exact tactical locations are intentionally generalized.' },
  { time: '10:18', type: 'FRONT', area: 'Eastern sector', confidence: 'MEDIUM', sources: 3, summary: 'Several OSINT channels describe increased ground activity. Awaiting stronger independent confirmation.' },
  { time: '09:51', type: 'AIR', area: 'Northern regions', confidence: 'HIGH', sources: 4, summary: 'Official and OSINT sources reported an air-threat episode. No precise live unit positions are displayed.' },
  { time: '09:22', type: 'INFRA', area: 'Southern Ukraine', confidence: 'MEDIUM', sources: 2, summary: 'Public reports indicate infrastructure-related effects. Details remain partially unverified.' },
];

const sources = [
  ['A', 'Official channels', 'Verified institutional / military public sources'],
  ['B', 'Verified OSINT', 'Established geolocation, imagery and conflict-analysis channels'],
  ['C', 'Aggregators', 'Fast secondary reporting; requires cross-checking'],
  ['D', 'Unverified', 'Displayed only as low-confidence supporting context'],
];

function Badge({ children, tone = 'neutral' }) {
  const tones = {
    high: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    medium: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
    neutral: 'border-white/15 bg-white/5 text-zinc-300',
  };
  return <span className={`rounded-full border px-2.5 py-1 text-xs font-semibold tracking-wide ${tones[tone]}`}>{children}</span>;
}

export default function Page() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-6 text-zinc-100 sm:px-6 lg:px-8">
      <header className="mb-6 flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 text-xs font-semibold tracking-[0.28em] text-zinc-500">PUBLIC OSINT / MVP</div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">UKRAINE // SITUATION BOARD</h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400">Telegram-first situational overview. Public-source aggregation, deduplication and concise SITREP generation.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="text-sm font-medium text-emerald-300">DEMO LIVE</span>
        </div>
      </header>

      <section className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['17', 'unique events / 6h'],
          ['86', 'source posts processed'],
          ['21', 'monitored channels'],
          ['74%', 'high / medium confidence'],
        ].map(([value, label]) => (
          <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="text-3xl font-bold">{value}</div>
            <div className="mt-1 text-xs uppercase tracking-wider text-zinc-500">{label}</div>
          </div>
        ))}
      </section>

      <section className="mb-6 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Event stream</div>
              <h2 className="mt-1 text-xl font-semibold">Last 6 hours</h2>
            </div>
            <div className="flex gap-2">
              {['1H', '6H', '24H'].map((x) => <Badge key={x}>{x}</Badge>)}
            </div>
          </div>

          <div className="divide-y divide-white/10">
            {events.map((event) => (
              <article key={`${event.time}-${event.type}`} className="grid gap-3 py-4 sm:grid-cols-[72px_110px_1fr_auto] sm:items-start">
                <div className="font-mono text-sm text-zinc-400">{event.time}</div>
                <div className="font-semibold">{event.type}</div>
                <div>
                  <div className="font-medium">{event.area}</div>
                  <p className="mt-1 text-sm leading-6 text-zinc-400">{event.summary}</p>
                  <div className="mt-2 text-xs text-zinc-500">{event.sources} independent source posts linked to this event</div>
                </div>
                <Badge tone={event.confidence === 'HIGH' ? 'high' : 'medium'}>{event.confidence}</Badge>
              </article>
            ))}
          </div>
        </div>

        <aside className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">AI SITREP</div>
          <h2 className="mt-1 text-xl font-semibold">Situation summary / 6h</h2>
          <p className="mt-4 text-sm leading-7 text-zinc-300">
            Public reporting indicates elevated UAV and air-threat activity alongside localized ground activity in the east. Most high-confidence items are corroborated by official or established OSINT sources. Several infrastructure reports remain only partially confirmed. No precise live tactical positions are exposed in this public view.
          </p>
          <div className="mt-5 rounded-xl border border-white/10 bg-black/20 p-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Trend</div>
            <div className="mt-2 text-lg font-semibold">UAV activity ↑</div>
            <div className="mt-1 text-sm text-zinc-400">Front movement → limited confirmation</div>
          </div>
        </aside>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Source model</div>
          <div className="mt-4 space-y-3">
            {sources.map(([grade, name, description]) => (
              <div key={grade} className="grid grid-cols-[34px_1fr] gap-3 rounded-xl border border-white/10 p-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 font-bold">{grade}</div>
                <div>
                  <div className="font-medium">{name}</div>
                  <div className="mt-1 text-sm text-zinc-500">{description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">MVP pipeline</div>
          <div className="mt-4 space-y-2 text-sm text-zinc-300">
            {['Telegram public channels', 'Collector + normalization', 'Language detection / translation', 'Event extraction', 'Deduplication + source weighting', 'Safety redaction / coarse geolocation', 'SITREP + dashboard'].map((step, index) => (
              <div key={step} className="flex items-center gap-3 rounded-xl border border-white/10 px-3 py-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold">{index + 1}</span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="mt-8 border-t border-white/10 pt-4 text-xs text-zinc-600">
        MVP concept — public-source situational awareness. Not a targeting or tactical command system.
      </footer>
    </main>
  );
}
