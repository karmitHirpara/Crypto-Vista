import axios from "axios";
import {
  GET_USER_FAILURE,
  GET_USER_REQUEST,
  GET_USER_SUCCESS,
  GMAIL_VERIFY_OTP_FAILURE,
  GMAIL_VERIFY_OTP_REQUEST,
  GMAIL_VERIFY_OTP_SUCCESS,
  LOGIN_FAILURE,
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGOUT,
  REGISTER_FAILURE,
  REGISTER_REQUEST,
  REGISTER_SUCCESS,
  SEND_VERIFIACATION_OTP_FAILURE,
  SEND_VERIFIACATION_OTP_REQUEST,
  SEND_VERIFIACATION_OTP_SUCCESS,
  VERIFY_OTP_FAILURE,
  VERIFY_OTP_REQUEST,
  VERIFY_OTP_SUCCESS,
} from "./ActionType";
import { toast } from "react-toastify";
import { apiBaseUrl } from "@/config/api";

export const register = (userData) => async (dispatch) => {
  dispatch({ type: REGISTER_REQUEST });
  console.log("userData", userData);
  try {
    const { data } = await axios.post(
      `${apiBaseUrl}/auth/signup`,
      userData.userData
    );

    if (data.jwt) {
      dispatch({ type: REGISTER_SUCCESS, payload: data });
      localStorage.setItem("jwt", data.jwt);
      toast.success("Signup success...");
      userData.navigate("/");
    }
  } catch (error) {
    toast.error(error.response.data.message || error.message);
    dispatch({ type: REGISTER_FAILURE, payload: error.message });
    console.log(error);
  }
};

// user: Object

// email: "csbsccs079@gmail.com"

// fname: "cs"

// id: 1

// lname: "student"

// twoFactorAuth: {sendTo: "EMAIL", enable: true}

// userRole: "CUSTOMER"

export const loginWihGoogle =
  ({ email }) =>
  async (dispatch) => {
    dispatch({ type: LOGIN_REQUEST });

    try {
      console.log("userData", apiBaseUrl);
      const { data } = await axios.post(
        `${apiBaseUrl}/auth/signin-via-google`,
        null,
        {
          params: {
            email,
          },
        }
      );
      console.log("jwt", data);
      if (data.jwt) {
        dispatch({ type: LOGIN_SUCCESS, payload: data });
        localStorage.setItem("jwt", data.jwt);
        toast.success("Signin success...");
        email.navigate("/");
      }
    } catch (error) {
      toast.error(error.response.data.message || error.message);
      dispatch({
        type: LOGIN_FAILURE,
        payload: error.response.data.message || error.message,
      });
      console.log(error);
    }
  };

export const login = (userData) => async (dispatch) => {
  dispatch({ type: LOGIN_REQUEST });
  try {
    console.log("userData", userData);
    const { data } = await axios.post(
      `${apiBaseUrl}/auth/signin`,
      userData.userData
    );
    console.log("log,", data);

    if (data.jwt) {
      dispatch({ type: LOGIN_SUCCESS, payload: data });
      localStorage.setItem("jwt", data.jwt);
      toast.success("Signin success...-!");
      userData.navigate("/");
    }
  } catch (error) {
    toast.error(error.response.data.message || error.message);
    dispatch({
      type: LOGIN_FAILURE,
      payload: error.response.data.message || error.message,
    });
    console.log(error);
  }
};

export const getUser = (jwt) => async (dispatch) => {
  dispatch({ type: GET_USER_REQUEST });

  if (!jwt || jwt == null) {
    dispatch({ type: GET_USER_FAILURE, payload: "JWT token is missing" });
    console.error("JWT token is missing");
    return;
  }

  try {
    const res = await axios.get(`${apiBaseUrl}/auth/get`, {
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    });

    const user = res.data;
    dispatch({ type: GET_USER_SUCCESS, payload: user });
  } catch (error) {
    dispatch({ type: GET_USER_FAILURE, payload: error.message });
    console.log(error);
  }
};

export const EamilOtp = () => async (dispatch) => {
  dispatch({ type: GMAIL_VERIFY_OTP_REQUEST });

  try {
    const res = await axios.get(`${apiBaseUrl}/auth/email/otp`);

    console.log("otp res", res);
    const { otp } = res.data;
    dispatch({ type: GMAIL_VERIFY_OTP_SUCCESS, payload: otp });
  } catch (error) {
    dispatch({ type: GMAIL_VERIFY_OTP_FAILURE, payload: error.message });
    console.log(error);
  }
};

export const sendOtp =
  ({ jwt }) =>
  async (dispatch) => {
    dispatch({ type: SEND_VERIFIACATION_OTP_REQUEST });

    if (!jwt || jwt == null) {
      dispatch({
        type: SEND_VERIFIACATION_OTP_FAILURE,
        payload: "JWT token is missing",
      });
      console.error("JWT token is missing");
      return;
    }

    try {
      const res = await axios.post(
        `${apiBaseUrl}/users/verification/send-otp`,
        {},
        {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );

      const otp = res.data;
      console.log("otp", otp);
      dispatch({ type: SEND_VERIFIACATION_OTP_SUCCESS, payload: otp });
    } catch (error) {
      dispatch({
        type: SEND_VERIFIACATION_OTP_FAILURE,
        payload: error.message,
      });
      console.log(error || error.response);
    }
  };

export const VerifyOtp =
  ({ jwt, otp }) =>
  async (dispatch) => {
    dispatch({ type: VERIFY_OTP_REQUEST });

    if (!jwt || jwt == null) {
      dispatch({ type: VERIFY_OTP_FAILURE, payload: "JWT token is missing" });
      console.error("JWT token is missing");
      return;
    }
    console.log("print");
    try {
      const res = await axios.patch(
        `${apiBaseUrl}/users/enable-2-factor/send-otp/${otp}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );

      const user = res.data;
      console.log("verify success", user);
      dispatch({ type: VERIFY_OTP_SUCCESS, payload: user });
    } catch (error) {
      dispatch({ type: VERIFY_OTP_REQUEST, payload: error.message });
      console.log(error || error.response);
    }
  };

export const gmailVerifyOtp =
  ({ email }) =>
  async (dispatch) => {
    dispatch({ type: GMAIL_VERIFY_OTP_REQUEST });

    if (email == null || !email) {
      dispatch({ type: GMAIL_VERIFY_OTP_FAILURE, payload: "email is missing" });
      console.error("email is missing");
      return;
    }
    console.log("print", email);
    try {
      const res = await axios.get(
        `${apiBaseUrl}/auth/email/otp?email=${email}`
      );

      const otp = res.data;
      console.log("database otp", otp);
      dispatch({ type: GMAIL_VERIFY_OTP_SUCCESS, payload: otp });
    } catch (error) {
      dispatch({ type: GMAIL_VERIFY_OTP_FAILURE, payload: error.message });
      console.log(error || error.response);
    }
  };

export const logOut = () => async (dispatch) => {
  dispatch({ type: LOGOUT });
  localStorage.clear();
  navigator("/signup");
};
