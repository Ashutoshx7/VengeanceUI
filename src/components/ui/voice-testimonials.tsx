"use client";

import * as React from "react";
import { BadgeCheck, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export interface VoiceTestimonialProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  /** Display name of the person. */
  name: string;
  /** Handle shown under the name, e.g. "@mira". */
  handle?: string;
  /** Avatar image URL. Initials are shown when it is missing. */
  avatar?: string;
  /** Shows a verified badge next to the name. */
  verified?: boolean;
  /** Link for the name, e.g. the original post. */
  href?: string;
  /** What they said. Line breaks are kept. */
  text: string;
  /** Recording of them saying the text. Without it the card is text only. */
  audioSrc?: string;
  /** Start time in seconds of each word in `text`, in order. Estimated from the clip length when left out. */
  timings?: number[];
  /** Waveform heights from 0 to 1. Decoded from the audio when left out. */
  peaks?: number[];
  /** Clip length in seconds, shown before the audio metadata loads. */
  duration?: number;
  /** Most bars in the waveform. Narrow cards show fewer so each bar keeps 4px. */
  bars?: number;
  /** Dims the words that have not been spoken yet while the clip plays. */
  highlight?: boolean;
}

export interface VoiceTestimonialsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Testimonials to lay out in a masonry wall. */
  items: (VoiceTestimonialProps & { id?: string | number })[];
  /** Number of columns on large screens, from 1 to 4. */
  columns?: 1 | 2 | 3 | 4;
  /** Classes for every card, merged with cn. */
  cardClassName?: string;
}

// Only one card speaks at a time across the page.
let activeAudio: HTMLAudioElement | null = null;
const peakCache = new Map<string, Promise<number[]>>();

const COLUMN_CLASSES: Record<number, string> = {
  1: "",
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 lg:grid-cols-3",
  4: "md:grid-cols-2 lg:grid-cols-4",
};

const BAR_TONES = {
  rest: "bg-neutral-200 dark:bg-white/[0.12]",
  hover: "bg-neutral-400/70 dark:bg-white/30",
  played: "bg-neutral-800 dark:bg-white",
} as const;

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

function hash(value: string) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) h = Math.imul(h ^ value.charCodeAt(i), 16777619);
  return h >>> 0;
}

// A stable stand-in shape so the server and client render the same bars before the real ones decode.
function placeholderPeaks(seed: string, count: number) {
  let state = hash(seed) || 1;
  return Array.from({ length: count }, (_, i) => {
    state = Math.imul(state ^ (state >>> 15), 2246822507) >>> 0;
    const envelope = 0.45 + 0.55 * Math.sin((Math.PI * (i + 0.5)) / count);
    return 0.15 + 0.7 * envelope * ((state % 1000) / 1000);
  });
}

function resample(values: number[], count: number) {
  if (values.length === count) return values;
  return Array.from({ length: count }, (_, i) => {
    const from = Math.floor((i * values.length) / count);
    const to = Math.max(from + 1, Math.floor(((i + 1) * values.length) / count));
    let max = 0;
    for (let j = from; j < to && j < values.length; j++) max = Math.max(max, values[j]);
    return max;
  });
}

function decodePeaks(src: string): Promise<number[]> {
  const cached = peakCache.get(src);
  if (cached) return cached;
  const job = (async () => {
    const response = await fetch(src);
    if (!response.ok) throw new Error(`Could not load ${src}`);
    const buffer = await response.arrayBuffer();
    // An offline context decodes without a user gesture and never plays anything.
    const context = new OfflineAudioContext(1, 1, 44100);
    const audio = await context.decodeAudioData(buffer);
    const data = audio.getChannelData(0);
    const count = 96;
    const size = Math.max(1, Math.floor(data.length / count));
    const rms = Array.from({ length: count }, (_, i) => {
      let sum = 0;
      for (let j = i * size; j < (i + 1) * size && j < data.length; j++) sum += data[j] * data[j];
      return Math.sqrt(sum / size);
    });
    const loudest = Math.max(...rms) || 1;
    return rms.map((value) => 0.12 + 0.88 * Math.pow(value / loudest, 0.8));
  })();
  peakCache.set(src, job);
  job.catch(() => peakCache.delete(src));
  return job;
}

