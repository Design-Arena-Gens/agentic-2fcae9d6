"use client";

import { useEffect, useMemo, useState } from "react";
import { recordStoryboardVideo } from "../lib/recorder";
import { Scene } from "../lib/types";

interface VideoProducerProps {
  scenes: Scene[];
}

const VideoProducer = ({ scenes }: VideoProducerProps) => {
  const [isRecording, setIsRecording] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const totalDuration = useMemo(
    () => scenes.reduce((acc, scene) => acc + scene.duration, 0),
    [scenes]
  );

  useEffect(() => {
    return () => {
      if (downloadUrl) {
        URL.revokeObjectURL(downloadUrl);
      }
    };
  }, [downloadUrl]);

  const handleRecord = async () => {
    if (!scenes.length || isRecording) return;
    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(null);
    }
    setIsRecording(true);
    setProgress(0);
    setError(null);
    try {
      const blob = await recordStoryboardVideo(scenes, {}, setProgress);
      const url = URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Unable to render video.";
      setError(message);
    } finally {
      setIsRecording(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-800/70 bg-slate-900/60 p-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-sky-200">
            Export Agent Video
          </h2>
          <span className="text-xs uppercase tracking-widest text-slate-400">
            {totalDuration.toFixed(0)}s total
          </span>
        </div>
        <p className="text-sm text-slate-400">
          The canvas renderer captures each scene with animated overlays and
          produces a shareable WebM clip. Keep this tab active while rendering.
        </p>
      </div>
      <div className="mt-5 flex flex-col gap-3">
        <button
          type="button"
          onClick={handleRecord}
          disabled={isRecording || !scenes.length}
          className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500/90 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:bg-slate-700/40 disabled:text-slate-400"
        >
          {isRecording ? "Rendering..." : "Render & Download"}
        </button>
        {isRecording && (
          <div className="w-full rounded-full bg-slate-800/70 p-1">
            <div
              className="h-2 rounded-full bg-sky-400 transition-all"
              style={{ width: `${Math.min(progress * 100, 100)}%` }}
            />
          </div>
        )}
        {downloadUrl && (
          <div className="flex flex-col gap-2 rounded-xl border border-slate-800/70 bg-slate-950/60 p-4">
            <p className="text-sm text-slate-200">
              Rendering complete. Click below to download your WebM file.
            </p>
            <a
              href={downloadUrl}
              download="agentic-storyboard.webm"
              className="inline-flex items-center justify-center rounded-lg border border-sky-400/70 bg-sky-500/15 px-4 py-2 text-sm font-semibold text-sky-200 transition hover:bg-sky-400/20"
            >
              Download video
            </a>
          </div>
        )}
        {error && (
          <p className="rounded-lg border border-rose-500/50 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">
            {error}
          </p>
        )}
      </div>
    </div>
  );
};

export default VideoProducer;
