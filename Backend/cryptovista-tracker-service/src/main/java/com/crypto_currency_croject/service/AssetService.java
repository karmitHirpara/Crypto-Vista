package com.crypto_currency_croject.service;


import com.crypto_currency_croject.model.Asset;
import com.crypto_currency_croject.model.Coin;
import com.crypto_currency_croject.model.User;

import java.util.List;

public interface AssetService {

    Asset CreateAsset(User user, Coin coin, double quantity);

    Asset getAssetById(Long assetId);

    Asset getAssetByUserIdAndAssetId(Long userId, Long assetId);

    Asset getAssetByUserIdAndCoinId(Long userId, String coinId);

    List<Asset> getUserAsset(Long userId);

    Asset updateAsset(Long assetId, double qunatity);

    void deleteAsset(Long assetId);

    Asset substractAsset(Long id, double quantity) throws Exception;
}
