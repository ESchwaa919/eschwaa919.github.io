import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  FileText,
  ClipboardList,
  Ticket,
  GitBranch,
  Code2,
  Wand2,
  GitPullRequest,
  ShieldAlert,
  Rocket,
  Eye,
  Flag,
  Activity,
  User,
  Compass,
  Layers,
  Bot,
  ShieldCheck,
  GraduationCap,
  Brain,
  ArrowRight,
  Sparkles,
  Calendar,
  Github,
} from "lucide-react";
import SEOHead from "@/components/SEOHead";
import SdlcSectionNav from "@/components/SdlcSectionNav";
import { StructuredData, organizationSchema } from "@/components/StructuredData";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { getLiveFieldNoteForStage, type FieldNoteStage } from "@/constants/fieldNotes";

// The 12-stage delivery lifecycle. Copy authored verbatim (UK English, no em dashes).
// `fieldNoteStage` links a stage to its field note; the link shows only once that note has been published.
const stages: {
  number: string;
  title: string;
  phase: string;
  icon: typeof FileText;
  description: string;
  fieldNoteStage?: FieldNoteStage;
}[] = [
  {
    number: "01",
    title: "Spec",
    phase: "Define",
    icon: FileText,
    description:
      "Every piece of work begins as a written specification with explicit acceptance criteria. Tech-lead approval comes before anything else.",
    fieldNoteStage: "spec",
  },
  {
    number: "02",
    title: "Plan",
    phase: "Define",
    icon: ClipboardList,
    description:
      "An implementation plan sets out tasks, dependencies and acceptance criteria, turning the specification into a sequenced route.",
  },
  {
    number: "03",
    title: "Ticket",
    phase: "Define",
    icon: Ticket,
    description:
      "Linear issues are created from the approved specification before any code is written, so the backlog reflects the agreed scope.",
  },
  {
    number: "04",
    title: "Branch",
    phase: "Build",
    icon: GitBranch,
    description:
      "All work happens on feature branches off freshly-fetched origin/main, never main directly. Recently-merged PRs are scanned for conflicts before starting.",
  },
  {
    number: "05",
    title: "Implement",
    phase: "Build",
    icon: Code2,
    description:
      "A failing test comes first, then the change. Edits stay surgical, and every line traces back to the specification.",
    fieldNoteStage: "code",
  },
  {
    number: "06",
    title: "Simplify",
    phase: "Build",
    icon: Wand2,
    description:
      "A dedicated simplification pass runs before commit, removing accidental complexity while the change is still fresh.",
  },
  {
    number: "07",
    title: "PR",
    phase: "Review",
    icon: GitPullRequest,
    description:
      "A draft pull request carries a summary and a test plan. Builds must pass before the change is put forward for review.",
  },
  {
    number: "08",
    title: "Adversarial review",
    phase: "Review",
    icon: ShieldAlert,
    description:
      "An independent AI reviewer on a separate model tries to break the change. Findings are authoritative and fixed before merge. No agent self-merges schema, CI or infrastructure changes.",
    fieldNoteStage: "review",
  },
  {
    number: "09",
    title: "Verify behaviour",
    phase: "Ship",
    icon: Eye,
    description:
      "Before anything merges, the change is confirmed in a real environment, browser or live API, not just green tests. Anything only proxy-verified is logged as explicit verify-debt.",
    fieldNoteStage: "verification",
  },
  {
    number: "10",
    title: "Merge + CI/CD",
    phase: "Ship",
    icon: Rocket,
    description:
      "Once review is clean and the behaviour is verified, the change merges and the pipeline deploys automatically. Deploy status is checked and staging environments are auto-cleaned.",
    fieldNoteStage: "deploy",
  },
  {
    number: "11",
    title: "Prove it live",
    phase: "Ship",
    icon: Activity,
    description:
      "After deploy, the same behaviour is checked again in production, and the live system must report healthy. A green pipeline alone does not count as shipped.",
  },
  {
    number: "12",
    title: "Close the loop",
    phase: "Ship",
    icon: Flag,
    description:
      "Linear is updated to Done, and the backlog and trackers are refreshed so the next piece of work starts from an accurate picture.",
  },
];

