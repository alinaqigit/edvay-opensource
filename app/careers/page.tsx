import React from 'react';
import { CareersClient } from '@/components/pages/ClientViews';
import { buildMetadata } from '@/config/seo';

export const metadata = buildMetadata('/careers');

export default function CareersPage() {
  return <CareersClient />;
}
