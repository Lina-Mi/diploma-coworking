import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate} from 'react-router-dom';
import { yupResolver } from '@hookform/resolvers/yup';
import { registerSchema } from '../../utils';
import { register as registerUser } from '../../api/authApi';
import { store } from '../../store/store';
import { Button, FormContainer, InputField } from '../../components';
import styles from './Register.module.css';

export const Register = () => {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isDirty },
  } = useForm({
    defaultValues: {
      login: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    resolver: yupResolver(registerSchema),
    mode: 'onChange',
  });

  const loginError = errors.login?.message;
  const emailError = errors.email?.message;
  const passwordError = errors.password?.message;
  const confirmError = errors.confirmPassword?.message;

  const sendFormData = async (formData) => {
    try {
      setServerError('');
      const data = await registerUser({
        login: formData.login,
        email: formData.email,
        password: formData.password,
      });
      store.dispatch({ type: 'SET_USER', payload: { ...data.user, token: data.token } });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/profile');
    } catch (error) {
      setServerError(error || 'Ошибка при регистрации');
    }
  };

  return (
    <div className={styles.page}>
      <FormContainer>
        <form onSubmit={handleSubmit(sendFormData)}>
          <InputField
            label="Логин"
            type="text"
            required
            {...register('login')}
          />
          {loginError && <span className={styles.error}>{loginError}</span>}

          <InputField
            label="Почта"
            type="email"
            required
            {...register('email')}
          />
          { emailError && <span className={styles.error}>{emailError}</span>}

          <InputField
            label="Пароль"
            type="password"
            required
            {...register('password')}
          />
          { passwordError && <span className={styles.error}>{passwordError}</span>}

          <InputField
            label="Подтвердить"
            type="password"
            required
            {...register('confirmPassword')}
          />
          {confirmError && <span className={styles.error}>{confirmError}</span>}

          {serverError && <span className={styles.error}>{serverError}</span>}

          <Button className={styles.submitButton} disabled={!isDirty || !isValid}>
            Создать аккаунт
          </Button>
        </form>
      </FormContainer>
    </div>
  );
};


