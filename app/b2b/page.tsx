import React from 'react';
import { EnterprisePageClient } from '@/components/pages/ClientViews';
import { buildMetadata } from '@/config/seo';

export const metadata = buildMetadata('/b2b');

export default function B2BPage() {
  return <EnterprisePageClient />;
}
