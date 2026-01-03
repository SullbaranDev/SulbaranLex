import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store";
import {
  addCase,
  updateCase,
  deleteCases,
  type CaseEntity,
} from "@/store/casesSlice";

export const useCases = () => {
  const dispatch = useDispatch();

  const { data, loading, error } = useSelector(
    (state: RootState) => state.cases
  );

  const createCase = (payload: Omit<CaseEntity, "id" | "createdAt">) => {
    dispatch(
      addCase({
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        ...payload,
      })
    );
  };

  const editCase = (id: string, payload: Partial<CaseEntity>) => {
    dispatch(updateCase({ id, data: payload }));
  };

  const removeCases = (ids: string[]) => {
    dispatch(deleteCases(ids));
  };

  return {
    cases: data,
    loading,
    error,
    createCase,
    editCase,
    removeCases,
  };
};