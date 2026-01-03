'use client';
import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "./features/uiSlice";
import caseReducer from "./features/casesSlice";
import tableReducer from "./features/tableSlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      ui: uiReducer,
      table: tableReducer,
      cases: caseReducer,
    },
  });
};

// Exportamos los tipos basados en makeStore
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];