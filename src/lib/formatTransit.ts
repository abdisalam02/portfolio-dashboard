import type {
  TimelineStep,
  TransitHop,
  TransitMode,
} from "@/data/chinaItineraryData";

/**
 * Formats duration in minutes cleanly (e.g. 5 -> "5 min", 60 -> "1h", 75 -> "1h 15m").
 */
export function formatTransitDuration(minutes: number): string {
  const safe = Math.max(1, Math.round(minutes));
  if (safe < 60) return `${safe} min`;
  const hrs = Math.floor(safe / 60);
  const mins = safe % 60;
  return mins === 0 ? `${hrs}h` : `${hrs}h ${mins}m`;
}

/**
 * Strips parentheticals and prefixes from step titles so human transit labels read naturally.
 */
function cleanDestinationLabel(title?: string): string {
  if (!title) return "next stop";
  const cleaned = title
    .replace(/\([^)]*\)/g, "")
    .replace(/^(Lunch|Dinner|Breakfast|Optional|Check-In &|Late Check-In in|Bullet Train|Flight|Private Car|DiDi Transfer to|Walk to)\s*:\s*/i, "")
    .replace(/^Ride Metro Line 2 Through\s+/i, "")
    .replace(/^Airport Transfer:\s*/i, "")
    .trim();
  const short = cleaned.split("/")[0]?.trim() || cleaned;
  return short.length > 34 ? `${short.slice(0, 32).trim()}...` : short;
}

/**
 * Ultra-compact label for map mid-leg badges and horizontal snake trail connectors (zero prices).
 */
export function formatTransitPill(hop: TransitHop): string {
  const m = hop.estMinutes;
  const compactDur = m >= 60 ? formatTransitDuration(m) : `${m}m`;
  switch (hop.mode) {
    case "Walk":
      return `${compactDur} walk`;
    case "DiDi":
      return `DiDi ${compactDur}`;
    case "Metro":
      return `Metro ${compactDur}`;
    case "Bullet Train":
      return `Train ${compactDur}`;
    case "Private Car":
      return `Car ${compactDur}`;
    case "Park Shuttle":
      return `Shuttle ${compactDur}`;
    case "Flight":
      return `Fly ${compactDur}`;
    case "On-Site":
      return "On-site";
    default:
      return `${hop.mode} ${compactDur}`;
  }
}

/**
 * Natural, human-readable transit sentence for timeline connectors and map pin popups (no price clutter).
 */
export function formatTransitHuman(
  hop: TransitHop,
  nextStepTitle?: string
): string {
  if (hop.shortInstruction) return hop.shortInstruction;
  const dur = formatTransitDuration(hop.estMinutes);
  const dest = cleanDestinationLabel(nextStepTitle);

  switch (hop.mode) {
    case "Walk":
      return `Walk ${dur} to ${dest}`;
    case "Metro":
      return `Take Metro (${dur}) to ${dest}`;
    case "DiDi":
      return `Take DiDi (${dur}) to ${dest}`;
    case "Bullet Train":
      return `Bullet train (${dur}) to ${dest}`;
    case "Private Car":
      return `Private car (${dur}) to ${dest}`;
    case "Park Shuttle":
      return `Park shuttle (${dur}) to ${dest}`;
    case "Flight":
      return `Fly (${dur}) to ${dest}`;
    case "On-Site":
      return `Short walk on-site to ${dest}`;
    default:
      return `${hop.mode} (${dur}) to ${dest}`;
  }
}

/**
 * Maps each transport mode to a distinct Wada-harmonized map/badge color.
 */
export function getTransitModeColor(mode: TransitMode): string {
  switch (mode) {
    case "Walk":
    case "On-Site":
      return "#1D6F5A";
    case "Metro":
    case "Bullet Train":
      return "#0E7490";
    case "DiDi":
    case "Private Car":
    case "Park Shuttle":
      return "#DF6A53";
    case "Flight":
      return "#4B6366";
    default:
      return "#10282A";
  }
}

/**
 * Utility/transit steps (airports, trains, car transfers, rest buffers) render with
 * crisp SVG icons instead of random stock photos, except iconic visual rides like Liziba Metro.
 */
export function isUtilityStep(step: TimelineStep): boolean {
  if (step.visualMode === "icon") return true;
  if (step.visualMode === "photo") return false;
  return step.stepType === "transit" && step.id !== "d5-s4";
}
