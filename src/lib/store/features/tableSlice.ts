import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface TableState {
  searchQuery: string;
  selectedFilter: string;
}

const initialState: TableState = {
  searchQuery: "",
  selectedFilter: "",
};

const tableSlice = createSlice({
  name: "table",
  initialState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setSelectedFilter(state, action: PayloadAction<string>) {
      state.selectedFilter = action.payload;
    },
    resetTable(state) {
      state.searchQuery = "";
      state.selectedFilter = "";
    },
  },
});

export const { setSearchQuery, setSelectedFilter, resetTable } = tableSlice.actions;

export default tableSlice.reducer;