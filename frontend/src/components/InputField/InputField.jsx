import styles from './InputField.module.css';

export const InputField = ({ 
  label, 
  type, 
  name, 
  placeholder, 
  error,
  ...props
}) => {
  return (
    <div className={styles.fieldGroup}>
      <label className={styles.label}>
        {label}
        {props.required && <span className={styles.required}>*</span>}
      </label>
      <input
        className={styles.input}
        type={type}
        name={name}
        placeholder={placeholder}
        {...props}
      />
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
};