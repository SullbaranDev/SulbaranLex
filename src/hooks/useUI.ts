import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/src/lib/store/makeStore";
import {
  openModal,
  closeModal,
  showLoader,
  hideLoader,
  addToast,
  removeToast,
  setCheckbox,
  toggleCheckbox,
  type Toast,
  setSwitch,
  toggleSwitch,
  toggleRow,
  selectAllRows,
  clearSelectedRows,
  setSidebarCollapsed,
  toggleSidebarCollapsed,
  
} from "@/src/lib/store/features/uiSlice";

export const useUI = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { modals, loader, toasts, checkboxes, switches, selectedRows, sidebarCollapsed, } = useSelector(
    (state: RootState) => state.ui
  );

  return {
    // Modals
    modals,
    openModal: (name: string) => dispatch(openModal(name)),
    closeModal: (name: string) => dispatch(closeModal(name)),

    // Loader
    loader,
    showLoader: () => dispatch(showLoader()),
    hideLoader: () => dispatch(hideLoader()),

    // Toasts
    toasts,
    addToast: (toast: Toast) => dispatch(addToast(toast)),
    removeToast: (id: string) => dispatch(removeToast(id)),

    // Checkboxes
    checkboxes,
    setCheckbox: (payload: { name: string; value: boolean }) => dispatch(setCheckbox(payload)),
    toggleCheckbox: (name: string) => dispatch(toggleCheckbox(name)),
    switches,
    setSwitch: (payload: { name: string; value: boolean }) => dispatch(setSwitch(payload)),
    toggleSwitch: (name: string) => dispatch(toggleSwitch(name)),
    // row selection selectedRows,
    selectedRows,
    toggleRow: (id: string) => dispatch(toggleRow(id)),
    selectAllRows: (ids: string[]) => dispatch(selectAllRows(ids)),
    clearSelectedRows: () => dispatch(clearSelectedRows()),
    

     // Sidebar
    sidebarCollapsed,                    // <-- estado
    setSidebarCollapsed: (value: boolean) => dispatch(setSidebarCollapsed(value)),
    toggleSidebarCollapsed: () => dispatch(toggleSidebarCollapsed()),
    


  };
};