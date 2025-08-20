import axios from "axios";
import { apiBaseUrl } from "@/config/api";
import {
  FORGOT_PASS_OTP_FAILURE,
  FORGOT_PASS_OTP_REQUEST,
  FORGOT_PASS_OTP_SECCESS,
  FORGOT_PASS_VERIFICATION_OTP_FAILURE,
  FORGOT_PASS_VERIFICATION_OTP_REQUEST,
  FORGOT_PASS_VERIFICATION_OTP_SECCESS,
  UPDATE_NAME_FAILURE,
  UPDATE_NAME_REQUEST,
  UPDATE_NAME_SUCCESS,
} from "./ActionType";
import { toast } from "react-toastify";

export const UpdateFullName =
  ({ jwt, fName, lName }) =>
  async (dispatch) => {
    dispatch({ type: UPDATE_NAME_REQUEST });

    try {
      const res = await axios.get(`${apiBaseUrl}/users/update-profile`, {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
        params: {
          fName,
          lName,
        },
      });
      dispatch({ type: UPDATE_NAME_SUCCESS, payload: res.data });
      console.log("UpdateFullName: ", res.data);
      return res.data;
    } catch (error) {
      console.log("UpdateFullName: ", error);
      dispatch({ type: UPDATE_NAME_FAILURE, error: error.message });
      return error;
    }
  };

export const sendForgotPasswordOtp =
  ({ email }) =>
  async (dispatch) => {
    dispatch({ type: FORGOT_PASS_OTP_REQUEST });

    console.log(email);
    try {
      const { data } = await axios.post(
        `${apiBaseUrl}/users/reset-password/send-otp?email=${email}`
      );
      console.log("database otp", data.session);
      dispatch({ type: FORGOT_PASS_OTP_SECCESS, payload: data.session });
    } catch (error) {
      dispatch({ type: FORGOT_PASS_OTP_FAILURE, payload: error.message });
      const error1 = error.response.data.message.toString();
      if (error1.includes("Too many failed attempts")) {
        toast.error(error1);
      }
      console.log(error || error.response);
    }
  };

export const resetPasswordVerification =
  ({ req, id }) =>
  async (dispatch) => {
    dispatch({ type: FORGOT_PASS_VERIFICATION_OTP_REQUEST });

    try {
      const { data } = await axios.patch(
        `${apiBaseUrl}/users/reset-password/verify-otp?id=${id}`,
        req
      );

      console.log("data1", data);
      console.log("data2", data.jwt != null);

      if (data.jwt != null) {
        localStorage.setItem("jwt", data.jwt);
        console.log("jwt update successfully");
        dispatch({
          type: FORGOT_PASS_VERIFICATION_OTP_SECCESS,
          payload: data.message,
        });
        toast.success("Password updated successfully.");
      }
    } catch (error) {
      console.log("here...");
      dispatch({
        type: FORGOT_PASS_VERIFICATION_OTP_FAILURE,
        payload: error.response.data.message || error,
      });
      toast.error(error.response.data.message || error);
      console.log(error.response.data.message || error);
    }
  };
