import type { Meta, StoryObj } from '@storybook/react';
import { Tabs } from './tabs';

const meta: Meta<typeof Tabs> = {
  title: 'UI/Tabs',
  component: Tabs,
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    onTabChange: { action: 'tab changed' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultTabs = [
  { name: 'My Account', href: '#', current: false },
  { name: 'Company', href: '#', current: false },
  { name: 'Team Members', href: '#', current: true },
  { name: 'Billing', href: '#', current: false },
];

export const Default: Story = {
  args: {
    tabs: defaultTabs,
  },
};

export const WithFirstTabActive: Story = {
  args: {
    tabs: [
      { name: 'My Account', href: '#', current: true },
      { name: 'Company', href: '#', current: false },
      { name: 'Team Members', href: '#', current: false },
      { name: 'Billing', href: '#', current: false },
    ],
  },
};

export const WithLastTabActive: Story = {
  args: {
    tabs: [
      { name: 'My Account', href: '#', current: false },
      { name: 'Company', href: '#', current: false },
      { name: 'Team Members', href: '#', current: false },
      { name: 'Billing', href: '#', current: true },
    ],
  },
};

export const ManyTabs: Story = {
  args: {
    tabs: [
      { name: 'Overview', href: '#', current: true },
      { name: 'Analytics', href: '#', current: false },
      { name: 'Reports', href: '#', current: false },
      { name: 'Notifications', href: '#', current: false },
      { name: 'Settings', href: '#', current: false },
      { name: 'Help', href: '#', current: false },
    ],
  },
};

export const WithLongTabNames: Story = {
  args: {
    tabs: [
      { name: 'Very Long Tab Name That Might Wrap', href: '#', current: false },
      { name: 'Another Long Tab Name', href: '#', current: true },
      { name: 'Short', href: '#', current: false },
      { name: 'Another Very Long Tab Name Example', href: '#', current: false },
    ],
  },
}; 
