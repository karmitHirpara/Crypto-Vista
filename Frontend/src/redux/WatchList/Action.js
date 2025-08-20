import api, { apiBaseUrl } from "@/config/api";
import axios from "axios";
import {
    ADD_COIN_TO_WATCHLIST_FAILURE,
    ADD_COIN_TO_WATCHLIST_REQUEST,
  ADD_COIN_TO_WATCHLIST_SUCCESS,
  GET_USER_WATCHLIST_FAILURE,
  GET_USER_WATCHLIST_REQUEST,
  GET_USER_WATCHLIST_SUCCESS,
} from "./ActionType";

export const getUserWatchList = (jwt) => async (dispatch) => {
  dispatch({ type: GET_USER_WATCHLIST_REQUEST });

  try {
    const res = await axios.get(`${apiBaseUrl}/api/watchlist/user`, {
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    });
    console.log("getUserWatchList: ", res.data);
    dispatch({ type: GET_USER_WATCHLIST_SUCCESS, payload: res.data });
  } catch (error) {
    console.log("getUserWatchList: ", error);
    dispatch({
      type: GET_USER_WATCHLIST_FAILURE,
      payload: error.message,
    });
  }
};

export const addItemToWatchList = ({jwt, coinId}) => async (dispatch) => {
  dispatch({ type: ADD_COIN_TO_WATCHLIST_REQUEST });

  try {
    const res = await axios.patch(`${apiBaseUrl}/api/watchlist/add/Coin/${coinId}`, null,{
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    });
    console.log("addItemToWatchList: ", res.data);
    dispatch({ type: ADD_COIN_TO_WATCHLIST_SUCCESS, payload: res.data });
  } catch (error) {
    console.log("addItemToWatchList: ", error);
    dispatch({
      type: ADD_COIN_TO_WATCHLIST_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

// export const checkCoinIsSave =

//   ({ coinId, jwt }) =>
//   async (dispatch) => {
//     dispatch({ type:  CHECK_COIN_SAVED_REQUEST});
//     console.log("coinId", coinId);
//     try {
//       const {data}  = await axios.get(`${apiBaseUrl}/api/watchlist/issaved/${coinId}`,{
//         headers: {
//           Authorization: `Bearer ${jwt}`,
//         },
//       });
//       console.log("fetchCoinDetails:", data);
//       dispatch({ type: CHECK_COIN_SAVED_SUCCESS, payload: data });
//     } catch (error) {
//       dispatch({ type: CHECK_COIN_SAVED_FAILURE, payload: error.message });
//       console.log(error);
//     }
//   };

