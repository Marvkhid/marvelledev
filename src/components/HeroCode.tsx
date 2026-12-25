/**
 * The hero code window: a small, honest sketch of how Marvel works.
 * It is plain markup with CSS-only motion, so it renders on the server.
 */
export function HeroCode() {
  return (
    <div className="ide" aria-label="A code editor showing Marvel Adeniyi's profile as TypeScript">
      <div className="ide-bar" aria-hidden="true">
        <span className="ide-dots"><i /><i /><i /></span>
        <span className="ide-tab is-on"><b>TS</b> marvel.ts</span>
        <span className="ide-tab">stack.json</span>
        <span className="ide-branch">main</span>
      </div>

      <pre className="ide-code" aria-hidden="true"><code>
<span className="l"><i>1</i><span className="c">{'// software engineer — Lagos, Nigeria'}</span></span>
<span className="l"><i>2</i><span className="k">const</span> <span className="v">marvel</span> = {'{'}</span>
<span className="l"><i>3</i>{'  '}<span className="p">role</span>: <span className="s">'Full-Stack Software Engineer'</span>,</span>
<span className="l"><i>4</i>{'  '}<span className="p">degree</span>: <span className="s">'B.Eng. Computer Engineering'</span>,</span>
<span className="l"><i>5</i>{'  '}<span className="p">stack</span>: [<span className="s">'TypeScript'</span>, <span className="s">'React'</span>, <span className="s">'Next.js'</span>,</span>
<span className="l"><i>6</i>{'          '}<span className="s">'Node'</span>, <span className="s">'NestJS'</span>, <span className="s">'PostgreSQL'</span>],</span>
<span className="l"><i>7</i>{'  '}<span className="p">building</span>: <span className="s">'SettleNG'</span>,</span>
<span className="l"><i>8</i>{'  '}<span className="p">shipped</span>: <span className="n">17</span>, <span className="c">{'// live products'}</span></span>
<span className="l"><i>9</i>{'};'}</span>
<span className="l"><i>10</i></span>
<span className="l"><i>11</i><span className="k">export function</span> <span className="f">ship</span>(<span className="p">idea</span>: <span className="t">Idea</span>): <span className="t">Product</span> {'{'}</span>
<span className="l"><i>12</i>{'  '}<span className="k">return</span> <span className="f">design</span>(idea) + <span className="f">build</span>(idea) + <span className="f">deploy</span>(idea);</span>
<span className="l"><i>13</i>{'}'}<span className="ide-caret" /></span>
</code></pre>

      <div className="ide-term" aria-hidden="true">
        <span className="ide-prompt">marvel@dev:~$</span>
        <span>npm run build</span>
        <span className="ide-ok">✓ compiled successfully</span>
      </div>
    </div>
  );
}
