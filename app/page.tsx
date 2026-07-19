import React from 'react';
import { HomeClient } from '@/components/pages/ClientViews';
import { buildMetadata } from '@/config/seo';

export const metadata = buildMetadata('/');

export default function HomePage() {
  return <HomeClient />;
}
