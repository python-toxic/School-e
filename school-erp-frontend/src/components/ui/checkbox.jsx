import React from "react";

export function Checkbox({ checked, onCheckedChange, label, disabled }) {
  return (
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onCheckedChange?.(e.target.checked)}
        className="h-4 w-4 accent-blue-600 cursor-pointer disabled:cursor-not-allowed"
      />
      {label && (
        <span className="text-sm text-gray-700">{label}</span>
      )}
    </label>
  );
}
