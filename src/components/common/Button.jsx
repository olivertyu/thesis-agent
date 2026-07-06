import "../../styles/global.css";

function Button({
    children,
    onClick,
    className = "",
    disabled = false,
    type = "button"
}) {

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${disabled ? "disabled" : ""} ${className}`}
        >
            {children}
        </button>
    );
}

export default Button;