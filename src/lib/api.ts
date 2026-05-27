import { capitalGains, holdings } from '../data/mockData';

const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

export async function fetchCapitalGains() {
  await wait(550);
  return structuredClone(capitalGains.capitalGains);
}

export async function fetchHoldings() {
  await wait(700);
  return structuredClone(holdings).sort((a, b) => b.stcg.gain + b.ltcg.gain - (a.stcg.gain + a.ltcg.gain));
}
