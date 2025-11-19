"use client";

import clsx from "classnames";
import { AgentStep } from "../lib/types";

interface AgentPlannerProps {
  steps: AgentStep[];
  soundtrackTips: string[];
}

const statusStyles: Record<AgentStep["status"], string> = {
  complete: "border-emerald-400/60 bg-emerald-500/15 text-emerald-200",
  active: "border-sky-400/60 bg-sky-500/15 text-sky-200",
  pending: "border-slate-700/70 bg-slate-800/40 text-slate-300"
};

const AgentPlanner = ({ steps, soundtrackTips }: AgentPlannerProps) => (
  <div className="rounded-2xl border border-slate-800/80 bg-slate-950/50 p-6">
    <h2 className="font-display text-xl font-semibold text-sky-200">
      Agent Timeline
    </h2>
    <p className="mt-2 text-sm text-slate-400">
      Track how the collaborative agents orchestrate your narrative. Each stage
      can be expanded and tweaked as you iterate on the storyboard.
    </p>
    <div className="mt-6 space-y-4">
      {steps.map((step, index) => (
        <div
          key={step.id}
          className={clsx(
            "rounded-xl border p-4 transition hover:border-sky-400/60 hover:bg-slate-900/50",
            statusStyles[step.status]
          )}
        >
          <div className="flex items-start gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-xs font-semibold">
              {index + 1}
            </span>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold text-slate-100">
                  {step.title}
                </h3>
                <span className="rounded-full border border-slate-700/70 bg-slate-900/70 px-2 py-0.5 text-[10px] uppercase tracking-widest text-slate-400">
                  {step.status}
                </span>
              </div>
              <p className="text-sm text-slate-200">{step.summary}</p>
              <p className="text-xs text-slate-400">{step.outputHint}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
    <div className="mt-6 rounded-2xl border border-slate-800/70 bg-slate-900/50 p-4">
      <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
        Soundtrack Guidance
      </h4>
      <ul className="mt-3 space-y-2 text-sm text-slate-300">
        {soundtrackTips.map((tip) => (
          <li key={tip} className="flex gap-2">
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-400" />
            <span>{tip}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default AgentPlanner;
