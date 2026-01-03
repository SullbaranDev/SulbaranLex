import { useCallback, useReducer } from "react";

interface PaginationState {
  page: number;
  pageSize: number;
}

type Action =
  | { type: "SET_PAGE"; page: number }
  | { type: "SET_PAGE_SIZE"; pageSize: number }
  | { type: "NEXT" }
  | { type: "PREV" }
  | { type: "RESET" };

export interface UsePaginationOptions {
  total: number;
  page?: number; // controlled
  pageSize?: number;
  initialPage?: number; // uncontrolled
  initialPageSize?: number;
  onChange?: (page: number, pageSize: number) => void;
}

const reducer = (
  state: PaginationState,
  action: Action,
  totalPages: number
): PaginationState => {
  switch (action.type) {
    case "SET_PAGE":
      return { ...state, page: Math.min(Math.max(1, action.page), totalPages) };
    case "SET_PAGE_SIZE":
      return { page: 1, pageSize: action.pageSize };
    case "NEXT":
      return { ...state, page: Math.min(state.page + 1, totalPages) };
    case "PREV":
      return { ...state, page: Math.max(state.page - 1, 1) };
    case "RESET":
      return { page: 1, pageSize: state.pageSize };
    default:
      return state;
  }
};

export const usePagination = ({
  total,
  page,
  pageSize,
  initialPage = 1,
  initialPageSize = 10,
  onChange,
}: UsePaginationOptions) => {
  const totalPages = Math.max(1, Math.ceil(total / (pageSize ?? initialPageSize)));

  const [state, dispatch] = useReducer(
    (s: PaginationState, a: Action) => reducer(s, a, totalPages),
    { page: page ?? initialPage, pageSize: pageSize ?? initialPageSize }
  );

  const isControlled = page !== undefined;
  const currentPage = isControlled ? page : state.page;
  const currentPageSize = pageSize ?? state.pageSize;

  const notify = useCallback(
    (p: number, ps = currentPageSize) => {
      onChange?.(p, ps);
    },
    [onChange, currentPageSize]
  );

  const setPage = (p: number) => {
    if (!isControlled) dispatch({ type: "SET_PAGE", page: p });
    notify(p);
  };

  const setPageSize = (ps: number) => {
    if (!isControlled) dispatch({ type: "SET_PAGE_SIZE", pageSize: ps });
    notify(1, ps);
  };

  const next = () => setPage(currentPage + 1);
  const prev = () => setPage(currentPage - 1);
  const reset = () => {
    if (!isControlled) dispatch({ type: "RESET" });
    notify(1);
  };

  return {
    page: currentPage,
    pageSize: currentPageSize,
    totalPages,
    setPage,
    setPageSize,
    next,
    prev,
    reset,
  };
};