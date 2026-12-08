import type { ReactNode } from "react";
import { ProjectHighlights, ProjectOverview } from "./project-detail-sections";
import { ProjectSection } from "./project-section";
import type { Project } from "@/data/projects";
import { MarketDataResearch, ResearchReferences, StrategyResearch, TechnologyResearch } from "./psx-research-additions";

const chapters = {
  overview: "Project Overview",
  alternatives: "Repository Research",
  academic: "Quantitative Strategy & Academic Research",
  market: "Market Data Research & Data Governance",
  decisions: "Architecture Decisions",
  technology: "Technology Selection",
  architecture: "System Architecture",
  strategy: "Strategy Research",
  ledger: "Financial Engineering",
  challenges: "Engineering Challenges",
  verification: "Verification Results",
  closure: "Financial Feasibility",
  lessons: "Lessons Learned",
  references: "Research & References",
};

const repositories = [
  ["FinRL", "Reinforcement learning for portfolio allocation.", "Same-close execution and immediate sale proceeds conflict with the proposed trading rules. Retained as an environment-design reference."],
  ["FinRL-Meta", "Market-data processors and trading environments for RL.", "Filling missing observations can introduce future information. Its provider interfaces informed the review. Training was deferred."],
  ["Freqtrade", "Bot lifecycle, strategy protections and bias diagnostics.", "Crypto venue assumptions differ from PSX settlement and lots. Its look-ahead checks informed test design."],
  ["LEAN", "Event-driven simulation and brokerage accounting.", "Useful models for fills and unsettled cash. Adapting an execution platform exceeded the needs of the first experiment. Deferred."],
  ["psxdata", "Candidate Python source for PSX observations.", "The reviewed code used an MIT license, while upstream market-data rights remained separate. Retained as an optional acquisition alternative."],
  ["PSXtui", "A terminal client with PSX snapshots and strategy replay.", "Useful for comparing raw and adjusted prices. The reviewed archive lacked a clear reuse license. Methods only."],
  ["Qlib", "Dated features, chronological evaluation and ML research.", "Training required a permitted dataset and a validated baseline. Deferred until a specific feature could justify the extra complexity."],
  ["RD-Agent", "Automates proposing and testing research hypotheses.", "Repeated model-assisted searches add cost and selection bias. Kept as a reference for a future bounded experiment."],
  ["VectorBT", "Fast comparison of portfolio rules on shared data.", "Local fees, settlement and broker reconciliation still needed an independent ledger. Shortlisted as a possible later cross-check."],
];

const decisions = [
  ["25 Nov", "Compare existing tools first", "The early records proposed a Python ledger alongside a framework cross-check. Python kept source adapters, decimal arithmetic and repeatable CPU-based experiments in one environment. Parquet and DuckDB were storage candidates."],
  ["30 Nov", "Keep SQL Server and combine sources", "ADR-015–018 retained the existing staging, approvals and publication history. Migrating storage would repeat that work. An API alone lacked independent identity and event evidence. Parsing every official file would consume the pilot. The hybrid plan paired permitted provider samples with targeted official checks."],
  ["1 Dec", "Bound the research experiment", "ADR-019 brought research forward alongside reconciliation. A small deterministic ledger made each cash movement inspectable. The historical experiment still required a frozen, permitted extract. The earlier baseline and execution gates kept ML, reinforcement learning and automated orders deferred."],
  ["4 Dec", "Close the prototype", "The final review accepted the engineering checks. It closed development before the historical experiment because the data and financial prerequisites remained open."],
];

const issues = [
  ["Stale orders filled weeks later", "Replay showed an unfilled order surviving missing or invalid sessions.", "Count each scheduled open opportunity and expire the remainder after attempt five.", "A delayed partial fill kept its executed lots and canceled the balance. No order exceeded five attempts."],
  ["Brokerage charges disagreed", "An independent two-leg calculation exposed the wrong commission basis.", "Calculate charges on executed gross after friction and reuse that formula for affordability.", "Reference purchases and sales exercised both commission branches."],
  ["Dividends increased buying power early", "An event replay traced the mismatch to the account credited at payment.", "Track entitlement, bank payment and brokerage transfer as separate events.", "Delayed-transfer fixtures preserved equity and blocked spending before transfer."],
  ["Missing sessions shifted signals", "A weekday calendar and a count of observations could bridge holidays or a missing month.", "Use explicit open sessions for settlement and ten consecutive complete months for signals.", "Holiday and missing-month fixtures moved settlement dates and withheld incomplete signals."],
  ["SQL tests could target the wrong database", "Configuration alone did not prove which database the connection actually selected.", "Require explicit test opt-ins, check the target on the same connection and roll back fixture writes.", "All four integration tests passed against the isolated test database. Administrative permissions remained a limitation."],
  ["Prices could be matched to the wrong instrument or basis", "Matching symbols and plausible prices did not establish board, alias dates, volume units or return basis.", "Validate dated identity and separate raw execution prices from total-return signal inputs.", "Controlled adapter checks rejected ambiguous inputs. With zero verified warm-up months, historical research stayed blocked."],
];

