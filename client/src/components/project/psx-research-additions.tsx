import { ProjectSection } from "./project-section";

const strategies = [
  ["Relative momentum", "Rank securities by past total return", "PSX studies reported period-sensitive momentum, and global evidence cannot establish this four-stock sample's advantage.", "Dated universe, actions, liquidity and survivorship history", "Four-stock monthly rank proposed, never tested historically"],
  ["Absolute momentum and trend", "Change ETF exposure when its own trend changes", "Time-series momentum research concerns mainly liquid global futures, so ETF transferability was an open question.", "Consecutive monthly total-return closes, dated sessions and executable opens", "Ten-month ETF rule implemented on synthetic fixtures"],
  ["Moving-average timing", "Use a ten-month average to distinguish rising from falling months", "The rule can react only after the close and may suffer gaps before the next eligible fill.", "Ten complete, consecutive months and settlement-aware execution", "Synthetic comparator only"],
  ["Value and fundamentals", "Seek securities cheap relative to documented earnings, book value or cash flows", "Value and momentum evidence exists across markets, but issuer vintages and financial-statement definitions were unresolved for the PSX sample.", "As-published reports, restatements, dated eligibility and broader universe", "Deferred"],
  ["Dividend income", "Hold securities for cash distributions and total return", "A credit date cannot prove ex-date entitlement. Incomplete ETF event history prevented a historical return series.", "Dated issuer notices, entitlement, withholding and payment evidence", "Synthetic cash accounting only"],
  ["Volatility management", "Reduce exposure when measured risk rises", "Published volatility scaling can improve some samples, but dynamic position size and gap risk must be checked independently.", "Prior-only returns, stable estimation window and affordable lots", "Considered as a later risk control"],
  ["Passive and core-satellite", "Use a diversified passive holding as the hurdle for any active allocation", "The lot size made small satellite weights potentially unaffordable and a passive comparator essential.", "Comparable total-return history and realistic fees", "Buy-and-hold and fixed 50% cash modeled synthetically"],
  ["Machine learning and RL", "Learn patterns or allocation policies from historical states", "Repository review exposed look-ahead, immediate-cash and fractional-quantity assumptions unsuitable for the pilot.", "Long licensed history, sealed holdout, audited simulator and compute budget", "Deferred without training"],
];

const technologies = [
  ["Python / C# and .NET", "Repeatable research, source adapters and precise accounting", "Python offered an existing local codebase, Decimal arithmetic and research tooling. C# offered familiar engineering but no demonstrated advantage for this short pilot.", "Python", "Efficient for bounded experiments; library availability did not validate a strategy."],
  ["SQL Server / CSV", "Traceable ingestion, validation and approval", "CSV was simpler for an experiment but lacked the existing source, revision and publication controls. SQL Server already had those controls.", "SQL Server", "Valuable lineage and isolation work; too much infrastructure for the eventual one-ETF experiment."],
  ["SQL Server / Parquet and DuckDB", "Reusable dated research data", "Columnar files could simplify local analysis. Migration would duplicate the implemented SQL source and approval model.", "Retain SQL Server", "A small permitted extract could have tested the economic question before building more infrastructure."],
  ["Own ledger / VectorBT", "Whole lots, separate cash pools and inspectable fills", "VectorBT was a fast comparison candidate. Its generic portfolio path could not replace the broker-specific event ledger without validation.", "Deterministic Python ledger", "The ledger exposed timing and cost errors. VectorBT remained an optional independent cross-check."],
  ["Light engine / LEAN", "A bounded monthly experiment", "LEAN offers extensive event and brokerage abstractions with larger integration demands.", "Small local simulator", "Appropriate to test accounting; the large framework was never benchmarked locally."],
  ["Rules / ML and RL", "A falsifiable first signal", "A fixed rule can be independently replayed. Models would add training data needs, tuning and leakage risk.", "Rule-based comparators", "No model training was justified before historical baseline evidence."],
  ["Local CPU / cloud or GPU", "Small reproducible experiments", "Local runs were sufficient for 180 controlled combinations. Remote services and acceleration added cost and operations.", "Local CPU", "Compute capacity was not the blocker; rights, validated history and economics were."],
];

