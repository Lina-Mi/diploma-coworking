export const register = ({ login, email, password }) =>
  fetch("http://localhost:5000/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json;charset=utf-8",
    },
    body: JSON.stringify({ login, email, password }),
  })
    .then((response) => {
      if (response.ok) {
        return response;
      }
      return Promise.reject("Ошибка при регистрации");
    })
    .then((response) => response.json());

export const login = ({ email, password }) =>
  fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json;charset=utf-8",
    },
    body: JSON.stringify({ email, password }),
  })
    .then((response) => {
      if (response.ok) {
        return response;
      }
      return Promise.reject("Неверная почта или пароль");
    })
    .then((response) => response.json());
