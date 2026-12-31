import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { yupResolver } from '@hookform/resolvers/yup';
import { loginSchema } from '../../utils';
import { login } from '../../api/authApi';
import { store } from '../../store/store';
import { Loader, Button, FormContainer, InputField } from '../../components';
import styles from './Login.module.css';

export const Login = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isDirty, isSubmitted },
  } = useForm({
    defaultValues: { email: '', password: '' },
    resolver: yupResolver(loginSchema),
    mode: 'onChange',
  });

  const emailError = errors.email?.message;
  const passwordError = errors.password?.message;

  const sendFormData = async (formData) => {
    try {
       setIsLoading(true);
      setServerError('');
      const data = await login({ email: formData.email, password: formData.password });
      store.dispatch({ type: 'SET_USER', payload: { ...data.user, token: data.token } });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/profile');
    } catch (error) {
      setServerError(error || 'Неверная почта или пароль');
    } finally {
    setIsLoading(false);
  }
};

if (isLoading) return <Loader />;

  return (
    <div className={styles.page}>
      <FormContainer>
        <form onSubmit={handleSubmit(sendFormData)}>
          <InputField
            label="Почта"
            type="email"
            required
            {...register('email')}
          />
          {isSubmitted && emailError && <span className={styles.error}>{emailError}</span>}

          <InputField
            label="Пароль"
            type="password"
            required
            {...register('password')}
          />
          {isSubmitted && passwordError && <span className={styles.error}>{passwordError}</span>}

          {isSubmitted && serverError && <span className={styles.error}>{serverError}</span>}
          <Button className={styles.submitButton} disabled={!isDirty || !isValid}>
            Войти
          </Button>
          <Link to="/register" className={styles.link}>
            Создать аккаунт
          </Link>
        </form>
      </FormContainer>
    </div>
  );
};