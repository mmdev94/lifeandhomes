import type { FC, PropsWithChildren } from "react";
import { AuthLayout } from "@/components/ui/auth-layout.tsx";

const PublicLayout: FC<PropsWithChildren> = ({ children }) => {
  return <AuthLayout>{children}</AuthLayout>;
};

export { PublicLayout };
