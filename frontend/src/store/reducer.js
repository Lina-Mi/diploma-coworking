const initialState = {
  id: null,
  login: null,
  email: null,
  role: null,
  token: null,
};

export const reducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case "SET_USER":
      return { ...state, ...payload };
    case "LOGOUT":
      return initialState;
    default:
      return state;
  }
};
