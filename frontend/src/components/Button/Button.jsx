import styles from "./Button.module.css";

export const Button = ({ disabled, children, onClick, type = "submit", className = '',...props }) => {
  return (
    <button
      type={type}
      className={`${styles.Button} ${className}`}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};
