import axios from "axios";
import * as type from "./ActionType";
import { apiBaseUrl } from "@/config/api";
import { toast } from "react-toastify";
import { useEffect } from "react";

export const withdrawalRequest =
  ({ amount, jwt }) =>
  async (dispatch) => {
    dispatch({ type: type.WITHDRAWAL_REQUEST });

    try {
      const res = await axios.post(
        `${apiBaseUrl}/api/withdrawal/${amount}`,
        null,
        {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );
      console.log("withdrawalRequest", res.data);
      dispatch({ type: type.WITHDRAWAL_SUCCESS, payload: res.data });
      toast.success("withdrawal success");
    } catch (error) {
      console.log("withdrawalRequest", error.message);
      dispatch({ type: type.WITHDRAWAL_FAILURE, payload: error.message });
    }
  };

export const proceedWithdrawal =
  ({ id, jwt, accept }) =>
  async (dispatch) => {
    dispatch({ type: type.WITHDRAWAL_PROCEED_REQUEST });

    try {
      const res = await axios.patch(
        `${apiBaseUrl}/api/admin/withdrawal/${id}/procced/${accept}`,
        null,
        {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );
      console.log("proceedWithdrawal: ", res.data);
      dispatch({ type: type.WITHDRAWAL_PROCEED_SUCCESS, payload: res.data });
    } catch (error) {
      console.log("proceedWithdrawal: ", error.message);
      dispatch({
        type: type.WITHDRAWAL_PROCEED_REQUEST,
        payload: error.message,
      });
    }
  };

export const getWithdrawalHistory =
  ({ jwt }) =>
  async (dispatch) => {
    dispatch({ type: type.GET_WITHDRAWAL_REQUEST_REQUEST });

    try {
      const res = await axios.get(`${apiBaseUrl}/api/withdrawal`, {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });
      console.log("getWithdrawalHistory: ", res.data);
      dispatch({
        type: type.GET_WITHDRAWAL_REQUEST_SUCCESS,
        payload: res.data,
      });
    } catch (error) {
      console.log("getWithdrawalHistory: ", error);
      dispatch({
        type: type.GET_WITHDRAWAL_REQUEST_FAILURE,
        payload: error.message,
      });
    }
  };

export const getAllWithdrawalHistory = (jwt) => async (dispatch) => {
  dispatch({ type: type.GET_WITHDRAWAL_HISTORY_REQUEST });

  try {
    const res = await axios.get(`${apiBaseUrl}/api/admin/withdrawal`, {
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    });
    console.log("getAllWithdrawalHistory: ", res.data);
    dispatch({ type: type.GET_WITHDRAWAL_HISTORY_SUCCESS, payload: res.data });
  } catch (error) {
    console.log("getAllWithdrawalHistory: ", error.message);
    dispatch({
      type: type.GET_WITHDRAWAL_HISTORY_FAILURE,
      payload: error.message,
    });
  }
};

export const addPaymentDetails =
  ({ paymentDetailsReq, jwt }) =>
  async (dispatch) => {
    dispatch({ type: type.ADD_PAYMENT_DETAILS_REQUEST });

    try {
      const res = await axios.post(
        `${apiBaseUrl}/api/payment-details/post`,
        paymentDetailsReq,
        {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );
      console.log("addPaymentDetails success: ", res.data);
      dispatch({ type: type.ADD_PAYMENT_DETAILS_SUCCESS, payload: res.data });
      toast.success("Details submited...!");
      useEffect(dispatch(getPaymentDetails({ jwt: jwt })));
    } catch (error) {
      console.log("req: ", paymentDetailsReq);
      console.log("addPaymentDetails: ", error);
      dispatch({
        type: type.ADD_PAYMENT_DETAILS_FAILURE,
        payload: error.message,
      });
    }
  };

export const getPaymentDetails =
  ({ jwt }) =>
  async (dispatch) => {
    dispatch({ type: type.GET_PAYMENT_DETAILS_REQUEST });

    try {
      const res = await axios.get(`${apiBaseUrl}/api/payment-details/get`, {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });
      console.log("getPaymentDetails: ", res.data);
      dispatch({ type: type.GET_PAYMENT_DETAILS_SUCCESS, payload: res.data });
    } catch (error) {
      console.log("getPaymentDetails: ", error);
      dispatch({
        type: type.GET_PAYMENT_DETAILS_FAILURE,
        payload: error.message,
      });
    }
  };

export const deletePaymentDetails =
  ({ jwt }) =>
  async (dispatch) => {
    dispatch({ type: type.UPDATE_PAYMENT_DETAILS_REQUEST });
    console.log("jwt: ", jwt);
    try {
      const res = await axios.delete(
        `${apiBaseUrl}/api/payment-details/delete`,
        {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );
      console.log("deletePaymentDetails: ", res.data);

      dispatch({
        type: type.UPDATE_PAYMENT_DETAILS_SUCCESS,
        payload: res.data,
      });
    } catch (error) {
      console.log("deletePaymentDetails Error: ", error);

      dispatch({
        type: type.UPDATE_PAYMENT_DETAILS_FAILURE,
        payload: error.message,
      });
    }
  };
