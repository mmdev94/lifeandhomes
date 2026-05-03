import type { FC, PropsWithChildren } from "react";

const FormLayout: FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="flex dark:bg-zinc-900 bg-white py-6 px-8 rounded-md">
      {children}
    </div>
  );
};

export { FormLayout };
