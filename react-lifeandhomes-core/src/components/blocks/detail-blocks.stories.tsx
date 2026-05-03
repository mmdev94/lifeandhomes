import type { Meta, StoryObj } from '@storybook/react';
import { DetailBlocks } from './detail-blocks';

const meta: Meta<typeof DetailBlocks> = {
  title: 'Blocks/DetailBlocks',
  component: DetailBlocks,
};

export default meta;

export const Default: StoryObj<typeof DetailBlocks> = {
  render: () => <DetailBlocks />,
};
