import React, { Suspense } from 'react';
import { CareersApplyClient } from '@/components/pages/ClientViews';
import { buildMetadata } from '@/config/seo';

export const metadata = buildMetadata('/careers/apply');

export default function CareersApplyPage() {
  return (
    <Suspense
      fallback={
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#6B7280',
          }}
        >
          Loading Application...
        </div>
      }
    >
      <CareersApplyClient />
    </Suspense>
  );
}
