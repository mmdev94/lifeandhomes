import type { Meta, StoryObj } from '@storybook/react';
import { ListingInformation } from './listing-information';

const meta: Meta<typeof ListingInformation> = {
  title: 'Blocks/ListingInformation',
  component: ListingInformation,
  parameters: {
    layout: 'centered',
    viewport: {
      defaultViewport: 'responsive',
    },
    docs: {
      description: {
        component: 'Listing Information block with responsive bento grid layout.'
      }
    }
  },
};

export default meta;
type Story = StoryObj<typeof ListingInformation>;

export const Default: Story = {
  render: () => (
    <div className='w-full max-w-[454px] md:min-w-[454px]'>
      <ListingInformation />
    </div>
  ),
}; 
