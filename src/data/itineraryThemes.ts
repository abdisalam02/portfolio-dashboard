import type { CSSProperties } from "react";

export interface ItineraryTheme {
  id: string;
  label: string;
  name: string;
  subtitle: string;
  wadaRef: string;
  bg: string;
  surface: string;
  soft: string;
  track: string;
  ink: string;
  muted: string;
  accent: string;
  accentFg: string;
  accentDeep: string;
  border: string;
}

export const ITINERARY_THEMES: ItineraryTheme[] = [
  {
    id: "wada-1",
    label: "#1",
    name: "Vermilion & Cream",
    subtitle: "Warm editorial paper with cinnabar red",
    wadaRef: "Wada #012",
    bg: "#FAF6F0",
    surface: "#FFFFFF",
    soft: "#F1EAE0",
    track: "#E4DACB",
    ink: "#1C1917",
    muted: "#635B53",
    accent: "#D1432A",
    accentFg: "#FFFFFF",
    accentDeep: "#A8301B",
    border: "rgba(28, 25, 23, 0.10)",
  },
  {
    id: "wada-2",
    label: "#2",
    name: "Prussian & Amber",
    subtitle: "Deep navy ink paired with warm amber",
    wadaRef: "Wada #041",
    bg: "#F4F6F9",
    surface: "#FFFFFF",
    soft: "#E7ECF2",
    track: "#D5DEE9",
    ink: "#122033",
    muted: "#4E5D70",
    accent: "#D98A2B",
    accentFg: "#122033",
    accentDeep: "#94570D",
    border: "rgba(18, 32, 51, 0.10)",
  },
  {
    id: "wada-3",
    label: "#3",
    name: "Cossack Pine & Cinnamon",
    subtitle: "Forest green ink with warm spice clay",
    wadaRef: "Wada #118",
    bg: "#F6F5F0",
    surface: "#FFFFFF",
    soft: "#EAE7DC",
    track: "#DCD7C7",
    ink: "#1B2A23",
    muted: "#55615A",
    accent: "#B55835",
    accentFg: "#FFFFFF",
    accentDeep: "#8E3E20",
    border: "rgba(27, 42, 35, 0.10)",
  },
  {
    id: "wada-4",
    label: "#4",
    name: "Salvia Cobalt & Ivory",
    subtitle: "Crisp ceramic blue on warm ivory stock",
    wadaRef: "Wada #063",
    bg: "#F8F6F1",
    surface: "#FFFFFF",
    soft: "#ECE9E0",
    track: "#DED9CC",
    ink: "#1A1D26",
    muted: "#5B5F6B",
    accent: "#1F5696",
    accentFg: "#FFFFFF",
    accentDeep: "#174173",
    border: "rgba(26, 29, 38, 0.10)",
  },
  {
    id: "wada-5",
    label: "#5",
    name: "Adobe Sand & Mineral Teal",
    subtitle: "Sunlit limestone with verdigris teal",
    wadaRef: "Wada #154",
    bg: "#FAF5EE",
    surface: "#FFFFFF",
    soft: "#EFE6DA",
    track: "#E2D4C3",
    ink: "#241D18",
    muted: "#665B52",
    accent: "#1F6E75",
    accentFg: "#FFFFFF",
    accentDeep: "#165156",
    border: "rgba(36, 29, 24, 0.10)",
  },
  {
    id: "wada-6",
    label: "#6",
    name: "Bordeaux Wine & Blush",
    subtitle: "Rich plum-wine accent on soft parchment",
    wadaRef: "Wada #209",
    bg: "#FAF5F3",
    surface: "#FFFFFF",
    soft: "#F1E6E3",
    track: "#E4D3CE",
    ink: "#261418",
    muted: "#695358",
    accent: "#8C2D3D",
    accentFg: "#FFFFFF",
    accentDeep: "#6E1E2B",
    border: "rgba(38, 20, 24, 0.10)",
  },
  {
    id: "wada-7",
    label: "#7",
    name: "Saffron & Espresso",
    subtitle: "Golden marigold highlight with roasted ink",
    wadaRef: "Wada #095",
    bg: "#FBF7EF",
    surface: "#FFFFFF",
    soft: "#F2E9D8",
    track: "#E5D8BF",
    ink: "#231914",
    muted: "#64574E",
    accent: "#E29522",
    accentFg: "#231914",
    accentDeep: "#9A5B06",
    border: "rgba(35, 25, 20, 0.10)",
  },
  {
    id: "wada-8",
    label: "#8",
    name: "Terracotta & Slate",
    subtitle: "Cool architectural grey with burnt clay",
    wadaRef: "Wada #182",
    bg: "#F6F7F8",
    surface: "#FFFFFF",
    soft: "#E9ECEF",
    track: "#D8DDE2",
    ink: "#1E242B",
    muted: "#57606A",
    accent: "#C45D41",
    accentFg: "#FFFFFF",
    accentDeep: "#9A4129",
    border: "rgba(30, 36, 43, 0.10)",
  },
  {
    id: "wada-9",
    label: "#9",
    name: "Peacock Teal & Coral",
    subtitle: "Deep sea-teal ink with warm coral punch",
    wadaRef: "Wada #247",
    bg: "#F3F8F8",
    surface: "#FFFFFF",
    soft: "#E3EFEF",
    track: "#CFE1E1",
    ink: "#10282A",
    muted: "#4B6366",
    accent: "#DF6A53",
    accentFg: "#FFFFFF",
    accentDeep: "#A8422E",
    border: "rgba(16, 40, 42, 0.10)",
  },
  {
    id: "wada-10",
    label: "#10",
    name: "Warm Paper & Carbon",
    subtitle: "Monochrome archival book print",
    wadaRef: "Wada #301",
    bg: "#F7F6F2",
    surface: "#FFFFFF",
    soft: "#ECEAE3",
    track: "#DDDAD0",
    ink: "#161615",
    muted: "#5C5B57",
    accent: "#161615",
    accentFg: "#FFFFFF",
    accentDeep: "#161615",
    border: "rgba(22, 22, 21, 0.12)",
  },
];

export const DEFAULT_ITINERARY_THEME_ID = "wada-9";
export const ITINERARY_THEME_STORAGE_KEY = "ag_itinerary_wada_theme_v1";

export function getItineraryTheme(id: string): ItineraryTheme {
  return ITINERARY_THEMES.find((item) => item.id === id) ?? ITINERARY_THEMES[0];
}

export function themeToCssVars(theme: ItineraryTheme): CSSProperties {
  return {
    "--it-bg": theme.bg,
    "--it-surface": theme.surface,
    "--it-soft": theme.soft,
    "--it-track": theme.track,
    "--it-ink": theme.ink,
    "--it-muted": theme.muted,
    "--it-accent": theme.accent,
    "--it-accent-fg": theme.accentFg,
    "--it-accent-deep": theme.accentDeep,
    "--it-border": theme.border,
  } as CSSProperties;
}
