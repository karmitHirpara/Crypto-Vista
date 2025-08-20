import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getAssetDetails } from "@/redux/Asset/Action";
// import { getCurrentPrice } from "@/redux/Coin/Action";
import { payOrder } from "@/redux/Order/Action";
import { getUserWallet } from "@/redux/Wallet/Action";
import { DotIcon } from "@radix-ui/react-icons";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

const TreadingForm = () => {
  const [orderType, setOrderType] = useState("BUY");
  const [isAnimating, setIsAnimating] = useState(false);

  const dispatch = useDispatch();

  const { coin, wallet, asset } = useSelector((store) => store);

  console.log("asset", asset);

  const [amount, setAmount] = useState("amount");
  const [quantity, setQuantity] = useState("enter quantity");
  const jwt = localStorage.getItem("jwt");

  useEffect(() => {
    if (jwt) {
      dispatch(getUserWallet(jwt));
      dispatch(
        getAssetDetails({
          coinId: coin?.coinDetails.id,
          jwt,
        })
      );
    }
  }, [coin?.coinDetails.id, jwt]);

  const handleAmountChange = (e) => {
    const enteredAmount = Math.abs(parseFloat(e.target.value)) || 0;

    setAmount(enteredAmount);

    if (coin?.coinDetails?.current_price) {
      const calculatedQuantity = calculateByAmount(
        enteredAmount,
        coin?.coinDetails?.current_price
      );
      setQuantity(calculatedQuantity);
    }
  };

  const handleQuantityChange = (e) => {
    const enteredQuantity = Math.abs(parseFloat(e.target.value)) || 0;
    setQuantity(enteredQuantity);

    if (coin?.coinDetails?.current_price) {
      const calculatedAmount = calculateByQuantity(
        enteredQuantity,
        coin?.coinDetails?.current_price
      );
      setAmount(calculatedAmount);
    }
  };

  const calculateByAmount = (amount, price) => {
    return (amount / price).toFixed(4);
  };

  const calculateByQuantity = (quantity, price) => {
    return (quantity * price).toFixed(4);
  };

  const handleSwap = () => {
    setIsAnimating(true);
    if (orderType === "BUY") {
      dispatch(getAssetDetails({ coinId: coin?.coinDetails.id, jwt }));
    } else {
      dispatch(getUserWallet(jwt));
    }

    setTimeout(() => {
      setOrderType(orderType === "BUY" ? "SELL" : "BUY");
      setIsAnimating(false);
    }, 200);
  };

  const handleBuyCrypto = () => {
    if (amount <= 0 || quantity <= 0) {
      toast.info("Amount and Quantity must be greater than 0");
    } else if (orderType === "BUY" && amount > wallet?.wallet?.balance) {
      toast.error("Insufficient balance");
    } else if (
      orderType === "SELL" &&
      quantity > asset?.assetDetails?.quantity
    ) {
      toast.error("Insufficient quantity");
    } else {
      console.log("bal", wallet?.wallet?.balance);
      dispatch(
        payOrder({
          jwt: localStorage.getItem("jwt"),
          req: {
            coinId: coin?.coinDetails.id,
            quantity: quantity,
            orderType: orderType,
          },
          amount: amount,
        })
      ).then(() => {
        if (orderType === "SELL") {
          dispatch(getAssetDetails({ coinId: coin?.coinDetails.id, jwt }));
          setAmount("0");
          setQuantity("0");
        } else {
          dispatch(getUserWallet(jwt));
          setAmount("0");
          setQuantity("0");
        }
      });
    }
  };

  return (
    <div className="p-5 space-y-10">
      <div>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p>Amount: </p>
            <Input
              className="py-7 focus:outline-none"
              placeholder="Enter Amount"
              value={amount}
              onChange={handleAmountChange}
              type="number"
              name="amount"
            />
          </div>

          <div>
            <p>Quantity: </p>
            <Input
              className="py-7 focus:outline-none"
              placeholder="Enter Quantity"
              value={quantity}
              onChange={handleQuantityChange}
              type="number"
              name="quantity"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-6">
        <div className="flex gap-3">
          <Avatar className="transition-transform duration-300 transform hover:scale-110">
            <AvatarImage src={coin.coinDetails?.image} />
          </Avatar>
          <div className="flex flex-col">
            <div className="flex items-center ">
              <DotIcon className="text-gray-400 transition-colors duration-300 hover:text-gray-600" />
              <p className="text-sm font-semibold text-gray-400 transition-colors duration-300 cursor-default hover:text-gray-600">
                {coin?.coinDetails?.symbol.toUpperCase()}
              </p>
            </div>
            <p className="text-base font-medium text-gray-300 transition-colors duration-300 hover:text-gray-500">
              {coin?.coinDetails?.name}
            </p>
          </div>
        </div>

        <div className="flex-col items-end gap-7">
          <p>{orderType === "BUY" ? "Available Case" : "Available Quantity"}</p>
          <p>
            {orderType === "BUY"
              ? "$" + wallet?.wallet?.balance
              : asset?.assetDetails.quantity != null
              ? asset?.assetDetails?.quantity.toFixed(3)
              : "0"}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <Button
          onClick={handleBuyCrypto}
          className={`w-full py-6 transition-all duration-200 transform ${
            orderType === "SELL"
              ? "bg-red-400 text-white hover:bg-red-600 hover:scale-105 font-semibold"
              : "bg-green-400 text-blue-700 hover:bg-green-500 hover:scale-105 font-semibold"
          }`}
        >
          {orderType}
        </Button>

        <Button
          className="w-full py-6 text-white transition-colors duration-300 bg-gray-700 hover:bg-gray-600"
          onClick={handleSwap}
        >
          {orderType === "BUY" ? "Switch to Sell" : "Switch to Buy"}
        </Button>
      </div>
    </div>
  );
};

export default TreadingForm;
