import type { CapitalGains, Holding } from '../types';

export function applyHoldingGain(bucket: { profits: number; losses: number }, gain: number) {
  if (gain >= 0) {
    bucket.profits += gain;
  } else {
    bucket.losses += Math.abs(gain);
  }
}

export function calculateHarvestedGains(base: CapitalGains, selectedHoldings: Holding[]): CapitalGains {
  const next: CapitalGains = {
    stcg: { ...base.stcg },
    ltcg: { ...base.ltcg },
  };

  selectedHoldings.forEach((holding) => {
    applyHoldingGain(next.stcg, holding.stcg.gain);
    applyHoldingGain(next.ltcg, holding.ltcg.gain);
  });

  return next;
}

export const netGain = (bucket: { profits: number; losses: number }) => bucket.profits - bucket.losses;

export const realisedGain = (gains: CapitalGains) => netGain(gains.stcg) + netGain(gains.ltcg);
