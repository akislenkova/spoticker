import { Eyebrow, Panel, PrimaryCta, SecondaryCta, SectionHeading } from "@/components/Landing";
import { CLOUD_NAMES, cheapestByGpu, matrixCounts, type CheapestPick } from "@/lib/landing-stats";
import { buildMatrix } from "@/lib/matrix";
import Link from "next/link";

export const revalidate = 1800;

export const metadata = {
  title: "Spoticker | The cheapest GPU that stays up",
  description:
    "Live GPU spot prices and eviction risk across seven providers, plus an agent that turns your Dockerfile into a placement plan.",
};

const BOARD_GPUS = ["H200", "H100", "A100 80GB", "L40S", "L4", "A10G"] as const;

const STEPS = [
  {
    n: "01",
    title: "Compare",
    body: "Every spot price and eviction rate we track, normalized to $/GPU/hr in one matrix. Connect AWS to add live Spot Placement Scores for your account.",
    tag: "free",
  },
  {
    n: "02",
    title: "Plan",
    body: "Drop in a Dockerfile, k8s manifest or Terraform file. Plan Mode ranks placements by cost and eviction risk and writes the diff to move there.",
    tag: "free",
  },
  {
    n: "03",
    title: "Deploy",
    body: "Launch the plan in your own cloud account and let Spoticker replace instances when they get evicted, inside spend caps you set.",
    tag: "pro · soon",
  },
];

const AUDIENCES = [
  ["ML engineers", "training runs that can checkpoint and resume"],
  ["Inference teams", "replicas that tolerate a node going away"],
  ["Startups", "a GPU budget that has to last the runway"],
  ["Research labs", "batch jobs, sweeps and evals"],
  ["Platform teams", "one view across every cloud you buy from"],
  ["AI agents", "the same data over MCP"],
];

function fmt(price: number) {
  return `$${price.toFixed(2)}`;
}

const RISK: Record<string, [string, string]> = {
  green: ["#00ff88", "low"],
  yellow: ["#ffd166", "medium"],
  red: ["#ff6b6b", "high"],
};

function RiskDot({ risk }: { risk: string }) {
  const r = RISK[risk];
  if (!r) return <span className="text-[#4a6a58]">n/a</span>;
  return (
    <span className="inline-flex items-center gap-1.5 text-[#80b898]">
      <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: r[0] }} />
      {r[1]}
    </span>
  );
}

