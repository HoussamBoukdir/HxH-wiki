import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const nenColorMap: Record<string, string> = {
  Enhancer: "#E0473A",
  Transmuter: "#B14FE0",
  Conjurer: "#3C8FD0",
  Manipulator: "#35B37E",
  Emitter: "#E0972C",
  Specialist: "#D63C8C",
  Unknown: "#5B6169",
};

export function nenColorHex(type: string): string {
  return nenColorMap[type] ?? "#5B6169";
}