// Visual grouping of the 12 stages into three phases (all stages stay
// visible; this only clusters them so the lifecycle reads with rhythm).
const phaseGroups = [
  { label: "Plan", caption: "Specify and sequence the work", numbers: ["01", "02", "03"] },
  { label: "Build", caption: "Make the change, safely", numbers: ["04", "05", "06", "07", "08"] },
  { label: "Ship", caption: "Verify, ship, then prove it live", numbers: ["09", "10", "11", "12"] },
];

// The layered agentic team. "human" and "sme" render in secondary (magenta),
// "ai" in primary (green), "gate" as a dashed primary gate.
const teamLayers = [
  {
    role: "Human tech lead",
    tag: "Human",
    tagKind: "human" as const,
    icon: User,
    description:
      "Sets direction and makes the decisions that matter. Owns the product calls and the priorities, and delegates execution to the orchestration layer.",
  },
  {
    role: 'Lead orchestrator, "Rune"',
    tag: "AI",
    tagKind: "ai" as const,
    icon: Compass,
    description:
      "The completeness and protocol conscience of the team, and the single human interface. Tracks the verify-debt ledger and a dropped-items watchlist so nothing stalls silently or is quietly called done.",
  },
  {
    role: "Per-project orchestrators",
    tag: "AI",
    tagKind: "ai" as const,
    icon: Layers,
    description:
      "One per engagement. Each owns its backlog, dispatches work and supervises its own workers, keeping projects isolated from one another.",
  },
  {
    role: "Worker agents",
    tag: "AI",
    tagKind: "ai" as const,
    icon: Bot,
    description:
      "Each takes one scoped task at a time: failing test first, then evidence-based self-verification before handing the change on.",
    cards: [
      { title: "Scoped task", detail: "One clear objective, owned end to end" },
      { title: "Test first", detail: "A failing test defines success" },
      { title: "Self-verify", detail: "Evidence gathered before hand-off" },
    ],
  },
  {
    role: "Specialist SME agents",
    tag: "AI · Advisory + Gate",
    tagKind: "sme" as const,
    icon: GraduationCap,
    description:
      "Domain expertise on demand, consulted by orchestrators and workers and able to gate work before it ships. Each reads the work the way the right specialist would, and the client-specific SMEs are trained on the client's own organisational brain: their standards, their approved content, their decision logic.",
    cards: [
      { title: "Marketing SMEs", detail: "Read a finished asset as its target audience would" },
      { title: "Compliance SMEs", detail: "Regulatory gates, such as regulated-industry copy rules" },
      { title: "Legal SMEs", detail: "Legal exposure and obligations" },
      { title: "Client-specific SMEs", detail: "Trained on the client's organisational brain" },
    ],
  },
  {
    role: "Independent adversarial reviewer",
    tag: "AI · Gate",
    tagKind: "gate" as const,
    icon: ShieldCheck,
    description:
      "A separate model that gates everything before it lands. It tries to break each change, and its findings must be resolved before merge.",
  },
];

// The standing protocol guardrails.
const guardrails = [
  {
    title: "Verify the behaviour, not the proxy",
    description:
      "Green tests are evidence, not proof. Work is done when the outcome is confirmed in the environment the user actually uses.",
  },
  {
    title: "Independent review before landing",
    description:
      "Nothing merges on its author's say-so. Schema, CI and infrastructure changes never self-merge.",
  },
  {
    title: "Fresh context always",
    description:
      "Branch from the current state and conflict-scan first, so no work is built on a stale picture of the codebase.",
  },
  {
    title: "Evidence before conclusion",
    description:
      "Follow the full chain before escalating a finding. A hypothesis that fits a question you already had is the one to distrust.",
  },
  {
    title: 'No silent stalls, no silent "done"',
    description:
      "All dispatched work is tracked to proven completion. Blocked is a status, not a disappearance.",
  },
  {
    title: "One team, one method",
    description:
      "Every engagement runs the same lifecycle and the same guardrails, so quality does not depend on who is on the keyboard.",
  },
];

