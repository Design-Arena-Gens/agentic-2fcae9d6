"use client";

import { Scene } from "../lib/types";

interface StoryboardEditorProps {
  scenes: Scene[];
  onSceneUpdate: (id: string, payload: Partial<Scene>) => void;
  onAddScene: () => void;
  onDeleteScene: (id: string) => void;
}

const StoryboardEditor = ({
  scenes,
  onSceneUpdate,
  onAddScene,
  onDeleteScene
}: StoryboardEditorProps) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-semibold text-sky-200">
          Storyboard Scenes
        </h2>
        <button
          type="button"
          onClick={onAddScene}
          className="rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-2 text-xs font-semibold uppercase tracking-widest text-slate-200 transition hover:border-sky-400/80 hover:text-sky-300"
        >
          Add Scene
        </button>
      </div>
      <div className="grid gap-4">
        {scenes.map((scene, index) => (
          <div
            key={scene.id}
            className="rounded-2xl border border-slate-800/70 bg-slate-900/60 p-5"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">
                  Scene {index + 1}
                </p>
                <input
                  className="mt-1 w-full rounded-lg border border-transparent bg-transparent text-lg font-semibold text-slate-100 outline-none focus:border-sky-400/70"
                  value={scene.title}
                  onChange={(event) =>
                    onSceneUpdate(scene.id, { title: event.target.value })
                  }
                />
              </div>
              <button
                type="button"
                onClick={() => onDeleteScene(scene.id)}
                className="rounded-full border border-slate-800/70 bg-slate-950/60 px-3 py-1 text-xs uppercase tracking-widest text-slate-400 transition hover:border-rose-400/70 hover:text-rose-300"
              >
                Remove
              </button>
            </div>
            <div className="mt-4 grid gap-3">
              <label className="flex flex-col gap-2">
                <span className="text-xs uppercase tracking-wide text-slate-400">
                  Narration
                </span>
                <textarea
                  className="min-h-[80px] rounded-xl border border-slate-800/70 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-sky-400/70 focus:ring-2 focus:ring-sky-500/30"
                  value={scene.narration}
                  onChange={(event) =>
                    onSceneUpdate(scene.id, { narration: event.target.value })
                  }
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-xs uppercase tracking-wide text-slate-400">
                  Visual Direction
                </span>
                <textarea
                  className="min-h-[60px] rounded-xl border border-slate-800/70 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-sky-400/70 focus:ring-2 focus:ring-sky-500/30"
                  value={scene.visual}
                  onChange={(event) =>
                    onSceneUpdate(scene.id, { visual: event.target.value })
                  }
                />
              </label>
              <div className="grid grid-cols-[minmax(0,1fr),120px] gap-3">
                <label className="flex flex-col gap-2">
                  <span className="text-xs uppercase tracking-wide text-slate-400">
                    Key Moments
                  </span>
                  <textarea
                    className="min-h-[60px] rounded-xl border border-slate-800/70 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-sky-400/70 focus:ring-2 focus:ring-sky-500/30"
                    value={scene.keyMoments.join("\n")}
                    onChange={(event) =>
                      onSceneUpdate(scene.id, {
                        keyMoments: event.target.value
                          .split("\n")
                          .map((item) => item.trim())
                          .filter(Boolean)
                      })
                    }
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-xs uppercase tracking-wide text-slate-400">
                    Duration
                  </span>
                  <input
                    type="number"
                    min={4}
                    max={30}
                    className="rounded-xl border border-slate-800/70 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-sky-400/70 focus:ring-2 focus:ring-sky-500/30"
                    value={scene.duration}
                    onChange={(event) =>
                      onSceneUpdate(scene.id, {
                        duration: Number(event.target.value)
                      })
                    }
                  />
                </label>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StoryboardEditor;
