import { Suspense } from 'react';
import CareersApply from '../../../components/new-ui/CareersApply';

export const metadata = {
  title: 'Apply - Join Edvay',
  description: 'Submit your application to join the Edvay team.',
};

export default function CareersApplyPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B7280' }}>Loading Application...</div>}>
      <CareersApply />
    </Suspense>
  );
}
