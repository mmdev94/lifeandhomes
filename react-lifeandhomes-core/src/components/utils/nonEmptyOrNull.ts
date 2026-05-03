import { hasKeys } from "@/components/utils/hasKeys.ts";

const nonEmptyOrNull = <T extends object>(obj: T): T | null =>
  hasKeys(obj) ? obj : null;

export { nonEmptyOrNull };
