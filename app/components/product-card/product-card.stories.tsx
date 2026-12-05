import { Meta, StoryObj } from '@storybook/react';
import ProductCard from './product-card';

const meta: Meta<typeof ProductCard> = {
  title: 'Components/ProductCard',
  component: ProductCard,
} satisfies Meta<typeof ProductCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Macbook Pro 16-inch',
    imageUrl: '/macbook.jpg',
    price: 2000,
    description:
      'macbook pro 16-inch with m1 chip, 16gb ram, 512gb ssd, and a beautiful retina display. Perfect for developers, designers, and anyone who needs a powerful laptop.',
  },
};
