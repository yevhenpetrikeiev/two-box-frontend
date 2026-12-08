import { Meta, StoryObj } from '@storybook/react';
import Home from './page';
import RootLayout from './layout';

const meta: Meta = {
  title: 'Pages/HomeLayout',
  component: Home,

  parameters: {
    layout: 'fullscreen',
    nextjs: {
      appDirectory: true,
    },
  },
} satisfies Meta<typeof Home>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithLayout: Story = {
  render: () => (
    <RootLayout params={Promise.resolve({})}>
      <Home />
    </RootLayout>
  ),
};
