'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';

const LoadingSpinner = () => {
  const { t } = useTranslation();
  return (
    <div>
      {/* Loading spinner */}
      <p>{t('common.loading')}</p>
    </div>
  );
};

export default LoadingSpinner;
