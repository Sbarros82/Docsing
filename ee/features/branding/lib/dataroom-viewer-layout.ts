import { z } from "zod";

export type DataroomViewerHeaderStyle = "DEFAULT" | "SPLIT" | "NOTION" | "dark" | "light" | "branded";
export const DataroomViewerHeaderStyleSchema = z.enum(["DEFAULT", "SPLIT", "NOTION", "dark", "light", "branded"]);

export function asDataroomViewerHeaderStyle(
  value: string | null | undefined,
): DataroomViewerHeaderStyle {
  const result = DataroomViewerHeaderStyleSchema.safeParse(value);
  return result.success ? result.data : "DEFAULT";
}

export type DataroomCardLayout = "LIST" | "GRID" | "COMPACT";
export const DataroomCardLayoutSchema = z.enum(["LIST", "GRID", "COMPACT"]);

export function asDataroomCardLayout(
  value: string | null | undefined,
): DataroomCardLayout {
  const result = DataroomCardLayoutSchema.safeParse(value);
  return result.success ? result.data : "LIST";
}

export const CARD_LAYOUT_OPTIONS: { value: DataroomCardLayout; label: string }[] = [
  { value: "LIST", label: "List" },
  { value: "GRID", label: "Grid" },
  { value: "COMPACT", label: "Compact" },
];

export type DataroomViewerLayoutPreset = "STANDARD" | "MODERN" | "MINIMAL" | "CUSTOM";
export const DataroomViewerLayoutPresetSchema = z.enum(["STANDARD", "MODERN", "MINIMAL", "CUSTOM"]);

export function inferDataroomViewerLayoutPreset(
  _settings: unknown,
): DataroomViewerLayoutPreset {
  return "STANDARD";
}

export type DataroomLayoutCardId = string;

export function applyLayoutPreset(
  _preset: DataroomViewerLayoutPreset,
  _current?: unknown,
): unknown {
  return {};
}
