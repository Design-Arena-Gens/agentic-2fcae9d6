"use client";

import { FormEvent, useMemo, useState } from "react";
import { generateVideoPlan } from "../lib/agent";
import { PlanResult, Scene, StoryConfig } from "../lib/types";
import AgentPlanner from "./AgentPlanner";
import StoryboardEditor from "./StoryboardEditor";
import VideoPreview from "./VideoPreview";
import VideoProducer from "./VideoProducer";

const defaultConfig: StoryConfig = {
  topic: "Agentic marketing launch video",
  audience: "Founders launching a new product",
  tone: "inspiring",
  duration: 120,
  objective: "Drive signups and build trust",
  language: "English",
  pacing: "balanced"
};

type ConfigKey = keyof StoryConfig;

const configPresets: Array<{ label: string; payload: Partial<StoryConfig> }> = [
  {
    label: "Startup Launch",
    payload: {
      topic: "Releasing a new AI productivity app",
      audience: "Remote-first teams",
      tone: "energizing",
      pacing: "fast"
    }
  },
  {
    label: "Education Explainer",
    payload: {
      topic: "Learning with adaptive tutors",
      audience: "Students preparing for exams",
      tone: "empathetic",
      pacing: "balanced"
    }
  },
  {
    label: "Creator Spotlight",
    payload: {
      topic: "Showcasing behind-the-scenes storytelling",
      audience: "YouTube vloggers",
      tone: "conversational",
      pacing: "calm"
    }
  }
];

