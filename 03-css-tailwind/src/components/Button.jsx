export default function Button({ children, variant = "solid", disabled = false, onClick, ariaLabel }) {
    const base = "rounded-[8px] font-semibold transition-transform duration-200 focus:outline-none";
    const sizes = "px-5 py-3";
    const variants = {
        solid: `bg-[var(--primary)] text-[var(--text-button)] border-none ${sizes} ${base}`,
        outline: `bg-transparent text-[var(--primary)] border-2 border-[var(--primary)] ${sizes} ${base}`,
        ghost: `bg-transparent text-[var(--primary)] ${sizes} ${base}`,
    };

    const cls = `${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:-translate-y-0.5'}`;

    return (
        <button
            className={cls}
            onClick={onClick}
            disabled={disabled}
            aria-disabled={disabled}
            aria-label={ariaLabel}
            type="button"
        >
            {children}
        </button>
    );
}
