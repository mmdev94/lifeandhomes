import type { Meta, StoryObj } from "@storybook/react";

import { Aside } from "@/components/blocks";
import { getNavByRole } from "@/components/blocks/sidebar/sidebar.utils.ts";

const meta: Meta<typeof Aside> = {
  title: "UI / Blocks / Sidebar",
  component: Aside,
  parameters: {
    layout: "centered",
    viewport: {
      defaultViewport: "responsive",
    },
    docs: {
      description: {
        component: "Dashboard sidebar",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Aside>;

export const Default: Story = {
  render: () => {
    const nav = getNavByRole("Agent");
    return <Aside nav={nav} />;
  },
};
