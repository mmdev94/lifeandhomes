import { roles } from "@/const.ts";
import { match } from "ts-pattern";

import {
  ADMIN_NAV,
  AGENT_NAV,
} from "@/components/blocks/sidebar/sidebar.const.tsx";

const getNavByRole = (role: string) =>
  match(role)
    .with(roles.ADMIN, () => ADMIN_NAV)
    .with(roles.AGENT, () => AGENT_NAV)
    .otherwise(() => AGENT_NAV);

export { getNavByRole };
