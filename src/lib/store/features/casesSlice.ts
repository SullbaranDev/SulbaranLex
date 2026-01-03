import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type CaseStatus = "ABIERTO" | "CERRADO" | "EN_PROCESO";

export interface CaseEntity {
  id: string;
  title: string;
  client: string;
  lawyer: string;
  status: CaseStatus;
  createdAt: string;
}

interface CasesState {
  data: CaseEntity[];
  loading: boolean;
  error: string | null;
}

const initialState: CasesState = {
  data: [],
  loading: false,
  error: null,
};

const casesSlice = createSlice({
  name: "cases",
  initialState,
  reducers: {
    setCases(state, action: PayloadAction<CaseEntity[]>) {
      state.data = action.payload;
    },

    addCase(state, action: PayloadAction<CaseEntity>) {
      state.data.unshift(action.payload);
    },

    updateCase(
      state,
      action: PayloadAction<{ id: string; data: Partial<CaseEntity> }>
    ) {
      const index = state.data.findIndex(
        (item) => item.id === action.payload.id
      );
      if (index !== -1) {
        state.data[index] = {
          ...state.data[index],
          ...action.payload.data,
        };
      }
    },

    deleteCases(state, action: PayloadAction<string[]>) {
      state.data = state.data.filter(
        (item) => !action.payload.includes(item.id)
      );
    },

    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },

    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
  },
});

export const {
  setCases,
  addCase,
  updateCase,
  deleteCases,
  setLoading,
  setError,
} = casesSlice.actions;

export default casesSlice.reducer;