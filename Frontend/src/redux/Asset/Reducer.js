import * as types from './ActionType';

const initialState = {
  userAsset: null,
  assetDetails: null,
  userAssets: [],
  loading: false,
  error: null,
};

const assetReducer = (state = initialState, action) => {
  switch (action.type) {
    // Handle getUserAsset actions
    case types.GET_ASSET_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case types.GET_ASSET_SUCCESS:
      return {
        ...state,
        loading: false,
        userAsset: action.payload,
        error: null,
      };
    case types.GET_ASSET_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };

    // Handle getAssetDetails actions
    case types.GET_ASSET_DETAILS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case types.GET_ASSET_DETAILS_SUCCESS:
      return {
        ...state,
        loading: false,
        assetDetails: action.payload,
        error: null,
      };
    case types.GET_ASSET_DETAILS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };

    // Handle getUserAssets actions
    case types.GET_USER_ASSETS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case types.GET_USER_ASSETS_SUCCESS:
      return {
        ...state,
        loading: false,
        userAssets: action.payload,
        error: null,
      };
    case types.GET_USER_ASSETS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };

    default:
      return state;
  }
};

export default assetReducer;
