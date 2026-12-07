"use client";

import { VoiceTestimonials, type VoiceTestimonialsProps } from "@/components/ui/voice-testimonials";

const VOICE = "/audio/voice-testimonials";

const ITEMS: VoiceTestimonialsProps["items"] = [
  {
    name: "Mira Okafor",
    handle: "@miraships",
    avatar: "/avatars/shinji.jpg",
    verified: true,
    text: "Shipped our whole landing page in one afternoon. The motion just feels right out of the box, and I didn't touch a single animation curve.",
    audioSrc: `${VOICE}/mira.mp3`,
    duration: 5.92,
    timings: [0, 0.37, 0.74, 0.79, 0.93, 1.24, 1.3, 1.44, 1.87, 2.13, 2.52, 2.85, 3.1, 3.26, 3.42, 3.47, 3.52, 3.77, 3.94, 4.18, 4.26, 4.66, 4.94, 4.99, 5.61],
  },
  {
    name: "Leo Brandt",
    handle: "@leobuilds",
    avatar: "/avatars/batmaaanji.jpg",
    text: "Looks sick 👌",
  },
  {
    name: "Theo Lindqvist",
    handle: "@theo_codes",
    avatar: "/avatars/johan.jpg",
    verified: true,
    text: "Copy, paste, done. Every component already respects reduced motion. That never happens.",
    audioSrc: `${VOICE}/theo.mp3`,
    duration: 4.76,
    timings: [0, 0.39, 0.85, 1.03, 1.51, 2, 2.37, 2.94, 3.26, 3.47, 4.02, 4.24],
  },
  {
    name: "Sana Iqbal",
    handle: "@sanadesigns",
    avatar: "/avatars/pinky-aizen.jpg",
    verified: true,
    text: "The liquid button alone moved our signups. People click it just to play with it.",
    audioSrc: `${VOICE}/sana.mp3`,
    duration: 3.74,
    timings: [0, 0.21, 0.67, 0.83, 1.24, 1.51, 1.7, 1.95, 2.55, 2.81, 2.92, 3.19, 3.29, 3.43, 3.56],
  },
  {
    name: "Jun Park",
    handle: "@junpark",
    avatar: "/avatars/andha-aizen.jpg",
    verified: true,
    text: "I like that it's all Tailwind and plain React. No giant runtime, no lock in. It's the kind of library you actually keep.",
    audioSrc: `${VOICE}/jun.mp3`,
    duration: 5.04,
    timings: [0, 0.32, 0.43, 0.48, 0.73, 0.83, 1.05, 1.12, 1.35, 1.62, 2.13, 2.3, 2.62, 2.87, 3.01, 3.16, 3.55, 3.63, 3.82, 3.89, 4.19, 4.28, 4.71],
  },
  {
    name: "Ana Costa",
    handle: "@anacosta",
    avatar: "/avatars/aizen.jpg",
    text: "Wow, this is awesome! Bookmarked the whole site for #buildinpublic week.",
  },
];

export function VoiceTestimonialsDemo() {
  return (
    <div className="w-full max-w-3xl px-4 py-8">
      <VoiceTestimonials items={ITEMS} columns={2} />
    </div>
  );
}

export default VoiceTestimonialsDemo;
