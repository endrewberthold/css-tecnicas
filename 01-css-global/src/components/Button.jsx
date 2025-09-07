export default function Button({ children, variant = "solid", disabled, onClick }) {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            aria-disabled={disabled}
            data-variant={variant}
        >
            {children}
        </button>
    );
}
