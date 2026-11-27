import Image from 'next/image';
import { settle } from '@/lib/site';

/** The SettleNG spotlight: what it does, who it is for, and how to open it. */
export function SettleSpot({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`settle${compact ? ' is-compact' : ''}`}>
      <div className="settle-copy">
        <p className="eyebrow">Product · {settle.kicker}</p>
        <h2>{settle.line}</h2>
        <p className="lead" style={{ marginTop: 14 }}>{settle.body}</p>
        {!compact && (
          <ul className="settle-list">
            {settle.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        )}
        <div className="row" style={{ marginTop: 22 }}>
          <a className="btn" href={settle.url} target="_blank" rel="noopener noreferrer">
            Open {settle.name} — it’s free ↗
          </a>
          <span className="settle-note mono">No card · no trial · works on a phone</span>
        </div>
      </div>

      <div className="settle-shots">
        <div className="settle-desk">
          <Image
            src={settle.desktop}
            alt={`${settle.name} dashboard on a laptop`}
            fill
            sizes="(max-width: 900px) 92vw, 520px"
          />
        </div>
        <div className="settle-phone">
          <Image
            src={settle.mobile}
            alt={`${settle.name} on a phone`}
            fill
            sizes="(max-width: 900px) 34vw, 190px"
          />
        </div>
      </div>
    </div>
  );
}
