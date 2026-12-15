import type { Meta } from '@storybook/react-vite';
import { PageLoader } from '@/components/molecules/page-loader/page-loader';
import { PageLoaders } from '@/components/molecules/molecules-examples';

const meta = {
  title: 'Molecules/PageLoader',
  tags: ['experimental'],
  component: PageLoader,
} satisfies Meta;
export default meta;
export const Default = PageLoaders;
