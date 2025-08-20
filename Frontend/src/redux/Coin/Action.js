import axios from "axios";
import {
  FETCH_COIN_BY_ID_FAILURE,
  FETCH_COIN_BY_ID_REQUEST,
  FETCH_COIN_BY_ID_SUCCESS,
  FETCH_COIN_DETAILS_FAILURE,
  FETCH_COIN_DETAILS_REQUEST,
  FETCH_COIN_DETAILS_SUCCESS,
  FETCH_COIN_LIST_FAILURE,
  FETCH_COIN_LIST_REQUEST,
  FETCH_COIN_LIST_SUCCESS,
  FETCH_MARKET_CHART_FAILURE,
  FETCH_MARKET_CHART_REQUEST,
  FETCH_MARKET_CHART_SUCCESS,
  FETCH_TOP_50_COINS_FAILURE,
  FETCH_TOP_50_COINS_REQUEST,
  FETCH_TOP_50_COINS_SUCCESS,
  GET_CURRENT_PRICE_FAILURE,
  GET_CURRENT_PRICE_REQUEST,
  GET_CURRENT_PRICE_SUCCESS,
  SEARCH_COIN_FAILURE,
  SEARCH_COIN_REQUEST,
  SEARCH_COIN_SUCCESS,
  TRENDING_COIN_FAILURE,
  TRENDING_COIN_REQUEST,
  TRENDING_COIN_SUCCESS,
} from "./ActionType";
import api, { apiBaseUrl } from "@/config/api";
import { decryptData, encryptData } from "./SecureCacheData";

export const getCoinList = (page) => async (dispatch) => {
  dispatch({ type: FETCH_COIN_LIST_REQUEST });

  try {
    const key = `CoinList`;
    const storedItem = cacheLoacalStorage.getItem(key);

    if (storedItem) {
      console.log("Returning cached list data.");
      dispatch({
        type: FETCH_COIN_LIST_SUCCESS,
        payload: storedItem,
      });
      return;
    }

    if (page == null || page <= 0) {
      page = 1;
    }

    const { data } = await axios.get(`${apiBaseUrl}/coins?page=${page}`);
    dispatch({ type: FETCH_COIN_LIST_SUCCESS, payload: data });

    cacheLoacalStorage.setItem({ key, value: data, ttl: 30000 });
  } catch (error) {
    dispatch({ type: FETCH_COIN_LIST_FAILURE, payload: error.message });
    console.error("API Error:", error.message);
  }
};

export const fetchCoinById = (coinId) => async (dispatch) => {
  dispatch({ type: FETCH_COIN_BY_ID_REQUEST });

  try {
    const key = `CoinById-${coinId}`;
    const storeData = localStorage.getItem(key);

    if (storeData) {
      dispatch({
        type: FETCH_COIN_BY_ID_SUCCESS,
        payload: JSON.parse(storeData),
      });
    } else {
      const { data } = await axios.get(`${apiBaseUrl}/coins/${coinId}`);

      dispatch({ type: FETCH_COIN_BY_ID_SUCCESS, payload: data });
      localStorage.setItem(key, JSON.stringify(data));
    }
  } catch (error) {
    dispatch({ type: FETCH_COIN_BY_ID_FAILURE, payload: error.message });
    console.log(error);
  }
};

export const getTop50CoinList = () => async (dispatch) => {
  dispatch({ type: FETCH_TOP_50_COINS_REQUEST });
  try {
    const { data } = await axios.get(`${apiBaseUrl}/coins/top50`);
    dispatch({ type: FETCH_TOP_50_COINS_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: FETCH_TOP_50_COINS_FAILURE, payload: error.message });
    console.log(error);
  }
};

export const getTrendingCoins = () => async (dispatch) => {
  dispatch({ type: TRENDING_COIN_REQUEST });
  try {
    const { data } = await axios.get(`${apiBaseUrl}/coins/trending`);

    dispatch({ type: TRENDING_COIN_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: TRENDING_COIN_FAILURE, payload: error.message });
    console.log("Error fetching trending coins:", error);
  }
};

