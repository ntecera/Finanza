import React from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    options: { value: string; label: string }[];
}

export function Select({
    label,
    error,
    options,
    className = '',
    id,
    ...props
}: SelectProps) {
    const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
        <div className="space-y-1.5">
            {label && (
                <label
                    htmlFor={selectId}
                    className="block text-sm font-medium text-[var(--text-secondary)]"
                >
                    {label}
                </label>
            )}
            <select
                id={selectId}
                className={`
          w-full bg-[var(--bg-input)] border border-white/10
          rounded-xl px-4 py-2.5 text-sm text-white
          focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50
          transition-all duration-200 appearance-none
          ${error ? 'border-red-500/50 focus:ring-red-500/50' : ''}
          ${className}
        `}
                {...props}
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {error && (
                <p className="text-xs text-red-400 mt-1">{error}</p>
            )}
        </div>
    );
}
