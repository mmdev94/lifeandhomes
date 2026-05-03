import type { Meta, StoryObj } from '@storybook/react';
import { FeatureAmenities } from './feature-amenities';

const meta: Meta<typeof FeatureAmenities> = {
  title: 'Blocks/FeatureAmenities',
  component: FeatureAmenities,
  parameters: {
    layout: 'centered',
    viewport: {
      defaultViewport: 'responsive',
    },
    docs: {
      description: {
        component: 'Feature Amenities block with responsive layout and grouped checkboxes.'
      }
    }
  },
};

export default meta;
type Story = StoryObj<typeof FeatureAmenities>;

export const Default: Story = {
  render: () => (
    <div className='w-full max-w-[657px] md:min-w-[657px]'>
      <FeatureAmenities />
    </div>
  ),
}; 