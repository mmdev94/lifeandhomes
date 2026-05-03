import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ClassValue } from "clsx";

const cx = (...classes: ClassValue[]) => twMerge(clsx(classes));

export { cx };
