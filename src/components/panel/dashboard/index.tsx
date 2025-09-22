'use client';
import { useTranslations } from 'next-intl';
import React from 'react';

const Dashboard = () => {
  const t = useTranslations();
  return <>{t('dashboard')}</>;
};
export default Dashboard;
