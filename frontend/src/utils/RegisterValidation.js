import * as yup from "yup";

export const registerSchema = yup.object().shape({
  login: yup.string().required("Логин обязателен для заполнения"),
  email: yup
    .string()
    .required("Почта обязательна для заполнения")
    .matches(/@/, "Электронная почта должна содержать символ @")
    .email("Почта не верна"),
  password: yup
    .string()
    .required("Пароль обязателен для заполнения")
    .min(5, "Пароль должен содержать не менее 5 символов.")
    .max(15, "Пароль должен содержать не более 15 символов."),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Пароли не совпадают")
    .required("Подтвердите пароль"),
});
