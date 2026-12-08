import { Reveal } from "@/components/animations/Reveal";
import { Section } from "@/components/ui/Section";
import { workProcess } from "@/data/services";

export function WorkProcess() {
  return (
    <Section
      id="process"
      eyebrow="How I work"
      title={
        <>
          From requirement to <span className="text-gradient">production.</span>
        </>
      }
      description="A delivery loop shaped by years of shipping enterprise features alongside product, design, and engineering teams."
      className="bg-surface-2/40"
    >
      <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <span
          aria-hidden="true"
          className="absolute top-11 right-[12%] left-[12%] hidden h-px bg-[linear-gradient(90deg,var(--accent),var(--accent-2))] opacity-40 lg:block"
        />
        {workProcess.map(({ title, description, icon: Icon }, index) => (
          <Reveal
            as="li"
            key={title}
            delay={index * 0.08}
            className="group relative rounded-2xl border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_20px_50px_-24px_var(--glow)]"
          >
            <div className="flex items-center justify-between">
              <span className="relative flex size-11 items-center justify-center rounded-xl border border-accent/30 bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-accent-fg">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="font-mono text-xs text-muted">Step {index + 1}</span>
            </div>
            <h3 className="mt-5 text-lg font-semibold text-fg">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
