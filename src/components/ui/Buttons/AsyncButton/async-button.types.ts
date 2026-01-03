import type { ReactNode } from "react";

export interface AsyncButtonProps {
  icon: ReactNode;
  idleText: string;
  loadingText?: string;
  successText?: string;
  onAction: () => Promise<void>;
  disabled?: boolean;
}