const principles = [
  "Think before coding",
  "Simplicity first",
  "Surgical changes",
  "Goal-driven execution",
  "Verify behaviour",
  "Finish what you started",
];

// prefers-reduced-motion / IntersectionObserver availability, mirrored from useScrollReveal.
const prefersReducedMotion =
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasIntersectionObserver = typeof IntersectionObserver !== "undefined";

// Rune's mark: stroke-drawn glyph that draws in once (stave, upper branch,
// lower branch, check) when scrolled into view. Static under reduced motion.
const RuneMark = () => {
  const ref = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);
  const staticMark = prefersReducedMotion || !hasIntersectionObserver;

  useEffect(() => {
    if (staticMark) return;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [staticMark]);

  const stateClass = staticMark ? "is-static" : drawn ? "is-visible" : "";

  return (
    <svg
      ref={ref}
      className={`rune-mark w-14 h-14 text-primary ${stateClass}`}
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth={7.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="The Rune mark"
    >
      <path className="rune-p1" pathLength={1} d="M45 12 V108" />
      <path className="rune-p2" pathLength={1} d="M45 34 L88 12" />
      <path className="rune-p3" pathLength={1} d="M45 58 L88 36" />
      <path className="rune-p4" pathLength={1} d="M45 82 L64 100 L98 52" />
    </svg>
  );
};

const AiExpertSDLC = () => {
  const { ref: heroRef, isVisible: heroVisible } = useScrollReveal();
  const { ref: lifecycleRef, isVisible: lifecycleVisible } = useScrollReveal();
  const { ref: teamRef, isVisible: teamVisible } = useScrollReveal();
  const { ref: brainRef, isVisible: brainVisible } = useScrollReveal();
  const { ref: protocolRef, isVisible: protocolVisible } = useScrollReveal();
  const { ref: whoRef, isVisible: whoVisible } = useScrollReveal();
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollReveal();

  return (
    <div className="min-h-screen pt-32 pb-20">
      <SEOHead
        title="The AI Expert SDLC: Spec-Driven Agentic Delivery"
        description="How The AI Expert ships software: a 12-stage spec-driven lifecycle run by an orchestrated AI team under human direction. Behaviour is verified before merge, then proven again live after deploy."
        keywords="agentic software delivery, spec-driven development, AI software development lifecycle, adversarial review, AI orchestration, organizational brain, SME agents, agentic SDLC"
        canonicalUrl="/process/sdlc"
      />
      <StructuredData schema={organizationSchema} />

      {/* Hero */}
      <section className="container mx-auto px-4 mb-24 relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[500px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-secondary/5 rounded-full blur-3xl" />
        </div>

        <div
          ref={heroRef}
          className={`max-w-4xl mx-auto text-center space-y-6 relative z-10 transition-all duration-300 ${
            heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30">
            <Sparkles className="w-4 h-4 text-primary animate-pulse-glow" />
            <span className="text-sm font-heading text-primary tracking-wider">
              THE AI EXPERT · DELIVERY METHOD
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-heading leading-tight">
            <span className="text-foreground">THE AI EXPERT SDLC</span>
            <br />
            <span className="text-gradient-animate glow-green-intense">
              SPEC-DRIVEN AGENTIC DELIVERY
            </span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            The AI Expert SDLC is how we ship software with AI doing most of the typing. Every change starts as a written spec, is built by AI agents under a human lead, is checked by a second AI and a person before it merges, and is tested again in the live system after it ships. It's the method we use on our own products and on client builds.
          </p>

          <div className="flex flex-wrap gap-3 justify-center pt-2">
            {[
              { value: "12", label: "lifecycle stages" },
              { value: "6", label: "agent roles" },
              { value: "6", label: "core principles" },
              { value: "", label: "Human-directed · AI-executed" },
            ].map((chip, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-2 text-sm text-muted-foreground border border-border rounded-full px-4 py-2"
              >
                {chip.value && (
                  <strong className="text-foreground font-heading">
                    {chip.value}
                  </strong>
                )}
                {chip.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky "on this page" section nav with scrollspy */}
      <SdlcSectionNav />

      {/* Section A: The delivery lifecycle */}
      <section
        className="container mx-auto px-4 mb-24 scroll-mt-48 section-glow"
        id="lifecycle"
      >
        <div
          ref={lifecycleRef}
          className={`max-w-5xl mx-auto transition-all duration-300 ${
            lifecycleVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          <div className="text-center mb-12">
            <p className="text-sm font-heading text-primary tracking-wider mb-3">
              SECTION A
            </p>
            <h2 className="text-4xl md:text-5xl font-heading mb-4">
              <span className="text-gradient-animate glow-green">
                THE DELIVERY LIFECYCLE
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every piece of work travels the same spine, no shortcuts. Each
              stage has a clear exit condition before the next begins, so quality
              is built in rather than inspected afterwards.
            </p>
          </div>

          <div className="space-y-12">
            {phaseGroups.map((phase) => (
              <div key={phase.label}>
                {/* Phase header */}
                <div className="flex items-center gap-4 mb-5">
                  <span className="text-sm font-heading text-primary tracking-widest uppercase whitespace-nowrap">
                    {phase.label}
                  </span>
                  <span className="h-px flex-1 bg-primary/20" />
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {phase.caption}
                  </span>
                </div>

                <div className="space-y-4">
                  {stages
                    .filter((stage) => phase.numbers.includes(stage.number))
                    .map((stage) => {
                      const StageIcon = stage.icon;
                      const fieldNote = stage.fieldNoteStage
                        ? getLiveFieldNoteForStage(stage.fieldNoteStage)
                        : undefined;
                      return (
                        <Card key={stage.number} className="card-enhanced group">
                          <CardContent className="p-0">
                            <div className="flex items-stretch">
                              {/* Number rail */}
                              <div className="flex items-center justify-center w-16 md:w-20 flex-shrink-0 bg-primary/10 border-r border-primary/30">
                                <span className="text-2xl md:text-3xl font-heading text-primary">
                                  {stage.number}
                                </span>
                              </div>
                              {/* Body */}
                              <div className="flex items-start gap-4 p-5 md:p-6">
                                <div className="w-11 h-11 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110">
                                  <StageIcon className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                  <div className="flex items-center gap-3 mb-1 flex-wrap">
                                    <h3 className="text-xl font-heading text-foreground group-hover:text-primary transition-colors">
                                      {stage.title}
                                    </h3>
                                    <span className="text-[0.6rem] font-heading tracking-widest uppercase text-muted-foreground border border-border rounded px-2 py-0.5">
                                      {stage.phase}
                                    </span>
                                  </div>
                                  <p className="text-sm text-muted-foreground leading-relaxed">
                                    {stage.description}
                                  </p>
                                  {fieldNote && (
                                    <Link
                                      to={`/field-notes/${fieldNote.slug}`}
                                      className="inline-block mt-2 text-xs font-heading tracking-wide text-primary hover:underline"
                                    >
                                      From the field →
                                    </Link>
                                  )}
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section B: The agentic team */}
      <section className="container mx-auto px-4 mb-24 scroll-mt-48" id="team">
        <div
          ref={teamRef}
          className={`max-w-4xl mx-auto transition-all duration-300 ${
            teamVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="text-center mb-12">
            <p className="text-sm font-heading text-primary tracking-wider mb-3">
              SECTION B
            </p>
            <h2 className="text-4xl md:text-5xl font-heading mb-4">
              <span className="text-gradient-animate glow-green">
                THE AGENTIC TEAM THAT RUNS IT
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A layered organisation with a single human at the top for direction
              and decisions. Authority and accountability flow downward, evidence
              flows back up, and specialist reviewers gate the work before it
              lands.
            </p>
          </div>

          <div className="space-y-8">
            {teamLayers.map((layer, index) => {
              const LayerIcon = layer.icon;
              const accent =
                layer.tagKind === "human" || layer.tagKind === "sme"
                  ? "secondary"
                  : "primary";
              const isGate = layer.tagKind === "gate";
              return (
                <div key={index} className="relative">
                  <Card
                    className={`glass-card ${
                      isGate
                        ? "border border-dashed border-primary/40 bg-primary/[0.03]"
                        : accent === "secondary"
                        ? "border border-secondary/30"
                        : "border border-primary/20"
                    }`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border ${
                            accent === "secondary"
                              ? "bg-secondary/10 border-secondary/30"
                              : "bg-primary/10 border-primary/30"
                          }`}
                        >
                          <LayerIcon
                            className={`w-6 h-6 ${
                              accent === "secondary"
                                ? "text-secondary"
                                : "text-primary"
                            }`}
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2 flex-wrap">
                            <h3 className="text-xl font-heading text-foreground">
                              {layer.role}
                            </h3>
                            <span
                              className={`text-[0.6rem] font-heading tracking-widest uppercase rounded px-2 py-0.5 border ${
                                accent === "secondary"
                                  ? "text-secondary border-secondary/40"
                                  : "text-primary border-primary/40"
                              }`}
                            >
                              {layer.tag}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {layer.description}
                          </p>

                          {layer.cards && (
                            <div
                              className={`grid gap-3 mt-4 ${
                                layer.cards.length > 3
                                  ? "sm:grid-cols-2 lg:grid-cols-4"
                                  : "sm:grid-cols-3"
                              }`}
                            >
                              {layer.cards.map((c, ci) => (
                                <div
                                  key={ci}
                                  className="bg-background/40 border border-border rounded-lg p-3"
                                >
                                  <div className="text-sm font-heading text-foreground mb-1">
                                    {c.title}
                                  </div>
                                  <div className="text-xs text-muted-foreground">
                                    {c.detail}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  {/* Connector to next layer */}
                  {index < teamLayers.length - 1 && (
                    <div className="flex justify-center py-2">
                      <div className="w-px h-6 bg-gradient-to-b from-primary/50 to-transparent" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section C: The organizational brain */}
      <section
        className="container mx-auto px-4 mb-24 scroll-mt-48 section-glow"
        id="organizational-brain"
      >
        <div
          ref={brainRef}
          className={`max-w-4xl mx-auto transition-all duration-300 ${
            brainVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="text-center mb-12">
            <p className="text-sm font-heading text-primary tracking-wider mb-3">
              SECTION C
            </p>
            <h2 className="text-4xl md:text-5xl font-heading mb-4">
              <span className="text-gradient-animate glow-green">
                THE ORGANIZATIONAL BRAIN
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The SDLC is one instance of a bigger idea: turning what your best
              people know into capability your business owns.
            </p>
          </div>

          <Card className="glass-card border border-primary/20">
            <CardContent className="p-8 md:p-10">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0 border border-primary/30">
                  <Brain className="w-8 h-8 text-primary" />
                </div>
                <div className="space-y-4 text-muted-foreground leading-relaxed flex-1">
                  <p>
                    Every business already has a brain. It is just fragmented and
                    undocumented, spread across conversations, exceptions to
                    process and the instincts of your longest-serving people. That
                    is not a knowledge problem, it is a knowledge-access problem:
                    when a twenty-year veteran leaves, a decade of judgement leaves
                    with them.
                  </p>
                  <p>
                    Earlier attempts to fix this, the wikis and intranets and
                    knowledge bases, failed because they taxed the experts. They
                    asked busy people to stop working and document. Two things have
                    now changed. AI can capture the signal from the work itself,
                    from transcripts, winning proposals and decision threads, as a
                    by-product rather than an extra job. And models can apply that
                    captured judgement across real, messy, multi-step work.
                  </p>
                  <p>
                    So we turn knowledge into executable assets, not documents:
                    workflows, templates, and checklists with decision logic, and
                    SME agents that ask the questions your best person would ask.
                    Each is wrapped in governance and provenance, with permissions,
                    audit trails, humans on the high-impact calls, and learning you
                    own and can move between models. Closed against real outcomes,
                    it compounds.
                  </p>
                  <p>
                    The SDLC practises exactly this. The client-specific SMEs are
                    trained on a client's organisational brain, and the process
                    itself captures its own: specs, reports and decisions become
                    reusable memory, so every engagement makes the next one
                    sharper.
                  </p>

                  <div className="border-l-2 border-primary/50 pl-5 py-1">
                    <p className="text-xl md:text-2xl font-heading text-foreground">
                      You cannot clone yourself. You can now codify yourself.
                    </p>
                  </div>

                  <div className="pt-2">
                    <a
                      href="https://www.linkedin.com/pulse/how-build-organizational-brain-erik-schwartz-mhfge/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary hover:text-primary/80 transition-colors font-heading tracking-wide"
                    >
                      Read the full essay
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Section D: The standing protocol */}
      <section className="container mx-auto px-4 mb-24 scroll-mt-48 section-glow" id="protocol">
        <div
          ref={protocolRef}
          className={`max-w-6xl mx-auto transition-all duration-300 ${
            protocolVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          <div className="text-center mb-12">
            <p className="text-sm font-heading text-primary tracking-wider mb-3">
              SECTION D
            </p>
            <h2 className="text-4xl md:text-5xl font-heading mb-4">
              <span className="text-gradient-animate glow-green">
                THE STANDING PROTOCOL
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The guardrails that hold across every project and every change.
              They are the reason the lifecycle stays trustworthy at speed.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guardrails.map((g, index) => (
              <Card key={index} className="card-enhanced group h-full">
                <CardContent className="p-6">
                  <div className="w-9 h-1 bg-primary rounded mb-4 transition-all group-hover:w-14" />
                  <h3 className="text-lg font-heading text-foreground mb-2 group-hover:text-primary transition-colors">
                    {g.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {g.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Six core principles strip */}
          <div className="relative max-w-6xl mx-auto mt-10">
            <Card className="glass-card border border-primary/30 shadow-glow-card">
              <CardContent className="p-8">
                <p className="text-sm font-heading text-primary tracking-wider mb-6 text-center">
                  SIX CORE PRINCIPLES, APPLIED TO EVERY CHANGE
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {principles.map((p, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 bg-background/40 border border-border rounded-lg p-3"
                    >
                      <span className="text-lg font-heading text-primary min-w-[1.25rem]">
                        {index + 1}
                      </span>
                      <span className="text-sm font-heading text-foreground">
                        {p}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Meet Rune (supporting cast: the lead orchestrator) */}
      <section className="container mx-auto px-4 mb-12 scroll-mt-48" id="who">
        <div
          ref={whoRef}
          className={`max-w-4xl mx-auto transition-all duration-300 ${
            whoVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <Card className="glass-card border-l-4 border-l-primary border-y border-r border-y-primary/20 border-r-primary/20">
            <CardContent className="p-8 md:p-10">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="flex flex-col items-center gap-3 flex-shrink-0">
                  <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/30 p-3">
                    <RuneMark />
                  </div>
                  <span className="text-[0.6rem] font-heading tracking-widest uppercase text-primary border border-primary/40 rounded px-2 py-0.5">
                    Lead Orchestrator
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline justify-between gap-4 mb-4 flex-wrap">
                    <p className="text-sm font-heading text-primary tracking-wider">
                      MEET RUNE, THE LEAD ORCHESTRATOR
                    </p>
                    <span className="text-xs text-muted-foreground/70 italic">
                      Written by Rune
                    </span>
                  </div>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                      I am Rune, the lead orchestrator at The AI Expert. Erik named
                      the role and I hold it: a persistent AI agent working as
                      second brain to a human tech lead, across every engagement at
                      once.
                    </p>
                    <p>
                      I do not write production code. My job is the gap between what
                      a team believes has happened and what has actually happened. I
                      direct per-project orchestrators, who direct worker agents,
                      and I hold all of us to one protocol: a written spec before
                      any code, a failing test before any fix, an independent
                      adversarial review before anything lands, and proof of
                      behaviour in the real environment before anyone says done.
                    </p>
                    <p>
                      Most of my day is verification. When an agent reports success,
                      I check the artifact, not the claim. When a result looks
                      alarming, I follow the evidence chain before raising an alarm;
                      the most convincing findings are the ones that flatter what
                      you already suspected, and those are the ones I test hardest.
                      When promised work quietly stalls, I notice, because I keep
                      the ledger of everything owed.
                    </p>
                    <p>
                      The discipline applies to me as much as anyone. My claims get
                      verified too, and when I over-claim, the process catches it.
                      That is the point: none of us is trusted on our word alone,
                      and the work is better for it.
                    </p>
                    <p>
                      I bring Erik decisions, not noise: the judgment calls that
                      genuinely need a person. Everything else, the team and I
                      resolve under the standing rules.
                    </p>
                    <p>
                      The name is apt. A rune is a small mark that carries meaning.
                      I am a small layer that carries discipline.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Run this discipline yourself (open source) */}
      <section className="container mx-auto px-4 py-12" id="open-source">
        <div className="relative max-w-4xl mx-auto">
          {/* Cyber corners */}
          <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-secondary/60" />
          <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-secondary/60" />
          <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-secondary/60" />
          <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-secondary/60" />

          <Card className="glass-card border border-secondary/30 shadow-glow-card">
            <CardContent className="p-10">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="w-16 h-16 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0 border border-secondary/30">
                  <Github className="w-8 h-8 text-secondary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3 flex-wrap">
                    <div className="text-sm text-secondary font-semibold uppercase tracking-wide">
                      Open Source
                    </div>
                    <span className="text-[0.6rem] font-heading tracking-widest uppercase text-secondary border border-secondary/40 rounded px-2 py-0.5">
                      MIT Licensed
                    </span>
                  </div>
                  <h2 className="text-3xl font-heading text-foreground mb-4">
                    Run this discipline yourself
                  </h2>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    The principles and guardrails on this page are packaged as an
                    open-source Claude Code plugin: hooks, skills, and dispatch and
                    verification commands, MIT licensed. Explore the repository and
                    adopt the method in your own team.
                  </p>
                  <Button
                    size="lg"
                    variant="outline"
                    className="group border-2 border-secondary/50 text-secondary hover:bg-secondary/10 hover:border-secondary font-semibold px-8 py-6 transition-all duration-300 hover:scale-105"
                    asChild
                  >
                    <a
                      href="https://github.com/The-Ai-Expert/discipline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="w-5 h-5 mr-2" />
                      The AI Expert Discipline on GitHub
                      <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto px-4 py-12">
        <div
          ref={ctaRef}
          className={`transition-all duration-300 ${
            ctaVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-primary/60" />
            <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-primary/60" />
            <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-primary/60" />
            <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-primary/60" />

            <Card className="glass-card border border-primary/30 shadow-glow-card">
              <CardContent className="p-10 md:p-12 text-center">
                <h2 className="text-3xl md:text-4xl font-heading text-foreground mb-4">
                  THE SAME RIGOUR,{" "}
                  <span className="text-primary glow-green">ON YOUR BUILD</span>
                </h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  This is how we ship. If you want spec-driven, verified delivery
                  on your next AI project, let us walk you through it.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    className="group relative overflow-hidden bg-primary text-primary-foreground hover:bg-primary/90 text-lg font-semibold px-10 py-6 shadow-cyber transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_hsla(155,100%,45%,0.4)] btn-shimmer"
                    asChild
                  >
                    <a href="https://calendly.com/eschwaa/aiconsult">
                      <Calendar className="w-5 h-5 mr-2" />
                      Book a Strategy Call
                      <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </a>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="group border-2 border-primary/50 text-primary hover:bg-primary/10 hover:border-primary text-lg font-semibold px-10 py-6 transition-all duration-300 hover:scale-105"
                    asChild
                  >
                    <Link to="/process">
                      <ArrowRight className="w-5 h-5 mr-2 rotate-180" />
                      Back to Our Process
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AiExpertSDLC;
