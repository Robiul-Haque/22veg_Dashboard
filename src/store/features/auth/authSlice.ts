import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  venue: Record<string, Record<string, unknown>>;
  supplier: Record<string, Record<string, unknown>>;
  role: 'venue' | 'supplier' | null;
  pricingTier: string | null;
  signupData: Record<string, unknown> | null;
  currentStepIndex: number;
  loginData: Record<string, string>;
}

const initialState: AuthState = {
  venue: {},
  supplier: {},
  role: null,
  pricingTier: null,
  signupData: null,
  currentStepIndex: 0,
  loginData: {},
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    updateVenueData: (state, action: PayloadAction<{ step: string; data: Record<string, unknown> }>) => {
      state.venue[action.payload.step] = { ...state.venue[action.payload.step], ...action.payload.data };
    },
    updateSupplierData: (state, action: PayloadAction<{ step: string; data: Record<string, unknown> }>) => {
      state.supplier[action.payload.step] = { ...state.supplier[action.payload.step], ...action.payload.data };
    },
    setRole: (state, action: PayloadAction<'venue' | 'supplier' | null>) => {
      state.role = action.payload;
      state.currentStepIndex = 0; // Reset step index when role changes
    },
    setPricingTier: (state, action: PayloadAction<string | null>) => {
      state.pricingTier = action.payload;
      state.currentStepIndex = 0; // Reset step index when pricing changes
    },
    setSignupData: (state, action: PayloadAction<Record<string, unknown> | null>) => {
      state.signupData = action.payload;
    },
    setCurrentStepIndex: (state, action: PayloadAction<number>) => {
      state.currentStepIndex = action.payload;
    },
    setLoginData: (state, action: PayloadAction<Record<string, string>>) => {
      state.loginData = action.payload;
    },
    clearAuthData: (state) => {
      state.venue = {};
      state.supplier = {};
      state.role = null;
      state.pricingTier = null;
      state.signupData = null;
      state.loginData = {};
      state.currentStepIndex = 0;
    },
    clearLoginData: (state) => {
      state.loginData = {};
    },
  },
});

export const {
  updateVenueData,
  updateSupplierData,
  setRole,
  setPricingTier,
  setSignupData,
  setCurrentStepIndex,
  setLoginData,
  clearLoginData,
  clearAuthData,
} = authSlice.actions;

export default authSlice.reducer;
