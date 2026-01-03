import { useState } from "react";
import clsx from "clsx";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';
import { FaCalendarAlt } from "react-icons/fa";
import { Controller, useFormContext } from "react-hook-form";

export interface AgePickerProps {
  label?: string;
  name: string;
  helperText?: string;
  minAge?: number;
  className?: string;
}

export function AgePicker({ label, name, helperText, minAge = 18, className }: AgePickerProps) {
  const { control, setValue, watch } = useFormContext();
  const today = new Date();
  const currentYear = today.getFullYear();
  const maxYear = currentYear - minAge;
  const minYear = currentYear - 100;

  const [showCalendar, setShowCalendar] = useState(false);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const { value } = field;
        const error = fieldState.error?.message as string | undefined;

        const tempDate = value ? new Date(value) : new Date(maxYear, today.getMonth(), today.getDate());

        const handleConfirm = () => {
          setValue(name, tempDate, { shouldValidate: true });
          setShowCalendar(false);
        };

        const handleCancel = () => {
          setShowCalendar(false);
        };

        return (
          <div className={clsx("flex flex-col gap-1 relative", className)}>
            {label && <label className="text-sm font-medium text-gray-700">{label}</label>}

            <div className="relative">
              <input
                type="text"
                readOnly
                value={value ? new Date(value).toLocaleDateString() : tempDate.toLocaleDateString()}
                placeholder="DD/MM/YYYY"
                className={clsx(
                  "w-full rounded-md border px-3 py-2 text-sm pr-10 focus:outline-none focus:ring-2 border-gray-300 focus:ring-blue-300",
                  error ? "border-red-500 focus:ring-red-300" : ""
                )}
                onClick={() => setShowCalendar(!showCalendar)}
              />
              <FaCalendarAlt
                className="w-5 h-5 text-gray-500 absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                onClick={() => setShowCalendar(!showCalendar)}
              />
            </div>

            {error && <span className="text-xs text-red-600">{error}</span>}
            {helperText && !error && <span className="text-xs text-gray-500">{helperText}</span>}

            {showCalendar && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm transition-opacity animate-fade-in">
                <div className="bg-white rounded-md shadow-lg w-72 p-2 animate-scale-in">
                  {/* Header OK / Cancel */}
                  <div className="flex justify-between px-3 py-1 border-b bg-gray-50 text-sm">
                    <button className="text-blue-600 font-medium" onClick={handleCancel}>
                      Cancel
                    </button>
                    <button className="text-blue-600 font-medium" onClick={handleConfirm}>
                      OK
                    </button>
                  </div>

                  {/* Calendario */}
                  <div className="p-2 text-sm">
                    <Calendar
                      maxDate={new Date(maxYear, today.getMonth(), today.getDate())}
                      minDate={new Date(minYear, 0, 1)}
                      onClickDay={(date: Date) => setValue(name, date, { shouldValidate: true })}
                      value={value ? new Date(value) : tempDate}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      }}
    />
  );
}