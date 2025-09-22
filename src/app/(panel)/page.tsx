import React, { Suspense } from 'react';
import { Metadata } from 'next';
import Dashboard from '@/components/panel/dashboard';

export const metadata: Metadata = {
  title: 'سامانه مودیان ثمینا',
  description: 'سامانه مودیان ثمینا',
};
export default function Page() {
  return (
    <>
      <Suspense>
        <Dashboard />
      </Suspense>
    </>
  );
}
