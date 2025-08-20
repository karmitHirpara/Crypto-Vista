import * as types from "./ActionType";

const initialState = {
  wallet: null,
  transactions: [],
  loading: false,
  error: null,
  transferStatus: null,
  depositStatus: null,
};

const walletReducer = (state = initialState, action) => {
  switch (action.type) {
    case types.GET_USER_WALLET_REQUEST:
    case types.GET_WALLET_TRANSACTION_REQUEST:
    case types.DIPOSITE_MONEY_REQUEST:
    case types.TRANSFER_MONEY_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case types.GET_USER_WALLET_SUCCESS:
      return {
        ...state,
        loading: false,
        wallet: action.payload,
        error: null,
      };

    case types.GET_WALLET_TRANSACTION_SUCCESS:
      return {
        ...state,
        loading: false,
        transactions: action.payload,
        error: null,
      };

    case types.DIPOSITE_MONEY_SUCCESS:
      return {
        ...state,
        loading: false,
        depositStatus: "success",
        wallet: action.payload,
        error: null,
      };

    case types.TRANSFER_MONEY_SUCCESS:
      return {
        ...state,
        loading: false,
        transferStatus: "success",
        wallet: action.payload,
        error: null,
      };

    case types.GET_USER_WALLET_FAILURE:
    case types.GET_WALLET_TRANSACTION_FAILURE:
    case types.DIPOSITE_MONEY_FAILURE:
    case types.TRANSFER_MONEY_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };

    default:
      return state;
  }
};

export default walletReducer;
