package com.crypto_currency_croject.controller;

import com.crypto_currency_croject.model.Asset;
import com.crypto_currency_croject.service.AssetService;
import com.crypto_currency_croject.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import static com.crypto_currency_croject.confing.JwtConstant.JWT_HEADER;

@RestController
@RequestMapping("/api/asset")
public class AssetController {

    @Autowired
    private AssetService assetService;

    @Autowired
    private UserService userService;

    //allowed for jwt==use or admin
    @GetMapping("/{assetId}")
    public ResponseEntity<?> getAssetById(@PathVariable("assetId") Long assetId){
        Asset asset = assetService.getAssetById(assetId);
        return new ResponseEntity<>(asset, HttpStatus.OK);
    }

    @GetMapping("/coin/{coinId}/user")
    public ResponseEntity<?> getAssetByUserIdAndCoinId(
            @RequestHeader(JWT_HEADER) String jwt,
            @PathVariable("coinId") String coinId) throws Exception{
        Long userId = userService.findUserByJwt(jwt).getId();
        Asset asset = assetService.getAssetByUserIdAndCoinId(userId, coinId);
        return new ResponseEntity<>(asset, HttpStatus.OK);
    }

    @GetMapping
    public ResponseEntity<?> getAssetsForUser(
            @RequestHeader(JWT_HEADER) String jwt) throws Exception{
        Long userId = userService.findUserByJwt(jwt).getId();
        List<Asset> assetList = assetService.getUserAsset(userId);
        return new ResponseEntity<>(assetList, HttpStatus.OK);
    }
}
