import { Button } from "@/components/ui/button";
import React, { useEffect } from "react";
import AssetTable from "./AssetTable";
import StockChart from "./StockChart";
import { DotIcon } from "lucide-react";
import { AvatarImage, Avatar } from "@/components/ui/avatar";
import { useDispatch, useSelector } from "react-redux";
import { getCoinList, getTop50CoinList, getTrendingCoins } from "@/redux/Coin/Action";
import ChatBot from "./ChatBot";

const Home = () => {
  const [category, setCategory] = React.useState("all");
  const { coin } = useSelector((store) => store);

  console.log(coin);

  const dispatch = useDispatch();

  const handleCategory = (value) => {
    setCategory(value);
  };

  useEffect(() => {

    //by default set page=1;
    dispatch(getCoinList(1));
    // dispatch(getTop50CoinList());
    // dispatch(getTrendingCoins());
  }, []);

  useEffect(() => {
    console.log('cat detais', category);
    if (category === "top50") {
      dispatch(getTop50CoinList());
    }
     else if (category === "topGainers") {
      dispatch(getTrendingCoins());
    }
  }, [category]);

  return (
    <div className="min-h-screen text-white">
      <div className="container mx-auto px-4 py-1">
        <div className="lg:flex lg:space-x-8 ">
          <div className="w-auto lg:w-2/3 lg:border-r border-gray-800 ">
            <div className="flex justify-center items-center gap-4 ">
              {["all", "top50", "topGainers"].map((cat) => (
                <Button
                  key={cat}
                  onClick={() => handleCategory(cat)}
                  variant={category === cat ? "default" : "outline"}
                  className="rounded-full transition-transform transform hover:scale-105 active:scale-95 shadow-md"
                >
                  {cat === "top50"
                    ? "Top 50"
                    : cat === "topGainers"
                    ? "Top Gainers"
                    : "All"}
                </Button>
              ))}
            </div>

            <AssetTable
              coin={category === "all" ? coin.coinList : category === 'top50' ? coin.top50 : coin.trending}
              category={category}
            />
          </div>

          <div className="w-full lg:w-1/3 pt-5 lg:pt-0">
            <div className="mb-7">
              <StockChart coinId="bitcoin" />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Avatar>
                <AvatarImage src={coin?.coinList[0]?.image} />
              </Avatar>
              <div className="flex items-center gap-2">
                <p className="text-sm sm:text-base">
                  {coin?.coinList[0]?.symbol.toUpperCase() || "0"}
                </p>
                <DotIcon className="text-gray-400" />
                <p className="text-sm sm:text-base">
                  {coin?.coinList[0]?.name}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <p className="text-xl font-bold">
                  ${coin?.coinList[0]?.current_price || "0"}
                </p>
                <p className="text-red-500 text-sm sm:text-base">
                  <span className="hover:translate-x-1">
                    {coin.coinDetails?.market_cap_change_24h.toFixed(3)}
                  </span>
                  <span className="hover:translate-x-1">
                    {coin.coinDetails?.market_cap_change_percentage_24h}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <section className="fixed bottom-5 right-5 z-40 flex flex-col justify-end items-end gap-2">
        <ChatBot />
        </section>

      </div>
              
    </div>
    
  );
};

export default Home;
