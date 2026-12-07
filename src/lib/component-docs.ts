import type { PropDef } from "@/components/docs/props-table";

export interface ComponentCredit {
  author: string;
  github?: string;
  website?: string;
  twitter?: string;
  linkedin?: string;
  description?: string;
  role?: string;
}

export interface ComponentDocData {
  /** npm dependencies to install (e.g. "npm install framer-motion clsx tailwind-merge") */
  dependencies: string;
  /** Whether to include the utils step (cn function). Most components need this. */
  includeUtils?: boolean;
  /** Component-specific manual setup notes shown in the manual install tab. */
  manualNotes?: string[];
  /** Usage code snippet */
  usageCode: string;
  /** Props data for PropsTable */
  props: PropDef[];
  /** Additional props sections (e.g. nested configs like metalConfig) */
  additionalPropSections?: { title: string; data: PropDef[] }[];
  /** Optional credit section for the component author */
  credits?: ComponentCredit | ComponentCredit[];
}

/**
 * Documentation data for each component, keyed by slug.
 * This data powers the documentation sections below the preview:
 *   1. Install using CLI (auto-generated from slug)
 *   2. Install Manually (dependencies + utils + source code)
 *   3. Usage example
 *   4. Props table
 */
export const COMPONENT_DOCS: Record<string, ComponentDocData> = {
  "liquid-button": {
    dependencies: "npm install class-variance-authority clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "Client component using SVG procedural fractal turbulence (feTurbulence) and displacement mapping (feDisplacementMap).",
      "Features a 60-120fps physics loop with spring damping, cursor velocity tracking, and organic directional stretching.",
      "Dual-layer synchronized inverted clipping ensures crisp text legibility under all states.",
      "Tactile click feedback: procedural noise shockwave, haptic vibration pulse, and a multi-phase recoiling ring.",
    ],
    usageCode: `"use client"

import { LiquidButton } from "@/components/ui/liquid-button"

export function LiquidButtonExample() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <LiquidButton size="default">
        Initialize Vengeance <span aria-hidden="true">↗</span>
      </LiquidButton>
      <LiquidButton variant="accent" size="default">
        Explore System
      </LiquidButton>
    </div>
  )
}`,
    props: [
      { prop: "variant", type: "'default' | 'dark' | 'destructive' | 'accent'", defaultValue: "'default'", description: "Visual style variant of the button." },
      { prop: "size", type: "'sm' | 'default' | 'lg'", defaultValue: "'default'", description: "Size of the button." },
      { prop: "fillColor", type: "string", defaultValue: "variant default", description: "Custom liquid ink fill color." },
      { prop: "textColor", type: "string", defaultValue: "variant default", description: "Custom base text color." },
      { prop: "activeTextColor", type: "string", defaultValue: "variant default", description: "Custom inverted text color revealed under the liquid mask." },
      { prop: "borderColor", type: "string", defaultValue: "variant default", description: "Custom border color." },
      { prop: "noiseFrequency", type: "string", defaultValue: "'0.035 0.08'", description: "SVG filter noise baseFrequency for fractal turbulence." },
    ],
    credits: {
      author: "0xKernelEclipse",
      github: "https://github.com/0xKernelEclipse",
      description: "Crafted interactive liquid ink button with living fluid physics and shockwave recoil.",
    },
  },
  "pricing-section": {
    dependencies: "npm install framer-motion @phosphor-icons/react",
    manualNotes: [
      "This is a client component because it owns the billing switch and its animations.",
      "Feature icons accept any React element. The defaults use filled Phosphor icons; Lucide or your own SVGs work too.",
      "Prices are per month for each cycle. Pass a string such as \"Custom\" for plans without a fixed price.",
      "Each plan's accent accepts any CSS color and tints the gradient border, corner glow, cursor spotlight, and plan icon.",
      "The billing switch is a keyboard-accessible radio group (arrow keys, Home, End). Motion follows the user's reduced-motion preference.",
      "Adapts to light and dark themes through the dark class on a parent element.",
    ],
    usageCode: `"use client"

import { PricingSection, type PricingPlan } from "@/components/ui/pricing-section"
import { Lightning, RocketLaunch } from "@phosphor-icons/react"

const plans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "Everything you need to ship your first project.",
    price: { monthly: 0, annually: 0 },
    accent: "#3b5bff",
    cta: { label: "Get started", href: "/signup" },
    features: [{ label: "3 projects", icon: <RocketLaunch weight="fill" /> }],
  },
  {
    id: "pro",
    name: "Pro",
    description: "For teams that ship every day.",
    price: { monthly: 29, annually: 24 },
    accent: "#b4b4bb",
    featured: true,
    badge: "Popular",
    cta: { label: "Start free trial", href: "/signup?plan=pro" },
    features: [{ label: "Unlimited projects", icon: <Lightning weight="fill" /> }],
  },
]

export function Pricing() {
  return (
    <PricingSection
      title="Simple pricing"
      plans={plans}
      onBillingChange={(billing) => console.log(billing)}
    />
  )
}`,
    props: [
      { prop: "plans", type: "PricingPlan[]", defaultValue: "DEFAULT_PRICING_PLANS", description: "Plans to render. Each has id, name, description, price, cta, features, and optional accent, featured, and badge." },
      { prop: "badge", type: "string", defaultValue: "'Pricing'", description: "Small label above the title. Pass an empty string to hide it." },
      { prop: "title", type: "ReactNode", defaultValue: "'Plans and Pricing'", description: "Section heading." },
      { prop: "description", type: "ReactNode", defaultValue: "-", description: "Supporting copy under the heading." },
      { prop: "billing", type: "'monthly' | 'annually'", defaultValue: "-", description: "Controlled billing cycle." },
      { prop: "defaultBilling", type: "'monthly' | 'annually'", defaultValue: "'monthly'", description: "Initial billing cycle when uncontrolled." },
      { prop: "onBillingChange", type: "(billing) => void", defaultValue: "-", description: "Called when the billing switch changes." },
      { prop: "billingLabels", type: "Record<BillingCycle, string>", defaultValue: "{ monthly: 'Bill Monthly', annually: 'Bill Annually' }", description: "Labels for the billing switch." },
      { prop: "annualDiscountLabel", type: "string | null", defaultValue: "null", description: "Optional chip next to the annual option, e.g. '-20%'." },
      { prop: "currency", type: "string", defaultValue: "'$'", description: "Symbol shown before numeric prices." },
      { prop: "periodLabel", type: "string", defaultValue: "'/month'", description: "Suffix shown after numeric prices." },
      { prop: "featuresLabel", type: "string", defaultValue: "'Stand out features'", description: "Divider label above each feature list." },
      { prop: "footnote", type: "ReactNode", defaultValue: "'Start your journey risk free - No credit card needed'", description: "Small note under the cards. Pass null to hide it." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional classes for the section element." },
    ],
    additionalPropSections: [
      {
        title: "PricingPlan",
        data: [
          { prop: "price", type: "{ monthly: number; annually: number } | string", defaultValue: "-", description: "Monthly-equivalent price per cycle, or a label like 'Custom'." },
          { prop: "accent", type: "string", defaultValue: "'#a1a1aa'", description: "Any CSS color for the gradient border, glow, and icon." },
          { prop: "glow", type: "number", defaultValue: "0.72", description: "Strength of the accent wash, 0–1. Darker accents like blue look best around 1." },
          { prop: "featured", type: "boolean", defaultValue: "false", description: "Brighter border and the primary button style." },
          { prop: "badge", type: "string", defaultValue: "-", description: "Pill in the card's top-right corner." },
          { prop: "cta", type: "{ label: string; href?: string; onClick?: () => void }", defaultValue: "-", description: "Renders a link when href is set, otherwise a button." },
          { prop: "features", type: "{ label: string; icon?: ReactNode }[]", defaultValue: "-", description: "Feature rows; icons are sized to 16px." },
        ],
      },
    ],
  },
  "pricing-tiers": {
    dependencies: "npm install framer-motion @phosphor-icons/react clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "This is a client component because it owns the billing switch and the price transitions.",
      "Headings and prices use Aeonik Pro when it is installed, then the --font-geist-sans variable, then the system sans. Labels use Geist Mono through --font-geist-mono. Load Geist and Geist_Mono from next/font/google with those variable names for the closest free match, or set --pricing-tiers-display and --pricing-tiers-mono on the section to use your own fonts.",
      "Wrap part of a feature label in <b> or <strong> to emphasise it, e.g. <><b>30 day</b> build retention</>.",
      "Prices are per month for each billing cycle. Pass a string such as \"Custom\" for a tier without a fixed price.",
      "The billing switch is a keyboard-accessible radio group (arrow keys, Home, End). Motion follows the user's reduced-motion preference.",
      "The layout follows its container with container queries: a single column when narrow, one column per tier from 42rem (up to three, four tiers make a 2x2 grid), and the full desktop spacing from 64rem. Cards cap at 360px and centre, and the enterprise row matches their width.",
      "Adapts to light and dark themes through the dark class on a parent element. In dark mode the plain tiers use translucent, inset-lit surfaces, the featured tier is lifted a step, and the enterprise button flips to a light pill. The section paints its own background (white, or #0a0a0a in dark mode). A bg-* class in className replaces it in both themes; use dark:bg-* or --pricing-tiers-bg to change one theme only.",
    ],
    usageCode: `"use client"

import { PricingTiers, type PricingTier } from "@/components/ui/pricing-tiers"
import { CloudArrowDownIcon, LightningIcon, UsersThreeIcon } from "@phosphor-icons/react"

const tiers: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    description: "For side projects and solo builders.",
    price: { monthly: 19, yearly: 15 },
    cta: { label: "Start free trial", href: "/signup" },
    featuresLabel: "Starter includes:",
    features: [
      { label: <><b>5</b> projects</>, icon: <LightningIcon weight="fill" /> },
      { label: <><b>10,000</b> downloads/month</>, icon: <CloudArrowDownIcon weight="fill" /> },
    ],
  },
  {
    id: "team",
    name: "Team",
    description: "For growing teams that ship every week.",
    price: { monthly: 49, yearly: 39 },
    featured: true,
    cta: { label: "Start free trial", href: "/signup?plan=team" },
    featuresLabel: "Everything in Starter, plus:",
    features: [{ label: "Shared workspaces", icon: <UsersThreeIcon weight="fill" /> }],
  },
]

export function Pricing() {
  return (
    <PricingTiers
      title="Simple, predictable pricing"
      description={<>Every plan starts with a <b>14-day free trial</b>.</>}
      tiers={tiers}
      enterprise={{
        name: "Enterprise",
        description: "Custom contracts and dedicated support.",
        cta: { label: "Contact sales", href: "/contact" },
        features: [{ label: <><b>Unlimited</b> projects</> }],
      }}
      onBillingChange={(billing) => console.log(billing)}
    />
  )
}`,
    props: [
      { prop: "tiers", type: "PricingTier[]", defaultValue: "DEFAULT_PRICING_TIERS", description: "Tiers to render as cards. A tier with featured set gets the dark card and the blue call to action." },
      { prop: "enterprise", type: "PricingTiersEnterprise | null", defaultValue: "DEFAULT_PRICING_TIERS_ENTERPRISE", description: "Full-width row under the tiers. Pass null to hide it." },
      { prop: "badge", type: "ReactNode", defaultValue: "'Pricing'", description: "Monospaced pill above the title. Pass null to hide it." },
      { prop: "title", type: "ReactNode", defaultValue: "'Choose a plan that fits your needs'", description: "Section heading." },
      { prop: "description", type: "ReactNode", defaultValue: "'All of our plans include a 7-day free trial.'", description: "Copy under the heading. <b> and <strong> render in the darker ink." },
      { prop: "billing", type: "'monthly' | 'yearly'", defaultValue: "-", description: "Controlled billing cycle." },
      { prop: "defaultBilling", type: "'monthly' | 'yearly'", defaultValue: "'yearly'", description: "Initial billing cycle when uncontrolled." },
      { prop: "onBillingChange", type: "(billing) => void", defaultValue: "-", description: "Called when the billing switch changes." },
      { prop: "billingLabels", type: "Record<'monthly' | 'yearly', ReactNode>", defaultValue: "{ monthly: 'Monthly', yearly: 'Yearly' }", description: "Labels for the billing switch." },
      { prop: "yearlyDiscountLabel", type: "ReactNode | null", defaultValue: "'-20%'", description: "Blue chip next to the yearly option. Pass null to hide it." },
      { prop: "currency", type: "string", defaultValue: "'$'", description: "Symbol shown before numeric prices." },
      { prop: "locale", type: "string", defaultValue: "'en-US'", description: "Locale used to group digits in prices." },
      { prop: "periodLabel", type: "ReactNode", defaultValue: "'/ Month'", description: "Suffix shown after numeric prices." },
      { prop: "animateIn", type: "boolean", defaultValue: "true", description: "Fades the cards up the first time they scroll into view." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional classes for the section element, merged with cn." },
    ],
    additionalPropSections: [
      {
        title: "PricingTier",
        data: [
          { prop: "id", type: "string", defaultValue: "-", description: "Stable key for the tier." },
          { prop: "name", type: "ReactNode", defaultValue: "-", description: "Tier name in the card header." },
          { prop: "description", type: "ReactNode", defaultValue: "-", description: "Short copy under the name." },
          { prop: "price", type: "{ monthly: number; yearly: number } | string", defaultValue: "-", description: "Price per month for each cycle, or a label such as 'Custom'." },
          { prop: "featured", type: "boolean", defaultValue: "false", description: "Dark highlighted card with the blue button." },
          { prop: "cta", type: "{ label: ReactNode; href?: string; onClick?: MouseEventHandler }", defaultValue: "-", description: "Renders a link when href is set, otherwise a button." },
          { prop: "featuresLabel", type: "ReactNode", defaultValue: "-", description: "Monospaced label above the feature list." },
          { prop: "features", type: "{ label: ReactNode; icon?: ReactNode }[]", defaultValue: "-", description: "Feature rows. Icons are sized to 22px." },
        ],
      },
      {
        title: "PricingTiersEnterprise",
        data: [
          { prop: "name", type: "ReactNode", defaultValue: "-", description: "Row title." },
          { prop: "description", type: "ReactNode", defaultValue: "-", description: "Copy under the title." },
          { prop: "cta", type: "{ label: ReactNode; href?: string; onClick?: MouseEventHandler }", defaultValue: "-", description: "Dark button. Sits under the description on wide containers and above the list when stacked." },
          { prop: "featuresLabel", type: "ReactNode", defaultValue: "-", description: "Shown above the features only when the row stacks." },
          { prop: "features", type: "{ label: ReactNode; icon?: ReactNode }[]", defaultValue: "-", description: "Features in two columns on wide containers." },
        ],
      },
    ],
  },
  "tap-reveal": {
    dependencies: "npm install lucide-react clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "This is a client component. The pixel field is drawn on a canvas, so it needs no animation library.",
      "The dissolve spreads from the point the user tapped. Keyboard activation (Enter or Space), and a controlled revealed change that does not follow a tap straight away, dissolve from the centre.",
      "Sealed content is invisible and hidden from assistive tech, but it is still in the page source. Use it for spoilers and contact details, not secrets.",
      "Pixel colours follow light and dark mode. Override them with the --tap-reveal-1, --tap-reveal-2, --tap-reveal-3, --tap-reveal-twinkle and --tap-reveal-flash CSS variables. Set the dark value too so the override also applies in dark mode, e.g. className=\"[--tap-reveal-flash:#f43f5e] dark:[--tap-reveal-flash:#f43f5e]\". The gaps between cells use the card background, or --tap-reveal-base when the background is transparent.",
      "With reduced motion the idle shimmer stops and the content appears without the dissolve.",
    ],
    usageCode: `"use client"

import { TapReveal } from "@/components/ui/tap-reveal"

export function ContactCard() {
  return (
    <TapReveal className="max-w-sm" onRevealedChange={(revealed) => console.log(revealed)}>
      <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">Email</p>
      <p className="mt-2 font-mono text-base font-medium">hello@example.dev</p>
    </TapReveal>
  )
}`,
    props: [
      { prop: "children", type: "ReactNode", defaultValue: "-", description: "Content hidden behind the pixel field." },
      { prop: "label", type: "ReactNode", defaultValue: "'Tap to reveal'", description: "Text in the chip over the sealed field. A string label is also the accessible name." },
      { prop: "cellSize", type: "number", defaultValue: "8", description: "Size of one pixel cell in CSS pixels, including its 1px gap. Very large cards use bigger cells so the field stays under 40,000 cells." },
      { prop: "duration", type: "number", defaultValue: "650", description: "Length of the dissolve in milliseconds. Values that are not finite fall back to 650." },
      { prop: "shimmer", type: "boolean", defaultValue: "true", description: "Lets a few cells brighten and settle while the field is sealed." },
      { prop: "revealed", type: "boolean", defaultValue: "-", description: "Controlled revealed state." },
      { prop: "defaultRevealed", type: "boolean", defaultValue: "false", description: "Initial revealed state when uncontrolled." },
      { prop: "onRevealedChange", type: "(revealed: boolean) => void", defaultValue: "-", description: "Called when the content is revealed or sealed again." },
      { prop: "hideable", type: "boolean", defaultValue: "true", description: "Shows a button in the corner that seals the content again." },
      { prop: "hideLabel", type: "string", defaultValue: "'Hide again'", description: "Accessible name of the hide button." },
      { prop: "contentClassName", type: "string", defaultValue: "-", description: "Classes for the wrapper around children, merged with cn. It has p-5 by default." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional classes for the card, merged with cn." },
    ],
    credits: {
      author: "Nihal Rodge",
      github: "https://github.com/MrSpideyNihal",
    },
  },
  "voice-testimonials": {
    dependencies: "npm install lucide-react clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "This is a client component. It uses the browser's audio element and needs no animation library.",
      "Each card plays one voice note at a time across the page: starting a card pauses whichever card was playing.",
      "Pass timings (the start of each word in seconds) to sync the highlight exactly. Without them the timings are estimated from word length and punctuation, which is close for short clips.",
      "Without peaks the waveform is decoded from the audio file when the card comes near the viewport. The file must be on the same origin or served with CORS headers; otherwise a placeholder shape stays.",
      "Playback progress, the time and the spoken words are written straight to the DOM, so a playing card never re-renders React.",
      "The waveform is a slider: drag or tap to seek, arrow keys skip 2 seconds, Home and End jump to the ends.",
      "With reduced motion the word fade and bar transitions are turned off.",
    ],
    usageCode: `"use client"

import { VoiceTestimonials } from "@/components/ui/voice-testimonials"

const items = [
  {
    name: "Mira Okafor",
    handle: "@miraships",
    avatar: "/avatars/mira.jpg",
    verified: true,
    text: "Shipped our whole landing page in one afternoon.",
    audioSrc: "/audio/mira.mp3",
    timings: [0, 0.37, 0.74, 0.79, 0.93, 1.24, 1.3, 1.44],
  },
  { name: "Leo Brandt", handle: "@leobuilds", text: "Looks sick 👌" },
]

export function Testimonials() {
  return <VoiceTestimonials items={items} columns={3} />
}`,
    props: [
      { prop: "items", type: "VoiceTestimonialProps[]", defaultValue: "-", description: "Testimonials for the wall. Each item can take an id used as its key." },
      { prop: "columns", type: "1 | 2 | 3 | 4", defaultValue: "4", description: "Columns on large screens. Cards go to the shortest column so the masonry stays even." },
      { prop: "cardClassName", type: "string", defaultValue: "-", description: "Classes for every card, merged with cn." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional classes for the grid, merged with cn." },
    ],
    additionalPropSections: [
      {
        title: "VoiceTestimonial",
        data: [
          { prop: "name", type: "string", defaultValue: "-", description: "Display name." },
          { prop: "handle", type: "string", defaultValue: "-", description: "Handle under the name, e.g. '@mira'." },
          { prop: "avatar", type: "string", defaultValue: "-", description: "Avatar URL. Initials are shown when it is missing." },
          { prop: "verified", type: "boolean", defaultValue: "false", description: "Shows a verified badge next to the name." },
          { prop: "href", type: "string", defaultValue: "-", description: "Turns the name into a link, e.g. to the original post." },
          { prop: "text", type: "string", defaultValue: "-", description: "What they said. Line breaks are kept; @mentions, #tags and links are tinted." },
          { prop: "audioSrc", type: "string", defaultValue: "-", description: "Recording of them saying the text. Without it the card is text only." },
          { prop: "timings", type: "number[]", defaultValue: "-", description: "Start time in seconds of each word in text, in order." },
          { prop: "peaks", type: "number[]", defaultValue: "-", description: "Waveform heights from 0 to 1, resampled to the bar count." },
          { prop: "duration", type: "number", defaultValue: "-", description: "Clip length in seconds, shown before the audio metadata loads." },
          { prop: "bars", type: "number", defaultValue: "40", description: "Most bars in the waveform. Narrow cards show fewer so each bar keeps 4px." },
          { prop: "highlight", type: "boolean", defaultValue: "true", description: "Dims the words that have not been spoken yet while the clip plays." },
        ],
      },
    ],
    credits: [
      {
        author: "Ashutoshx7",
        github: "https://github.com/Ashutoshx7",
      },
      {
        author: "Aceternity UI",
        website: "https://ui.aceternity.com",
        role: "Card design inspired by its testimonial wall",
      },
    ],
  },
  "team-reveal-grid": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "This is a client component because it manages the active team member and optional automatic rotation.",
      "Each member accepts a regular image URL. When no image is provided, the component renders a polished initial-based portrait.",
      "Pointer, touch, and keyboard input all update the same controlled or uncontrolled active state.",
      "The layout responds to its own container, adapts to light and dark themes, and respects reduced-motion preferences.",
    ],
    usageCode: `"use client"

import { TeamRevealGrid } from "@/components/ui/team-reveal-grid"

const members = [
  {
    id: "maya",
    name: "Maya Chen",
    role: "Product Engineer",
    expertise: "Turns early product ideas into resilient interfaces.",
    image: "/team/maya.jpg",
    accent: "#fb4f43",
  },
  // Add more team members...
]

export function TeamSection() {
  return (
    <TeamRevealGrid
      members={members}
      title="Meet the team"
      defaultActiveMemberId="maya"
      onActiveMemberChange={(id) => console.log({ id })}
    />
  )
}`,
    props: [
      { prop: "eyebrow", type: "string", defaultValue: "'The people behind the product'", description: "Small label displayed above the heading." },
      { prop: "title", type: "string", defaultValue: "'Meet the team'", description: "Main section heading with an animated underline." },
      { prop: "description", type: "string", defaultValue: "team description", description: "Supporting copy below the heading." },
      { prop: "members", type: "readonly TeamRevealMember[]", defaultValue: "six sample members", description: "Team profiles, roles, expertise, images, and accents." },
      { prop: "activeMemberId", type: "string | null", defaultValue: "-", description: "Controlled id of the revealed member." },
      { prop: "defaultActiveMemberId", type: "string | null", defaultValue: "first member", description: "Initial revealed member when uncontrolled." },
      { prop: "onActiveMemberChange", type: "(memberId: string | null) => void", defaultValue: "-", description: "Called when pointer, keyboard, touch, or autoplay selects a member." },
      { prop: "autoPlay", type: "boolean", defaultValue: "true", description: "Cycles the reveal while the component is idle." },
      { prop: "rotationInterval", type: "number", defaultValue: "2800", description: "Milliseconds between automatic member changes; values below 1200 are clamped." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional classes for the section root." },
    ],
    additionalPropSections: [
      {
        title: "TeamRevealMember",
        data: [
          { prop: "id", type: "string", defaultValue: "-", description: "Stable member identifier." },
          { prop: "name", type: "string", defaultValue: "-", description: "Member name and image fallback label." },
          { prop: "role", type: "string", defaultValue: "-", description: "Member role." },
          { prop: "expertise", type: "string", defaultValue: "-", description: "Short detail revealed by the active card." },
          { prop: "image", type: "string", defaultValue: "-", description: "Optional local path, data URL, or remote image URL." },
          { prop: "imageAlt", type: "string", defaultValue: "member name", description: "Optional image alternative text." },
          { prop: "imagePosition", type: "string", defaultValue: "'center top'", description: "CSS object-position value for portrait cropping." },
          { prop: "accent", type: "string", defaultValue: "'#fb4f43'", description: "Any CSS color used for the active treatment." },
        ],
      },
    ],
    credits: {
      author: "Rohit Mehta",
      twitter: "https://x.com/rohitmehta_twt",
      description: "Designed the original Team Reveal Grid component aesthetic.",
    },
  },
  "why-us-bento": {
    dependencies: "npm install framer-motion @phosphor-icons/react clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "This client component presents a feature bento grid with isometric graphics, card stack rotation, avatar hover expansion, and animated pipeline arrows.",
      "Uses Framer Motion variants for hover micro-animations across all five grid cards.",
      "The team avatar stack accepts customizable character image URLs (defaults to Aizen, Batman, Johan, Shinji, etc.).",
      "Fully responsive layout supporting both light and dark themes.",
    ],
    usageCode: `"use client"

import { WhyUsBento } from "@/components/ui/why-us-bento"

export function FeatureSection() {
  return (
    <WhyUsBento />
  )
}`,
    props: [
      { prop: "className", type: "string", defaultValue: "-", description: "Additional classes for the outer container section." },
      { prop: "teamAvatars", type: "string[]", defaultValue: "character avatars", description: "Array of avatar image URLs displayed in card 03." },
    ],
  },
  "research-bento-grid": {
    dependencies: "npm install framer-motion react-icons clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "This is a client component because the design selector and pause control keep interactive state.",
      "The grid responds to its own container: it stacks in narrow placements and switches to an asymmetric twelve-column layout once enough space is available.",
      "Wide and fullscreen placements center the same compact 1120px two-row composition instead of stretching the cards across the viewport.",
      "Colors automatically follow the parent light or dark theme while preserving the neon interaction accent.",
      "Motion automatically respects the user's reduced-motion preference.",
      "Pricing, currency, brands, copy, labels, animation timing, and interactive state are all configurable through typed props.",
    ],
    usageCode: `import { ResearchBentoGrid } from "@/components/ui/research-bento-grid"

export function DeveloperServiceShowcase() {
  return (
    <div className="h-[680px] w-full">
      <ResearchBentoGrid
        monthlyPrice={1990}
        previousPrice={32000}
        currency="USD"
        defaultSelectedBrand={0}
        onPausedChange={(paused) => console.log({ paused })}
        onSelectedBrandChange={(index) => console.log({ index })}
      />
    </div>
  )
}`,
    props: [
      { prop: "monthlyPrice", type: "number", defaultValue: "1990", description: "Highlighted subscription price shown on the invoice." },
      { prop: "previousPrice", type: "number", defaultValue: "32000", description: "Struck-through comparison price shown beside the subscription price." },
      { prop: "currency", type: "string", defaultValue: "'USD'", description: "ISO 4217 currency code used to format invoice prices." },
      { prop: "locale", type: "string", defaultValue: "'en-US'", description: "Locale passed to Intl.NumberFormat for invoice prices." },
      { prop: "paused", type: "boolean", defaultValue: "-", description: "Controlled Pause or Resume state." },
      { prop: "defaultPaused", type: "boolean", defaultValue: "false", description: "Initial state of the Pause or Resume control." },
      { prop: "selectedBrand", type: "number", defaultValue: "-", description: "Controlled index of the selected developer brand." },
      { prop: "defaultSelectedBrand", type: "number", defaultValue: "1", description: "Initial selected brand index when uncontrolled." },
      { prop: "brands", type: "readonly ResearchBentoBrand[]", defaultValue: "developer brands", description: "One or more named icon components displayed in the showcase." },
      { prop: "copy", type: "Partial<ResearchBentoGridCopy>", defaultValue: "developer copy", description: "Overrides card titles and descriptions." },
      { prop: "autoPlay", type: "boolean", defaultValue: "true", description: "Enables automatic brand rotation, invoice cycling, and cursor spotlight animation." },
      { prop: "brandRotationInterval", type: "number", defaultValue: "2600", description: "Milliseconds between automatic brand selections." },
      { prop: "spotlightInterval", type: "number", defaultValue: "4400", description: "Milliseconds between automatic Pause-button spotlight cycles." },
      { prop: "userLabel", type: "string", defaultValue: "'You'", description: "Label displayed beside the active cursor." },
      { prop: "collaboratorLabel", type: "string", defaultValue: "'X7'", description: "Label displayed beside the collaborator cursor." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional classes for the component root." },
      { prop: "onPausedChange", type: "(paused: boolean) => void", defaultValue: "-", description: "Called whenever the subscription pause state changes." },
      { prop: "onSelectedBrandChange", type: "(index: number) => void", defaultValue: "-", description: "Called whenever a brand is selected manually or automatically." },
    ],
  },
  "my-animated-button": {
    dependencies: "npm install framer-motion clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import AnimatedButton from "@/components/ui/animated-button"

export function AnimatedButtonDemo() {
  return (
    <AnimatedButton>
      Get Started
    </AnimatedButton>
  )
}`,
    props: [
      { prop: "children", type: "React.ReactNode", defaultValue: "'Browse Components'", description: "The content to be displayed inside the button." },
      { prop: "className", type: "string", defaultValue: "''", description: "Additional CSS classes to apply to the button." },
      { prop: "as", type: "string", defaultValue: "'button'", description: "The HTML element or motion element to render as." },
      { prop: "whileTap", type: "TargetAndTransition", defaultValue: "{ scale: 0.97 }", description: "Framer Motion animation properties for the tap (click) state." },
      { prop: "transition", type: "Transition", defaultValue: "{ ...spring }", description: "Framer Motion transition configuration." },
    ],
  },

  "stats-counter": {
    dependencies: "npm install framer-motion clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import StatsCounter from "@/components/ui/stats-counter"

export function StatsCounterDemo() {
  return (
    <StatsCounter
      value={12000}
      suffix="+"
      duration={2}
    />
  )
}`,
    props: [
      { prop: "value", type: "number", defaultValue: "-", description: "The target number to count up to." },
      { prop: "duration", type: "number", defaultValue: "1.5", description: "Duration of the count-up animation in seconds." },
      { prop: "prefix", type: "string", defaultValue: "''", description: "Text shown before the number (e.g. '$')." },
      { prop: "suffix", type: "string", defaultValue: "''", description: "Text shown after the number (e.g. '+', '%')." },
      { prop: "decimals", type: "number", defaultValue: "0", description: "Number of decimal places to display." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes to apply." },
    ],
  },

  "animated-rays": {
    dependencies: "npm install framer-motion clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import AnimatedRays from "@/components/ui/animated-rays"

export function AnimatedRaysDemo() {
  return (
    <AnimatedRays
      headline="Build Beautiful Interfaces"
      subtext="Create stunning animations with ease"
    />
  )
}`,
    props: [
      { prop: "headline", type: "string", defaultValue: "-", description: "The main heading text for the hero section." },
      { prop: "subtext", type: "string", defaultValue: "-", description: "Secondary text displayed below the headline." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the container." },
    ],
  },

  "animated-number": {
    dependencies: "npm install framer-motion clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { AnimatedNumber } from "@/components/ui/animated-number"

export function AnimatedNumberDemo() {
  return (
    <AnimatedNumber
      value={1234}
      duration={1.5}
    />
  )
}`,
    props: [
      { prop: "value", type: "number", defaultValue: "0", description: "The target number to animate to." },
      { prop: "duration", type: "number", defaultValue: "1", description: "Duration of the animation in seconds." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes." },
      { prop: "formatter", type: "(value: number) => string", defaultValue: "-", description: "Custom formatting function for the displayed number." },
    ],
  },

  "flip-text": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { FlipText } from "@/components/ui/flip-text"

export default function Example() {
  return (
    <FlipText className="text-4xl font-bold">
      Your amazing text here
    </FlipText>
  )
}`,
    props: [
      { prop: "children", type: "string", defaultValue: "-", description: "The text content to animate. Must be a string." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes to apply to the wrapper element." },
      { prop: "duration", type: "number", defaultValue: "2.2", description: "Duration of the flip animation in seconds." },
      { prop: "delay", type: "number", defaultValue: "0", description: "Initial delay before animation starts in seconds." },
      { prop: "loop", type: "boolean", defaultValue: "true", description: "Whether the animation should loop infinitely or play once." },
      { prop: "separator", type: "string", defaultValue: "' '", description: "Custom separator for splitting text. Default is space." },
    ],
  },

  "flip-fade-text": {
    dependencies: "npm install framer-motion clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { FlipFadeText } from "@/components/ui/flip-fade-text"

export function FlipFadeTextDemo() {
  return (
    <FlipFadeText
      words={["Beautiful", "Dynamic", "Powerful"]}
      className="text-4xl font-bold"
    />
  )
}`,
    props: [
      { prop: "words", type: "string[]", defaultValue: "-", description: "Array of words to cycle through with flip-fade animation." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for styling." },
      { prop: "duration", type: "number", defaultValue: "0.5", description: "Duration of each transition in seconds." },
      { prop: "interval", type: "number", defaultValue: "3000", description: "Time in milliseconds between word transitions." },
    ],
  },

  "liquid-text": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { LiquidText } from "@/components/ui/liquid-text"

export function LiquidTextDemo() {
  return (
    <LiquidText text="VENGEANCE" />
  )
}`,
    props: [
      { prop: "text", type: "string", defaultValue: "'VENGEANCE'", description: "The text to render with the liquid displacement effect." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes." },
      { prop: "fontSize", type: "number", defaultValue: "120", description: "Font size of the text." },
    ],
  },

  "ascii-glitch-ripple": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { AsciiGlitchRipple } from "@/components/ui/ascii-glitch-ripple"

export function AsciiGlitchRippleDemo() {
  return (
    <AsciiGlitchRipple
      as="a"
      href="#"
      dur={1000}
      spread={1.2}
      className="text-lg font-mono hover:text-white"
    >
      Roadside Picnic — Arkady & Boris Strugatsky
    </AsciiGlitchRipple>
  )
}`,
    props: [
      { prop: "children", type: "string", defaultValue: "-", description: "The text content to display and scramble." },
      { prop: "as", type: "React.ElementType", defaultValue: "'a'", description: "The HTML element or component to render as (e.g. 'a', 'span', 'button')." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes to apply to the component." },
      { prop: "dur", type: "number", defaultValue: "1000", description: "Duration of the scramble animation wave in milliseconds." },
      { prop: "chars", type: "string", defaultValue: "'.,·-─~+:;=*π\"\"┐┌┘┴┬╗╔╝╚╬╠╣╩╦║░▒▓█▄▀▌▐■!?&#$@0123456789*'", description: "Character set used for the glitch scrambling effect." },
      { prop: "preserveSpaces", type: "boolean", defaultValue: "true", description: "Whether to keep original spaces unscrambled." },
      { prop: "spread", type: "number", defaultValue: "1.2", description: "The width/dispersion of the transition wave." },
    ],
  },

  "stagger-text": {
    dependencies: "npm install framer-motion",
    usageCode: `import TextAnimation from "@/components/ui/staggerText"

export function StaggerTextDemo() {
  return (
    <div className="text-xl font-medium">
      <TextAnimation divideBy="word" delay={0.2}>
        This text animates word by word.
      </TextAnimation>
    </div>
  )
}`,
    props: [
      { prop: "children", type: "React.ReactNode", defaultValue: "-", description: "The text content to animate." },
      { prop: "divideBy", type: "'word' | 'letter'", defaultValue: "'word'", description: "Specifies whether to split and animate the text by words or by individual letters." },
      { prop: "delay", type: "number", defaultValue: "0", description: "Initial delay before the animation starts in seconds." },
    ],
    credits: {
      author: "dubyyy",
      github: "https://github.com/dubyyy",
      twitter: "https://x.com/dubemtheking",
      description: "Designed and contributed the Stagger Text component to the Vengeance UI catalog."
    },
  },

  "gooey-text-reveal": {
    dependencies: "npm install gsap @gsap/react",
    manualNotes: [
      "This is a client component because GSAP splits and animates rendered DOM text.",
      "Direct child elements are animated automatically. Add data-gooey-reveal-item to target specific nested elements.",
      "Pass a scrollable element or ref through scroller when the component lives inside a modal, panel, or nested scroll area.",
      "The component respects prefers-reduced-motion and rebuilds its line split when the container width changes.",
      "The reveal does not set a text color, so it automatically inherits your light or dark theme color.",
    ],
    usageCode: `import { GooeyTextReveal } from "@/components/ui/gooey-text-reveal"

export function GooeyTextRevealExample() {
  return (
    <GooeyTextReveal
      mode="scroll"
      duration={1.4}
      stagger={0.12}
      blurAmount={0.4}
      className="max-w-4xl"
    >
      <h2 className="text-6xl font-semibold leading-none">
        Old light takes its time becoming visible.
      </h2>
    </GooeyTextReveal>
  )
}`,
    props: [
      { prop: "children", type: "React.ReactNode", defaultValue: "-", description: "Text-bearing React elements to split into animated lines." },
      { prop: "mode", type: "'immediate' | 'scroll' | 'scrub'", defaultValue: "'immediate'", description: "Determines whether the animation runs on mount, on scroll entry, or in sync with scroll progress." },
      { prop: "delay", type: "number", defaultValue: "0", description: "Delay in seconds for immediate and scroll reveals." },
      { prop: "duration", type: "number", defaultValue: "1.5", description: "Duration of each line reveal in seconds." },
      { prop: "stagger", type: "number", defaultValue: "0.1", description: "Delay in seconds between consecutive lines." },
      { prop: "blurAmount", type: "number", defaultValue: "0.35", description: "Starting blur in em units." },
      { prop: "ease", type: "string", defaultValue: "'power3.out'", description: "GSAP easing expression used by the tween." },
      { prop: "start", type: "string", defaultValue: "'top 80%'", description: "ScrollTrigger start position for scroll and scrub modes." },
      { prop: "end", type: "string", defaultValue: "'bottom 75%'", description: "ScrollTrigger end position for scrub mode." },
      { prop: "scroller", type: "string | HTMLElement | React.RefObject<HTMLElement | null>", defaultValue: "-", description: "Optional scrollable ancestor. Defaults to the browser viewport." },
      { prop: "once", type: "boolean", defaultValue: "true", description: "Runs a scroll reveal only once. Set false to reverse when leaving." },
      { prop: "disabled", type: "boolean", defaultValue: "false", description: "Renders untouched content without splitting or animation." },
      { prop: "onComplete", type: "() => void", defaultValue: "-", description: "Callback fired when the reveal tween completes." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional classes for the wrapper. Standard div attributes are also forwarded." },
      { prop: "ref", type: "React.Ref<HTMLDivElement>", defaultValue: "-", description: "Forwarded ref for the rendered wrapper element." },
    ],
  },

  "reveal-loader": {
    dependencies: "npm install @gsap/react gsap clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import RevealLoader from "@/components/ui/reveal-loader"

export default function App() {
  return (
    <>
      <RevealLoader
        text="VENGEANCE"
        bgColors={["#0f172a", "#334155"]}
        staggerOrder="center-out"
        textFadeDelay={0.5}
      />
      <main>
        {/* Your app content */}
      </main>
    </>
  )
}`,
    props: [
      { prop: "text", type: "string", defaultValue: "'VENGEANCE'", description: "The text to display during the loading animation." },
      { prop: "textSize", type: "string", defaultValue: "'100px'", description: "CSS font size for the loader text." },
      { prop: "textColor", type: "string", defaultValue: "'white'", description: "CSS color for the loader text." },
      { prop: "bgColors", type: "string[]", defaultValue: "['#000000']", description: "Array of colors. Providing multiple creates a linear gradient." },
      { prop: "staggerOrder", type: "'left-to-right' | 'right-to-left' | 'center-out' | 'edges-in'", defaultValue: "'left-to-right'", description: "The order in which the background bars animate out." },
      { prop: "movementDirection", type: "'top-down' | 'bottom-up' | 'fade-out' | 'scale-vertical'", defaultValue: "'top-down'", description: "The animation style of the bars exiting." },
      { prop: "textFadeDelay", type: "number", defaultValue: "0.5", description: "Delay (in seconds) before the text fades out, relative to when bars start moving." },
      { prop: "onComplete", type: "() => void", defaultValue: "-", description: "Callback triggered when the entire animation finishes." },
    ],
  },

  "social-flip-button": {
    dependencies: "npm install framer-motion clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { SocialFlipButton } from "@/components/ui/social-flip-button"

export function SocialFlipButtonDemo() {
  return (
    <SocialFlipButton
      platform="twitter"
      href="https://twitter.com"
    />
  )
}`,
    props: [
      { prop: "platform", type: "string", defaultValue: "-", description: "The social platform name (e.g. 'twitter', 'github')." },
      { prop: "href", type: "string", defaultValue: "-", description: "Link URL for the social button." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes." },
    ],
  },

  "line-hover-link": {
    dependencies: "No extra dependencies required",
    includeUtils: true,
    usageCode: `import { LineHoverLink } from "@/components/ui/line-hover-link"

export function LineHoverLinkDemo() {
  return (
    <LineHoverLink
      href="/components/line-hover-link"
      variant="scribble"
      className="text-lg font-medium"
    >
      Explore components
    </LineHoverLink>
  )
}`,
    props: [
      { prop: "children", type: "React.ReactNode", defaultValue: "-", description: "The link text content." },
      { prop: "href", type: "string", defaultValue: "-", description: "The link URL." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes." },
      { prop: "variant", type: "'slide' | 'double' | 'grow' | 'strike' | 'fade' | 'pulse' | 'swap' | 'sweep' | 'bounce' | 'arc' | 'scribble'", defaultValue: "'slide'", description: "The underline, stroke, or sweep animation style." },
    ],
  },

  "interactive-book": {
    dependencies: "npm install framer-motion clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { InteractiveBook } from "@/components/ui/interactive-book"

export function InteractiveBookDemo() {
  return (
    <InteractiveBook
      pages={[
        { title: "Page 1", content: "First page content" },
        { title: "Page 2", content: "Second page content" },
      ]}
    />
  )
}`,
    props: [
      { prop: "pages", type: "Page[]", defaultValue: "-", description: "Array of page objects with title and content." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes." },
      { prop: "width", type: "number", defaultValue: "400", description: "Width of the book in pixels." },
      { prop: "height", type: "number", defaultValue: "500", description: "Height of the book in pixels." },
    ],
  },
  
  "image-collage": {
    dependencies: "npm install framer-motion clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { ImageCollage } from "@/components/ui/image-collage"

const IMAGES = [
  { src: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=2000&auto=format&fit=crop', x: 20, y: -25, rotate: 12 },
  { src: 'https://images.unsplash.com/photo-1620002130389-9db8a5e3782d?q=80&w=2000&auto=format&fit=crop', x: 0, y: 15, rotate: -15 },
]

export function ImageCollageDemo() {
  return (
    <ImageCollage images={IMAGES} />
  )
}`,
    props: [
      { prop: "images", type: "CollageImage[]", defaultValue: "-", description: "Array of images with specific coordinates and rotation." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional classes for the outer wrapper." },
      { prop: "containerClassName", type: "string", defaultValue: "-", description: "Additional classes for the image container." },
      { prop: "imageClassName", type: "string", defaultValue: "-", description: "Additional classes for the individual images." },
    ],
    additionalPropSections: [
      {
        title: "CollageImage",
        data: [
          { prop: "src", type: "string", defaultValue: "-", description: "Image URL." },
          { prop: "x", type: "number", defaultValue: "-", description: "X offset in scattered state." },
          { prop: "y", type: "number", defaultValue: "-", description: "Y offset in scattered state." },
          { prop: "rotate", type: "number", defaultValue: "-", description: "Rotation in degrees." },
          { prop: "alt", type: "string", defaultValue: "-", description: "Optional alt text." },
        ],
      },
    ],
  },

  "image-trail": {
    dependencies: "npm install framer-motion clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "Wrap the content you want to track with ImageTrail and give the wrapper a height or let it fill its parent.",
      "The built-in Unsplash images work immediately after installation. Pass local public paths or remote URLs through images to customize them.",
      "Use threshold and minDelay together to control trail density. Lower values create more images.",
      "Use imageClassName to size and style the trailing images without editing the component source.",
    ],
    usageCode: `import { ImageTrail } from "@/components/ui/image-trail"

export function ImageTrailDemo() {
  return (
    <ImageTrail
      threshold={74}
      minDelay={45}
      duration={1100}
      maxItems={9}
      rotationRange={34}
      imageClassName="w-32 rounded-md md:w-40"
      className="flex h-[500px] items-center justify-center bg-[#ececec]"
    >
      <h2 className="pointer-events-none text-5xl font-black">
        Image trail effect
      </h2>
    </ImageTrail>
  )
}`,
    props: [
      { prop: "images", type: "Array<string | ImageTrailImage>", defaultValue: "DEFAULT_IMAGES", description: "Images cycled through as the cursor moves." },
      { prop: "children", type: "React.ReactNode", defaultValue: "-", description: "Content rendered beneath the image trail overlay." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional classes for the tracking wrapper." },
      { prop: "threshold", type: "number", defaultValue: "80", description: "Minimum pointer distance in pixels before another image appears." },
      { prop: "minDelay", type: "number", defaultValue: "50", description: "Minimum delay in milliseconds between spawned trail images." },
      { prop: "duration", type: "number", defaultValue: "1000", description: "Time in milliseconds before a trail image is removed." },
      { prop: "maxItems", type: "number", defaultValue: "8", description: "Maximum number of active trail images kept in the DOM." },
      { prop: "rotationRange", type: "number", defaultValue: "40", description: "Random rotation range in degrees." },
      { prop: "imageClassName", type: "string", defaultValue: "-", description: "Additional classes for each trailing image." },
      { prop: "overlayClassName", type: "string", defaultValue: "-", description: "Additional classes for the absolute overlay layer." },
      { prop: "transition", type: "Transition", defaultValue: "spring", description: "Framer Motion transition used for image enter animation." },
      { prop: "exitTransition", type: "Transition", defaultValue: "{ duration: 0.4 }", description: "Framer Motion transition used when images exit." },
      { prop: "disabled", type: "boolean", defaultValue: "false", description: "Disables spawning new trail images." },
    ],
  },

  "cylinder-carousel": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { CylinderCarousel } from "@/components/ui/cylinder-carousel"

const IMAGES = [
  { src: "https://images.unsplash.com/photo-1540968221243-29f5d70540bf?w=280", alt: "jellyfish" },
  { src: "https://images.unsplash.com/photo-1596135187959-562c650d98bc?w=280", alt: "jellyfish" },
  { src: "https://images.unsplash.com/photo-1628944682084-831f35256163?w=280", alt: "jellyfish" },
]

export function CylinderCarouselDemo() {
  return (
    <div className="w-full bg-[#fff3ed]">
      <CylinderCarousel images={IMAGES} />
    </div>
  )
}`,
    props: [
      { prop: "images", type: "CarouselImage[]", defaultValue: "-", description: "Array of images to display in the 3D cylinder." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional classes for the outer wrapper." },
      { prop: "containerClassName", type: "string", defaultValue: "-", description: "Additional classes for the rotating container." },
      { prop: "cardClassName", type: "string", defaultValue: "-", description: "Additional classes for the individual image cards." },
      { prop: "animationDuration", type: "number", defaultValue: "32", description: "Duration of a full rotation in seconds." },
      { prop: "cardWidth", type: "number", defaultValue: "250", description: "Width of each card in pixels. Affects cylinder radius calculation." },
    ],
    additionalPropSections: [
      {
        title: "CarouselImage",
        data: [
          { prop: "src", type: "string", defaultValue: "-", description: "Image URL." },
          { prop: "alt", type: "string", defaultValue: "-", description: "Optional alt text." },
        ],
      },
    ],
  },

  "perspective-carousel": {
    dependencies: "npm install framer-motion lucide-react clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "Pass an items array with src and title values. The title is shown beneath the active image and is also used for accessible labels.",
      "The carousel fills its parent, so give the wrapper a stable height.",
      "Set activeIndex and onActiveIndexChange when you need controlled state. Use defaultActiveIndex for a self-contained carousel.",
      "The controls adapt to dark mode automatically. Style the main surface through className.",
    ],
    usageCode: `import { PerspectiveCarousel } from "@/components/ui/perspective-carousel"

const items = [
  { src: "/images/city.jpg", title: "urban exploration" },
  { src: "/images/night.jpg", title: "night scene" },
  { src: "/images/flowers.jpg", title: "yellow wildflowers" },
  { src: "/images/fuji.jpg", title: "street with mount fuji" },
]

export function PerspectiveCarouselDemo() {
  return (
    <PerspectiveCarousel
      items={items}
      defaultActiveIndex={2}
      slideWidth={210}
      className="h-[560px] bg-[#ececec] text-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
    />
  )
}`,
    props: [
      { prop: "items", type: "PerspectiveCarouselItem[]", defaultValue: "-", description: "Slides with src, title, and optional alt values." },
      { prop: "activeIndex", type: "number", defaultValue: "-", description: "Controlled active slide index." },
      { prop: "defaultActiveIndex", type: "number", defaultValue: "0", description: "Initial slide index for uncontrolled usage." },
      { prop: "onActiveIndexChange", type: "(index: number) => void", defaultValue: "-", description: "Called whenever a slide is selected." },
      { prop: "loop", type: "boolean", defaultValue: "false", description: "Wraps previous and next navigation at the ends." },
      { prop: "slideWidth", type: "number", defaultValue: "200", description: "Width of each image card in pixels." },
      { prop: "rotationStep", type: "number", defaultValue: "60", description: "Y-axis rotation difference between adjacent slides." },
      { prop: "inactiveScale", type: "number", defaultValue: "0.85", description: "Scale applied to inactive slides." },
      { prop: "transition", type: "Transition", defaultValue: "spring", description: "Framer Motion transition used for carousel movement." },
      { prop: "showControls", type: "boolean", defaultValue: "true", description: "Shows the bottom navigation control bar." },
      { prop: "showDots", type: "boolean", defaultValue: "true", description: "Shows slide position dots inside the controls." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional classes for the carousel root." },
      { prop: "viewportClassName", type: "string", defaultValue: "-", description: "Additional classes for the clipped viewport." },
      { prop: "slideClassName", type: "string", defaultValue: "-", description: "Additional classes for each animated slide." },
      { prop: "imageClassName", type: "string", defaultValue: "-", description: "Additional classes for each image." },
      { prop: "labelClassName", type: "string", defaultValue: "-", description: "Additional classes for the active slide title." },
      { prop: "controlsClassName", type: "string", defaultValue: "-", description: "Additional classes for the navigation controls." },
    ],
  },

  "diagonal-carousel": {
    dependencies: "npm install framer-motion lucide-react clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "Pass an items array with src and title values. Each title is also used as the default image alt text.",
      "The carousel fills its parent, so give the wrapper a stable height.",
      "Tune slideSize, rotationStep, verticalStep, and inactiveScale to control the diagonal stack geometry.",
      "Set activeIndex and onActiveIndexChange when you need controlled state. Use defaultActiveIndex for a self-contained carousel.",
      "The controls adapt to dark mode automatically. Style the main surface through className.",
    ],
    usageCode: `import { DiagonalCarousel } from "@/components/ui/diagonal-carousel"

const items = [
  { src: "/images/city.jpg", title: "urban exploration" },
  { src: "/images/night.jpg", title: "night scene" },
  { src: "/images/flowers.jpg", title: "yellow wildflowers" },
  { src: "/images/fuji.jpg", title: "street with mount fuji" },
]

export function DiagonalCarouselDemo() {
  return (
    <DiagonalCarousel
      items={items}
      defaultActiveIndex={2}
      slideSize={250}
      className="h-[560px] bg-[#ececec] text-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
    />
  )
}`,
    props: [
      { prop: "items", type: "DiagonalCarouselItem[]", defaultValue: "-", description: "Slides with src, title, and optional alt values." },
      { prop: "activeIndex", type: "number", defaultValue: "-", description: "Controlled active slide index." },
      { prop: "defaultActiveIndex", type: "number", defaultValue: "0", description: "Initial slide index for uncontrolled usage." },
      { prop: "onActiveIndexChange", type: "(index: number) => void", defaultValue: "-", description: "Called whenever a slide is selected." },
      { prop: "loop", type: "boolean", defaultValue: "false", description: "Wraps previous and next navigation at the ends." },
      { prop: "slideSize", type: "number", defaultValue: "260", description: "Width and height of each image card in pixels." },
      { prop: "rotationStep", type: "number", defaultValue: "30", description: "Rotation difference in degrees between adjacent slides." },
      { prop: "verticalStep", type: "number", defaultValue: "120", description: "Vertical offset in pixels between adjacent slides." },
      { prop: "inactiveScale", type: "number", defaultValue: "0.6", description: "Scale applied to inactive slides." },
      { prop: "transition", type: "Transition", defaultValue: "spring", description: "Framer Motion transition used for carousel movement." },
      { prop: "showControls", type: "boolean", defaultValue: "true", description: "Shows the bottom navigation control bar." },
      { prop: "showDots", type: "boolean", defaultValue: "true", description: "Shows slide position dots inside the controls." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional classes for the carousel root." },
      { prop: "viewportClassName", type: "string", defaultValue: "-", description: "Additional classes for the clipped viewport." },
      { prop: "slideClassName", type: "string", defaultValue: "-", description: "Additional classes for each animated slide." },
      { prop: "imageClassName", type: "string", defaultValue: "-", description: "Additional classes for each image." },
      { prop: "labelClassName", type: "string", defaultValue: "-", description: "Additional classes for the active slide title." },
      { prop: "controlsClassName", type: "string", defaultValue: "-", description: "Additional classes for the navigation controls." },
    ],
  },

  "pixelated-image-trail": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "Render the component inside a relative black container with a fixed height and overflow hidden to match the preview.",
      "Pass your own image URLs, or place the demo images under public/trail-images before using the default image list.",
      "Use slices to control the horizontal sliced reveal. Fewer slices feel faster and more subtle.",
      "Lower spawnThreshold values create a denser trail that follows the cursor more closely.",
      "The trail is scoped to the preview container, so it will not bleed across the whole page.",
    ],
    usageCode: `import PixelatedImageTrail from "@/components/ui/pixelated-image-trail"

export function PixelatedImageTrailDemo() {
  return (
    <div className="relative h-[500px] overflow-hidden rounded-xl bg-black">
      <PixelatedImageTrail
        images={[
          "/trail-images/image1.jpg",
          "/trail-images/image4.jpg",
          "/trail-images/image5.jpg",
        ]}
        imageSize={220}
        slices={5}
        smoothing={0.32}
        spawnThreshold={32}
        config={{
          imageLifespan: 1500,
          inDuration: 280,
          outDuration: 620,
          staggerIn: 12,
          staggerOut: 9,
          slideDuration: 1300,
        }}
      />
    </div>
  )
}`,
    props: [
      { prop: "images", type: "string[]", defaultValue: "-", description: "Array of image URLs for the trail effect." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes." },
      { prop: "config", type: "Partial<TrailConfig>", defaultValue: "-", description: "Override timing and easing values for the reveal, slide, and exit animations." },
      { prop: "slices", type: "number", defaultValue: "5", description: "Number of horizontal mask slices used for the reveal." },
      { prop: "spawnThreshold", type: "number", defaultValue: "32", description: "Pointer distance in pixels before a new trail image appears. Lower values create a denser trail." },
      { prop: "smoothing", type: "number", defaultValue: "0.32", description: "Interpolation factor used to smooth pointer movement. Values closer to 1 follow faster." },
      { prop: "imageSize", type: "number", defaultValue: "220", description: "Rendered trail image size in pixels." },
    ],
    additionalPropSections: [
      {
        title: "TrailConfig",
        data: [
          { prop: "imageLifespan", type: "number", defaultValue: "1500", description: "Delay in milliseconds before a spawned image begins exiting." },
          { prop: "inDuration", type: "number", defaultValue: "280", description: "Duration in milliseconds for each slice reveal." },
          { prop: "outDuration", type: "number", defaultValue: "620", description: "Duration in milliseconds for fade and scale out." },
          { prop: "staggerIn", type: "number", defaultValue: "12", description: "Delay in milliseconds between slice reveal steps." },
          { prop: "staggerOut", type: "number", defaultValue: "9", description: "Delay in milliseconds between slice hide steps." },
          { prop: "slideDuration", type: "number", defaultValue: "1300", description: "Duration in milliseconds for the image drift after spawning." },
          { prop: "slideEasing", type: "string", defaultValue: "cubic-bezier(0.16, 1, 0.3, 1)", description: "CSS easing for image drift." },
          { prop: "easing", type: "string", defaultValue: "cubic-bezier(0.16, 1, 0.3, 1)", description: "CSS easing for reveal and exit transitions." },
        ],
      },
    ],
  },

  "bento-grid": {
    dependencies: "npm install framer-motion clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import BentoGrid from "@/components/ui/bento-grid"

export function BentoGridDemo() {
  return (
    <BentoGrid>
      {/* Grid items */}
    </BentoGrid>
  )
}`,
    props: [
      { prop: "children", type: "React.ReactNode", defaultValue: "-", description: "Grid item components to render inside the bento layout." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the grid container." },
    ],
  },

  "agent-bento-grid": {
    dependencies: "npm install framer-motion @phosphor-icons/react clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { AgentBentoGrid } from "@/components/ui/agent-bento-grid"

export function AgentBentoGridDemo() {
  return (
    <AgentBentoGrid className="my-8" />
  )
}`,
    props: [
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the grid container." },
    ],
  },

  "expandable-bento-grid": {
    dependencies: "npm install framer-motion clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { ExpandableBentoGrid } from "@/components/ui/expandable-bento-grid"

export function ExpandableBentoGridDemo() {
  return (
    <ExpandableBentoGrid
      items={[
        { title: "Item 1", content: "Content 1" },
        { title: "Item 2", content: "Content 2" },
      ]}
    />
  )
}`,
    props: [
      { prop: "items", type: "BentoItem[]", defaultValue: "-", description: "Array of bento grid items to render." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes." },
    ],
  },

  "image-scatter": {
    dependencies: "npm install gsap",
    includeUtils: true,
    usageCode: `import { ImageScatter } from "@/components/ui/image-scatter"

export function ImageScatterDemo() {
  const data = [
    { heading: "Section 1", images: ["/1.jpg", "/2.jpg"] },
    { heading: "Section 2", images: ["/3.jpg", "/4.jpg"] }
  ];
  return <ImageScatter data={data} />
}`,
    props: [
      { prop: "data", type: "ScatterSet[]", defaultValue: "-", description: "Array of sections containing a heading and an array of image URLs." },
      { prop: "cardWidth", type: "number", defaultValue: "250", description: "Width of each scattered image card in pixels." },
      { prop: "cardHeight", type: "number", defaultValue: "300", description: "Height of each scattered image card in pixels." },
      { prop: "animationDuration", type: "number", defaultValue: "0.75", description: "Duration of the scattering animation." },
      { prop: "animationOverlap", type: "number", defaultValue: "0.5", description: "Overlap timing for entering animations." },
      { prop: "headingFadeDuration", type: "number", defaultValue: "0.5", description: "Duration for the heading crossfade." },
    ],
  },

  "staggered-grid": {
    dependencies: "npm install framer-motion clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { StaggeredGrid } from "@/components/ui/staggered-grid"

export function StaggeredGridDemo() {
  return (
    <StaggeredGrid
      items={[
        { title: "Card 1", description: "First card" },
        { title: "Card 2", description: "Second card" },
      ]}
    />
  )
}`,
    props: [
      { prop: "items", type: "GridItem[]", defaultValue: "-", description: "Array of items to display in the staggered grid." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes." },
      { prop: "staggerDelay", type: "number", defaultValue: "0.1", description: "Delay between each item's animation in seconds." },
    ],
  },

  "perspective-grid": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { PerspectiveGrid } from "@/components/ui/perspective-grid"

export function PerspectiveGridDemo() {
  return (
    <PerspectiveGrid
      rows={20}
      cols={20}
    />
  )
}`,
    props: [
      { prop: "rows", type: "number", defaultValue: "20", description: "Number of rows in the grid." },
      { prop: "cols", type: "number", defaultValue: "20", description: "Number of columns in the grid." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes." },
    ],
  },

  "glow-border-card": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { GlowBorderCard } from "@/components/ui/glow-border-card"

export function GlowBorderCardDemo() {
  return (
    <GlowBorderCard>
      <h3>Card Title</h3>
      <p>Card content goes here.</p>
    </GlowBorderCard>
  )
}`,
    props: [
      { prop: "children", type: "React.ReactNode", defaultValue: "-", description: "Content to render inside the card." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes." },
      { prop: "glowColors", type: "string[]", defaultValue: "['#669900', '#99cc33', ...]", description: "Array of colors for the glow border animation." },
      { prop: "duration", type: "number", defaultValue: "4", description: "Duration of the glow rotation animation in seconds." },
    ],
  },

  "testimonials-card": {
    dependencies: "npm install framer-motion clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { TestimonialsCard } from "@/components/ui/testimonials-card"

export function TestimonialsCardDemo() {
  return (
    <TestimonialsCard
      testimonials={[
        { name: "John Doe", text: "Amazing product!", avatar: "/avatar.jpg" },
      ]}
    />
  )
}`,
    props: [
      { prop: "testimonials", type: "Testimonial[]", defaultValue: "-", description: "Array of testimonial objects to display." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes." },
      { prop: "autoPlay", type: "boolean", defaultValue: "true", description: "Whether to auto-rotate through testimonials." },
    ],
  },

  "folder-preview": {
    dependencies: "npm install framer-motion clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { FolderPreview } from "@/components/ui/folder-preview"

export function FolderPreviewDemo() {
  return (
    <FolderPreview
      variant="devi"
      label="Shared Files"
      size="lg"
      images={[
        "/folder-preview/user1.svg",
        "/folder-preview/user2.svg",
        "/folder-preview/user3.svg",
        "/folder-preview/user4.svg",
      ]}
    />
  )
}`,
    props: [
      { prop: "variant", type: "'devi' | 'rudras' | 'ardra' | 'shakti' | 'kubera' | 'hari' | 'ravi' | 'durga' | 'nandi'", defaultValue: "'devi'", description: "The folder animation and visual style." },
      { prop: "images", type: "string[]", defaultValue: "default avatars", description: "Images used by the image-preview folder variants." },
      { prop: "files", type: "{ name: string; type?: 'txt' | 'gif' | 'mp3' | 'default' }[]", defaultValue: "default files", description: "Files used by the file-list folder variants." },
      { prop: "label", type: "string", defaultValue: "-", description: "Optional label shown below the folder." },
      { prop: "size", type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: "Folder size." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes." },
      { prop: "onClick", type: "() => void", defaultValue: "-", description: "Optional click handler for the folder wrapper." },
    ],
  },

  "glass-dock": {
    dependencies: "npm install framer-motion react-use-measure clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { GlassDock } from "@/components/ui/glass-dock"

export function GlassDockDemo() {
  return (
    <GlassDock
      items={[
        { icon: "home", title: "Home", href: "/" },
        { icon: "settings", title: "Settings", href: "/settings" },
      ]}
    />
  )
}`,
    props: [
      { prop: "items", type: "DockItem[]", defaultValue: "-", description: "Array of dock items with icon, label, and href." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes." },
    ],
  },

  "masked-avatars": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { MaskedAvatars } from "@/components/ui/masked-avatars"

export function MaskedAvatarsDemo() {
  return (
    <MaskedAvatars
      avatars={[
        { src: "/avatar1.jpg", alt: "User 1" },
        { src: "/avatar2.jpg", alt: "User 2" },
      ]}
    />
  )
}`,
    props: [
      { prop: "avatars", type: "Avatar[]", defaultValue: "-", description: "Array of avatar objects with src and alt." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes." },
      { prop: "size", type: "number", defaultValue: "40", description: "Size of each avatar in pixels." },
      { prop: "overlap", type: "number", defaultValue: "-8", description: "Overlap between avatars in pixels (negative for overlap)." },
    ],
  },

  "magnetic-spotlight-marquee": {
    dependencies: "npm install gsap clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "The component uses GSAP for high-performance marquee scrolling and pointer-tracking physics.",
      "Requires parent container to be relatively or absolutely positioned.",
      "Since it relies on 'mix-blend-difference', the text colors are automatically inverted based on the background color.",
    ],
    usageCode: `import { MagneticSpotlightMarquee } from "@/components/ui/magnetic-spotlight-marquee"

export function SpotlightMarqueeDemo() {
  return (
    <MagneticSpotlightMarquee />
  )
}`,
    props: [
      { prop: "images", type: "string[]", defaultValue: "DEFAULT_IMAGES", description: "Array of image URLs to use in the infinite marquee track." },
      { prop: "title", type: "string[]", defaultValue: "['VengeanceUI']", description: "Array representing lines of the main title. Each element is rendered on its own line." },
      { prop: "subtitle", type: "string[]", defaultValue: "['BUILD FASTER', 'SHIP BETTER']", description: "Array representing lines of the subtitle." },
      { prop: "paragraphs", type: "string[][]", defaultValue: "-", description: "Array of paragraph blocks. Each paragraph block is an array of strings representing individual text lines for the 'wake effect'." },
      { prop: "navEmail", type: "string", defaultValue: "'hello@vengeance.ui'", description: "The email address displayed in the top navigation bar." },
      { prop: "navLinks", type: "string", defaultValue: "'Documentation, Components, GitHub'", description: "Links displayed in the top navigation bar." },
      { prop: "footerText", type: "string", defaultValue: "-", description: "Text displayed at the bottom of the component." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes." },
    ],
  },
  
  "ripple-displacement-slider": {
    dependencies: "npm install three @types/three gsap clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "This component requires Three.js for WebGL displacement effects and GSAP for timing.",
      "The component auto-loops every 5 seconds. Provide your own images via the 'slides' prop.",
      "The component detects window width and reduces animation duration slightly on mobile for a snappier feel.",
    ],
    usageCode: `import { RippleDisplacementSlider } from "@/components/ui/ripple-displacement-slider"

export function RippleDisplacementSliderDemo() {
  return (
    <div className="h-[600px] w-full">
      <RippleDisplacementSlider />
    </div>
  )
}`,
    props: [
      { prop: "slides", type: "RippleSlide[]", defaultValue: "DEFAULT_SLIDES", description: "Array of slides containing titles, descriptions, and background images." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes applied to the container." },
    ],
    additionalPropSections: [
      {
        title: "RippleSlide",
        data: [
          { prop: "title", type: "string", defaultValue: "-", description: "Main heading text for the slide." },
          { prop: "description", type: "string", defaultValue: "-", description: "Secondary descriptive text." },
          { prop: "image", type: "string", defaultValue: "-", description: "URL to the image used as the background texture." },
        ]
      }
    ]
  },

  "logo-slider": {
    dependencies: "npm install framer-motion clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { LogoSlider } from "@/components/ui/logo-slider"

export function LogoSliderDemo() {
  return (
    <LogoSlider
      logos={[
        { src: "/logo1.svg", alt: "Company 1" },
        { src: "/logo2.svg", alt: "Company 2" },
      ]}
    />
  )
}`,
    props: [
      { prop: "logos", type: "Logo[]", defaultValue: "-", description: "Array of logo objects with src and alt." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes." },
      { prop: "speed", type: "number", defaultValue: "30", description: "Speed of the marquee animation in seconds." },
      { prop: "direction", type: "'left' | 'right'", defaultValue: "'left'", description: "Direction of the marquee scroll." },
    ],
  },

  "stacked-logos": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { StackedLogos } from "@/components/ui/stacked-logos"

const logoGroups = [
  [
    <img key="acme" src="/logos/acme.svg" alt="Acme" />,
    <img key="globex" src="/logos/globex.svg" alt="Globex" />,
  ],
  [
    <img key="initech" src="/logos/initech.svg" alt="Initech" />,
    <img key="umbrella" src="/logos/umbrella.svg" alt="Umbrella" />,
  ],
]

export function StackedLogosDemo() {
  return <StackedLogos logoGroups={logoGroups} />
}`,
    props: [
      { prop: "logoGroups", type: "React.ReactNode[][]", defaultValue: "-", description: "Required groups of logo nodes. Each inner array is animated within one grid column." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes." },
      { prop: "duration", type: "number", defaultValue: "30", description: "Duration of the animation cycle in seconds." },
      { prop: "stagger", type: "number", defaultValue: "0", description: "Animation timing offset between logo groups." },
      { prop: "logoWidth", type: "string", defaultValue: "'200px'", description: "Width of each logo group column." },
    ],
  },

  "image-reveal-list": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { ImageRevealList, type ImageRevealListItem } from "@/components/ui/image-reveal-list"

const items: ImageRevealListItem[] = [
  {
    id: "1",
    title: "The Great Gatsby",
    subtitle: "F. Scott Fitzgerald",
    image: "/covers/gatsby.jpg",
    number: "01",
    href: "/books/gatsby",
  },
  {
    id: "2",
    title: "To Kill a Mockingbird",
    subtitle: "Harper Lee",
    image: "/covers/mockingbird.jpg",
    number: "02",
    href: "/books/mockingbird",
  },
]

export function ImageRevealListDemo() {
  return <ImageRevealList items={items} />
}`,
    props: [
      { prop: "items", type: "ImageRevealListItem[]", defaultValue: "-", description: "List rows to render with their hover preview image." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the wrapper." },
    ],
    additionalPropSections: [
      {
        title: "ImageRevealListItem",
        data: [
          { prop: "id", type: "string", defaultValue: "-", description: "Stable key for the item." },
          { prop: "title", type: "string", defaultValue: "-", description: "Primary label shown in the row and used as the preview image alt text." },
          { prop: "subtitle", type: "string", defaultValue: "-", description: "Optional secondary label aligned to the end of the row." },
          { prop: "image", type: "string", defaultValue: "-", description: "Image URL shown when the row is hovered." },
          { prop: "number", type: "string", defaultValue: "-", description: "Small leading index or label shown before the title." },
          { prop: "href", type: "string", defaultValue: "'#'", description: "Optional link target for the row." },
        ],
      },
    ],
  },

  "liquid-metal": {
    dependencies: "npm install @paper-design/shaders-react clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { LiquidMetalButton } from "@/components/ui/liquid-metal"
import { ArrowRight } from "lucide-react"

export function LiquidMetalDemo() {
  return (
    <LiquidMetalButton
      icon={<ArrowRight className="w-5 h-5" />}
      metalConfig={{
        colorBack: "#3b82f6",
        colorTint: "#93c5fd",
      }}
    >
      Click Me
    </LiquidMetalButton>
  )
}`,
    props: [
      { prop: "children", type: "React.ReactNode", defaultValue: "-", description: "The button text/content." },
      { prop: "icon", type: "React.ReactNode", defaultValue: "-", description: "Optional icon displayed on the left side of the button." },
      { prop: "size", type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: "Size variant of the button." },
      { prop: "borderWidth", type: "number", defaultValue: "4", description: "Width of the liquid metal border in pixels." },
      { prop: "metalConfig", type: "LiquidMetalProps", defaultValue: "-", description: "Configuration object for the liquid metal shader effect." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the button container." },
      { prop: "disabled", type: "boolean", defaultValue: "false", description: "Whether the button is disabled." },
    ],
    additionalPropSections: [
      {
        title: "metalConfig (LiquidMetalProps)",
        data: [
          { prop: "colorBack", type: "string", defaultValue: "'#888888'", description: "Base background color of the liquid metal effect." },
          { prop: "colorTint", type: "string", defaultValue: "'#ffffff'", description: "Tint/highlight color for the chrome reflections." },
          { prop: "speed", type: "number", defaultValue: "0.4", description: "Animation speed of the fluid movement (0.1 - 2.0 recommended)." },
          { prop: "repetition", type: "number", defaultValue: "4", description: "Pattern complexity (1 - 10)." },
          { prop: "distortion", type: "number", defaultValue: "0.15", description: "Wave distortion amount (0 - 1)." },
          { prop: "scale", type: "number", defaultValue: "1", description: "Scale of the effect texture." },
        ],
      },
    ],
  },

  "light-lines": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { LightLines } from "@/components/ui/light-lines"

export function LightLinesDemo() {
  return (
    <LightLines
      className="w-full h-[400px]"
    />
  )
}`,
    props: [
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes." },
      { prop: "lineCount", type: "number", defaultValue: "5", description: "Number of animated lines." },
      { prop: "speed", type: "number", defaultValue: "1", description: "Speed of the line animation." },
    ],
  },

  "liquid-ocean": {
    dependencies: "npm install @paper-design/shaders-react clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { LiquidOcean } from "@/components/ui/liquid-ocean"

export function LiquidOceanDemo() {
  return (
    <LiquidOcean
      className="w-full h-[400px]"
    />
  )
}`,
    props: [
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes." },
      { prop: "speed", type: "number", defaultValue: "0.5", description: "Speed of the ocean wave animation." },
      { prop: "color1", type: "string", defaultValue: "'#0066ff'", description: "Primary ocean color." },
      { prop: "color2", type: "string", defaultValue: "'#00ccff'", description: "Secondary ocean color." },
    ],
  },

  "twisting-ribbon": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { TwistingRibbon } from "@/components/ui/twisting-ribbon"

export function TwistingRibbonDemo() {
  return (
    <div className="w-full h-[400px]">
      <TwistingRibbon
        segments={400}
        waveSpeed={0.018}
        waveAmplitude={1}
        twistCycles={6}
      />
    </div>
  )
}`,
    props: [
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the container." },
      { prop: "segments", type: "number", defaultValue: "400", description: "Number of geometric segments along the ribbon." },
      { prop: "waveSpeed", type: "number", defaultValue: "0.018", description: "Speed of the ribbon motion." },
      { prop: "waveAmplitude", type: "number", defaultValue: "1", description: "Scale multiplier for the wave height." },
      { prop: "twistCycles", type: "number", defaultValue: "6", description: "Number of full twists across the ribbon length." },
      { prop: "lightColors", type: "RibbonColors", defaultValue: "-", description: "Object containing hex colors (face, foldA, foldB, foldC) for light mode." },
      { prop: "darkColors", type: "RibbonColors", defaultValue: "-", description: "Object containing hex colors (face, foldA, foldB, foldC) for dark mode." },
    ],
  },

  "morph-text": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { MorphText } from "@/components/ui/morph-text"

// Default — cycles CREATE / DESIGN / DEVELOP
export function MyHero() {
  return (
    <MorphText subtext="The Art of Code" />
  )
}

// Custom words and interval
export function CustomMorph() {
  return (
    <MorphText
      words={["INNOVATE", "BUILD", "SHIP"]}
      interval={2500}
      subtext="Move fast. Break things."
      fontSize="clamp(2rem, 10vw, 8rem)"
    />
  )
}`,
    props: [
      { prop: "words", type: "string[]", defaultValue: '["CREATE", "DESIGN", "DEVELOP"]', description: "Array of words or phrases to cycle through." },
      { prop: "interval", type: "number", defaultValue: "3000", description: "Duration in ms each word is shown before transitioning." },
      { prop: "subtext", type: "string", defaultValue: "-", description: "Optional subtext rendered beneath the morphing word." },
      { prop: "fontSize", type: "string", defaultValue: '"clamp(3rem, 15vw, 10rem)"', description: "CSS font-size value for the morphing text." },
      { prop: "fontFamily", type: "string", defaultValue: '"Space Grotesk", sans-serif', description: "Font family applied to both the morph text and subtext." },
      { prop: "className", type: "string", defaultValue: "-", description: "Extra classes on the root wrapper." },
      { prop: "textClassName", type: "string", defaultValue: "-", description: "Extra classes on the morphing text container." },
      { prop: "subtextClassName", type: "string", defaultValue: "-", description: "Extra classes on the subtext element." },
    ],
  },

  "corner-button": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { CornerButton } from "@/components/ui/corner-button"

// Default usage
export function MySection() {
  return <CornerButton>Start designing</CornerButton>
}

// Custom accent colour, no icon
export function CustomSection() {
  return (
    <CornerButton accentColor="#00e5ff" showIcon={false}>
      Get started
    </CornerButton>
  )
}`,
    props: [
      { prop: "children", type: "React.ReactNode", defaultValue: "\"Start designing\"", description: "Button label content." },
      { prop: "icon", type: "React.ReactNode", defaultValue: "PencilIcon", description: "Custom icon rendered to the right of the label. Overrides showIcon." },
      { prop: "showIcon", type: "boolean", defaultValue: "true", description: "Show the default pencil icon. Set to false to hide it entirely." },
      { prop: "accentColor", type: "string", defaultValue: "\"#e5ff00\"", description: "Accent colour used for the button background and corner glow." },
      { prop: "wrapperClassName", type: "string", defaultValue: "-", description: "Extra classes applied to the outer wrapper div." },
      { prop: "className", type: "string", defaultValue: "-", description: "Extra classes applied to the button element." },
    ],
  },

  "aurora-hero": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { AuroraHero } from "@/components/ui/aurora-hero"

export function AuroraHeroDemo() {
  return (
    <div className="w-full h-full min-h-[500px]">
      <AuroraHero title="Vengeance UI" />
    </div>
  )
}`,
    props: [
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the container." },
      { prop: "title", type: "string", defaultValue: "'An awesome title'", description: "The text to display with the fluted glass effect." },
    ],
  },

  "fluid-morph-bg": {
    dependencies: "npm install framer-motion clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { FluidMorphBg } from "@/components/ui/fluid-morph-bg"

export function FluidMorphBgDemo() {
  return (
    <div className="relative w-full h-[500px] flex items-center justify-center">
      <FluidMorphBg className="absolute inset-0" />
      <h2 className="relative z-10 text-white text-5xl font-serif">Fluid Life</h2>
    </div>
  )
}`,
    props: [
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the container." },
      { prop: "duration", type: "number", defaultValue: "4", description: "The duration of the morphing animation in seconds." },
      { prop: "colors", type: "string[]", defaultValue: "['#4f4fea', '#0c27cf', ...]", description: "The base color palette to use for the morphing shapes." },
      { prop: "backgroundColor", type: "string", defaultValue: "'#282886'", description: "Background color for the scene container." },
    ],
  },


  "creepy-button": {
    dependencies: "npm install framer-motion clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { CreepyButton } from "@/components/ui/creepy-button"

export function CreepyButtonDemo() {
  return (
    <CreepyButton>
      Hover Me
    </CreepyButton>
  )
}`,
    props: [
      { prop: "children", type: "React.ReactNode", defaultValue: "-", description: "The button content." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes." },
    ],
  },

  "spotlight-navbar": {
    dependencies: "npm install framer-motion clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { SpotlightNavbar } from "@/components/ui/spotlight-navbar"

export function SpotlightNavbarDemo() {
  return (
    <SpotlightNavbar
      items={[
        { label: "Home", href: "#" },
        { label: "About", href: "#" },
        { label: "Pricing", href: "#" }
      ]}
    />
  )
}`,
    props: [
      { prop: "items", type: "NavItem[]", defaultValue: "-", description: "Array of navigation items." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes." },
      { prop: "defaultActiveIndex", type: "number", defaultValue: "0", description: "Initial active item index." },
    ],
  },

  "notch-navbar": {
    dependencies: "npm install lucide-react framer-motion next-themes clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { NotchNavbar } from "@/components/ui/notch-navbar"

export function NotchNavbarDemo() {
  return (
    <NotchNavbar />
  )
}`,
    props: [
      { prop: "logo", type: "React.ReactNode", defaultValue: "-", description: "Custom logo to render in the center." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes." },
    ],
  },

  "gooey-search": {
    dependencies: "npm install framer-motion clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "The gooey blob effect is created by an inline SVG <filter> (feGaussianBlur + feColorMatrix). The component injects it automatically with a unique id per instance, so you can render multiple search bars on one page without conflicts.",
      "Colors are driven by the --foreground and --background CSS variables (standard shadcn tokens), so the component adapts to light and dark themes out of the box.",
      "Safari and Chrome-on-iOS don't render the SVG goo filter reliably, so the component auto-detects them and falls back to a clean, non-gooey layout.",
    ],
    usageCode: `import { GooeySearch } from "@/components/ui/gooey-search"

const FRAMEWORKS = ["React", "Vue", "Svelte", "Next.js", "Solid", "Astro"]

export function GooeySearchDemo() {
  return (
    <GooeySearch
      items={FRAMEWORKS}
      placeholder="Search frameworks..."
      buttonLabel="Search"
      maxResults={4}
      onSelect={(item) => console.log("Selected:", item)}
    />
  )
}`,
    props: [
      { prop: "items", type: "string[]", defaultValue: "[]", description: "Strings to search through locally (case-insensitive substring match). Ignored when onSearch is provided." },
      { prop: "onSearch", type: "(query: string) => Promise<string[]> | string[]", defaultValue: "-", description: "Custom search function for external/async data sources. Overrides the local items filter when supplied." },
      { prop: "onSelect", type: "(item: string) => void", defaultValue: "-", description: "Called when a result item is clicked or activated with Enter." },
      { prop: "placeholder", type: "string", defaultValue: "'Type to search...'", description: "Placeholder text shown inside the expanded search input." },
      { prop: "buttonLabel", type: "string", defaultValue: "'Search'", description: "Label shown on the collapsed pill button before it expands." },
      { prop: "debounceMs", type: "number", defaultValue: "500", description: "Delay in milliseconds before the search runs after the last keystroke." },
      { prop: "maxResults", type: "number", defaultValue: "5", description: "Maximum number of result pills to render." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the outermost wrapper." },
    ],
  },

  "animated-tooltip": {
    dependencies: "npm install framer-motion clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "Each tooltip picks a shape + animation via the `variant` prop: cora, smaug, dori, gram, indis, malva, or sadoc.",
      "Colors use the --foreground and --background CSS variables (standard shadcn tokens), so the bubble and text adapt to light and dark themes automatically.",
      "The tooltip opens on hover and keyboard focus, and is positioned above the trigger. Give it room above in tight layouts.",
    ],
    usageCode: `import { AnimatedTooltip } from "@/components/ui/animated-tooltip"

export function AnimatedTooltipDemo() {
  return (
    <p className="text-lg">
      Not all those who{" "}
      <AnimatedTooltip variant="cora" content="Be yourself; everyone else is already taken.">
        wander
      </AnimatedTooltip>{" "}
      are lost.
    </p>
  )
}`,
    props: [
      { prop: "children", type: "React.ReactNode", defaultValue: "-", description: "The trigger label shown inline (usually a word or short phrase)." },
      { prop: "content", type: "React.ReactNode", defaultValue: "-", description: "The tooltip body revealed on hover or focus." },
      { prop: "variant", type: '"cora" | "smaug" | "dori" | "gram" | "indis" | "malva" | "sadoc"', defaultValue: "'cora'", description: "Which shape and animation style to use." },
      { prop: "accentColor", type: "string", defaultValue: "'#6fbb95'", description: "Trigger text color while the tooltip is open." },
      { prop: "shapeColor", type: "string", defaultValue: "'var(--foreground)'", description: "Fill color of the tooltip bubble." },
      { prop: "textColor", type: "string", defaultValue: "'var(--background)'", description: "Color of the tooltip text." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the inline wrapper." },
    ],
  },

  "wave-grid-background": {
    dependencies: "npm install three clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "Built on raw Three.js (no React Three Fiber needed). It fills its parent and covers the container with square cubes, cropping the outer grid where needed. Give its wrapper an explicit height.",
      "The ripples follow the cursor over the canvas; when the pointer is idle it emits gentle random ripples (toggle with `autoAnimate`).",
      "Content overlays let pointer movement reach the grid. Add `pointer-events-auto` to any child control that should receive clicks.",
      "The wave motion and peak coloring run in a custom GLSL vertex/fragment shader injected via onBeforeCompile, with a vignette + RGB-shift post-processing pass.",
      "Everything is disposed on unmount (renderer, geometries, materials, textures, listeners), so it is safe to mount and unmount.",
    ],
    usageCode: `import { WaveGridBackground } from "@/components/ui/wave-grid-background"

export function WaveGridBackgroundDemo() {
  return (
    <div className="relative h-[520px] w-full overflow-hidden rounded-xl">
      <WaveGridBackground colorBase="#ffffff" colorHigh="#0055ff">
        <div className="flex h-full w-full items-center justify-center">
          <h2 className="text-6xl font-bold text-neutral-950">
            Wave Grid
          </h2>
        </div>
      </WaveGridBackground>
    </div>
  )
}`,
    props: [
      { prop: "children", type: "React.ReactNode", defaultValue: "-", description: "Content rendered on top of the animated background." },
      { prop: "gridSize", type: "number", defaultValue: "40", description: "Grid resolution (N×N cubes)." },
      { prop: "colorBase", type: "string", defaultValue: "'#ffffff'", description: "Base cube color and scene tint." },
      { prop: "colorHigh", type: "string", defaultValue: "'#0055ff'", description: "Color of the wave peaks." },
      { prop: "waveAmplitude", type: "number", defaultValue: "0.4", description: "Peak displacement multiplier." },
      { prop: "waveSpeed", type: "number", defaultValue: "6.0", description: "Wavefront expansion speed (world units/sec)." },
      { prop: "waveFrequency", type: "number", defaultValue: "1.2", description: "Spatial oscillation frequency." },
      { prop: "waveWidth", type: "number", defaultValue: "3.0", description: "Gaussian half-width of the wave ring." },
      { prop: "waveMaxHeight", type: "number", defaultValue: "0.4", description: "Hard clamp on displacement height." },
      { prop: "waveJitter", type: "number", defaultValue: "0.2", description: "Per-cube positional jitter." },
      { prop: "autoAnimate", type: "boolean", defaultValue: "true", description: "Emit gentle random ripples while the cursor is idle." },
      { prop: "vignette", type: "boolean", defaultValue: "true", description: "Apply the vignette + RGB-shift post-processing pass." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional classes for the wrapper element." },
    ],
  },

  "interactive-particles": {
    dependencies: "npm install three gsap clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "Provide a starting image via `src`, and/or let visitors supply their own with the built-in upload control (`allowUpload`, on by default). The uploaded image immediately regenerates the particle pattern.",
      "Bright pixels become particles and dark ones are discarded (tune the cutoff with `threshold`); high-contrast images (light shapes on black) look best.",
      "Uploaded images are downscaled to `maxDimension` (default 320px) before sampling, so any size stays performant — one kept pixel becomes one particle.",
      "External `src` images must be same-origin or CORS-enabled (the component reads pixels via a canvas). Uploaded files are read locally as object URLs, so no CORS applies.",
      "Built on raw Three.js + GSAP (no React Three Fiber). It fills its parent, so give the wrapper an explicit height. Everything — including the WebGL context — is disposed on unmount.",
    ],
    usageCode: `import { InteractiveParticles } from "@/components/ui/interactive-particles"

export function InteractiveParticlesDemo() {
  return (
    <div className="relative h-[520px] w-full overflow-hidden rounded-xl bg-black">
      {/* allowUpload adds an "Upload image" button; drop in any image
          and the particle pattern regenerates from it. */}
      <InteractiveParticles src="/particles.png" background="#000000" allowUpload />
    </div>
  )
}`,
    props: [
      { prop: "src", type: "string", defaultValue: "-", description: "Initial image URL to sample particles from. Optional when uploads are allowed." },
      { prop: "allowUpload", type: "boolean", defaultValue: "true", description: "Show an 'Upload image' control so users can supply their own image." },
      { prop: "uploadLabel", type: "string", defaultValue: "'Upload image'", description: "Label for the upload control." },
      { prop: "onUpload", type: "(file: File) => void", defaultValue: "-", description: "Fired with the uploaded File whenever the user picks an image." },
      { prop: "maxDimension", type: "number", defaultValue: "320", description: "Longest edge the source is downscaled to before sampling (caps particle count)." },
      { prop: "background", type: "string", defaultValue: "'#000000'", description: "Wrapper background color." },
      { prop: "color", type: "string", defaultValue: "'#ffffff'", description: "Particle tint. Keeps the image's greyscale tones by default." },
      { prop: "size", type: "number", defaultValue: "1.2", description: "Steady-state particle size multiplier." },
      { prop: "randomness", type: "number", defaultValue: "1.8", description: "Steady-state random spread of the particles." },
      { prop: "depth", type: "number", defaultValue: "3", description: "Steady-state depth (z displacement)." },
      { prop: "touchRadius", type: "number", defaultValue: "0.15", description: "Cursor touch radius (0–1)." },
      { prop: "threshold", type: "number", defaultValue: "34", description: "Brightness cutoff (0–255) below which pixels are discarded." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional classes for the wrapper element." },
    ],
  },

  "animated-footer": {
    dependencies: "npm install gsap next-themes clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "Built on raw canvas + GSAP (no React Three Fiber or the SplitText plugin). It fills its parent, so wrap it in a positioned container with an explicit height.",
      "Each image is re-drawn as live ASCII art: bright pixels become glyphs, dark ones are dropped. High-contrast images (a light subject on black) look best. Tune the look with `asciiChars`, `charColor`, `columns` and `cellSize`.",
      "Cursor movement lights up little clusters of cells and softly parallaxes the artwork; set `parallaxStrength={0}` to disable the drift.",
      "By default the reveal (headings unmasking, links/copy sliding up, hands gliding in) fires via an IntersectionObserver when the footer scrolls into view — set `revealOnScroll={false}` to show it immediately.",
      "For the classic \"revealed from behind\" entrance, pin the footer behind your page content and drive the `revealed` prop yourself (e.g. flip it when a spacer crosses mid-viewport). See the demo source for the pinned-footer + revealer pattern.",
      "Images are read pixel-by-pixel through a canvas, so `leftImage`/`rightImage` must be same-origin or served with CORS enabled. The demo images live in `public/animated-footer/` — swap in your own.",
      "Everything is cleaned up on unmount (animation frame, listeners, tweens, observer), so it is safe to mount and unmount.",
    ],
    usageCode: `import { AnimatedFooter } from "@/components/ui/animated-footer"

export function AnimatedFooterDemo() {
  return (
    <div className="relative h-[600px] w-full overflow-hidden rounded-xl">
      <AnimatedFooter
        headingLines={["VengeanceUI"]}
        leftImage="/animated-footer/hand-left.jpg"
        rightImage="/animated-footer/hand-right.jpg"
      />
    </div>
  )
}`,
    props: [
      { prop: "headingLines", type: "string[]", defaultValue: '["VengeanceUI"]', description: "The large display words along the bottom edge." },
      { prop: "leftImage", type: "string", defaultValue: "'/animated-footer/hand-left.jpg'", description: "Left image URL, sampled into ASCII art. Same-origin or CORS-enabled." },
      { prop: "rightImage", type: "string", defaultValue: "'/animated-footer/hand-right.jpg'", description: "Right image URL, sampled into ASCII art. Same-origin or CORS-enabled." },
      { prop: "background", type: "string", defaultValue: "undefined", description: "Footer background color. Defaults to tailwind classes." },
      { prop: "textColor", type: "string", defaultValue: "undefined", description: "Text color for headings. Defaults to tailwind classes." },
      { prop: "asciiChars", type: "string", defaultValue: "'........:::=+xX#0369'", description: "Character ramp, ordered dark → light, used to render the ASCII art." },
      { prop: "charColor", type: "string", defaultValue: "Adaptive", description: "Color of the ASCII glyphs. Adapts to dark/light mode by default." },
      { prop: "hoverColor", type: "string", defaultValue: "'#ff6a00'", description: "Fill color of a highlighted (hovered) cell." },
      { prop: "hoverCharColor", type: "string", defaultValue: "Adaptive", description: "Glyph color inside a highlighted cell. Adapts to dark/light mode by default." },
      { prop: "columns", type: "number", defaultValue: "80", description: "Number of columns each image is sampled to." },
      { prop: "cellSize", type: "number", defaultValue: "20", description: "Pixel size of each ASCII cell." },
      { prop: "fontSize", type: "number", defaultValue: "18", description: "Font size (px) of the ASCII glyphs." },
      { prop: "parallaxStrength", type: "number", defaultValue: "20", description: "Pointer parallax strength in px; set to 0 to disable." },
      { prop: "hoverRadius", type: "number", defaultValue: "8", description: "Cursor influence radius, in cells, for the hover highlight." },
      { prop: "revealOnScroll", type: "boolean", defaultValue: "true", description: "Play the reveal when the footer scrolls into view (else show immediately)." },
      { prop: "revealed", type: "boolean", defaultValue: "-", description: "Controlled reveal. When set, ignores the built-in observer and plays in (true) / out (false) to match — drive it from your own scroll trigger to reveal the footer from behind other content." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional classes for the root element." },
    ],
  },

  "music-player": {
    dependencies: "npm install lucide-react clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "Fully self-contained — no audio library or Web Audio setup. Playback is driven by a native `<audio>` element, and the equalizer is pure CSS, so `lucide-react` is the only runtime dependency.",
      "Pass a `tracks` array of `{ title, artist, src, artwork? }`. Audio `src` URLs must be same-origin or served with CORS enabled so the browser can stream them.",
      "The floating avatar uses the player-level `avatar` prop, falling back to each track's `artwork`. Square images (e.g. 200×200) look best.",
      "Skipping (prev/next) and reaching the end of a track always continue playback; set `loop={false}` to stop at the end of the playlist instead of wrapping to the first track.",
      "The bar collapses to a compact pill via the toggle in the corner — start collapsed with `defaultCollapsed`. Width animates, so give it room in your layout or constrain it with `className`.",
    ],
    usageCode: `import { MusicPlayer, type MusicTrack } from "@/components/ui/music-player"

const tracks: MusicTrack[] = [
  { title: "Play It", artist: "Witchitaw", src: "/songs/play-it.mp3", artwork: "/artwork/witchitaw.jpg" },
  { title: "Real Time", artist: "Tilden", src: "/songs/real-time.mp3", artwork: "/artwork/tilden.jpg" },
]

export function MusicPlayerDemo() {
  return <MusicPlayer tracks={tracks} accentColor="#ff6a00" />
}`,
    props: [
      { prop: "tracks", type: "MusicTrack[]", defaultValue: "-", description: "Playlist to play through: { title, artist, src, artwork? }. Renders nothing when empty." },
      { prop: "avatar", type: "string", defaultValue: "-", description: "Floating avatar image. Falls back to the current track's artwork." },
      { prop: "startIndex", type: "number", defaultValue: "0", description: "Index of the track to start on." },
      { prop: "autoPlay", type: "boolean", defaultValue: "false", description: "Begin playing as soon as the player mounts (browsers may block until interaction)." },
      { prop: "loop", type: "boolean", defaultValue: "true", description: "Wrap from the last track back to the first when a track ends." },
      { prop: "defaultCollapsed", type: "boolean", defaultValue: "false", description: "Render collapsed (compact pill) on first paint." },
      { prop: "showProgress", type: "boolean", defaultValue: "true", description: "Show the seekable progress bar along the bottom edge." },
      { prop: "accentColor", type: "string", defaultValue: "'currentColor'", description: "Accent color for the equalizer bars and progress fill." },
      { prop: "onTrackChange", type: "(track: MusicTrack, index: number) => void", defaultValue: "-", description: "Called whenever the active track changes." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional classes for the root element." },
    ],
  },

  "awwwards-nav": {
    dependencies: "npm install gsap @phosphor-icons/react clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "The bar animates its height with GSAP (`power4.inOut`); the expand/collapse motion, fade of the inline links, and icon flip are all driven imperatively, so no extra animation config is needed.",
      "Positioning is left to you via `className`. It defaults to `fixed bottom-6 left-1/2 -translate-x-1/2` for real page use — override with `absolute` inside a `position: relative` parent to contain it (as the preview does).",
      "Pass your own `items` (the inline links) and `columns` (the mega-menu). Each column is `{ title, links: { label, href }[] }`; the dashed dividers between columns are drawn automatically.",
      "It looks best over imagery or a dark backdrop — the surface is translucent black with a blur, so a busy light background will show through.",
      "Use `onOpenChange` to react to the panel opening and closing (e.g. dim the page behind it).",
    ],
    usageCode: `import { AwwwardsNav } from "@/components/ui/awwwards-nav"

export function AwwwardsNavDemo() {
  return (
    <AwwwardsNav
      items={[
        { label: "Home", href: "#" },
        { label: "Nominees", href: "#" },
        { label: "Directory", href: "#" },
        { label: "Collections", href: "#" },
      ]}
    />
  )
}`,
    props: [
      { prop: "items", type: "AwwwardsNavLink[]", defaultValue: "Sample set", description: "Inline links shown in the collapsed bar: { label, href }." },
      { prop: "columns", type: "AwwwardsNavColumn[]", defaultValue: "Sample set", description: "Columns revealed in the expanded mega-menu: { title, links }." },
      { prop: "moreLabel", type: "string", defaultValue: "'More'", description: "Label on the expand/collapse button." },
      { prop: "onOpenChange", type: "(open: boolean) => void", defaultValue: "-", description: "Called whenever the panel opens (true) or closes (false)." },
      { prop: "className", type: "string", defaultValue: "'fixed bottom-6 left-1/2 -translate-x-1/2'", description: "Extra classes for the root nav — use this to position it." },
    ],
  },

  "verse-cards": {
    dependencies: "npm install gsap lucide-react clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "Opening the deck fans the cards up from below with a staggered `power4.inOut` sweep, pops in the close button, and fades up the footer. Once open, it behaves like a stack you flip through: clicking the front card flings it away and the next card slides forward. The close button (or re-triggering) sends the stack back down and resets it.",
      "It fills its parent (`h-full w-full`) rather than the viewport, so wrap it in a sized, positioned container. The deck is an absolutely-positioned overlay inside that box.",
      "Icons are passed as nodes via `navItems`, so bring your own icon set. Mark exactly one item with `isTrigger` to open the deck; other items fire their own `onClick`.",
      "Cards can be plain strings (used as labels) or `{ label, className }` objects — pass `className` to give a card its own background or accent. Only the front card is clickable; use `onDeal` to react as each one is flicked away.",
      "Everything adapts to light and dark mode and is fully state-driven, so it is safe to mount and unmount.",
    ],
    usageCode: `import { Layers } from "lucide-react"
import { VerseCards } from "@/components/ui/verse-cards"

export function VerseCardsDemo() {
  return (
    <div className="relative h-[600px] w-full overflow-hidden rounded-xl">
      <VerseCards
        navItems={[
          { label: "Work", icon: <Layers className="h-5 w-5" />, badge: true, isTrigger: true },
        ]}
        cards={["Sonyverse", "Nota", "Blinder", "Cinovas", "Uito"]}
      />
    </div>
  )
}`,
    props: [
      { prop: "navItems", type: "VerseNavItem[]", defaultValue: "Single 'Work' trigger", description: "Nav tiles. Mark one with isTrigger to open the deck; each item is { label, icon, badge?, isTrigger?, onClick? }." },
      { prop: "cards", type: "(VerseCard | string)[]", defaultValue: "Sample set", description: "Cards in the deck. Strings are used as labels; objects are { label, className }." },
      { prop: "footerText", type: "string", defaultValue: "'Click the front card to deal it away.'", description: "Caption shown under the open deck." },
      { prop: "onOpenChange", type: "(open: boolean) => void", defaultValue: "-", description: "Called whenever the deck opens (true) or closes (false)." },
      { prop: "onDeal", type: "(index: number) => void", defaultValue: "-", description: "Called when the front card is flicked away, with its index in the deck." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional classes for the root element." },
    ],
  },

  "search-modal": {
    dependencies: "npm install @phosphor-icons/react clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "Every section — tags, results, quick actions, files — is data-driven and optional. Omit a prop (or pass an empty array) and that section simply doesn't render.",
      "Typing in the search bar live-filters the result rows by name and meta text, and the \"Last search\" count reflects the visible rows. Tags are removable with their close button.",
      "Icons are Phosphor components passed as nodes (tag icons, per-row actions, quick-action and file icons), so you can swap in any icon set. The `⌘F` hint is a plain styled `<kbd>` — no image asset needed.",
      "By default it renders as an inline panel. Set `modal` to turn it into a centered overlay you toggle with ⌘K / Ctrl+K (configurable via `hotkey`); Escape, the backdrop, and the count all work, and the input auto-focuses on open. Drive it controlled with `open` + `onOpenChange`, or leave it uncontrolled with `defaultOpen`.",
      "In modal mode the overlay is `fixed inset-0`. To scope it inside a positioned container (like the preview), pass `overlayClassName` to override the positioning — e.g. `absolute items-center p-6`.",
      "The surface adapts to light and dark mode; result avatars fall back to a neutral circle when no `avatar` URL is given.",
    ],
    usageCode: `import { useState } from "react"
import { SearchModal } from "@/components/ui/search-modal"

export function SearchModalDemo() {
  const [open, setOpen] = useState(false)

  return (
    // Press ⌘K / Ctrl+K to open, Escape to close
    <SearchModal
      modal
      open={open}
      onOpenChange={setOpen}
      results={[
        { name: "Jason Woordheart", meta: "jason@dribbble.com", avatar: "/avatars/jason.jpg" },
        { name: "Rob Miller", meta: "rob@icloud.com" },
      ]}
    />
  )
}`,
    props: [
      { prop: "modal", type: "boolean", defaultValue: "false", description: "Render as a centered overlay with a backdrop instead of an inline panel." },
      { prop: "open", type: "boolean", defaultValue: "-", description: "Controlled open state (modal mode)." },
      { prop: "defaultOpen", type: "boolean", defaultValue: "false", description: "Uncontrolled initial open state (modal mode)." },
      { prop: "onOpenChange", type: "(open: boolean) => void", defaultValue: "-", description: "Called when the modal opens (true) or closes (false)." },
      { prop: "hotkey", type: "string | null", defaultValue: "'k'", description: "Key (with ⌘/Ctrl) that toggles the modal. Set null to disable." },
      { prop: "closeOnEscape", type: "boolean", defaultValue: "true", description: "Close the modal when Escape is pressed." },
      { prop: "overlayClassName", type: "string", defaultValue: "-", description: "Classes for the overlay wrapper — override 'fixed' with 'absolute' to scope it." },
      { prop: "placeholder", type: "string", defaultValue: "'Search for action, people, instruments'", description: "Placeholder for the search input." },
      { prop: "tags", type: "SearchTag[]", defaultValue: "Sample set", description: "Removable filter tags: { label, icon? }." },
      { prop: "results", type: "SearchResult[]", defaultValue: "Sample set", description: "Result rows (live-filtered): { name, meta?, avatar?, href?, actions? }." },
      { prop: "quickActions", type: "QuickAction[]", defaultValue: "Sample set", description: "Quick-action rows: { label, icon?, shortcut?, onClick? }." },
      { prop: "files", type: "SearchFile[]", defaultValue: "Sample set", description: "File rows: { name, ext?, icon?, verified?, onShare? }." },
      { prop: "defaultQuery", type: "string", defaultValue: "''", description: "Initial query value." },
      { prop: "onQueryChange", type: "(query: string) => void", defaultValue: "-", description: "Called as the query changes." },
      { prop: "onSelectResult", type: "(result: SearchResult, index: number) => void", defaultValue: "-", description: "Called when a result row is clicked." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional classes for the root element." },
    ],
  },

  "circular-gallery": {
    dependencies: "npm install gsap clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "Cards are laid out around a tilted 3D ring with GSAP. The ring auto-rotates gently on its own; drag it to spin, move the cursor to parallax the tilt, and hover a card to lift it and mirror it in the centre preview.",
      "The original's full-page ScrollTrigger is replaced with drag + auto-rotation. The ring scales to fit its container; it fills its parent (`h-full w-full`), so give it an explicit height.",
      "Pass an `images` array; it's cycled around the ring, so a handful of images fills a large `count`. With no images, neutral placeholder cards are shown. Serve images same-origin (or CORS-enabled) and keep them small — one file is reused many times.",
      "Tune the look with `count`, `radius`, `tilt`, and `itemWidth`/`itemHeight`. Higher `count` means more DOM nodes, so keep it reasonable on low-end devices.",
      "Set `autoRotate={false}` for a static ring, `parallax={false}` to lock the tilt, or `showPreview={false}` to hide the centre image. Adapts to light and dark mode.",
    ],
    usageCode: `import { CircularGallery } from "@/components/ui/circular-gallery"

const images = Array.from({ length: 15 }, (_, i) => \`/gallery/img\${i + 1}.jpg\`)

export function CircularGalleryDemo() {
  return (
    <div className="relative h-[600px] w-full overflow-hidden rounded-xl">
      <CircularGallery images={images} />
    </div>
  )
}`,
    props: [
      { prop: "images", type: "string[]", defaultValue: "-", description: "Image URLs, cycled around the ring. Omit for neutral placeholder cards." },
      { prop: "count", type: "number", defaultValue: "150", description: "Number of cards in the ring." },
      { prop: "tilt", type: "number", defaultValue: "55", description: "Base tilt of the ring in degrees (rotateX)." },
      { prop: "radius", type: "number", defaultValue: "400", description: "Ring radius in px (card distance from centre)." },
      { prop: "itemWidth", type: "number", defaultValue: "45", description: "Card width in px." },
      { prop: "itemHeight", type: "number", defaultValue: "60", description: "Card height in px." },
      { prop: "autoRotate", type: "boolean", defaultValue: "true", description: "Slowly spin the ring on its own." },
      { prop: "autoRotateSpeed", type: "number", defaultValue: "3", description: "Auto-rotation speed in degrees per second." },
      { prop: "showPreview", type: "boolean", defaultValue: "true", description: "Show the large centre preview that follows the hovered card." },
      { prop: "parallax", type: "boolean", defaultValue: "true", description: "Parallax the ring's tilt toward the cursor." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional classes for the root element." },
    ],
  },

  "highlight-grid": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "No animation library — the highlight is a single absolutely-positioned element that transitions its transform, size and background-color as the cursor moves between cells.",
      "Pass `rows` as an array of rows, and each row an array of `{ label, color? }`. Rows can hold different numbers of cells; the grid stretches them evenly.",
      "Each cell gets an accent colour from its own `color`, or from the cycled `colors` palette. The label of the highlighted cell turns white so it stays legible over the colour.",
      "The grid uses a wide rectangular frame and scrolls horizontally when its labels need more room. The highlight re-aligns on resize, and `highlightFirst` parks it on the first cell on mount.",
      "The surface is transparent so it sits on whatever background you place it over, with borders and labels that adapt to light and dark mode (the hovered cell's label turns white to stay legible over its colour). Set a background via `className` if you want a solid field. Hover-driven, so on touch devices the highlight simply stays put.",
    ],
    usageCode: `import { HighlightGrid } from "@/components/ui/highlight-grid"

export function HighlightGridDemo() {
  return (
    <HighlightGrid
      rows={[
        [{ label: "html" }, { label: "css" }, { label: "javascript" }],
        [{ label: "react" }, { label: "next.js" }, { label: "three.js" }],
      ]}
    />
  )
}`,
    props: [
      { prop: "rows", type: "HighlightItem[][]", defaultValue: "Sample set", description: "Rows of cells; each row can hold a different number of { label, color? } cells. Labels render wrapped in parentheses." },
      { prop: "colors", type: "string[]", defaultValue: "8-colour palette", description: "Palette cycled for cells without an explicit color." },
      { prop: "transitionDuration", type: "number", defaultValue: "250", description: "Highlight transition duration in ms." },
      { prop: "highlightFirst", type: "boolean", defaultValue: "true", description: "Park the highlight on the first cell on mount." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional classes for the root element." },
    ],
  },

  "faq-accordion": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { FaqAccordion } from "@/components/ui/faq-accordion"

export function FaqAccordionDemo() {
  return (
    <FaqAccordion />
  )
}`,
    props: [
      { prop: "items", type: "FaqItem[]", defaultValue: "DEFAULT_ITEMS", description: "Array of FAQ objects with question and answer." },
      { prop: "title", type: "string", defaultValue: "'Vengeance UI FAQs'", description: "The title displayed above the accordion." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the container." },
    ],
  },

  "interactive-keyboard": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { InteractiveKeyboard } from "@/components/ui/interactive-keyboard"

export function InteractiveKeyboardDemo() {
  return (
    <InteractiveKeyboard
      onKeyClick={(key) => console.log(key)}
      onKeyPress={(key) => console.log(key)}
    />
  )
}`,
    props: [
      { prop: "onKeyClick", type: "(key: string) => void", defaultValue: "-", description: "Callback fired when any key is clicked. Returns the key's label." },
      { prop: "onKeyPress", type: "(key: string) => void", defaultValue: "-", description: "Callback fired when a physical key is pressed while the cursor is over the keyboard. Returns the key's label." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the keyboard wrapper." },
    ],
    credits: {
      author: "xevrion",
      github: "https://github.com/xevrion",
      description: "Added physical keyboard interactivity and redesigned the keycaps for the Interactive Keyboard component.",
    },
  },

  "generate-button": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { GenerateButton } from "@/components/ui/generate-button"

export function GenerateButtonDemo() {
  return (
    <GenerateButton hue={210} />
  )
}`,
    props: [
      { prop: "hue", type: "number", defaultValue: "210", description: "The hue value (0-360) for the button's highlight color. 210 is blue." },
      { prop: "isGenerating", type: "boolean", defaultValue: "false", description: "If true, forces the button into its 'Generating' state. By default, it activates on focus or click." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the button." },
    ],
  },

  "radial-glow-button": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { RadialGlowButton } from "@/components/ui/radial-glow-button"

export function RadialGlowButtonDemo() {
  return (
    <RadialGlowButton>
      Get Extension
    </RadialGlowButton>
  )
}`,
    props: [
      { prop: "children", type: "React.ReactNode", defaultValue: "'Get Extension'", description: "The content of the button." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the button." },
    ],
  },

  "elastic-stack": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { ElasticStack } from "@/components/ui/elastic-stack"

export function ElasticStackDemo() {
  const items = [
    { id: "1", name: "Felix", image: "https://api.dicebear.com/7.x/adventurer/svg?seed=Felix" },
    { id: "2", name: "Aneka", image: "https://api.dicebear.com/7.x/adventurer/svg?seed=Aneka" },
    { id: "3", name: "Oliver", image: "https://api.dicebear.com/7.x/adventurer/svg?seed=Oliver" },
    { id: "4", name: "Zoe", image: "https://api.dicebear.com/7.x/adventurer/svg?seed=Zoe" },
    { id: "5", name: "Leo", image: "https://api.dicebear.com/7.x/adventurer/svg?seed=Leo" },
    { id: "6", name: "Mia", image: "https://api.dicebear.com/7.x/adventurer/svg?seed=Mia" },
    { id: "7", name: "Noah", image: "https://api.dicebear.com/7.x/adventurer/svg?seed=Noah" },
    { id: "8", name: "Ava", image: "https://api.dicebear.com/7.x/adventurer/svg?seed=Ava" },
  ];

  return (
    <ElasticStack 
      items={items} 
      itemSize={70}
      overlap={35}
      pushForce={15}
    />
  )
}`,
    props: [
      { prop: "items", type: "ElasticStackItem[]", defaultValue: "-", description: "Array of items with id, image, and optional name." },
      { prop: "itemSize", type: "number", defaultValue: "70", description: "The base width and height of each item in pixels." },
      { prop: "overlap", type: "number", defaultValue: "30", description: "The negative margin used to overlap items in pixels." },
      { prop: "pushForce", type: "number", defaultValue: "15", description: "The multiplier defining how far sibling items are pushed on hover." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the container." },
    ],
  },

  "candy-button": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { CandyButton } from "@/components/ui/candy-button"

export function CandyButtonDemo() {
  return (
    <CandyButton>
      Candy Button
    </CandyButton>
  )
}`,
    props: [
      { prop: "children", type: "React.ReactNode", defaultValue: "'Candy Button'", description: "The content of the button." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the button." },
    ],
  },

  "pop-button": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { PopButton } from "@/components/ui/pop-button"

export function PopButtonDemo() {
  return (
    <PopButton>
      Learn More
    </PopButton>
  )
}`,
    props: [
      { prop: "children", type: "React.ReactNode", defaultValue: "'Learn More'", description: "The content of the button." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the button container." },
    ],
  },

  "cursor-card": {
    dependencies: "npm install framer-motion clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { CursorCard } from "@/components/ui/cursor-card"

export function CursorCardDemo() {
  return (
    <p>
      Hover over <CursorCard image="/demo.jpg" description="This is a cool location!">this link</CursorCard> to see the preview.
    </p>
  )
}`,
    props: [
      { prop: "children", type: "React.ReactNode", defaultValue: "-", description: "The text or element that triggers the hover effect." },
      { prop: "image", type: "string", defaultValue: "-", description: "The URL of the image to display in the hover card." },
      { prop: "description", type: "string", defaultValue: "-", description: "The description text to display in the hover card." },
      { prop: "href", type: "string", defaultValue: "'#'", description: "The destination URL for the link." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the link element." },
    ],
  },

  "kinetic-text-loader": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { KineticTextLoader } from "@/components/ui/kinetic-text-loader"

export function LoaderDemo() {
  return (
    <KineticTextLoader />
  )
}`,
    props: [
      { prop: "text", type: "string", defaultValue: "'Loading'", description: "The text to display. Note: internal animations are optimized for the word 'Loading'." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the loader container." },
    ],
  },

  "shared-tooltip-avatars": {
    dependencies: "npm install framer-motion clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { SharedTooltipAvatars } from "@/components/ui/shared-tooltip-avatars"

export function Demo() {
  return (
    <SharedTooltipAvatars 
      items={[
        { id: "1", name: "Alice", image: "/alice.jpg" },
        { id: "2", name: "Bob", image: "/bob.jpg" }
      ]} 
    />
  )
}`,
    props: [
      { prop: "items", type: "AvatarItem[]", defaultValue: "[]", description: "Array of avatar items with id, name, and image." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the component." },
    ],
  },

  "beam-tunnel": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { BeamTunnel } from "@/components/ui/beam-tunnel"

export function Demo() {
  return (
    <div className="relative w-full h-[400px]">
      <BeamTunnel className="absolute inset-0" />
    </div>
  )
}`,
    props: [
      { prop: "beamCount", type: "number", defaultValue: "3", description: "Number of beams per wall (top, bottom, left, right)." },
      { prop: "beamColors", type: "string[]", defaultValue: "['linear-gradient(...)']", description: "Array of CSS gradients to randomly apply to beams." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the tunnel container." },
    ],
  },


  "typing-keyboard": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { TypingKeyboard } from "@/components/ui/typing-keyboard"

export function Demo() {
  return (
    <TypingKeyboard
      autoTypeText="Hello from Vengeance UI!"
      typingSpeed={[50, 130]}
      scale={0.75}
    />
  )
}`,
    props: [
      { prop: "autoTypeText", type: "string", defaultValue: "\"Hello...\"", description: "Text the keyboard auto-types in a loop." },
      { prop: "typingSpeed", type: "[number, number]", defaultValue: "[40, 120]", description: "Min/max delay in ms between characters." },
      { prop: "accentColor", type: "string", defaultValue: "\"#3b82f6\"", description: "Accent color for modifier keys and screen." },
      { prop: "secondaryAccent", type: "string", defaultValue: "\"#a855f7\"", description: "Secondary accent for the enter key." },
      { prop: "scale", type: "number", defaultValue: "0.8", description: "Scale factor." },
    ],
  },
  
  "scroll-dissolve-reveal": {
    dependencies: "npm install @react-three/fiber @react-three/drei three framer-motion clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { ScrollDissolveReveal } from "@/components/ui/scroll-dissolve-reveal"

export function ScrollDissolveRevealDemo() {
  return (
    <ScrollDissolveReveal
      imageFront="/front.jpg"
      imageBack="/back.jpg"
    />
  )
}`,
    props: [
      { prop: "imageFront", type: "string", defaultValue: "-", description: "The image to display initially and dissolve away." },
      { prop: "imageBack", type: "string", defaultValue: "-", description: "The image to reveal underneath the dissolve effect." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the sticky container." },
      { prop: "containerClassName", type: "string", defaultValue: "-", description: "Additional CSS classes for the outer scroll container." },
    ],
  },

  "solar-system": {
    dependencies: "npm install framer-motion lucide-react clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { SolarSystem } from "@/components/ui/solar-system"

export function SolarSystemDemo() {
  return (
    <SolarSystem
      title="Interactive Orbit Component"
      description="Showcase your integrations or technology ecosystem with our highly interactive 3D solar system component."
    />
  )
}`,
    props: [
      { prop: "centerLogo", type: "string | React.ReactNode", defaultValue: "OrbitIcon", description: "Logo element rendered in the center core. If not provided, renders a spinning Orbit icon." },
      { prop: "centerLogoAlt", type: "string", defaultValue: "\"Core Engine\"", description: "Alternate text description for screen readers." },
      { prop: "title", type: "string", defaultValue: "\"Compatible with your stack\"", description: "Headline text displayed in the header information section." },
      { prop: "description", type: "string", defaultValue: "\"Connect from any framework...\"", description: "Sub-headline text displayed in the header information section." },
      { prop: "orbits", type: "OrbitConfig[]", defaultValue: "DEFAULT_ORBITS", description: "Array of orbit configurations mapping items, radius classes, and speeds." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes to override the outer container." },
    ],
    additionalPropSections: [
      {
        title: "OrbitConfig Interface",
        data: [
          { prop: "id", type: "string", defaultValue: "-", description: "Unique identifier for the orbit ring (e.g. 'inner', 'mid')." },
          { prop: "name", type: "string", defaultValue: "-", description: "Display name for the ring in filter options." },
          { prop: "radiusClass", type: "string", defaultValue: "-", description: "CSS variable representing orbit size (e.g. 'var(--radius-inner)')." },
          { prop: "radiusPx", type: "number", defaultValue: "-", description: "Absolute radius in pixels for positioning calculations." },
          { prop: "speed", type: "number", defaultValue: "-", description: "Standard rotation duration in seconds for one full loop." },
          { prop: "items", type: "SolarSystemItem[]", defaultValue: "-", description: "Collection of technology node items orbiting on this ring." },
        ]
      },
      {
        title: "SolarSystemItem Interface",
        data: [
          { prop: "id", type: "string", defaultValue: "-", description: "Unique identifier for the technology node." },
          { prop: "label", type: "string", defaultValue: "-", description: "Display label for the node." },
          { prop: "type", type: "string", defaultValue: "-", description: "Classification category label (e.g. 'Frontend Library')." },
          { prop: "badge", type: "string", defaultValue: "-", description: "Highlight badge text (e.g. 'Official SDK')." },
          { prop: "desc", type: "string", defaultValue: "-", description: "Detailed summary description of the technology." },
          { prop: "color", type: "string", defaultValue: "-", description: "Hex value of theme highlight color (e.g. '#61DAFB' for React)." },
          { prop: "svg", type: "React.ReactNode", defaultValue: "-", description: "Inline SVG element/icon to render inside the node." },
          { prop: "code", type: "string", defaultValue: "-", description: "Sample code snippet to display in the editor sidebar." },
        ]
      }
    ],
    credits: {
      author: "Siddh2024",
      github: "https://github.com/Siddh2024",
      linkedin: "https://www.linkedin.com/in/siddh-sharma-b0164430b/",
      description: "Designed and contributed the interactive 3D Solar System component to the Vengeance UI catalog."
    }
  },

  "mega-menu-navbar": {
    dependencies: "npm install lucide-react clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "The desktop navigation supports hover, click, and keyboard focus. Escape and outside clicks close any open mega-menu.",
      "At the lg breakpoint the component switches to a slide-out mobile drawer with animated accordion sections and body-scroll locking.",
      "Replace the sample feature, use-case, and resource data through props. Each menu item accepts a Lucide icon component, optional badge, and optional icon color class.",
      "The component is self-contained and only requires lucide-react plus the shared cn utility.",
    ],
    usageCode: `import { MegaMenuNavbar } from "@/components/ui/mega-menu-navbar"

export function MegaMenuNavbarDemo() {
  return (
    <MegaMenuNavbar
      brandName="VengeanceUI"
      brandHref="/"
      pricingHref="/templates"
      loginHref="/docs"
      ctaHref="/components"
      ctaLabel="Browse components"
    />
  )
}`,
    props: [
      { prop: "brandName", type: "string", defaultValue: "'VengeanceUI'", description: "Brand text displayed beside the logo." },
      { prop: "brandHref", type: "string", defaultValue: "'/'", description: "Destination used by the brand link." },
      { prop: "logo", type: "React.ReactNode", defaultValue: "VengeanceUI logo", description: "Optional custom logo rendered before the brand name." },
      { prop: "features", type: "MegaMenuItem[]", defaultValue: "Sample feature set", description: "Items shown in the two-column Features mega-menu." },
      { prop: "useCases", type: "MegaMenuItem[]", defaultValue: "Sample use cases", description: "Items shown in the Use Cases dropdown." },
      { prop: "resourceGroups", type: "MegaMenuResourceGroup[]", defaultValue: "Sample groups", description: "Grouped links shown in the Resources mega-menu and mobile accordion." },
      { prop: "pricingHref", type: "string", defaultValue: "'/templates'", description: "Destination of the Templates link." },
      { prop: "loginHref", type: "string", defaultValue: "'/docs'", description: "Destination of the documentation action." },
      { prop: "ctaHref", type: "string", defaultValue: "'/components'", description: "Destination of the primary call to action." },
      { prop: "ctaLabel", type: "string", defaultValue: "'Browse components'", description: "Text shown in the primary call to action." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional classes for the root header." },
    ],
    additionalPropSections: [
      {
        title: "MegaMenuItem Interface",
        data: [
          { prop: "title", type: "string", defaultValue: "-", description: "Visible item label." },
          { prop: "description", type: "string", defaultValue: "-", description: "Optional supporting copy." },
          { prop: "href", type: "string", defaultValue: "-", description: "Navigation destination." },
          { prop: "icon", type: "LucideIcon", defaultValue: "-", description: "Optional Lucide icon component." },
          { prop: "iconClassName", type: "string", defaultValue: "-", description: "Optional icon color or styling classes." },
          { prop: "badge", type: "string", defaultValue: "-", description: "Optional compact status badge." },
        ],
      },
      {
        title: "MegaMenuResourceGroup Interface",
        data: [
          { prop: "title", type: "string", defaultValue: "-", description: "Heading displayed above the group." },
          { prop: "links", type: "MegaMenuItem[]", defaultValue: "-", description: "Links contained in the group." },
        ],
      },
    ],
    credits: {
      author: "ALI-OUALA",
      github: "https://github.com/ALI-OUALA",
    },
  },
  "books-showcase": {
    dependencies: "npm install three",
    includeUtils: true,
    manualNotes: [
      "The component relies on Three.js for 3D rendering. Ensure you have three installed.",
      "The root fills its parent and keeps a 560px minimum height. Give the parent an explicit height, or pass className (for example, h-[680px] or min-h-0) to control the stage.",
      "Rendering pauses while the showcase is offscreen or the browser tab is hidden.",
      "Light and dark backgrounds follow the site's .dark class and can be customized independently through themeColors.",
      "The 'books' prop accepts an array of BookCfg objects. Each book requires id, title, author, year, stars, and desc. Supply cover art through images.front, images.back, and images.spine.",
      "For best performance, cover images should be optimized webp/jpg files.",
    ],
    usageCode: `import { BooksShowcase } from "@/components/ui/books-showcase"

const DEMO_BOOKS = [
  {
    id: "book1",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    year: "2020",
    stars: 5,
    desc: "Timeless lessons on wealth, greed, and happiness.",
    spineBg: "#1e1e1e",
    spineInk: "#ffffff",
    spineFont: "700 42px Georgia",
    backBg: "#1e1e1e",
    backInk: "255,255,255",
    edge: "#e0d6c8"
  }
];

export function BooksShowcaseDemo() {
  return (
    <div className="h-[680px] w-full">
      <BooksShowcase
        books={DEMO_BOOKS}
        heroTitle="Books"
        navTitle="Bestsellers"
        className="min-h-0"
      />
    </div>
  )
}`,
    props: [
      { prop: "books", type: "BookCfg[]", defaultValue: "-", description: "Array of book configurations to display in the showcase." },
      { prop: "heroTitle", type: "string", defaultValue: "'Books'", description: "The large background text shown when no book is focused." },
      { prop: "navTitle", type: "string", defaultValue: "'Bestsellers'", description: "The small heading displayed above the book collection." },
      { prop: "showNav", type: "boolean", defaultValue: "true", description: "Whether to show the top navigation bar." },
      { prop: "showDetailPanel", type: "boolean", defaultValue: "true", description: "Whether to show the details panel when a book is clicked." },
      { prop: "showCarousel", type: "boolean", defaultValue: "true", description: "Whether to show carousel controls when more than three books are supplied." },
      { prop: "themeColors", type: "BooksShowcaseTheme", defaultValue: "-", description: "Overrides accent colors plus independent light/dark backgrounds and foregrounds." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the main wrapper." },
      { prop: "onBookSelect", type: "(book: BookCfg | null) => void", defaultValue: "-", description: "Callback triggered when a book is selected or deselected." },
    ],
    additionalPropSections: [
      {
        title: "BookCfg",
        data: [
          { prop: "id", type: "string", defaultValue: "-", description: "Unique identifier for the book." },
          { prop: "title", type: "string", defaultValue: "-", description: "Title of the book." },
          { prop: "author", type: "string", defaultValue: "-", description: "Author of the book." },
          { prop: "year", type: "string", defaultValue: "-", description: "Publication year." },
          { prop: "stars", type: "number", defaultValue: "-", description: "Number of stars (out of 5) for the rating." },
          { prop: "desc", type: "string", defaultValue: "-", description: "Short description or synopsis." },
          { prop: "coverURL", type: "string", defaultValue: "null", description: "Optional URL for the front cover image (jpg/png/webp)." },
          { prop: "spineBg", type: "string", defaultValue: "-", description: "Hex color for the spine background." },
          { prop: "spineInk", type: "string", defaultValue: "-", description: "Hex color for the spine text." },
          { prop: "backBg", type: "string", defaultValue: "-", description: "Hex color for the back cover background." },
          { prop: "backInk", type: "string", defaultValue: "-", description: "RGB comma-separated color for back cover text (e.g., '255,255,255')." },
          { prop: "edge", type: "string", defaultValue: "-", description: "Hex color for the page edges." },
        ],
      },
      {
        title: "themeColors",
        data: [
          { prop: "navy", type: "string", defaultValue: "'#141a32'", description: "Detail-view background and primary dark accent." },
          { prop: "pink", type: "string", defaultValue: "'#f591ac'", description: "Detail title and rating accent." },
          { prop: "cream", type: "string", defaultValue: "'#fdfbf4'", description: "High-contrast controls and labels." },
          { prop: "lav", type: "string", defaultValue: "'#c9d0ee'", description: "Detail body copy and muted controls." },
          { prop: "peri", type: "string", defaultValue: "'#96a2de'", description: "Primary action background." },
          { prop: "bgLight", type: "string", defaultValue: "'#fafafa'", description: "Hero background in light mode." },
          { prop: "bgDark", type: "string", defaultValue: "'#18181b'", description: "Hero background in dark mode." },
          { prop: "foregroundLight", type: "string", defaultValue: "'#18181b'", description: "Hero text in light mode." },
          { prop: "foregroundDark", type: "string", defaultValue: "'#fafafa'", description: "Hero text in dark mode." },
        ],
      },
    ],
  },
    "share-sheet": {
    dependencies: "npm install framer-motion qrcode-generator",
    manualNotes: [
      "Pass a public http or https URL. The example URL is a placeholder and must be replaced before production.",
      "The QR is generated in-browser with qrcode-generator (MIT, Kazuhiko Arase); no API calls or keys are needed.",
      "Instagram uses native sharing where available, otherwise copies the link so it can be pasted in Instagram. Websites cannot directly save to Photos; download the QR instead.",
      "Clipboard and native sharing depend on browser permissions. Popup blockers can affect external destinations.",
    ],
    usageCode: `import { ShareSheet } from "@/components/ui/share-sheet"

export function ShareExample() {
  return <ShareSheet url="https://your-site.example/story" title="A story worth sharing" variant="message" />
}`,
    credits: {
      author: "Aseel",
      github: "https://github.com/Aseel012",
      website: "https://kavynui.com/",
    },
    props: [
      { prop: "url", type: "string", defaultValue: "'https://example.com/story'", description: "Public http(s) link to share; replace the demo URL." },
      { prop: "title", type: "string", defaultValue: "'Share this page'", description: "Title used when sharing." },
      { prop: "variant", type: "'default' | 'message' | 'compact'", defaultValue: "'default'", description: "Message field or condensed destination row." },
      { prop: "theme", type: "'auto' | 'dark' | 'light'", defaultValue: "'auto'", description: "Automatically follows the document's dark class." },
      { prop: "initialOpen", type: "boolean", defaultValue: "false", description: "Open immediately when mounted." },
      { prop: "onShare", type: "(event) => void", defaultValue: "-", description: "Receives sharing intent with channel, URL, and optional message." },
    ],
  },
    "model-viewer": {
    dependencies: "npm install three @react-three/fiber @react-three/drei clsx tailwind-merge",
    includeUtils: true,
    manualNotes: [
      "This is a client component because it renders a WebGL canvas with React Three Fiber.",
      "Set modelUrl to a .glb file inside your public folder. If the model uses external textures, keep them next to it at the same relative path (for example public/models/Textures/colormap.png).",
      "Drag to rotate and scroll to zoom. Click the viewer to focus it, then use the arrow keys to rotate.",
      "The viewer fills its parent's width and is 400px tall by default. Pass className (for example h-[600px]) to change the size.",
    ],
    usageCode: `import { ModelViewer } from "@/components/ui/model-viewer"

export function ModelViewerDemo() {
  return (
    <ModelViewer
      modelUrl="/models/sample.glb"
      className="h-[500px]"
    />
  )
}`,
    props: [
      { prop: "modelUrl", type: "string", defaultValue: "'/models/sample.glb'", description: "Path or URL of the .glb model to display." },
      { prop: "className", type: "string", defaultValue: "-", description: "Additional CSS classes for the viewer container." },
    ],
    credits: {
      author: "GraceyDugar",
      github: "https://github.com/GraceyDugar",
      twitter: "https://x.com/CreativeGracey",
      description: "Designed and contributed the Model Viewer component to the Vengeance UI catalog.",
    },
  },
};
