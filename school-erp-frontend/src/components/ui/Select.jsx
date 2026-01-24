import React from "react";

export function Select({ value, onValueChange, children, className = "" }) {
  return (
    <select
      value={value}
      onChange={(e) => onValueChange(e.target.value)}
      className={`w-full rounded-xl border border-gray-300 p-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
    >
      <option value="">Select</option>
      {children}
    </select>
  );
}

export function SelectItem({ value, children }) {
  return <option value={value}>{children}</option>;
}
