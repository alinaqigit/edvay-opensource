import React from 'react';
import { LandPageClient } from '@/components/pages/ClientViews';
import { buildMetadata } from '@/config/seo';

export const metadata = buildMetadata('/land');

export default function LandPageRoute() {
  return <LandPageClient />;
}
