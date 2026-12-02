import { Eyebrow, Panel, PrimaryCta, SectionHeading } from "@/components/Landing";
import WaitlistForm from "@/components/WaitlistForm";

export const metadata = {
  title: "Spoticker | Pricing",
  description: "Free spot price matrix. Pro provisioning in your own cloud account for $20/month.",
};

type Tier = {
  name: string;
  status: string;
  price: string;
  unit: string;
  pitch: string;
  features: string[];
  highlight?: boolean;
};

const TIERS: Tier[] = [
  {
    name: "Free",
    status: "live",
    price: "$0",
    unit: "forever",
    pitch: "See every spot price and plan where to run.",
    features: [
      "Spot price matrix across 7 providers",
      "Eviction rates for AWS and Azure",
      "MCP server for agents and IDEs",
      "Plan Mode: 1 analysis/day, 3 with AWS connected",
      "Live Spot Placement Scores with read-only AWS connect",
    ],
  },
  {
    name: "Pro",
    status: "coming soon",
    price: "$20",
    unit: "/month",
    pitch: "Launch the plan in your own AWS account and keep it running.",
    features: [
      "Everything in Free",
      "Plan Mode: 30 analyses a day",
      "Deploy a plan to your AWS account in one click",
      "10 managed instances included",
      "$2.99/month per extra managed instance",
      "Automatic replacement when an instance is evicted",
      "Spend caps, allowed regions and instance types",
    ],
    highlight: true,
  },
  {
    name: "Enterprise",
    status: "later",
    price: "Custom",
    unit: "contract",
    pitch: "Pro for organizations with many accounts and a security review.",
    features: [
      "Everything in Pro",
      "Provisioning on Azure and GCP",
      "Multiple cloud accounts, teams and roles",
      "Approval before launches over a set cost",
      "SSO, audit log, SLA",
      "Annual billing by invoice",
    ],
  },
];

const FAQ = [
  [
    "Who pays for the GPUs?",
    "You do, directly to your cloud provider, at spot rates. Spoticker never resells compute; Pro is a fee for the software that places and manages it.",
  ],
  [
    "What counts as a managed instance?",
    "Any instance Spoticker launched and is keeping alive in your account. Pro includes 10 at a time; each one above that is $2.99 a month.",
  ],
  [
    "What happens when a spot instance is evicted?",
    "On Pro, Spoticker relaunches it in the next-best region or instance type from your plan, within the spend cap and limits you set.",
  ],
  [
    "What access does Spoticker get to my AWS account?",
    "Today, a read-only role used for Spot Placement Scores. Pro adds a separate, opt-in role that can only launch and terminate instances Spoticker tagged.",
  ],
  [
    "When does Pro launch?",
    "AWS first. Join the waitlist and we'll email you when it opens.",
  ],
];

function TierCard({ tier }: { tier: Tier }) {
  return (
    <Panel highlight={tier.highlight} className="p-6 flex flex-col gap-5">
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-sm font-semibold tracking-[0.18em] uppercase text-[#c8f0dc]">
            {tier.name}
          </h2>
          <span
            className={`font-mono text-[10px] tracking-[0.2em] uppercase ${
              tier.status === "live" ? "text-[#00ff88]" : "text-[#4a6a58]"
            }`}
          >
            {tier.status === "live" && <span className="status-dot mr-1.5 align-middle" />}
            {tier.status}
          </span>
        </div>
        <p className="font-mono text-xs text-[#8ec4a6] leading-relaxed">{tier.pitch}</p>
      </div>

      <p className="flex items-baseline gap-1.5">
        <span className={`text-4xl font-bold ${tier.highlight ? "text-[#00ff88] neon-glow" : "text-[#c8f0dc]"}`}>
          {tier.price}
        </span>
        <span className="font-mono text-xs text-[#80b898]">{tier.unit}</span>
      </p>

      <ul className="space-y-2 flex-1">
        {tier.features.map((f) => (
          <li key={f} className="flex gap-2 font-mono text-xs text-[#a0dfc0] leading-relaxed">
            <span className="text-[#42c880] shrink-0">+</span>
            {f}
          </li>
        ))}
      </ul>

      {tier.name === "Free" ? (
        <PrimaryCta href="/matrix">Open the matrix</PrimaryCta>
      ) : (
        <WaitlistForm
          tier={tier.name === "Pro" ? "pro" : "enterprise"}
          cta={tier.name === "Pro" ? "Join waitlist" : "Get in touch"}
        />
      )}
    </Panel>
  );
}

export default function PricingPage() {
  return (
    <main className="min-h-screen px-6 pb-16">
      <div className="max-w-6xl mx-auto space-y-20">
        <section className="pt-14 space-y-3 text-center animate-fade-in-up">
          <Eyebrow>Pricing</Eyebrow>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#c8f0dc] cursor-blink">
            Free to look. Cheap to run.
          </h1>
          <p className="mx-auto max-w-2xl font-mono text-sm text-[#8ec4a6] leading-relaxed">
            &gt;_ The matrix is free. Pro launches your plan on spot in your own cloud account and keeps
            it running through evictions. You pay your cloud for compute, never us.
          </p>
        </section>

        <section className="grid gap-5 lg:grid-cols-3 items-stretch">
          {TIERS.map((t) => (
            <TierCard key={t.name} tier={t} />
          ))}
        </section>

        <section className="space-y-6">
          <SectionHeading eyebrow="Example" title="What Pro costs at 20 instances." />
          <Panel className="p-6 font-mono text-sm max-w-xl">
            <div className="flex justify-between text-[#8ec4a6]">
              <span>Pro base (10 instances included)</span>
              <span>$20.00</span>
            </div>
            <div className="flex justify-between text-[#8ec4a6] mt-2">
              <span>10 extra instances × $2.99</span>
              <span>$29.90</span>
            </div>
            <div className="flex justify-between text-[#c8f0dc] mt-3 pt-3 border-t border-[rgba(0,255,136,0.1)]">
              <span>Spoticker, per month</span>
              <span className="text-[#00ff88]">$49.90</span>
            </div>
            <p className="mt-3 text-xs text-[#4a6a58]">GPU compute is billed by your cloud provider at spot rates.</p>
          </Panel>
        </section>

        <section className="space-y-6">
          <SectionHeading eyebrow="FAQ" title="Questions" />
          <div className="grid gap-4 md:grid-cols-2">
            {FAQ.map(([q, a]) => (
              <div
                key={q}
                className="rounded border border-[rgba(0,255,136,0.08)] bg-[rgba(4,14,10,0.6)] px-5 py-4"
              >
                <p className="font-mono text-sm text-[#c8f0dc]">{q}</p>
                <p className="mt-2 text-sm text-[#8ec4a6] leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
