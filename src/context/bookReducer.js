export const initialState = {
  books: [],
  loading: false,
  error: null,
  empty: false,
};

export const bookReducer = (state, action) => {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null, empty: false };
    case "FETCH_SUCCESS":
      return { ...state, loading: false, books: action.payload };
    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };
    case "FETCH_EMPTY":
      return { ...state, loading: false, books: [], empty: true };
    default:
      return state;
  }
};
