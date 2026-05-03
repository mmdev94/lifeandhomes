import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';

const meta: Meta<typeof Button> = {
  title: 'UI/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    viewport: {
      defaultViewport: 'desktop',
    },
    a11y: {
      config: {
        rules: [
          {
            id: 'button-name',
            enabled: true,
          },
        ],
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: [
        'dark/zinc',
        'light',
        'dark/white',
        'dark',
        'white',
        'zinc',
        'indigo',
        'cyan',
        'red',
        'orange',
        'amber',
        'yellow',
        'lime',
        'green',
        'emerald',
        'teal',
        'sky',
        'blue',
        'violet',
        'purple',
        'fuchsia',
        'pink',
        'rose',
      ],
      description: 'The color variant of the button',
    },
    outline: {
      control: 'boolean',
      description: 'Whether the button has an outline style',
    },
    plain: {
      control: 'boolean',
      description: 'Whether the button has a plain style',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the button is disabled',
    },
    href: {
      control: 'text',
      description: 'If provided, renders the button as a link',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    children: 'Button',
  },
};

export const WithColor: Story = {
  args: {
    color: 'blue',
    children: 'Blue Button',
  },
};

export const Outline: Story = {
  args: {
    outline: true,
    children: 'Outline Button',
  },
};

export const Plain: Story = {
  args: {
    plain: true,
    children: 'Plain Button',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    children: 'Disabled Button',
  },
};

export const AsLink: Story = {
  args: {
    href: '#',
    children: 'Link Button',
  },
};

export const WithIcon: Story = {
  args: {
    color: 'indigo',
    children: (
      <div className="flex items-center gap-2">
        <svg
          className="size-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 4v16m8-8H4"
          />
        </svg>
        <span>Add Item</span>
      </div>
    ),
  },
}; 
