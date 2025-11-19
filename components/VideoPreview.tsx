"use client";

import { useEffect, useMemo, useState } from "react";
import { Scene } from "../lib/types";

interface VideoPreviewProps {
  scenes: Scene[];
}

const VideoPreview = ({ scenes }: VideoPreviewProps) => {
  const [index, setIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  const activeScene = scenes[index];
  const totalDuration = useMemo(
    () => scenes.reduce((acc, scene) => acc + scene.duration, 0),
    [scenes]
  );

  useEffect(() => {
    if (!activeScene) return;
    setElapsed(0);
    const step = 100; // ms
    const interval = setInterval(() => {
      setElapsed((prev) => {
        const next = prev + step / 1000;
        if (next >= activeScene.duration) {
          setIndex((current) => (current + 1) % scenes.length);
          return 0;
        }
        return next;
      });
    }, step);

    return () => clearInterval(interval);
  }, [activeScene, scenes.length]);

  if (!activeScene) {
    return null;
  }

  const sceneProgress = Math.min(elapsed / activeScene.duration, 1);
  const consumed =
    scenes.slice(0, index).reduce((acc, scene) => acc + scene.duration, 0) +
    Math.min(elapsed, activeScene.duration);
  const timelineProgress = totalDuration ? consumed / totalDuration : 0;

  return (
    <div className="rounded-2xl border border-slate-800/70 bg-slate-900/50 p-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-semibold text-sky-200">
          Live Preview
        </h2>
        <div className="flex items-center gap-2 rounded-full border border-slate-800/80 bg-slate-950/50 px-3 py-1 text-xs uppercase tracking-widest text-slate-400">
          <span>{index + 1}</span>/<span>{scenes.length}</span>
        </div>
      </div>
      <div
        className="mt-4 rounded-xl p-6 shadow-inner"
        style={{
          background: activeScene.background
        }}
      >
        <div className="rounded-xl border border-white/10 bg-slate-950/60 p-6 backdrop-blur">
          <p className="text-sm uppercase tracking-widest text-slate-300">
            {activeScene.mood}
          </p>
          <h3 className="mt-2 text-2xl font-bold text-slate-100">
            {activeScene.title}
          </h3>
          <p className="mt-3 text-sm text-slate-100">{activeScene.narration}</p>
          <p className="mt-4 text-xs uppercase tracking-widest text-slate-400">
            Visual Direction
          </p>
          <p className="mt-1 text-sm text-slate-200">{activeScene.visual}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {activeScene.keyMoments.map((moment) => (
              <span
                key={moment}
                className="rounded-full border border-sky-400/40 bg-sky-500/10 px-3 py-1 text-xs text-sky-200"
              >
                {moment}
              </span>
            ))}
          </div>
          <div className="mt-6 h-1.5 w-full rounded-full bg-slate-800/60">
            <div
              className="h-1.5 rounded-full bg-sky-400"
              style={{ width: `${sceneProgress * 100}%` }}
            />
          </div>
        </div>
      </div>
      <div className="mt-4 h-2 w-full rounded-full bg-slate-800/70">
        <div
          className="h-2 rounded-full bg-emerald-400"
          style={{ width: `${Math.min(timelineProgress * 100, 100)}%` }}
        />
      </div>
    </div>
  );
};

export default VideoPreview;
