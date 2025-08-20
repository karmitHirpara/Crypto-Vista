import * as type from "./ActionType";

const initialState = {
  withdrawal: {
    loading: false,
    success: false,
    error: null,
    history: [],
    allHistory: [],
  },
  paymentDetails: {
    loading: false,
    success: false,
    error: null,
    details: null,
  },
};

const withdrawalReducer = (state = initialState, action) => {
  switch (action.type) {
    // Withdrawal Request
    case type.WITHDRAWAL_REQUEST:
      return {
        ...state,
        withdrawal: {
          ...state.withdrawal,
          loading: true,
          success: false,
          error: null,
        },
      };
    case type.WITHDRAWAL_SUCCESS:
      return {
        ...state,
        withdrawal: {
          ...state.withdrawal,
          loading: false,
          success: true,
          error: null,
        },
      };
    case type.WITHDRAWAL_FAILURE:
      return {
        ...state,
        withdrawal: {
          ...state.withdrawal,
          loading: false,
          success: false,
          error: action.payload,
        },
      };

    // Proceed Withdrawal
    case type.WITHDRAWAL_PROCEED_REQUEST:
      return {
        ...state,
        withdrawal: {
          ...state.withdrawal,
          loading: true,
          error: null,
        },
      };
    case type.WITHDRAWAL_PROCEED_SUCCESS:
      return {
        ...state,
        withdrawal: {
          ...state.withdrawal,
          loading: false,
          success: true,
          error: null,
        },
      };
    case type.WITHDRAWAL_PROCEED_FAILURE:
      return {
        ...state,
        withdrawal: {
          ...state.withdrawal,
          loading: false,
          success: false,
          error: action.payload,
        },
      };

    // Get Withdrawal History
    case type.GET_WITHDRAWAL_REQUEST_REQUEST:
      return {
        ...state,
        withdrawal: {
          ...state.withdrawal,
          loading: true,
          error: null,
        },
      };
    case type.GET_WITHDRAWAL_REQUEST_SUCCESS:
      return {
        ...state,
        withdrawal: {
          ...state.withdrawal,
          loading: false,
          history: action.payload,
        },
      };
    case type.GET_WITHDRAWAL_REQUEST_FAILURE:
      return {
        ...state,
        withdrawal: {
          ...state.withdrawal,
          loading: false,
          error: action.payload,
        },
      };

    // Get All Withdrawal History
    case type.GET_WITHDRAWAL_HISTORY_REQUEST:
      return {
        ...state,
        withdrawal: {
          ...state.withdrawal,
          loading: true,
          error: null,
        },
      };
    case type.GET_WITHDRAWAL_HISTORY_SUCCESS:
      return {
        ...state,
        withdrawal: {
          ...state.withdrawal,
          loading: false,
          allHistory: action.payload,
        },
      };
    case type.GET_WITHDRAWAL_HISTORY_FAILURE:
      return {
        ...state,
        withdrawal: {
          ...state.withdrawal,
          loading: false,
          error: action.payload,
        },
      };

    // Add Payment Details
    case type.ADD_PAYMENT_DETAILS_REQUEST:
      return {
        ...state,
        paymentDetails: {
          ...state.paymentDetails,
          loading: true,
          error: null,
        },
      };
    case type.ADD_PAYMENT_DETAILS_SUCCESS:
      return {
        ...state,
        paymentDetails: {
          ...state.paymentDetails,
          loading: false,
          success: true,
          error: null,
        },
      };
    case type.ADD_PAYMENT_DETAILS_FAILURE:
      return {
        ...state,
        paymentDetails: {
          ...state.paymentDetails,
          loading: false,
          success: false,
          error: action.payload,
        },
      };

    // Get Payment Details
    case type.GET_PAYMENT_DETAILS_REQUEST:
      return {
        ...state,
        paymentDetails: {
          ...state.paymentDetails,
          loading: true,
          error: null,
        },
      };
    case type.GET_PAYMENT_DETAILS_SUCCESS:
      return {
        ...state,
        paymentDetails: {
          ...state.paymentDetails,
          loading: false,
          details: action.payload,
        },
      };
    case type.GET_PAYMENT_DETAILS_FAILURE:
      return {
        ...state,
        paymentDetails: {
          ...state.paymentDetails,
          loading: false,
          error: action.payload,
        },
      };

    // Delete Payment Details
    case type.UPDATE_PAYMENT_DETAILS_REQUEST:
      return {
        ...state,
        paymentDetails: {
          ...state.paymentDetails,
          loading: true,
          error: null,
        },
      };
    case type.UPDATE_PAYMENT_DETAILS_SUCCESS:
      return {
        ...state,
        paymentDetails: {
          ...state.paymentDetails,
          loading: false,
          success: true,
          details: null, // Reset payment details after deletion
        },
      };
    case type.UPDATE_PAYMENT_DETAILS_FAILURE:
      return {
        ...state,
        paymentDetails: {
          ...state.paymentDetails,
          loading: false,
          success: false,
          error: action.payload,
        },
      };

    default:
      return state;
  }
};

export default withdrawalReducer;