const metrics = [
  ["193", "unique tests passed", "168 project tests, including four SQL integration tests, plus 25 offline provider tests."],
  ["180", "synthetic runs reconciled", "15 scenarios × three strategies × two capital settings × two friction assumptions. Deterministic replay reproduced the accepted output."],
  ["7/7 · 8/8", "manual field matches", "Seven comparable morning fields and eight afternoon price fields matched. The captures were asynchronous, so depth and volume remained unverified."],
  ["3", "actual purchases reconciled", "Purchase debits matched historical brokerage and clearing records. Actual sale and dividend reconciliation remained open."],
];

function Chapter({ name, children }: { name: keyof typeof chapters; children: ReactNode }) {
  return (
    <div id={name} className="scroll-mt-20">
      <ProjectSection title={chapters[name]} className="project-detail-section--curves border-t border-white/10" compactTop compactBottom fluidTitle>
        {children}
      </ProjectSection>
    </div>
  );
}

function Flow({ title, steps }: { title: string; steps: string[] }) {
  return (
    <figure className="rounded-xl border border-white/10 bg-[#10151b] p-5">
      <figcaption className="mb-4 font-bold text-white">{title}</figcaption>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-3">
        {steps.map((step, index) => (
          <li key={step} className="flex items-center gap-2 text-sm">
            {index > 0 && <span aria-hidden="true" className="text-[#ff7628]">→</span>}
            <span className="rounded border border-white/10 px-2.5 py-1.5">{step}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function PsxResearchStudy({ project }: { project: Project }) {
  return (
    <div className="text-base leading-7 text-[#c8cdd3]">
      <nav aria-label="Case study contents" className="border-b border-white/10 py-6">
        <p className="mb-2 font-bold text-white">In this case study</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {Object.entries(chapters).map(([id, title]) => (
            <li key={id}><a className="inline-block py-1 text-sm text-[#ff965a] underline-offset-4 hover:underline" href={`#${id}`}>{title}</a></li>
          ))}
        </ul>
      </nav>
      <div id="overview" className="scroll-mt-20"><ProjectOverview project={project} /></div>
      <Chapter name="alternatives">
        <p className="mb-5">I compared nine repositories through static reviews of source and documentation. Runtime benchmarks, exchange compatibility and production approval remained outside that review.</p>
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#10151b]">
          <table className="min-w-[680px] w-full text-left text-sm leading-6">
            <caption className="sr-only">Repository purpose, fit and decision</caption>
            <thead className="border-b border-white/15 text-[#ff965a]"><tr>{["Repository", "What it offered", "Fit and decision"].map(label => <th key={label} scope="col" className="p-3 sm:p-4">{label}</th>)}</tr></thead>
            <tbody>{repositories.map(([name, purpose, decision]) => (
              <tr key={name} className="border-b border-white/10 align-top last:border-0">
                <th scope="row" className="p-3 text-white sm:p-4">{name}</th><td className="p-3 sm:p-4">{purpose}</td><td className="p-3 sm:p-4">{decision}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </Chapter>
      <div id="academic" className="scroll-mt-20"><StrategyResearch /></div>
      <div id="market" className="scroll-mt-20"><MarketDataResearch /></div>
      <Chapter name="decisions">
        <ol className="ml-1 border-l border-[#ff7628]/45 pl-6">
          {decisions.map(([date, title, body]) => <li key={date} className="relative pb-5 last:pb-0"><span aria-hidden="true" className="absolute -left-[1.78rem] top-2 size-2 rounded-full bg-[#ff7628]" /><span className="text-sm font-bold text-[#ff965a]">{date} 2026</span><h3 className="font-bold text-white">{title}</h3><p>{body}</p></li>)}
        </ol>
      </Chapter>
      <div id="technology" className="scroll-mt-20"><TechnologyResearch /></div>
      <Chapter name="architecture">
        <div className="grid gap-4">
          <Flow title="Intended research pipeline" steps={["Permitted sources", "Ingestion", "Validation", "Reconciliation", "SQL publication", "Strategy research", "Simulation", "Risk analysis", "Reports"]} />
          <Flow title="Implemented on scoped reference data" steps={["Dated source files", "Hash & stage", "Check identity and price basis", "Reconcile observations", "Publish approved SQL views"]} />
          <Flow title="Implemented on synthetic data" steps={["Controlled fixtures", "Allocation rules", "Orders & cash ledger", "Risk and accounting checks", "Replayable reports"]} />
        </div>
        <p className="mt-4">The missing connection was a permitted, point-in-time historical ETF series joining published data to the simulator. A separate read-only quote diagnostic could inspect field consistency. It had no path to place an order.</p>
      </Chapter>
      <Chapter name="strategy">
        <p>The original rotation idea asked whether moving from one holding to another could cover trading costs. A four-stock momentum proposal narrowed the universe but still mixed stock selection with timing. Using one ETF made exposure timing the only strategy difference.</p>
        <ul className="my-4 list-disc space-y-2 pl-5 marker:text-[#ff7628]">
          <li><strong className="text-white">Buy and hold.</strong> Buy affordable whole lots once, then retain holdings, residual cash and dividends.</li>
          <li><strong className="text-white">Fixed 50% ETF and 50% cash.</strong> Rebalance toward half exposure at calendar-quarter ends under the same lot and liquidity constraints.</li>
          <li><strong className="text-white">Ten-month trend.</strong> Compare the month-end total-return close with its ten-month average. Target ETF exposure above the average and cash below it. A tie retains the prior target. The first possible fill occurs on a later eligible session.</li>
        </ul>
        <p>All three rules ran on invented paths with identical execution assumptions. The historical comparison never started. A missing total-return month blocks the signal, even when a raw closing price is available.</p>
      </Chapter>
      <div id="ledger" className="scroll-mt-20"><ProjectHighlights project={project} sectionNumber={1} /></div>
      <Chapter name="challenges">
        <div className="grid gap-4 md:grid-cols-2">{issues.map(([title, investigation, fix, check]) => (
          <article key={title} className="project-detail-card rounded-xl border p-5">
            <h3 className="mb-3 text-lg font-bold text-white">{title}</h3>
            <dl className="space-y-2 text-sm leading-6">{[["Investigation", investigation], ["Correction", fix], ["Verification", check]].map(([label, value]) => <div key={label}><dt className="font-bold text-[#ff965a]">{label}</dt><dd>{value}</dd></div>)}</dl>
          </article>
        ))}</div>
      </Chapter>
      <Chapter name="verification">
        <dl className="grid gap-4 sm:grid-cols-2">{metrics.map(([value, label, detail]) => (
          <div key={label} className="project-detail-card rounded-xl border p-5"><dt className="text-sm font-bold text-white">{label}</dt><dd className="my-2 text-3xl font-black text-[#ff7628]">{value}</dd><dd>{detail}</dd></div>
        ))}</dl>
        <p className="mt-5">The SQL catalog contained 33 tables, 15 views, 9 procedures, 13 functions and 13 triggers. The final integrity check completed without a reported error. No real capital was risked in automated strategy tests.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <Flow title="Order states" steps={["Created", "Scheduled attempts 1–5", "Filled or expired"]} />
          <Flow title="Cash settlement" steps={["Fill", "Reserved debit or receivable", "Dated settlement"]} />
          <Flow title="SQL test isolation" steps={["Explicit test target", "Same-connection check", "Rollback fixtures"]} />
        </div>
      </Chapter>
      <Chapter name="closure">
        <p>With limited capital, one regular lot can consume much of an allocation. Spread, commissions and data costs therefore matter even when a signal changes infrequently. The tests showed how the ledger responds to these costs. Establishing an investment advantage would also require licensed history, dated distributions, realistic liquidity and an after-cost comparison with a passive holding.</p>
        <p className="mt-4">Even a hypothetical three percentage point annual advantage over a passive investment would yield the following incremental amounts before extra costs and tax.</p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-[#10151b]">
          <table className="min-w-[360px] w-full text-left text-sm">
            <caption className="p-3 text-left text-white">Hypothetical arithmetic only. Capital × 3%. No forecast or backtest.</caption>
            <thead className="border-y border-white/10 text-[#ff965a]"><tr><th scope="col" className="p-3">Capital (PKR)</th><th scope="col" className="p-3">Additional annual benefit (PKR)</th></tr></thead>
            <tbody>{[30000,35000,100000,250000,500000,1000000].map(capital=><tr key={capital} className="border-b border-white/10 last:border-0"><th scope="row" className="p-3 font-medium text-white">{capital.toLocaleString()}</th><td className="p-3">{(capital*.03).toLocaleString()}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mt-4">At PKR 30,000 that hypothetical PKR 900 would still need to cover spreads, brokerage, data access, fixed operating expenses and my time. ETF regular-market lots of 500 units constrain allocation, and thin liquidity can delay or prevent fills. The synthetic adverse-gap fixture lost approximately 44.34% from its starting capital. Its monthly signal and cash controls worked as specified, yet the gap occurred before a protective sale could execute.</p>
        <p className="mt-4 font-bold text-white">Engineering prototype completed. Active trading platform development discontinued following financial and data-access feasibility assessment on 4 December 2026.</p>
      </Chapter>
      <Chapter name="lessons">
        <p>The prototype taught me to establish permitted historical data and a measurable economic hurdle before expanding a data platform. The nine static repository reviews helped me reuse ideas without adopting large frameworks. Tests proved accounting and data-validation behavior, while the investment hypothesis still needed a real historical comparison. The decision to stop prevented sunk development time from becoming a reason to spend more.</p>
        <h3 className="mt-5 font-bold text-white">What I Would Do Differently</h3>
        <p className="mt-2">I would begin with a small, permitted ETF history, one predeclared hypothesis, a comparable passive benchmark, realistic execution costs and clear stop criteria. I would validate that the likely incremental benefit can pay for data and operating costs before building additional infrastructure or considering real capital.</p>
      </Chapter>
      <div id="references" className="scroll-mt-20"><ResearchReferences /></div>
    </div>
  );
}
