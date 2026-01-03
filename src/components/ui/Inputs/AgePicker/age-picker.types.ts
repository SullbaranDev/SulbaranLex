import type { HTMLAttributes } from "react";
import type { Control } from "react-hook-form";

export interface AgePickerProps extends HTMLAttributes<HTMLDivElement> {
  label?: string;
  helperText?: string;
  error?: string;
  minAge?: number;
  onDateChange?: (date: Date) => void;
  control?: Control<any>;
  name?: string;
}