export const fetchMarketChart =
  ({ coinId, days, jwt }) =>
  async (dispatch) => {
    dispatch({ type: FETCH_MARKET_CHART_REQUEST });
    try {
      const key = `chart-${coinId}-${days}`;

      const storeData = cacheLoacalStorage.getItem(key);

      console.log("chart storeData:", storeData);
      if (storeData) {
        console.log('chart: ', storeData);
        dispatch({
          type: FETCH_MARKET_CHART_SUCCESS,
          payload: storeData,
        });
        return;
      }
      console.log("Fetching data from API.");
      const { data } = await api.get(`/coins/${coinId}/chart?days=${days}`, {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });
      cacheLoacalStorage.setItem({ key, value: data, ttl: 60000 });

      dispatch({ type: FETCH_MARKET_CHART_SUCCESS, payload: data });
    } catch (error) {
      dispatch({ type: FETCH_MARKET_CHART_FAILURE, payload: error.message });
      console.error("Error fetching market chart:", error);
    }
  };

export const fetchCoinDetails =
  ({ coinId, jwt }) =>
  async (dispatch) => {
    dispatch({ type: FETCH_COIN_DETAILS_REQUEST });

    const storeList = cacheLoacalStorage.getItem("CoinList");
    console.log("here...", storeList);
    if (storeList) {
      const cachedCoin = storeList.find((item) => item.id === coinId);
      if (cachedCoin) {
        console.log("returning cache coin data");
        dispatch({
          type: FETCH_COIN_DETAILS_SUCCESS,
          payload: cachedCoin,
        });
        return;
      }
    }

    try {
      const { data } = await axios.get(
        `${apiBaseUrl}/coins/details/${coinId}`,
        {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      );
      console.log("sucess fetchCoinDetails:", data);
      dispatch({ type: FETCH_COIN_DETAILS_SUCCESS, payload: data });
    } catch (error) {
      dispatch({ type: FETCH_COIN_DETAILS_FAILURE, payload: error.message });
      console.error("Error in fetchCoinDetails:", error);
    }
  };

export const searchCoin = (keyword) => async (dispatch) => {
  dispatch({ type: SEARCH_COIN_REQUEST });

  try {
    const { data } = await axios.get(`${apiBaseUrl}/coins/search?q=${keyword}`);

    dispatch({ type: SEARCH_COIN_SUCCESS, payload: data });
    console.log("searchCoin:", data);
  } catch (error) {
    dispatch({ type: SEARCH_COIN_FAILURE, payload: error.message });
    console.log(error);
  }
};

export const getCurrentPrice =
  ({ symbol }) =>
  async (dispatch) => {
    dispatch({ type: GET_CURRENT_PRICE_REQUEST });

    try {
      const { data } = await axios.get(
        `${apiBaseUrl}/coins/${symbol}/getPrice`
      );

      dispatch({ type: GET_CURRENT_PRICE_SUCCESS, payload: data });
      console.log("getCurrentPrice:", data);
    } catch (error) {
      dispatch({ type: GET_CURRENT_PRICE_FAILURE, payload: error.message });
      console.log(error);
    }
  };


export const cacheLoacalStorage = {
  setItem: ({ key, value, ttl }) => {
    const now = Date.now();
    const item = {
      value: value,
      expiry: now + ttl,
    };

    const encryptedItem = encryptData(JSON.stringify(item));
    if (encryptedItem) {
      localStorage.setItem(key, encryptedItem);
    }
  },

  getItem: (key) => {
    const encryptedItemStr = localStorage.getItem(key);
    if (!encryptedItemStr) return null;

    const decryptedItemStr = decryptData(encryptedItemStr);
    if (!decryptedItemStr) return null;

    try {
      const item = JSON.parse(decryptedItemStr);
      const now = Date.now();

      if (item.expiry && now > item.expiry) {
        localStorage.removeItem(key);
        return null;
      }

      return item.value;
    } catch (parseError) {
      console.error("Parsing error:", parseError);
      localStorage.removeItem(key);
      return null;
    }
  },
};