import * as types from "./ActionType";

const initialState = {
  loading: false,
  error: null,
  user: null,
  otpSession: null,
};

const profileReducer = (state = initialState, action) => {
  switch (action.type) {
    case types.UPDATE_NAME_REQUEST:
    case types.FORGOT_PASS_OTP_REQUEST:
    case types.FORGOT_PASS_VERIFICATION_OTP_REQUEST:
      return { ...state, loading: true, error: null };

    case types.UPDATE_NAME_SUCCESS:
      return { ...state, loading: false, user: action.payload, error: null };

    case types.FORGOT_PASS_OTP_SECCESS:
      return {
        ...state,
        // loading: false,
        otpSession: action.payload,
        // error: null,
      };

    case types.FORGOT_PASS_VERIFICATION_OTP_SECCESS:
      return {
        ...state,
        loading: false,
        user: action.payload,
      };

    case types.UPDATE_NAME_FAILURE:
    case types.FORGOT_PASS_OTP_FAILURE:
    case types.FORGOT_PASS_VERIFICATION_OTP_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};

export default profileReducer;
