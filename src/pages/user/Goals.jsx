// File: src/pages/user/Goals.jsx
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";

const goals = [
  {
    current: "$18,400",
    deadline: "Dec 2026",
    icon: "flight_takeoff",
    target: "$24,000",
    title: "Travel Freedom Fund",
    width: "w-[77%]",
  },
  {
    current: "$112,000",
    deadline: "Jul 2028",
    icon: "home_work",
    target: "$250,000",
    title: "Real Estate Down Payment",
    width: "w-[45%]",
  },
  {
    current: "$7,500",
    deadline: "Oct 2026",
    icon: "monitoring",
    target: "$15,000",
    title: "Emergency Liquidity Buffer",
    width: "w-1/2",
  },
];

const Goals = () => (
  <div className="space-y-10 pb-8">
    <section className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="text-5xl font-extrabold tracking-tight text-on-surface">Goals</h1>
        <p className="mt-2 text-lg text-on-surface-variant">
          Build measurable financial targets and keep momentum with AI-guided milestones.
        </p>
      </div>
      <Button>
        <span className="material-symbols-outlined">add</span>
        New Goal
      </Button>
    </section>

    <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
      {goals.map((goal) => (
        <Card key={goal.title} className="rounded-xl border-0 bg-surface-container-lowest p-7">
          <div className="mb-6 flex items-start justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <span className="material-symbols-outlined">{goal.icon}</span>
            </div>
            <span className="rounded-full bg-surface-container-low px-3 py-1 text-xs font-semibold text-on-surface-variant">
              {goal.deadline}
            </span>
          </div>
          <h3 className="text-xl font-bold text-on-surface">{goal.title}</h3>
          <p className="mt-2 text-sm text-on-surface-variant">
            {goal.current} / {goal.target}
          </p>
          <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-surface-container-highest">
            <div className={`h-full rounded-full bg-primary ${goal.width}`} />
          </div>
          <div className="mt-5 flex items-center justify-between">
            <button
              className="text-sm font-semibold text-primary transition-colors hover:text-blue-700"
              type="button"
            >
              View Milestones
            </button>
            <button
              className="text-sm font-semibold text-on-surface-variant transition-colors hover:text-primary"
              type="button"
            >
              Edit
            </button>
          </div>
        </Card>
      ))}
    </section>

    <Card className="glass-panel rounded-xl border border-white/40 p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h3 className="text-xl font-bold text-on-surface">AI Recommendation</h3>
          <p className="mt-2 max-w-2xl text-on-surface-variant">
            If you shift 6% of monthly discretionary spending into your Travel Freedom Fund, you can
            move your target date forward by 9 weeks.
          </p>
        </div>
        <Button>Apply Plan</Button>
      </div>
    </Card>
  </div>
);

export default Goals;
