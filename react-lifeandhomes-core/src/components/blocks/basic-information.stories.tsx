import type { Meta, StoryObj } from '@storybook/react';
import { BasicInformation } from './basic-information';

const meta: Meta<typeof BasicInformation> = {
  title: 'Blocks/BasicInformation',
  component: BasicInformation,
  parameters: {
    layout: 'centered',
    viewport: {
      defaultViewport: 'responsive',
    },
    docs: {
      description: {
        component: 'Basic Information block with responsive bento grid layout.'
      }
    }
  },
};

export default meta;
type Story = StoryObj<typeof BasicInformation>;

export const Default: Story = {
  render: () => (
    <div className='w-full max-w-[454px] md:min-w-[454px]'>
      <BasicInformation />
    </div>
  ),
}; 
