package com.crypto_currency_croject.service;

import com.crypto_currency_croject.model.Asset;
import com.crypto_currency_croject.model.Coin;
import com.crypto_currency_croject.model.User;
import com.crypto_currency_croject.repo.AssetRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AssetServiceImpl implements AssetService {

    @Autowired
    private AssetRepo assetRepo;

    @Override
    public Asset CreateAsset(User user, Coin coin, double quantity) {
        Asset asset = new Asset();
        asset.setQuantity(quantity);
        asset.setCoin(coin);
        asset.setUser(user);
        asset.setBuyPrice(coin.getCurrentPrice());
        return assetRepo.save(asset);
    }

    @Override
    public Asset getAssetById(Long assetId) {
        return assetRepo.findById(assetId).orElseThrow(()->new RuntimeException("asset not foung"));
    }

    @Override
    public Asset getAssetByUserIdAndAssetId(Long userId, Long assetId) {
        return null;
    }

    @Override
    public Asset getAssetByUserIdAndCoinId(Long userId, String coinId) {
        return assetRepo.findByUserIdAndcoinId(userId, coinId);
    }

    @Override
    public List<Asset> getUserAsset(Long userId) {
        return assetRepo.findByUserId(userId);
    }

    @Override
    public Asset updateAsset(Long assetId, double qunatity) {
        Asset asset = getAssetById(assetId);
        asset.setQuantity(asset.getQuantity()+qunatity);
        return assetRepo.save(asset);
    }

    @Override
    public void deleteAsset(Long assetId) {
        assetRepo.delete(getAssetById(assetId));
    }

    @Override
    public Asset substractAsset(Long id, double quantity) throws Exception {
        Asset asset = getAssetById(id);
        if(asset.getQuantity()<quantity)
            throw new Exception("insufficient quantity");
        asset.setQuantity(asset.getQuantity() - quantity);
        return assetRepo.save(asset);
    }
}