function LiveBoard({ picks }: { picks: CheapestPick[] }) {
  return (
    <Panel className="p-5">
      <div className="flex items-center justify-between mb-4">
        <p className="font-mono text-xs text-[#c8f0dc] tracking-wider">cheapest low-risk spot right now</p>
        <span className="flex items-center gap-2 font-mono text-[10px] text-[#42c880] tracking-[0.2em] uppercase">
          <span className="status-dot" /> live
        </span>
      </div>
      {picks.length === 0 ? (
        <p className="font-mono text-xs text-[#80b898]">&gt;_ waiting for scraper data…</p>
      ) : (
        <table className="w-full font-mono text-xs">
          <thead>
            <tr className="text-[9px] uppercase tracking-wider text-[#80b898]">
              <th className="text-left font-normal pb-2">GPU</th>
              <th className="text-right font-normal pb-2">$/GPU/hr</th>
              <th className="text-left font-normal pb-2 pl-4">Where</th>
              <th className="text-right font-normal pb-2">Risk</th>
            </tr>
          </thead>
          <tbody>
            {picks.map((p) => (
              <tr key={p.gpu} className="border-t border-[rgba(0,255,136,0.06)]">
                <td className="py-2 text-[#c8f0dc]">{p.gpu}</td>
                <td className="py-2 text-right text-[#00ff88]">{fmt(p.price)}</td>
                <td className="py-2 pl-4 text-[#8ec4a6] truncate max-w-[160px]">
                  {p.cloud} <span className="text-[#4a6a58]">{p.region}</span>
                </td>
                <td className="py-2 text-right"><RiskDot risk={p.risk} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <Link
        href="/matrix"
        className="mt-4 inline-block font-mono text-[11px] text-[#42c880] hover:text-[#00ff88] tracking-wide"
      >
        open the full matrix →
      </Link>
    </Panel>
  );
}

function PlanDemo({ pick }: { pick: CheapestPick | undefined }) {
  return (
    <Panel className="p-5 space-y-3 font-mono text-xs">
      <div className="flex items-center justify-between">
        <p className="text-[#c8f0dc] tracking-wider">plan mode</p>
        <span className="text-[10px] text-[#4a6a58] uppercase tracking-[0.2em]">example</span>
      </div>

      <div className="ml-auto max-w-[85%] rounded border border-[rgba(0,255,136,0.12)] bg-[rgba(0,255,136,0.04)] px-3 py-2 text-[#c8f0dc]">
        <span className="text-[#4a6a58]">uploaded</span> Dockerfile, train.yaml
        <p className="mt-1 text-[#8ec4a6]">Fine-tune a 70B model, 8× H100, ~12 hours, can resume from checkpoints.</p>
      </div>

      <div className="max-w-[90%] rounded border border-[rgba(0,255,136,0.25)] bg-[rgba(0,40,24,0.5)] px-3 py-2 space-y-2">
        <p className="text-[#8ec4a6]">
          <span className="text-[#00ff88]">&gt;_</span> Parsed 8× H100, checkpointing every 30 min. Ranked
          placements by cost and eviction risk.
        </p>
        {pick ? (
          <div className="rounded border border-[rgba(0,255,136,0.15)] px-3 py-2">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#42c880]">best fit · live price</p>
            <p className="mt-1 text-[#c8f0dc]">
              {pick.cloud} {pick.region}
            </p>
            <p className="text-[#8ec4a6]">
              {fmt(pick.price)}/GPU/hr · {fmt(pick.price * 8)}/hr for 8 GPUs
            </p>
          </div>
        ) : null}
        <p className="text-[#8ec4a6]">
          Report, deployment diff and migration plan are ready. <span className="text-[#00ff88]">Apply?</span>
        </p>
      </div>

      <div className="ml-auto max-w-[85%] w-fit rounded border border-[rgba(0,255,136,0.12)] bg-[rgba(0,255,136,0.04)] px-3 py-2 text-[#c8f0dc]">
        show me the diff
      </div>

      <pre className="rounded bg-[rgba(0,0,0,0.35)] px-3 py-2 text-[11px] leading-relaxed overflow-x-auto">
        <span className="text-[#ff6b6b]">-  nodeSelector: {"{"} pool: on-demand-a100 {"}"}</span>
        {"\n"}
        <span className="text-[#00ff88]">+  nodeSelector: {"{"} pool: spot-h100 {"}"}</span>
        {"\n"}
        <span className="text-[#00ff88]">+  tolerations: [{"{"} key: spot, effect: NoSchedule {"}"}]</span>
      </pre>
    </Panel>
  );
}

export default async function Home() {
  const matrix = await buildMatrix();
  const picks = cheapestByGpu(matrix, [...BOARD_GPUS]);
  const counts = matrixCounts(matrix);
  const h100 = picks.find((p) => p.gpu === "H100");

  return (
    <main className="min-h-screen px-6 pb-16">
      <div className="max-w-6xl mx-auto space-y-24">
        {/* Hero */}
        <section className="pt-14 grid gap-10 lg:grid-cols-[1.1fr_1fr] items-center">
          <div className="animate-fade-in-up space-y-5">
            <Eyebrow>Spoticker</Eyebrow>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#c8f0dc] leading-[1.1]">
              The cheapest GPU
              <br />
              <span className="text-[#00ff88] neon-glow">that stays up.</span>
            </h1>
            <p className="text-[#8ec4a6] text-sm font-mono leading-relaxed max-w-xl">
              &gt;_ {counts.prices.toLocaleString()} live spot prices across {counts.providers} providers and{" "}
              {counts.regions} regions, with eviction risk next to every one. Free, no sign-in.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <PrimaryCta href="/matrix">Open the matrix</PrimaryCta>
              <SecondaryCta href="/plan">Analyze a workload</SecondaryCta>
            </div>
          </div>
          <LiveBoard picks={picks} />
        </section>

        {/* Provider strip */}
        <section className="space-y-3">
          <p className="font-mono text-[10px] tracking-[0.25em] text-[#4a6a58] uppercase text-center">
            Monitoring spot markets on
          </p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 font-mono text-sm text-[#8ec4a6] tracking-wider">
            {Object.values(CLOUD_NAMES).map((name) => (
              <span key={name}>{name}</span>
            ))}
          </div>
        </section>

        {/* Plan Mode demo */}
        <section className="grid gap-10 lg:grid-cols-[1fr_1.1fr] items-center">
          <SectionHeading eyebrow="Plan Mode" title="From Dockerfile to placement in one step.">
            Upload what you already deploy. Spoticker reads the GPU count, runtime and
            checkpointing, ranks every live option, and hands back a report, a diff and a
            migration plan. Free: 1 analysis a day, 3 with AWS connected.
          </SectionHeading>
          <PlanDemo pick={h100} />
        </section>

        {/* How it works */}
        <section className="space-y-8" id="how-it-works">
          <SectionHeading eyebrow="How it works" title="Compare. Plan. Deploy.">
            The first two are live and free. Deploy is the Pro tier, coming next.
          </SectionHeading>
          <div className="grid gap-4 md:grid-cols-3">
            {STEPS.map((s) => (
              <Panel key={s.n} className="p-5 space-y-3" highlight={s.n === "03"}>
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase">
                  <span className="text-[#42c880]">{s.n}</span>
                  <span className="text-[#4a6a58]">{s.tag}</span>
                </div>
                <h3 className="text-lg font-semibold text-[#c8f0dc]">{s.title}</h3>
                <p className="text-sm text-[#8ec4a6] leading-relaxed">{s.body}</p>
              </Panel>
            ))}
          </div>
        </section>

        {/* Who it's for */}
        <section className="space-y-8">
          <SectionHeading eyebrow="Who it's for" title="Built for anyone renting GPUs by the hour." />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {AUDIENCES.map(([who, what]) => (
              <div
                key={who}
                className="rounded border border-[rgba(0,255,136,0.08)] bg-[rgba(4,14,10,0.6)] px-4 py-3"
              >
                <p className="font-mono text-sm text-[#c8f0dc]">{who}</p>
                <p className="font-mono text-xs text-[#80b898] mt-1">{what}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing teaser */}
        <section className="space-y-8">
          <SectionHeading eyebrow="Pricing" title="Free to look. Cheap to run." />
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ["$0", "Matrix, MCP and Plan Mode. Free forever."],
              ["$20/mo", "Pro: 30 analyses a day and 10 managed instances."],
              ["$2.99", "Per extra managed instance, per month."],
            ].map(([big, label]) => (
              <Panel key={big} className="p-5">
                <p className="text-3xl font-bold text-[#00ff88] neon-glow">{big}</p>
                <p className="mt-2 font-mono text-xs text-[#8ec4a6] leading-relaxed">{label}</p>
              </Panel>
            ))}
          </div>
          <Link href="/pricing" className="inline-block font-mono text-sm text-[#42c880] hover:text-[#00ff88]">
            See plans →
          </Link>
        </section>

        {/* Closing CTA */}
        <section>
          <Panel highlight className="px-8 py-12 text-center space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#c8f0dc] cursor-blink">
              Stop overpaying for GPUs
            </h2>
            <p className="font-mono text-sm text-[#8ec4a6]">
              Spot is often a fraction of on-demand. Know where it&apos;s cheapest and where it&apos;ll last.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <PrimaryCta href="/matrix">Open the matrix</PrimaryCta>
              <SecondaryCta href="/pricing">Join the Pro waitlist</SecondaryCta>
            </div>
          </Panel>
        </section>
      </div>
    </main>
  );
}
