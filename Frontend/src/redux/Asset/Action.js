import axios from "axios";
import * as types from "./ActionType";
import { apiBaseUrl } from "@/config/api";

export const getUserAsset =
  ({ assetId, jwt }) =>
  async (dispatch) => {
    dispatch({ type: types.GET_ASSET_REQUEST });

    try {
      const res = await axios.get(`${apiBaseUrl}/api/asset/${assetId}`, {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });
      dispatch({ type: types.GET_ASSET_SUCCESS, payload: res.data });
      console.log("getUserAsset", res.data);
    } catch (error) {
      console.log("getUserAsset", error);
      dispatch({ type: types.GET_ASSET_FAILURE, error: error.message });
    }
  };

  export const getAssetDetails =
  ({ coinId, jwt }) =>
  async (dispatch) => {
    dispatch({ type: types.GET_ASSET_DETAILS_REQUEST });

    try {
      const res = await axios.get(`${apiBaseUrl}/api/asset/coin/${coinId}/user`, {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });
      dispatch({ type: types.GET_ASSET_DETAILS_SUCCESS, payload: res.data });
      console.log("getAssetDetails", res.data);
    } catch (error) {
      console.log("getAssetDetails", error);
      dispatch({ type: types.GET_ASSET_DETAILS_FAILURE, error: error.message });
    }
  };



  export const getUserAssets =
  (jwt) =>
  async (dispatch) => {
    dispatch({ type: types.GET_USER_ASSETS_REQUEST });

    try {
      const res = await axios.get(`${apiBaseUrl}/api/asset`, {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });
      dispatch({ type: types.GET_USER_ASSETS_SUCCESS, payload: res.data });
      console.log("getUserAssets", res.data);
    } catch (error) {
      console.log("getUserAssets", error);
      dispatch({ type: types.GET_USER_ASSETS_FAILURE, error: error.message });
    }
  };