type Token = { value: string; word: number };

function tokenize(text: string): Token[] {
  let word = -1;
  return text.split(/(\s+)/).filter(Boolean).map((value) => ({ value, word: /\s/.test(value) ? -1 : ++word }));
}

// Longer words and pauses after punctuation take longer to say.
function estimateStarts(words: string[], duration: number) {
  const weights = words.map((w) => {
    const letters = w.replace(/[^\p{L}\p{N}]/gu, "").length;
    const pause = /[.!?…]$/.test(w) ? 4 : /[,;:]$/.test(w) ? 2 : 0;
    return Math.max(1, letters) + 2 + pause;
  });
  const total = weights.reduce((a, b) => a + b, 0) || 1;
  const usable = duration * 0.95;
  let at = 0;
  return weights.map((weight) => {
    const start = at;
    at += (weight / total) * usable;
    return start;
  });
}

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("");
}

export function VoiceTestimonial({
  name,
  handle,
  avatar,
  verified = false,
  href,
  text,
  audioSrc,
  timings,
  peaks,
  duration: durationProp,
  bars = 40,
  highlight = true,
  className,
  ...props
}: VoiceTestimonialProps) {
  const rootRef = React.useRef<HTMLElement>(null);
  const audioRef = React.useRef<HTMLAudioElement>(null);
  const sliderRef = React.useRef<HTMLDivElement>(null);
  const timeRef = React.useRef<HTMLSpanElement>(null);
  const frameRef = React.useRef(0);
  const startedRef = React.useRef(false);
  const lastWordRef = React.useRef(-2);
  const lastSecondRef = React.useRef(-1);
  const scrubbingRef = React.useRef(false);
  const levelRef = React.useRef(0);

  const [playing, setPlaying] = React.useState(false);
  const [duration, setDuration] = React.useState(durationProp ?? 0);
  const [decoded, setDecoded] = React.useState<number[] | null>(null);
  const [fit, setFit] = React.useState(bars);

  const tokens = React.useMemo(() => tokenize(text), [text]);
  const words = React.useMemo(() => tokens.filter((t) => t.word >= 0).map((t) => t.value), [tokens]);
  const starts = React.useMemo(
    () => (timings && timings.length >= words.length ? timings : duration > 0 ? estimateStarts(words, duration) : []),
    [timings, words, duration],
  );
  const startsRef = React.useRef(starts);
  const durationRef = React.useRef(duration);
  React.useEffect(() => {
    startsRef.current = starts;
    durationRef.current = duration;
    lastWordRef.current = -2;
  }, [starts, duration]);

  // Keeps at least 4px per bar so narrow cards get fewer bars instead of overflowing.
  const count = Math.max(1, Math.min(bars, fit));
  const heights = React.useMemo(
    () => resample(peaks ?? decoded ?? placeholderPeaks(audioSrc ?? name, 96), count),
    [peaks, decoded, audioSrc, name, count],
  );

  const heightsRef = React.useRef(heights);
  React.useEffect(() => {
    heightsRef.current = heights;
  }, [heights]);

  React.useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;
    const observer = new ResizeObserver(([entry]) => {
      setFit(Math.max(8, Math.floor(entry.contentRect.width / 4)));
    });
    observer.observe(slider);
    return () => observer.disconnect();
  }, [audioSrc]);

  // Read the real waveform once the card is close to the viewport.
  React.useEffect(() => {
    const root = rootRef.current;
    if (!audioSrc || peaks || !root) return;
    let cancelled = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        decodePeaks(audioSrc)
          .then((values) => !cancelled && setDecoded(values))
          .catch(() => {});
      },
      { rootMargin: "200px" },
    );
    observer.observe(root);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [audioSrc, peaks]);

  // Writes progress, time and spoken words straight to the DOM so playback never re-renders React.
  const paint = React.useCallback(() => {
    const audio = audioRef.current;
    const root = rootRef.current;
    if (!audio || !root) return;
    const total = durationRef.current;
    const started = startedRef.current;
    const t = started ? audio.currentTime : 0;
    const progress = total > 0 ? Math.min(1, t / total) : 0;
    root.style.setProperty("--vt-progress", String(progress));

    // The avatar halo follows the loudness of the clip at the playhead.
    const bars = heightsRef.current;
    const target = audio.paused || !bars.length ? 0 : bars[Math.min(bars.length - 1, Math.floor(progress * bars.length))];
    levelRef.current += (target - levelRef.current) * 0.35;
    if (audio.paused) levelRef.current = 0;
    root.style.setProperty("--vt-level", levelRef.current.toFixed(3));

    const second = started ? Math.floor(t) : -1;
    if (second !== lastSecondRef.current || !started) {
      lastSecondRef.current = second;
      if (timeRef.current) timeRef.current.textContent = formatTime(started ? t : Math.round(total));
      const slider = sliderRef.current;
      if (slider) {
        slider.setAttribute("aria-valuenow", String(Math.round(t)));
        slider.setAttribute("aria-valuetext", `${formatTime(t)} of ${formatTime(Math.round(total))}`);
      }
    }

    if (!highlight) return;
    const list = startsRef.current;
    let index = -2;
    if (started && list.length) {
      index = -1;
      while (index + 1 < list.length && list[index + 1] <= t + 0.02) index++;
    }
    if (index === lastWordRef.current) return;
    lastWordRef.current = index;
    root.querySelectorAll<HTMLElement>("[data-vt-word]").forEach((el) => {
      const i = Number(el.dataset.vtWord);
      if (index === -2) delete el.dataset.state;
      else el.dataset.state = i <= index ? "spoken" : "pending";
    });
  }, [highlight]);

  React.useEffect(() => {
    paint();
  }, [paint, duration, starts]);

  const startLoop = () => {
    cancelAnimationFrame(frameRef.current);
    const tick = () => {
      paint();
      frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
  };

  React.useEffect(() => {
    const audio = audioRef.current;
    return () => {
      cancelAnimationFrame(frameRef.current);
      if (audio) {
        audio.pause();
        if (activeAudio === audio) activeAudio = null;
      }
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    if (activeAudio && activeAudio !== audio) activeAudio.pause();
    activeAudio = audio;
    audio.play().catch(() => {});
  };

  const seekTo = (seconds: number) => {
    const audio = audioRef.current;
    const total = durationRef.current;
    if (!audio || !(total > 0)) return;
    startedRef.current = true;
    audio.currentTime = Math.min(Math.max(0, seconds), total - 0.05);
    paint();
  };

  const seekFromPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    seekTo(((event.clientX - rect.left) / rect.width) * durationRef.current);
  };

  const onSliderKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio) return;
    const now = startedRef.current ? audio.currentTime : 0;
    const keys: Record<string, number> = {
      ArrowRight: now + 2,
      ArrowUp: now + 2,
      ArrowLeft: now - 2,
      ArrowDown: now - 2,
      Home: 0,
      End: durationRef.current,
    };
    if (event.key in keys) {
      event.preventDefault();
      seekTo(keys[event.key]);
    } else if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      toggle();
    }
  };

  const reset = () => {
    startedRef.current = false;
    paint();
  };

  // The bars rest at a smaller scale and rise one after another when the clip starts.
  const bar = (tone: keyof typeof BAR_TONES) =>
    heights.map((height, i) => (
      <span
        key={i}
        className={cn(
          "w-[2px] shrink-0 origin-center scale-y-[0.6] rounded-full",
          "transition-[height,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[playing]:scale-y-100",
          "motion-reduce:scale-y-100 motion-reduce:transition-none",
          BAR_TONES[tone],
        )}
        style={{
          height: `${Math.round(Math.min(1, Math.max(0.14, height)) * 100)}%`,
          transitionDelay: `${Math.round((i / heights.length) * 160)}ms`,
        }}
      />
    ));

  return (
    <figure
      ref={rootRef}
      data-playing={playing || undefined}
      className={cn(
        "group relative overflow-hidden rounded-xl border border-transparent bg-white p-4 [--vt-hover:0] [--vt-level:0] [--vt-progress:0]",
        "shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)]",
        "transition-[box-shadow,border-color] duration-100",
        "hover:shadow-[0_1px_1px_rgba(0,0,0,0.05),0_8px_12px_rgba(34,42,53,0.08),0_32px_80px_rgba(47,48,55,0.1),0_2px_3px_rgba(0,0,0,0.06)]",
        "dark:border-white/10 dark:bg-[rgba(40,40,40,0.30)] dark:shadow-[2px_4px_16px_0px_rgba(248,248,248,0.06)_inset] dark:hover:border-white/15",
        "data-[playing]:border-neutral-200/80 dark:data-[playing]:border-white/[0.16]",
        className,
      )}
      {...props}
    >
      <figcaption className="flex items-center gap-2">
        <span className="relative shrink-0">
          {audioSrc && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-[3px] rounded-full ring-[1.5px] ring-sky-500/70 transition-[opacity,transform] duration-100 ease-out motion-reduce:hidden dark:ring-sky-400/70"
              style={{ opacity: "min(1, calc(var(--vt-level) * 1.6))", transform: "scale(calc(1 + var(--vt-level) * 0.1))" }}
            />
          )}
          {avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={avatar} alt="" loading="lazy" decoding="async" className="size-10 rounded-full object-cover" />
          ) : (
            <span
              aria-hidden="true"
              className="grid size-10 place-items-center rounded-full bg-neutral-100 text-xs font-semibold text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300"
            >
              {initials(name)}
            </span>
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1 text-neutral-700 dark:text-neutral-200">
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="truncate text-sm font-bold hover:underline focus-visible:underline focus-visible:outline-none"
              >
                {name}
              </a>
            ) : (
              <span className="truncate text-sm font-bold">{name}</span>
            )}
            {verified && (
              <BadgeCheck role="img" aria-label="Verified" className="size-4 shrink-0 fill-[#1da1f2] text-white dark:text-neutral-950" />
            )}
          </span>
          {handle && <span className="block truncate text-xs text-neutral-500 dark:text-neutral-300">{handle}</span>}
        </span>
      </figcaption>

      <blockquote className="mt-4 whitespace-pre-line break-words text-sm text-neutral-700 dark:text-white">
        {tokens.map((token, i) =>
          token.word < 0 ? (
            token.value
          ) : (
            <span
              key={i}
              data-vt-word={token.word}
              className={cn(
                "transition-opacity duration-300 ease-out data-[state=pending]:opacity-25 motion-reduce:transition-none",
                /^[@#]\w|^https?:\/\//.test(token.value) && "text-sky-600 dark:text-sky-400",
              )}
            >
              {token.value}
            </span>
          ),
        )}
      </blockquote>

      {audioSrc && (
        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={toggle}
            aria-label={`${playing ? "Pause" : "Play"} ${name}'s voice note`}
            className={cn(
              "relative grid size-8 shrink-0 place-items-center rounded-full bg-white text-neutral-800 shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-neutral-200",
              "transition-[transform,background-color,box-shadow] duration-150 hover:bg-neutral-50 active:scale-[0.94]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 motion-reduce:transition-none",
              "dark:bg-white/[0.06] dark:text-white dark:shadow-none dark:ring-white/10 dark:hover:bg-white/10",
            )}
          >
            <Play
              aria-hidden="true"
              className={cn(
                "absolute ml-px size-3 fill-current transition-[opacity,transform] duration-150 motion-reduce:transition-none",
                playing ? "scale-50 opacity-0" : "scale-100 opacity-100",
              )}
            />
            <Pause
              aria-hidden="true"
              className={cn(
                "absolute size-3 fill-current transition-[opacity,transform] duration-150 motion-reduce:transition-none",
                playing ? "scale-100 opacity-100" : "scale-50 opacity-0",
              )}
            />
          </button>

          <div
            ref={sliderRef}
            role="slider"
            tabIndex={0}
            aria-label={`Seek ${name}'s voice note`}
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={0}
            onKeyDown={onSliderKeyDown}
            onPointerDown={(event) => {
              scrubbingRef.current = true;
              event.currentTarget.setPointerCapture(event.pointerId);
              seekFromPointer(event);
            }}
            onPointerMove={(event) => {
              if (scrubbingRef.current) return seekFromPointer(event);
              const rect = event.currentTarget.getBoundingClientRect();
              const at = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
              rootRef.current?.style.setProperty("--vt-hover", at.toFixed(4));
            }}
            onPointerLeave={() => rootRef.current?.style.setProperty("--vt-hover", "0")}
            onPointerUp={() => (scrubbingRef.current = false)}
            onPointerCancel={() => (scrubbingRef.current = false)}
            className="relative h-7 min-w-0 flex-1 cursor-pointer overflow-hidden touch-none rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
          >
            <span aria-hidden="true" className="absolute inset-0 flex items-center justify-between">
              {bar("rest")}
            </span>
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-between"
              style={{ clipPath: "inset(0 calc((1 - var(--vt-hover)) * 100%) 0 0)" }}
            >
              {bar("hover")}
            </span>
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-between"
              style={{ clipPath: "inset(0 calc((1 - var(--vt-progress)) * 100%) 0 0)" }}
            >
              {bar("played")}
            </span>
          </div>

          <span
            ref={timeRef}
            aria-hidden="true"
            className="min-w-[4ch] shrink-0 whitespace-nowrap text-right text-xs font-medium tabular-nums text-neutral-400 dark:text-neutral-500"
          />

          <audio
            ref={audioRef}
            src={audioSrc}
            preload="metadata"
            onLoadedMetadata={(event) => {
              const value = event.currentTarget.duration;
              if (Number.isFinite(value) && value > 0) setDuration(value);
            }}
            onPlay={() => {
              startedRef.current = true;
              setPlaying(true);
              startLoop();
            }}
            onPause={() => {
              setPlaying(false);
              cancelAnimationFrame(frameRef.current);
              paint();
            }}
            onEnded={(event) => {
              event.currentTarget.currentTime = 0;
              reset();
            }}
          />
        </div>
      )}
    </figure>
  );
}

export function VoiceTestimonials({ items, columns = 4, cardClassName, className, ...props }: VoiceTestimonialsProps) {
  // Each card goes to the shortest column so far, which keeps the masonry even and the same on server and client.
  const lanes = React.useMemo(() => {
    const count = Math.min(4, Math.max(1, columns));
    const result: (typeof items)[] = Array.from({ length: count }, () => []);
    const heights = new Array<number>(count).fill(0);
    for (const item of items) {
      const lane = heights.indexOf(Math.min(...heights));
      result[lane].push(item);
      heights[lane] += 110 + item.text.length * 0.9 + (item.audioSrc ? 50 : 0);
    }
    return result;
  }, [items, columns]);

  return (
    <div className={cn("grid grid-cols-1 items-start gap-4", COLUMN_CLASSES[lanes.length], className)} {...props}>
      {lanes.map((lane, i) => (
        <div key={i} className="grid items-start gap-4">
          {lane.map(({ id, className: itemClassName, ...item }, j) => (
            <VoiceTestimonial key={id ?? item.handle ?? `${i}-${j}`} className={cn(cardClassName, itemClassName)} {...item} />
          ))}
        </div>
      ))}
    </div>
  );
}

export default VoiceTestimonials;