const sources = [
  ["Official PSX portal and reports", "Dated daily quotations, notices and ETF rules", "Independent identity, board and action checks", "Searchable samples did not provide a complete validated ETF execution history"],
  ["pyPSX", "Documented archive and API access", "Conditional price and calendar candidate", "Exact ETF completeness, adjustment vintage and durable retention rights remained unapproved"],
  ["psxdata", "Alternative source package", "Static acquisition candidate", "Local integration and source-rights approval were not established"],
  ["Brokerage and clearing records", "Actual purchase debits and settlement records", "Three purchase-side reconciliations", "Sale, dividend, tax and full account lifecycle remained open"],
  ["Issuer announcements", "Distribution and corporate-action terms", "Cross-check entitlement and symbol changes", "Complete historical payout chain was unavailable"],
];

const references = {
  "Academic research": [
    ["Tauseef and Nishat, Can Investors Benefit from Momentum Trading?", "https://ir.iba.edu.pk/businessreview/vol13/iss1/2/"],
    ["Asness, Moskowitz and Pedersen, Value and Momentum Everywhere", "https://pages.stern.nyu.edu/~lpederse/papers/ValMomEverywhere.pdf"],
    ["Moskowitz, Ooi and Pedersen, Time Series Momentum", "https://research-api.cbs.dk/ws/portalfiles/portal/58851003/time_series_momentum_lasse_heje.pdf"],
    ["Moreira and Muir, Volatility-Managed Portfolios", "https://amoreira2.github.io/alan-moreira.github.io/VolPortfolios_published.pdf"],
  ],
  "Official PSX documentation": [
    ["PSX historical data portal", "https://dps.psx.com.pk/historical"],
    ["PSX ETF market and lot guidance", "https://www.psx.com.pk/psx/product-and-services/products/exchange-traded-funds-etfs"],
    ["PSX ETF exception to one-share regular lots", "https://dps.psx.com.pk/download/attachment/228948-1.pdf"],
  ],
  "Market data provider": [
    ["pyPSX data coverage", "https://docs.pypsx.com/data-coverage/"],
    ["pyPSX historical data API", "https://docs.pypsx.com/api-historical-data/"],
    ["pyPSX service terms", "https://pypsx.com/terms"],
  ],
  "Financial and settlement references": [
    ["PSX ETF regular and odd-lot guidance", "https://www.psx.com.pk/psx/product-and-services/products/exchange-traded-funds-etfs"],
    ["AHL published commission schedule", "https://online.ahletrade.com/TradeCast/PDFS/Cdetails.pdf"],
  ],
  "Repository documentation": [
    ["psxdata", "https://github.com/psxdata/psxdata"],
    ["PSXtui", "https://github.com/AnnanKhan/PSXtui"],
    ["VectorBT", "https://github.com/polakowo/vectorbt"],
    ["LEAN", "https://github.com/QuantConnect/Lean"],
    ["FinRL", "https://github.com/AI4Finance-Foundation/FinRL"],
    ["FinRL-Meta", "https://github.com/AI4Finance-Foundation/FinRL-Meta"],
    ["Freqtrade", "https://github.com/freqtrade/freqtrade"],
    ["Qlib", "https://github.com/microsoft/qlib"],
    ["RD-Agent", "https://github.com/microsoft/RD-Agent"],
  ],
} as const;

export function StrategyResearch() {
  return <ProjectSection title="Quantitative Strategy & Academic Research" className="project-detail-section--curves border-t border-white/10" compactTop compactBottom fluidTitle>
    <p className="mb-5">I compared investment hypotheses before choosing a small simulation. The published studies gave research motivation, not a result for my ETF or capital level. Every PSX approach still needed dated, permitted inputs and an after-cost passive benchmark.</p>
    <div className="grid gap-4 md:grid-cols-2">{strategies.map(([name, hypothesis, evidence, data, decision]) => <article key={name} className="project-detail-card rounded-xl border p-5">
      <h3 className="mb-3 text-lg font-bold text-white">{name}</h3>
      <dl className="space-y-2 text-sm leading-6">{[["Hypothesis", hypothesis], ["Evidence and PSX relevance", evidence], ["Data and capital requirements", data], ["Disposition", decision]].map(([label, value]) => <div key={label}><dt className="font-bold text-[#ff965a]">{label}</dt><dd>{value}</dd></div>)}</dl>
    </article>)}</div>
    <p className="mt-5">I synthetically simulated buy-and-hold, 50% cash and ETF trend. I did not run the proposed stock-momentum, value, dividend, volatility or ML strategies on real historical data. Actual historical strategy profitability was never established.</p>
  </ProjectSection>;
}