const MainAgentApp = () => {
  const [config, setConfig] = useState<StoryConfig>(defaultConfig);
  const [plan, setPlan] = useState<PlanResult | null>(null);
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const talkingPoints = useMemo(() => plan?.talkingPoints ?? [], [plan]);

  const handleInputChange = (key: ConfigKey, value: StoryConfig[ConfigKey]) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const handleGenerate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsGenerating(true);
    const result = generateVideoPlan(config);
    setPlan(result);
    setScenes(result.scenes);
    setIsGenerating(false);
  };

  const updateScene = (id: string, next: Partial<Scene>) => {
    setScenes((prev) =>
      prev.map((scene) => (scene.id === id ? { ...scene, ...next } : scene))
    );
  };

  const addScene = () => {
    if (!plan) return;
    const template = plan.scenes[plan.scenes.length - 1];
    const newScene: Scene = {
      ...template,
      id: Math.random().toString(36).slice(2, 11),
      title: "Custom Scene",
      narration: "Describe the moment you want to create.",
      visual: "Visual prompt or B-roll idea",
      duration: 8,
      keyMoments: ["Key moment 1", "Key moment 2"]
    };
    setScenes((prev) => [...prev, newScene]);
  };

  const deleteScene = (id: string) => {
    setScenes((prev) => prev.filter((scene) => scene.id !== id));
  };

  return (
    <div className="min-h-screen text-slate-100">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-12">
        <header className="flex flex-col gap-4 rounded-2xl border border-slate-800/80 bg-slate-950/40 p-8 shadow-glow">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-semibold text-sky-300 sm:text-4xl">
                Cinematic Agent Studio
              </h1>
              <p className="mt-2 max-w-2xl text-slate-300">
                Craft story-driven videos in minutes. Our multi-agent workflow
                maps narrative beats, orchestrates visuals, and renders a ready
                to share storyboard film.
              </p>
            </div>
            <div className="flex gap-3">
              {configPresets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() =>
                    setConfig((prev) => ({
                      ...prev,
                      ...preset.payload
                    }))
                  }
                  className="rounded-full border border-slate-700/80 bg-slate-900/70 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-sky-400/80 hover:text-sky-300"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
          {talkingPoints.length > 0 && (
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {talkingPoints.slice(0, 4).map((point, index) => (
                <div
                  key={point}
                  className="rounded-xl border border-slate-800/80 bg-slate-900/60 px-4 py-3 text-sm text-slate-300"
                >
                  <p className="mb-1 text-xs uppercase tracking-wide text-sky-400">
                    Beat {index + 1}
                  </p>
                  <p>{point}</p>
                </div>
              ))}
            </div>
          )}
        </header>

        <main className="grid gap-6 lg:grid-cols-[380px,1fr]">
          <section className="flex flex-col gap-6">
            <form
              onSubmit={handleGenerate}
              className="rounded-2xl border border-slate-800/80 bg-slate-950/50 p-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-sky-200">
                  Project Blueprint
                </h2>
                <span className="rounded-full border border-slate-800/80 bg-slate-900/60 px-3 py-1 text-xs uppercase tracking-widest text-slate-400">
                  Agent Core
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-4">
                <label className="flex flex-col gap-2">
                  <span className="text-xs uppercase tracking-wide text-slate-400">
                    Video Topic
                  </span>
                  <input
                    className="rounded-xl border border-slate-800/80 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400/80 focus:ring-2 focus:ring-sky-500/40"
                    value={config.topic}
                    onChange={(event) =>
                      handleInputChange("topic", event.target.value)
                    }
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-xs uppercase tracking-wide text-slate-400">
                    Target Audience
                  </span>
                  <input
                    className="rounded-xl border border-slate-800/80 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400/80 focus:ring-2 focus:ring-sky-500/40"
                    value={config.audience}
                    onChange={(event) =>
                      handleInputChange("audience", event.target.value)
                    }
                  />
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-2">
                    <span className="text-xs uppercase tracking-wide text-slate-400">
                      Tone
                    </span>
                    <input
                      className="rounded-xl border border-slate-800/80 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400/80 focus:ring-2 focus:ring-sky-500/40"
                      value={config.tone}
                      onChange={(event) =>
                        handleInputChange("tone", event.target.value)
                      }
                    />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="text-xs uppercase tracking-wide text-slate-400">
                      Pacing
                    </span>
                    <select
                      className="rounded-xl border border-slate-800/80 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400/80 focus:ring-2 focus:ring-sky-500/40"
                      value={config.pacing}
                      onChange={(event) =>
                        handleInputChange(
                          "pacing",
                          event.target.value as StoryConfig["pacing"]
                        )
                      }
                    >
                      <option value="fast">Fast</option>
                      <option value="balanced">Balanced</option>
                      <option value="calm">Calm</option>
                    </select>
                  </label>
                </div>
                <label className="flex flex-col gap-2">
                  <span className="text-xs uppercase tracking-wide text-slate-400">
                    Objective
                  </span>
                  <input
                    className="rounded-xl border border-slate-800/80 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400/80 focus:ring-2 focus:ring-sky-500/40"
                    value={config.objective}
                    onChange={(event) =>
                      handleInputChange("objective", event.target.value)
                    }
                  />
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-2">
                    <span className="text-xs uppercase tracking-wide text-slate-400">
                      Duration (seconds)
                    </span>
                    <input
                      type="number"
                      min={30}
                      max={360}
                      className="rounded-xl border border-slate-800/80 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400/80 focus:ring-2 focus:ring-sky-500/40"
                      value={config.duration}
                      onChange={(event) =>
                        handleInputChange("duration", Number(event.target.value))
                      }
                    />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="text-xs uppercase tracking-wide text-slate-400">
                      Language
                    </span>
                    <input
                      className="rounded-xl border border-slate-800/80 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400/80 focus:ring-2 focus:ring-sky-500/40"
                      value={config.language}
                      onChange={(event) =>
                        handleInputChange("language", event.target.value)
                      }
                    />
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={isGenerating}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500/90 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:bg-slate-700/50 disabled:text-slate-400"
              >
                {isGenerating ? "Synthesizing plan…" : "Generate Agent Plan"}
              </button>
            </form>

            {plan && (
              <AgentPlanner steps={plan.steps} soundtrackTips={plan.soundtrackTips} />
            )}
          </section>
          <section className="flex flex-col gap-6 rounded-2xl border border-slate-800/80 bg-slate-950/50 p-6">
            {plan ? (
              <>
                <StoryboardEditor
                  scenes={scenes}
                  onSceneUpdate={updateScene}
                  onAddScene={addScene}
                  onDeleteScene={deleteScene}
                />
                <VideoPreview scenes={scenes} />
                <VideoProducer scenes={scenes} />
              </>
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-slate-700/80 bg-slate-900/40 p-12 text-center">
                <p className="text-lg font-semibold text-slate-200">
                  Generate your first storyboard
                </p>
                <p className="max-w-md text-sm text-slate-400">
                  Set your topic, audience, and tone on the left. The agent will
                  produce a full narrative spine with editable scenes, ready to
                  preview and render into a downloadable video.
                </p>
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
};

export default MainAgentApp;
