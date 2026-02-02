import { Checklist } from "@/components/checklist";
import { ResourceCard } from "@/components/resource-card";
import { Section } from "@/components/section";

const safetyPillars = [
  {
    title: "Plan Every Lift",
    description:
      "Start with a documented lifting plan that captures the load path, crane capacity, rigging configuration, ground stability, and environmental conditions. Reassess whenever site conditions change.",
  },
  {
    title: "Competent People",
    description:
      "Assign certified operators, signal persons, riggers, and spotters. Validate credentials and conduct toolbox talks that clarify roles, hand signals, and emergency actions.",
  },
  {
    title: "High-Visibility Communication",
    description:
      "Combine line-of-sight, radio, and standard ASME B30 hand signals. Establish a single point of contact who can issue the stop command instantly.",
  },
  {
    title: "Continuous Monitoring",
    description:
      "Track wind, load weights, ground bearing pressure, and crane performance data. Log each lift and near miss to improve future planning.",
  },
];

const riskControls = [
  {
    phase: "Site Preparation",
    controls: [
      "Verify utility locates and overhead clearances.",
      "Assess ground bearing capacity; design mats or crane pads before mobilization.",
      "Lock out or reposition nearby equipment that could swing into the load path.",
    ],
  },
  {
    phase: "Rigging Setup",
    controls: [
      "Inspect slings, shackles, spreader bars, and hardware for defects and proper ratings.",
      "Calculate total weight including rigging gear, hooks, and environmental loads from wind or ice.",
      "Confirm the center of gravity and adjust pick points for balanced lifting.",
    ],
  },
  {
    phase: "Operational Controls",
    controls: [
      "Complete a dry run with the load just off the ground to test stability and signaling.",
      "Maintain exclusion zones with barriers and spotters; never allow personnel under a suspended load.",
      "Document all stops, unexpected movements, or alarms and reset before resuming the lift.",
    ],
  },
];

const checklists = [
  {
    title: "Pre-Lift",
    items: [
      "Review lift plan, crane chart, and weather forecast with the crew.",
      "Inspect crane daily: outriggers, tires/tracks, hydraulic systems, load moment indicators.",
      "Verify rigging gear tags, sling angles, and capacity reductions.",
      "Test communication devices and establish emergency stop words.",
    ],
  },
  {
    title: "During Operation",
    items: [
      "Keep load within the safe operating radius and below capacity limits.",
      "Use smooth, deliberate controls to prevent shock loading.",
      "Monitor wind gusts; pause if sustained wind exceeds limits for the configuration.",
      "Maintain exclusion zones and enforce spotter hand signals.",
    ],
  },
  {
    title: "Post-Lift",
    items: [
      "Lower load to stable supports and release rigging tension gradually.",
      "Inspect rigging for damage, document findings, and store gear properly.",
      "Log lift details, issues, and lessons learned in the lift register.",
      "Reset crane to travel position; secure boom, outriggers, and safety devices.",
    ],
  },
];

