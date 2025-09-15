'use client';

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleLanguage } from '@/store/slices/languageSlice';

const LanguageToggle = () => {
  const dispatch = useDispatch();
  const { language } = useSelector((state: any) => state.language);

  const handleToggle = () => {
    dispatch(toggleLanguage());
  };

  return (
    <button onClick={handleToggle}>
      {language === 'en' ? 'AR' : 'EN'}
    </button>
  );
};

export default LanguageToggle;