export function TechnologyResearch() {
  return <ProjectSection title="Technology Selection" className="project-detail-section--curves border-t border-white/10" compactTop compactBottom fluidTitle>
    <div className="grid gap-4">{technologies.map(([name, requirement, tradeoff, selection, hindsight]) => <article key={name} className="project-detail-card rounded-xl border p-5">
      <h3 className="mb-2 font-bold text-white">{name}</h3><p className="text-sm"><strong className="text-[#ff965a]">Requirement.</strong> {requirement}</p><p className="text-sm"><strong className="text-[#ff965a]">Trade-off.</strong> {tradeoff}</p><p className="text-sm"><strong className="text-[#ff965a]">Choice.</strong> {selection}</p><p className="text-sm"><strong className="text-[#ff965a]">In hindsight.</strong> {hindsight}</p>
    </article>)}</div>
    <p className="mt-5">These comparisons were architectural decisions and static evaluations. They were not implementation benchmarks for every alternative.</p>
  </ProjectSection>;
}

export function MarketDataResearch() {
  return <ProjectSection title="Market Data Research & Data Governance" className="project-detail-section--curves border-t border-white/10" compactTop compactBottom fluidTitle>
    <p className="mb-5">I chose a hybrid plan because a single API could not establish original identity, corporate actions and durable use rights. Parsing every official report would have consumed the first experiment. Selected official records and issuer notices supplied cross-checks for a conditional API candidate.</p>
    <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#10151b]"><table className="min-w-[650px] w-full text-left text-sm leading-6">
      <caption className="sr-only">Market-data sources, uses and limits</caption><thead className="text-[#ff965a]"><tr>{["Source", "Coverage and access", "Research use", "Limit"].map(t=><th scope="col" key={t} className="border-b border-white/15 p-3">{t}</th>)}</tr></thead>
      <tbody>{sources.map(([name, coverage, use, limit])=><tr key={name} className="border-b border-white/10 last:border-0"><th scope="row" className="p-3 text-white">{name}</th><td className="p-3">{coverage}</td><td className="p-3">{use}</td><td className="p-3">{limit}</td></tr>)}</tbody>
    </table></div>
    <div className="mt-5 grid gap-4 md:grid-cols-2"><div className="project-detail-card rounded-xl border p-5"><h3 className="text-white">Price meaning</h3><p>Raw regular-market prices describe possible execution inputs. Adjusted prices account for actions, while total-return values include distributions for the signal. An official close or NAV does not establish a fill at that price. Odd-lot availability does not make a regular 500-unit fill possible.</p></div><div className="project-detail-card rounded-xl border p-5"><h3 className="text-white">Point-in-time evidence</h3><p>Current symbol mappings and revised historical series can contain information unavailable at an earlier decision. I required dated aliases, board, eligibility, calendar and original-vintage checks. Missing verified monthly ETF observations blocked the historical trend test.</p></div></div>
  </ProjectSection>;
}

export function ResearchReferences() {
  return <ProjectSection title="Research & References" className="project-detail-section--curves border-t border-white/10" compactTop compactBottom fluidTitle>
    <div className="grid gap-6 md:grid-cols-2">{Object.entries(references).map(([group, items])=><div key={group}><h3 className="mb-2 font-bold text-white">{group}</h3><ul className="space-y-2 text-sm">{items.map(([title,url])=><li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="text-[#ff965a] underline underline-offset-4 hover:text-white">{title}</a></li>)}</ul></div>)}</div>
    <p className="mt-5">Public research informs the hypotheses. The project conclusions come from the documented local tests and decisions.</p>
  </ProjectSection>;
}
