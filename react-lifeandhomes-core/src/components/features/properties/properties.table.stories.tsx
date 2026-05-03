import type { Meta, StoryObj } from "@storybook/react";

import { properties } from "@/components/features/properties/properties.mock.ts";
import { PropertiesTable } from "@/components/features/properties/properties.table.tsx";

const meta: Meta<typeof PropertiesTable> = {
  title: "Properties / Table",
  component: PropertiesTable,
};

export default meta;

type Story = StoryObj<typeof PropertiesTable>;

export const Default: Story = {
  render: () => (
    <div className="p-0 md:p-4 lg:p-8">
      <PropertiesTable properties={properties} />
    </div>
  ),
};
