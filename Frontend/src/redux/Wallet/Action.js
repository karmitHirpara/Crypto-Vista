import { apiBaseUrl } from "@/config/api";
import * as types from "./ActionType";
import axios from "axios";
import { toast } from "react-toastify";

export const getUserWallet = (jwt) => async (dispatch) => {
  dispatch({ type: types.GET_USER_WALLET_REQUEST });
  try {
    const res = await axios.get(`${apiBaseUrl}/api/wallet`, {
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    });
    dispatch({
      type: types.GET_USER_WALLET_SUCCESS,
      payload: res.data,
    });
    console.log("getuserwallet:", res.data);
  } catch (error) {
    dispatch({ type: types.GET_USER_WALLET_FAILURE, error: error.message });
    console.log("getUserWallet faild: ", error);
  }
};

export const getWalletTransactions = (jwt) => async (dispatch) => {
  dispatch({ type: types.GET_WALLET_TRANSACTION_REQUEST });
  try {
    const response = await axios.get(`${apiBaseUrl}/api/transaction`, {
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    });
    dispatch({
      type: types.GET_WALLET_TRANSACTION_SUCCESS,
      payload: response.data,
    });
    console.log("get-wallet-transaction", response.data);
  } catch (error) {
    console.log("error", error);
    dispatch({
      type: types.GET_WALLET_TRANSACTION_FAILURE,
      error: error.message,
    });
  }
};

export const dipositeMoney =
  ({ jwt, orderId, paymentId, navigate }) =>
  async (dispatch) => {
    dispatch({ type: types.DIPOSITE_MONEY_REQUEST });
    try {
      const response = await axios.put(
        `${apiBaseUrl}/api/wallet/deposite`,
        null,
        {
          params: {
            orderId: orderId,
            paymentId: paymentId,
          },
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );
      dispatch({ type: types.DIPOSITE_MONEY_SUCCESS, payload: response.data });
      navigate("/wallet");
      console.log("diposite-Money: ", response.data);
    } catch (error) {
      console.log(error);
      dispatch({ type: types.DIPOSITE_MONEY_FAILURE, error: error.message });
    }
  };

export const paymentHandler =
  ({ jwt, amount, paymentMethod }) =>
  async (dispatch) => {
    dispatch({ type: types.DIPOSITE_MONEY_REQUEST });
    try {
      const response = await axios.post(
        `${apiBaseUrl}/api/payment/${paymentMethod}/amount/${amount}`,
        null,
        {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );
      window.location.href = response.data.payment_url;
      //   dispatch({ type: types.DIPOSITE_MONEY_SUCCESS, payload: response.data });

      console.log("paymentHandler: ", response.data);
    } catch (error) {
      console.log("error: ", error);
      dispatch({ type: types.DIPOSITE_MONEY_FAILURE, error: error.message });
    }
  };

export const transferMoney =
  ({ jwt, email, req }) =>
  async (dispatch) => {
    dispatch({ type: types.TRANSFER_MONEY_REQUEST });
    try {
      console.log("url: ", email);
      const response = await axios.put(
        `${apiBaseUrl}/api/wallet/transfer?email=${email}`,
        req,
        {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );

      dispatch({ type: types.TRANSFER_MONEY_SUCCESS, payload: response.data });
      toast.success("transfer money success");
      console.log("transferMoney: ", response.data);
    } catch (error) {
      const showError = error.response.data.message;
      if(showError==='User not exists'){
        toast.error(showError)
      }
      console.log("error: ", error);
      dispatch({ type: types.TRANSFER_MONEY_FAILURE, error: error.message });
    }
  };
