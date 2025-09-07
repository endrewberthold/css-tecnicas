import styles from "./Button.module.css";

export default function Button({ children, variant = "solid", disabled = false, onClick, ariaLabel }) {
    const cls = `${styles.button} ${styles[variant]} ${disabled ? styles.disabled : ""}`;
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