const resources = [
  {
    title: "OSHA 1926 Subpart CC",
    summary:
      "Official OSHA regulations for cranes and derricks in construction covering operator certification, inspections, and assembly/disassembly requirements.",
    link: "https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1400",
  },
  {
    title: "ASME B30.5 Mobile and Locomotive Cranes",
    summary:
      "Industry consensus standard detailing load charts, inspection criteria, signaling, and operational practices for mobile cranes.",
    link: "https://www.asme.org/codes-standards/find-codes-standards/b30-5-mobile-and-locomotive-cranes",
  },
  {
    title: "NCCCO Crane Operator Certification",
    summary:
      "Credentialing body recognized across North America for crane operators, riggers, and signal persons with study guides and practical testing.",
    link: "https://www.nccco.org/",
  },
  {
    title: "CPWR Lift Planning Toolbox",
    summary:
      "Free planning templates, job hazard analysis forms, and safety meeting resources tailored for crane activities on job sites.",
    link: "https://www.cpwr.com/research/research-to-practice-solutions/safety-culture/lift-planning/",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 text-white">
      <div className="absolute inset-x-10 top-40 h-[32rem] rounded-full bg-emerald-500/20 blur-3xl" />
      <header className="relative border-b border-white/10 bg-slate-950/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-24">
          <div className="max-w-2xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/50 bg-emerald-400/10 px-4 py-1 text-sm font-medium text-emerald-200">
              Crane Safety Playbook
            </span>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Execute every lift with confidence, discipline, and zero harm.
            </h1>
            <p className="text-lg text-slate-300">
              A practical reference for construction leaders, lift directors,
              and crane operators to plan, communicate, and deliver safe crane
              operations in complex environments.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#pillars"
                className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/40 transition hover:bg-emerald-400"
              >
                Explore Safety Pillars
              </a>
              <a
                href="#checklists"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-emerald-300 hover:text-emerald-200"
              >
                Downloadable Checklists
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur lg:p-8">
              <div className="text-sm uppercase tracking-[0.3em] text-emerald-200">
                Critical Metrics
              </div>
              <dl className="mt-6 grid grid-cols-2 gap-6 text-left text-slate-200">
                <div>
                  <dt className="text-sm text-slate-400">Common Failure</dt>
                  <dd className="mt-2 text-3xl font-semibold text-white">
                    45%
                  </dd>
                  <p className="mt-1 text-xs text-slate-400">
                    Crane tip-overs due to unstable ground or outriggers.
                  </p>
                </div>
                <div>
                  <dt className="text-sm text-slate-400">Top Control</dt>
                  <dd className="mt-2 text-3xl font-semibold text-white">
                    3x
                  </dd>
                  <p className="mt-1 text-xs text-slate-400">
                    Increased safety with engineered lift planning.
                  </p>
                </div>
                <div>
                  <dt className="text-sm text-slate-400">Training Cycle</dt>
                  <dd className="mt-2 text-3xl font-semibold text-white">
                    90 days
                  </dd>
                  <p className="mt-1 text-xs text-slate-400">
                    Recommended interval for operator competency checks.
                  </p>
                </div>
                <div>
                  <dt className="text-sm text-slate-400">Near Miss Ratio</dt>
                  <dd className="mt-2 text-3xl font-semibold text-white">
                    1:5
                  </dd>
                  <p className="mt-1 text-xs text-slate-400">
                    Record near misses to predict and prevent incidents.
                  </p>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </header>

      <main className="relative mx-auto flex max-w-6xl flex-col gap-16 px-6 py-16 lg:gap-20 lg:py-24">
        <Section
          id="pillars"
          eyebrow="Foundations"
          title="Four pillars of crane safety excellence"
          description="Build a safety culture that anticipates hazards, empowers competent people, enforces controls, and learns from every lift."
        >
          <div className="grid gap-6 md:grid-cols-2">
            {safetyPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 shadow-lg"
              >
                <h3 className="text-xl font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          eyebrow="Hazard Controls"
          title="Lifecycle controls for every phase of the lift"
          description="Integrate engineering, administrative, and procedural safeguards from site preparation through demobilization."
        >
          <div className="grid gap-8 lg:grid-cols-3">
            {riskControls.map((phase) => (
              <div
                key={phase.phase}
                className="rounded-2xl border border-white/10 bg-slate-900/70 p-6"
              >
                <h3 className="text-lg font-semibold text-white">
                  {phase.phase}
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-300">
                  {phase.controls.map((control) => (
                    <li key={control} className="flex items-start gap-3">
                      <span className="mt-1 h-2 w-2 flex-none rounded-full bg-emerald-500" />
                      <span>{control}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="checklists"
          eyebrow="Execution"
          title="Checklists to standardize every crane operation"
        >
          <div className="grid gap-6 lg:grid-cols-3">
            {checklists.map((checklist) => (
              <Checklist
                key={checklist.title}
                title={checklist.title}
                items={checklist.items}
              />
            ))}
          </div>
        </Section>

        <Section
          eyebrow="Capability Building"
          title="Competency progression for crane crews"
          description="Track development against role-specific skills. Use this matrix to schedule refreshers, mentorship, and third-party evaluations."
        >
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <table className="w-full border-collapse bg-slate-900/70 text-sm text-slate-200">
              <thead className="bg-slate-800/80 text-xs uppercase tracking-[0.2em] text-emerald-200">
                <tr>
                  <th className="px-4 py-3 text-left">Role</th>
                  <th className="px-4 py-3 text-left">Core Skills</th>
                  <th className="px-4 py-3 text-left">Verification</th>
                  <th className="px-4 py-3 text-left">Refresher</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-white/5">
                  <td className="px-4 py-4 font-semibold text-white">
                    Crane Operator
                  </td>
                  <td className="px-4 py-4">
                    Load charts, dynamic capacity, control response, emergency
                    lowering.
                  </td>
                  <td className="px-4 py-4">
                    NCCCO certification, simulator evaluation, annual ride-along
                    audit.
                  </td>
                  <td className="px-4 py-4">Annual + after significant events</td>
                </tr>
                <tr className="border-t border-white/5">
                  <td className="px-4 py-4 font-semibold text-white">
                    Lift Director
                  </td>
                  <td className="px-4 py-4">
                    Lift planning, hazard analysis, emergency protocols,
                    documentation.
                  </td>
                  <td className="px-4 py-4">
                    Completed engineered lift plans, near-miss debriefs,
                    third-party review.
                  </td>
                  <td className="px-4 py-4">Semi-annual leadership workshop</td>
                </tr>
                <tr className="border-t border-white/5">
                  <td className="px-4 py-4 font-semibold text-white">
                    Rigger &amp; Signal Person
                  </td>
                  <td className="px-4 py-4">
                    Sling angle math, load control, ASME hand signals, tag line
                    management.
                  </td>
                  <td className="px-4 py-4">
                    Practical demonstration, peer assessment, video review of
                    critical lifts.
                  </td>
                  <td className="px-4 py-4">
                    Every 6 months + after gear change or incident
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        <Section
          eyebrow="Support"
          title="Trusted crane safety resources"
          description="Keep these references bookmarked for detailed regulatory guidance, best practices, and certification pathways."
        >
          <div className="grid gap-6 md:grid-cols-2">
            {resources.map((resource) => (
              <ResourceCard key={resource.title} {...resource} />
            ))}
          </div>
        </Section>
      </main>

      <footer className="relative border-t border-white/10 bg-slate-950/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Crane Safety Playbook. Built to help
            teams deliver zero-incident lifting operations.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#pillars"
              className="transition hover:text-emerald-300"
            >
              Safety Pillars
            </a>
            <a
              href="#checklists"
              className="transition hover:text-emerald-300"
            >
              Checklists
            </a>
            <a
              href="mailto:safety@craneteam.pro"
              className="transition hover:text-emerald-300"
            >
              Request a Workshop
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
