import type { Meta, StoryObj } from '@storybook/react';
import SignIn from './page';
import { Layout } from 'lucide-react';
import SignUp from './page';

const meta = {
  title: 'Pages/Sign-up',
  component: SignUp,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof SignUp>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
