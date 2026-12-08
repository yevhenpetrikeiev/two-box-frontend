import { Meta, StoryObj } from '@storybook/react';
import FallbackLoader from './fallback-loader';

const meta: Meta<typeof FallbackLoader> = {
  title: 'Components/Fallback Loader',
  component: FallbackLoader,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj<typeof FallbackLoader>;

export const Default: Story = {};
