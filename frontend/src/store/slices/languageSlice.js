import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  language: 'en',
  isRTL: false,
};

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    toggleLanguage: (state) => {
      state.language = state.language === 'en' ? 'ar' : 'en';
      state.isRTL = !state.isRTL;
    },
    setLanguage: (state, action) => {
      state.language = action.payload;
      state.isRTL = action.payload === 'ar';
    }
  },
});

export const { toggleLanguage, setLanguage } = languageSlice.actions;
export default languageSlice.reducer;
