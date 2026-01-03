import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../lib/store/makeStore";
import { setSearchQuery, setSelectedFilter } from "../lib/store/features/tableSlice";

export const useTable = () => {
  const dispatch = useDispatch();
  const searchQuery = useSelector((state: RootState) => state.table.searchQuery);
  const selectedFilter = useSelector((state: RootState) => state.table.selectedFilter);

  const setSearch = (query: string) => dispatch(setSearchQuery(query));
  const setFilter = (filter: string) => dispatch(setSelectedFilter(filter));

  return {
    searchQuery,
    selectedFilter,
    setSearch,
    setFilter,
  };
};