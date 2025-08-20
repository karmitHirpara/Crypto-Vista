import axios from "axios";
import * as types from "./ActionType";
import { apiBaseUrl } from "@/config/api";
import { toast } from "react-toastify";

export const payOrder =
  ({ jwt, req, amount }) =>
  async (dispatch) => {
    dispatch({ type: types.PAY_ORDER_REQUEST });

    try {
      const res = await axios.post(`${apiBaseUrl}/api/orders/pay`, req, {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });
      console.log("payOrder: ", res.data);
      dispatch({ type: types.PAY_ORDER_REQUEST, payload: res.data, amount });
      let add = "sell";
      if (req.orderType === "BUY") {
        add = "buy;";
      }
      toast.success(`${add} successful`);
    } catch (error) {
      console.log("payOrder: ", error);
      dispatch({
        type: types.PAY_ORDER_REQUEST,
        payload: error.message,
      });
    }
  };

export const getAllOrdersForUser =
  ({ jwt, orderType, assetSymbol }) =>
  async (dispatch) => {
    dispatch({ type: types.GET_ORDER_ALL_REQUEST });

    try {
      const res = await axios.get(`${apiBaseUrl}/api/orders`, {
        params: {
          order_type: orderType,
          asset_symbol: assetSymbol,
        },
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });
      console.log("payOrder: ", res.data);
      dispatch({ type: types.GET_ORDER_ALL_SUCCESS, payload: res.data });
    } catch (error) {
      console.log("payOrder: ", error);
      dispatch({
        type: types.GET_ORDER_ALL_FAILURE,
        payload: error.message,
      });
    }
  };

// export const getOrderId = ({jwt, orderId}) => async (dispatch) => {
//     dispatch({ type: types.GET_ORDER_REQUEST });

//     try {
//       const res = await axios.get(`${apiBaseUrl}/api/orders/${orderId}`, {
//         headers: {
//           Authorization: `Bearer ${jwt}`,
//         },
//       });
//       console.log("payOrder: ", res.data);
//       dispatch({ type: types.GET_ORDER_REQUEST, payload: res.data });
//     } catch (error) {
//       console.log("payOrder: ", error);
//       dispatch({
//         type: types.GET_ORDER_REQUEST,
//         payload: error.message,
//       });
//     }
// };
