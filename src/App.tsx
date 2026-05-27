import { AlertCircle, RefreshCw } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { GainsCard } from './components/GainsCard';
import { HoldingsTable } from './components/HoldingsTable';
import { fetchCapitalGains, fetchHoldings } from './lib/api';
import { calculateHarvestedGains, realisedGain } from './lib/tax';
import type { CapitalGains, Holding } from './types';

const DEFAULT_VISIBLE_ROWS = 8;

export default function App() {
  const [baseGains, setBaseGains] = useState<CapitalGains | null>(null);
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isExpanded, setIsExpanded] = useState(false);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    Promise.all([fetchCapitalGains(), fetchHoldings()])
      .then(([gains, holdingsData]) => {
        setBaseGains(gains);
        setHoldings(holdingsData);
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  }, []);

  const holdingById = useMemo(() => new Map(holdings.map((holding) => [`${holding.coin}-${holding.coinName}`, holding])), [holdings]);
  const selectedHoldings = useMemo(() => [...selectedIds].map((id) => holdingById.get(id)).filter(Boolean) as Holding[], [holdingById, selectedIds]);
  const harvestedGains = useMemo(() => baseGains ? calculateHarvestedGains(baseGains, selectedHoldings) : null, [baseGains, selectedHoldings]);
  const visibleCount = isExpanded ? holdings.length : DEFAULT_VISIBLE_ROWS;
  const visibleIds = holdings.slice(0, visibleCount).map((holding) => `${holding.coin}-${holding.coinName}`);
  const allVisibleSelected = visibleIds.length > 0 && visibleIds.every((id) => selectedIds.has(id));
  const savings = baseGains && harvestedGains ? Math.max(0, realisedGain(baseGains) - realisedGain(harvestedGains)) : 0;

  const toggleHolding = (id: string) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleAllVisible = () => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (allVisibleSelected) {
        visibleIds.forEach((id) => next.delete(id));
      } else {
        visibleIds.forEach((id) => next.add(id));
      }
      return next;
    });
  };

  if (status === 'loading') {
    return <StateScreen icon={<RefreshCw className="spin" />} title="Loading portfolio" text="Fetching mock capital gains and holdings." />;
  }

  if (status === 'error' || !baseGains || !harvestedGains) {
    return <StateScreen icon={<AlertCircle />} title="Unable to load data" text="Please refresh the page and try again." />;
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-mark">K</div>
        <div>
          <p className="eyebrow">KoinX assignment</p>
          <h1>Tax Loss Harvesting</h1>
        </div>
      </header>

      <section className="summary-grid" aria-label="Capital gains summary">
        <GainsCard title="Pre Harvesting" gains={baseGains} variant="dark" />
        <GainsCard title="After Harvesting" gains={harvestedGains} variant="blue" savings={savings} />
      </section>

      <HoldingsTable
        holdings={holdings}
        visibleCount={visibleCount}
        selectedIds={selectedIds}
        onToggle={toggleHolding}
        onToggleAll={toggleAllVisible}
        onViewAll={() => setIsExpanded((value) => !value)}
        allVisibleSelected={allVisibleSelected}
        isExpanded={isExpanded}
      />
    </main>
  );
}

function StateScreen({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <main className="state-screen">
      <div className="state-icon">{icon}</div>
      <h1>{title}</h1>
      <p>{text}</p>
    </main>
  );
}
