import {
  ADD_COIN_TO_WATCHLIST_FAILURE,
  ADD_COIN_TO_WATCHLIST_REQUEST,
  ADD_COIN_TO_WATCHLIST_SUCCESS,
  CHECK_COIN_SAVED_FAILURE,
  CHECK_COIN_SAVED_REQUEST,
  CHECK_COIN_SAVED_SUCCESS,
  GET_USER_WATCHLIST_FAILURE,
  GET_USER_WATCHLIST_REQUEST,
  GET_USER_WATCHLIST_SUCCESS,
} from "./ActionType";

const initialState = {
  loading: false,
  watchlist: [],
  error: null,
  isSaved: null,
};

const watchlistReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_USER_WATCHLIST_REQUEST:
    case ADD_COIN_TO_WATCHLIST_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case CHECK_COIN_SAVED_REQUEST:
      return {
        ...state,
        isSaved: null,
        loading: true,
        error: null,
      };
    case GET_USER_WATCHLIST_SUCCESS:
      return {
        ...state,
        loading: false,
        watchlist: action.payload,
        error: null,
      };

    case ADD_COIN_TO_WATCHLIST_SUCCESS:
      return {
        ...state,
        loading: false,
        watchlist: action.payload,
        error: null,
      };
    case CHECK_COIN_SAVED_SUCCESS:
      return {
        ...state,
        isSaved: action.payload,
        loading: false,
        error: null,
      };

    case GET_USER_WATCHLIST_FAILURE:
    case ADD_COIN_TO_WATCHLIST_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
      case CHECK_COIN_SAVED_FAILURE:
        return {
          ...state,
          isSaved: null,
          loading: false,
          error: action.payload,
        };
    default:
      return state;
  }
};

export default watchlistReducer;
