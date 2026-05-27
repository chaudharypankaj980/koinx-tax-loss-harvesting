import { ChevronDown, ChevronUp } from 'lucide-react';
import type { Holding } from '../types';
import { formatCurrency, formatToken } from '../lib/format';

type Props = {
  holdings: Holding[];
  visibleCount: number;
  selectedIds: Set<string>;
  onToggle: (id: string) => void;
  onToggleAll: () => void;
  onViewAll: () => void;
  allVisibleSelected: boolean;
  isExpanded: boolean;
};

export function HoldingsTable({ holdings, visibleCount, selectedIds, onToggle, onToggleAll, onViewAll, allVisibleSelected, isExpanded }: Props) {
  const visibleHoldings = holdings.slice(0, visibleCount);

  return (
    <section className="holdings-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Portfolio</p>
          <h2>Holdings</h2>
        </div>
        <p>{selectedIds.size} selected</p>
      </div>

      <div className="table-shell">
        <table>
          <thead>
            <tr>
              <th className="select-cell"><input type="checkbox" checked={allVisibleSelected} onChange={onToggleAll} aria-label="Select all visible holdings" /></th>
              <th>Asset</th>
              <th>Holdings<br /><span>Avg Buy Price</span></th>
              <th>Current Price</th>
              <th>Short-Term Gain</th>
              <th>Long-Term Gain</th>
              <th>Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {visibleHoldings.map((holding) => {
              const id = `${holding.coin}-${holding.coinName}`;
              const selected = selectedIds.has(id);
              return (
                <tr key={id} className={selected ? 'selected-row' : ''} onClick={() => onToggle(id)}>
                  <td className="select-cell" onClick={(event) => event.stopPropagation()}>
                    <input type="checkbox" checked={selected} onChange={() => onToggle(id)} aria-label={`Select ${holding.coin}`} />
                  </td>
                  <td>
                    <div className="asset-cell">
                      <img src={holding.logo} alt="" onError={(event) => { event.currentTarget.src = 'https://koinx-statics.s3.ap-south-1.amazonaws.com/currencies/DefaultCoin.svg'; }} />
                      <div>
                        <strong>{holding.coin}</strong>
                        <span>{holding.coinName}</span>
                      </div>
                    </div>
                  </td>
                  <td><strong>{formatToken(holding.totalHolding)} {holding.coin}</strong><span>{formatCurrency(holding.averageBuyPrice)}</span></td>
                  <td>{formatCurrency(holding.currentPrice)}</td>
                  <td><strong className={holding.stcg.gain < 0 ? 'negative' : 'positive'}>{formatCurrency(holding.stcg.gain)}</strong><span>{formatToken(holding.stcg.balance)} {holding.coin}</span></td>
                  <td><strong className={holding.ltcg.gain < 0 ? 'negative' : 'positive'}>{formatCurrency(holding.ltcg.gain)}</strong><span>{formatToken(holding.ltcg.balance)} {holding.coin}</span></td>
                  <td>{selected ? `${formatToken(holding.totalHolding)} ${holding.coin}` : '-'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <button className="view-button" type="button" onClick={onViewAll}>
        {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        {isExpanded ? 'View less' : `View all ${holdings.length} assets`}
      </button>
    </section>
  );
}
