import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info" | "warning";
}

export interface UIState {
  modals: Record<string, boolean>;
  loader: boolean;
  toasts: Toast[];
  checkboxes: Record<string, boolean>;
  switches: Record<string, boolean>;
  searchResults: any[];
  selectedRows: string[];
  sidebarCollapsed: boolean; 
}

const initialState: UIState = {
  modals: {},
  loader: false,
  toasts: [],
  checkboxes: {},
  switches: {},
  searchResults: [],
  selectedRows: [],
  sidebarCollapsed: false,
};

export const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    openModal: (state, action: PayloadAction<string>) => {
      state.modals[action.payload] = true;
    },
    closeModal: (state, action: PayloadAction<string>) => {
      state.modals[action.payload] = false;
    },
    showLoader: (state) => {
      state.loader = true;
    },
    hideLoader: (state) => {
      state.loader = false;
    },
    addToast: (state, action: PayloadAction<Toast>) => {
      state.toasts.push(action.payload);
    },
    removeToast: (state, action: PayloadAction<string>) => {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },

    // -------- Checkboxes --------
    setCheckbox: (
      state,
      action: PayloadAction<{ name: string; value: boolean }>
    ) => {
      state.checkboxes[action.payload.name] = action.payload.value;
    },
    toggleCheckbox: (state, action: PayloadAction<string>) => {
      state.checkboxes[action.payload] = !state.checkboxes[action.payload];
    },

    // ---------- Switches ----------
    setSwitch: (
      state,
      action: PayloadAction<{ name: string; value: boolean }>
    ) => {
      state.switches[action.payload.name] = action.payload.value;
    },
    toggleSwitch: (state, action: PayloadAction<string>) => {
      state.switches[action.payload] = !state.switches[action.payload];
    },

    // ---------- Search ----------

    setSearchResults: (state, action: PayloadAction<any[]>) => {
    state.searchResults = action.payload;
  },


  // ---------- Row Selection/ actions  ----------


  selectRow: (state, action: PayloadAction<string>) => {
      if (!state.selectedRows.includes(action.payload)) {
        state.selectedRows.push(action.payload);
      }
    },
    deselectRow: (state, action: PayloadAction<string>) => {
      state.selectedRows = state.selectedRows.filter(id => id !== action.payload);
    },
    toggleRow: (state, action: PayloadAction<string>) => {
      if (state.selectedRows.includes(action.payload)) {
        state.selectedRows = state.selectedRows.filter(id => id !== action.payload);
      } else {
        state.selectedRows.push(action.payload);
      }
    },
    selectAllRows: (state, action: PayloadAction<string[]>) => {
      state.selectedRows = action.payload;
    },
    clearSelectedRows: (state) => {
      state.selectedRows = [];
    },


    // ------------------ Sidebar ------------------
    setSidebarCollapsed: (state, action: PayloadAction<boolean>) => {
      state.sidebarCollapsed = action.payload;
    },
    toggleSidebarCollapsed: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },




  },
});

export const {
  openModal,
  closeModal,
  showLoader,
  hideLoader,
  addToast,
  removeToast,
  setCheckbox,
  toggleCheckbox,
  setSwitch,
  toggleSwitch,
  selectRow,
  deselectRow,
  toggleRow,
  selectAllRows,
  clearSelectedRows,
  setSidebarCollapsed,
  toggleSidebarCollapsed,

} = uiSlice.actions;

export default uiSlice.reducer;
