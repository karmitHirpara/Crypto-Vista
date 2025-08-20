import {
  REGISTER_REQUEST,
  REGISTER_SUCCESS,
  LOGIN_REQUEST,
  GET_USER_FAILURE,
  LOGIN_SUCCESS,
  GET_USER_REQUEST,
  LOGIN_FAILURE,
  GET_USER_SUCCESS,
  REGISTER_FAILURE,
  LOGOUT,
  SEND_VERIFIACATION_OTP_REQUEST,
  SEND_VERIFIACATION_OTP_SUCCESS,
  SEND_VERIFIACATION_OTP_FAILURE,
  VERIFY_OTP_REQUEST,
  VERIFY_OTP_SUCCESS,
  VERIFY_OTP_FAILURE,
  GMAIL_VERIFY_OTP_REQUEST,
  GMAIL_VERIFY_OTP_SUCCESS,
  GMAIL_VERIFY_OTP_FAILURE,
} from "./ActionType";

const initialState = {
  user: null,
  loading: null,
  jwt: null,
  otp: null,
  error: null,
  gmailOtp: null,
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case REGISTER_REQUEST:
    case LOGIN_REQUEST:
    case GET_USER_REQUEST:
    case GMAIL_VERIFY_OTP_REQUEST:
    case SEND_VERIFIACATION_OTP_REQUEST:
    case VERIFY_OTP_REQUEST:
      return { ...state, loading: true, error: null };

    case REGISTER_SUCCESS:
    case GMAIL_VERIFY_OTP_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        gmailOtp: action.payload,
      };
    case LOGIN_SUCCESS:
      return { ...state, loading: false, error: null, jwt: action.payload.jwt };

    case GET_USER_SUCCESS:
    case VERIFY_OTP_SUCCESS:
      return { ...state, user: action.payload, loading: false, error: null };

    case SEND_VERIFIACATION_OTP_SUCCESS:
      return { ...state, loading: false, otp: action.payload };

    case REGISTER_FAILURE:
    case GMAIL_VERIFY_OTP_FAILURE:
    case LOGIN_FAILURE:
    case GET_USER_FAILURE:
    case SEND_VERIFIACATION_OTP_FAILURE:
    case VERIFY_OTP_FAILURE:
      return { ...state, loading: false, error: action.payload };

    case LOGOUT:
      return initialState;

    default:
      return state;
  }
};

export default authReducer;
