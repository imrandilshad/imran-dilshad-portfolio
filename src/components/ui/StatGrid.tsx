import { CountUp } from "@/components/animations/CountUp";
import { Reveal } from "@/components/animations/Reveal";
import type { Stat } from "@/types/portfolio";

interface StatGridProps {
  stats: Stat[];
}

/** Bordered 2×2 / 1×4 grid of headline numbers, animated with CountUp. */
export function StatGrid({ stats }: StatGridProps) {
  return (
    <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-surface/60 backdrop-blur lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Reveal
          key={stat.label}
          delay={index * 0.08}
          className="group relative flex flex-col border-line p-6 transition-colors hover:bg-accent-soft/40 sm:p-8 lg:[&:not(:last-child)]:border-r max-lg:[&:nth-child(-n+2)]:border-b max-lg:[&:nth-child(odd)]:border-r"
        >
          <dt className="text-sm text-muted">{stat.label}</dt>
          <dd className="order-first mb-2 text-gradient font-mono text-4xl font-semibold tracking-tight sm:text-5xl">
            <CountUp value={stat.value} />
          </dd>
        </Reveal>
      ))}
    </dl>
  );
}
