import { TrendingDown, TrendingUp } from 'lucide-react';
import type { CapitalGains } from '../types';
import { formatCurrency } from '../lib/format';
import { netGain, realisedGain } from '../lib/tax';

type Props = {
  title: string;
  gains: CapitalGains;
  variant: 'dark' | 'blue';
  savings?: number;
};

export function GainsCard({ title, gains, variant, savings = 0 }: Props) {
  const realised = realisedGain(gains);
  const Icon = variant === 'blue' ? TrendingDown : TrendingUp;

  return (
    <section className={`gains-card gains-card--${variant}`}>
      <div className="card-heading">
        <div>
          <p className="eyebrow">Capital gains</p>
          <h2>{title}</h2>
        </div>
        <span className="card-icon" aria-hidden="true"><Icon size={20} /></span>
      </div>

      <div className="gain-grid gain-grid--header">
        <span></span>
        <span>Short-term</span>
        <span>Long-term</span>
      </div>
      <GainRow label="Profits" st={gains.stcg.profits} lt={gains.ltcg.profits} />
      <GainRow label="Losses" st={gains.stcg.losses} lt={gains.ltcg.losses} />
      <GainRow label="Net capital gains" st={netGain(gains.stcg)} lt={netGain(gains.ltcg)} strong />

      <div className="realised-row">
        <span>Realised capital gains</span>
        <strong>{formatCurrency(realised)}</strong>
      </div>

      {savings > 0 && (
        <div className="savings-pill">You're going to save {formatCurrency(savings)}</div>
      )}
    </section>
  );
}

function GainRow({ label, st, lt, strong = false }: { label: string; st: number; lt: number; strong?: boolean }) {
  return (
    <div className={`gain-grid ${strong ? 'gain-grid--strong' : ''}`}>
      <span>{label}</span>
      <span>{formatCurrency(st)}</span>
      <span>{formatCurrency(lt)}</span>
    </div>
  );
}
