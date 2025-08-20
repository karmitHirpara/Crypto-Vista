import * as types from "./ActionType";

const initialState = {
  orders: [],
  loading: false,
  error: null,
  paymentResponse: null,
};

const orderReducer = (state = initialState, action) => {
  switch (action.type) {
    // Handle payOrder actions
    case types.PAY_ORDER_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case types.PAY_ORDER_SUCCESS:
      return {
        ...state,
        loading: false,
        paymentResponse: action.payload,
        error: null,
      };
    case types.PAY_ORDER_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    // Handle getAllOrdersForUser actions
    case types.GET_ORDER_ALL_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case types.GET_ORDER_ALL_SUCCESS:
      return {
        ...state,
        loading: false,
        orders: action.payload,
        error: null,
      };
    case types.GET_ORDER_ALL_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
};

export default orderReducer;
