import type { Meta, StoryObj } from '@storybook/react';
import { PropertyDetails } from './property-details';

const meta: Meta<typeof PropertyDetails> = {
  title: 'Blocks/PropertyDetails',
  component: PropertyDetails,
  parameters: {
    layout: 'centered',
    viewport: {
      defaultViewport: 'responsive',
    },
    docs: {
      description: {
        component: 'Property Details block with responsive bento grid layout.'
      }
    }
  },
};

export default meta;
type Story = StoryObj<typeof PropertyDetails>;

export const Default: Story = {
  render: () => (
    <div style={{ maxWidth: 657, width: '100%' }}>
      <PropertyDetails />
    </div>
  ),
}; 