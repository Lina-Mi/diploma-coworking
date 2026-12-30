export const getBookings = () => {
  const token = localStorage.getItem("token");

  return fetch("http://localhost:5000/api/bookings", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response) => {
      if (response.ok) return response;
      return Promise.reject("Ошибка при загрузке броней");
    })
    .then((response) => response.json());
};

export const getMyBookings = () => {
  const token = localStorage.getItem("token");

  return fetch("http://localhost:5000/api/bookings/my", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response) => {
      if (response.ok) return response;
      return Promise.reject("Ошибка при загрузке броней");
    })
    .then((response) => response.json());
};

export const addBooking = ({ zoneId, date, startTime, endTime }) => {
  const token = localStorage.getItem("token");

  return fetch("http://localhost:5000/api/bookings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json;charset=utf-8",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ zoneId, date, startTime, endTime }),
  })
    .then((response) => {
      if (response.ok) return response;
      return Promise.reject("Ошибка при создании брони");
    })
    .then((response) => response.json());
};

export const editBookingStatus = (id, status) => {
  const token = localStorage.getItem("token");

  return fetch(`http://localhost:5000/api/bookings/${id}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json;charset=utf-8",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  })
    .then((response) => {
      if (response.ok) return response;
      return Promise.reject("Ошибка при изменении статуса");
    })
    .then((response) => response.json());
};

export const deleteBooking = (id) => {
  const token = localStorage.getItem("token");

  return fetch(`http://localhost:5000/api/bookings/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((response) => {
    if (response.ok) return response;
    return Promise.reject("Ошибка при удалении брони");
  });
};
