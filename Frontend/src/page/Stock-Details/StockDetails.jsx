import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  BookmarkFilledIcon,
  BookmarkIcon,
  DotIcon,
} from "@radix-ui/react-icons";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import TreadingForm from "./TreadingForm";
import StockChart from "../Home/StockChart";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { fetchCoinDetails, getCurrentPrice } from "@/redux/Coin/Action";
import { addItemToWatchList, getUserWatchList } from "@/redux/WatchList/Action";
import { useState } from "react";
import { toast } from "react-toastify";

const StockDetails = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { coin, watchList } = useSelector((store) => store);
  const [filledIcon, setFilledIcon] = useState(watchList.isSaved);
  const jwt = localStorage.getItem("jwt");

  useEffect(() => {
    if (jwt) {
      dispatch(fetchCoinDetails({ coinId: id, jwt }));
      // dispatch(checkCoinIsSave({ coinId: id, jwt }));
      dispatch(getUserWatchList(jwt));
      // dispatch(getCurrentPrice({ symobol: id }));
    }
  }, [id, jwt,dispatch]);

  console.log('coin', coin);

  useEffect(() => {
    if (watchList.watchlist.coins?.some((item) => item.id === id)) {
      setFilledIcon(true);
    } else {
      setFilledIcon(false);
    }
  }, [watchList.watchlist, id]);


  
  const handleAddToWatchList = () => {
    if (jwt) {
      dispatch(addItemToWatchList({ jwt, coinId: coin.coinDetails?.id }))
        .then(() => {
          dispatch(getUserWatchList(jwt)); 
        })
        .catch((error) => console.error("Error adding to watchlist:", error));
    }
  };
 

  return (
    <div className="p-5 mt-5">
      <div className="flex justify-between items-center gap-7">
        <div className="flex gap-6 items-center">
          <Avatar className="transition-transform transform hover:scale-110 duration-300">
            <AvatarImage
              src={coin?.coinDetails?.image}
              alt={coin?.coinDetails?.name}
            />
          </Avatar>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <DotIcon className="text-gray-400 hover:text-gray-600" />
              <p className="text-sm font-semibold text-gray-400 hover:text-gray-600">
                {coin.coinDetails?.symbol?.toUpperCase()}
              </p>
            </div>
            <p className="text-base text-gray-300 font-medium hover:text-gray-500">
              {coin?.coinDetails?.name}
            </p>
          </div>
          <div className="flex items-end gap-7">
            <div>
              <p className="text-sm font-semibold text-gray-400 hover:text-gray-600">
                Price
              </p>
              <p className="text-xl font-bold text-white hover:scale-105">
                ${coin?.coinDetails?.current_price || "0"}
              </p>
            </div>
            <div>
              <p className="text-sm text-red-500 flex flex-col text-right">
                <span className="hover:translate-x-1">
                  {coin.coinDetails?.market_cap_change_24h}
                </span>
                <span className="hover:translate-x-1">
                  {coin.coinDetails?.market_cap_change_percentage_24h}%
                </span>
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Button
            onClick={handleAddToWatchList}
            className="p-2 rounded-sm hover:scale-110"
          >
            {filledIcon ? (
              <BookmarkFilledIcon className="w-6 h-6 text-yellow-600" />
            ) : (
              <BookmarkIcon className="w-6 h-6 text-gray-500" />
            )}
          </Button>
          <Dialog>
            <DialogTrigger>
              <Button size="lg">Trade</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>How much do you want to spend?</DialogTitle>
              </DialogHeader>
              <TreadingForm />
            </DialogContent>
          </Dialog>
        </div>
      </div>
      <div className="mt-20 w-full">
        <StockChart coinId={id} />
      </div>
    </div>
  );
};

export default StockDetails;
