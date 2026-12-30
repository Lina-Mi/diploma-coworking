export const getZones = () =>
  fetch("http://localhost:5000/api/zones", {
    method: "GET",
  })
    .then((response) => {
      if (response.ok) return response;
      return Promise.reject("Ошибка при загрузке зон");
    })
    .then((response) => response.json());

export const getZone = (id) =>
  fetch(`http://localhost:5000/api/zones/${id}`, {
    method: "GET",
  })
    .then((response) => {
      if (response.ok) return response;
      return Promise.reject("Ошибка при загрузке зоны");
    })
    .then((response) => response.json());

export const addZone = (data) => {
  const token = localStorage.getItem("token");

  return fetch("http://localhost:5000/api/zones", {
    method: "POST",
    headers: {
      "Content-Type": "application/json;charset=utf-8",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  })
    .then((response) => {
      if (response.ok) {
        return response;
      }
      return Promise.reject("Ошибка при добавлении зоны");
    })
    .then((response) => response.json());
};

export const editZone = (id, data) => {
  const token = localStorage.getItem("token");

  return fetch(`http://localhost:5000/api/zones/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json;charset=utf-8",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  })
    .then((response) => {
      if (response.ok) {
        return response;
      }
      return Promise.reject("Ошибка при редактировании зоны");
    })
    .then((response) => response.json());
};

export const deleteZone = (id) => {
  const token = localStorage.getItem("token");

  return fetch(`http://localhost:5000/api/zones/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response) => {
      if (response.ok) return response;

      return Promise.reject("Ошибка при редактировании зоны");
    })
    .then((response) => response.json());
};
