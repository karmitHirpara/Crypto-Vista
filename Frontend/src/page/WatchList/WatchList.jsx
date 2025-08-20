import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { bitcoinImg } from "@/img/image";
import { addItemToWatchList, getUserWatchList } from "@/redux/WatchList/Action";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import { BookmarkFilledIcon } from "@radix-ui/react-icons";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

const WatchList = () => {
  const { watchList } = useSelector((store) => store);
  const dispatch = useDispatch();

  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    const jwt = localStorage.getItem("jwt");
    if (jwt) {
      dispatch(getUserWatchList(jwt));
    }
  }, [refresh, dispatch]);

  console.log('watchList', watchList);

  const handleRemoveToWatchList = (val) => {
    console.log("Removing coin:", val.id);
    const jwt = localStorage.getItem("jwt");
    if (jwt) {
      dispatch(addItemToWatchList({ jwt, coinId: val.id })).then(() => {
        setRefresh((prev) => !prev);
        toast.info("remove to watchList....")
      });
    }
  };


  return (
    <div className="p-5 lg:px-20">
      <h1 className="font-bold text-3xl pb-5">Watchlist</h1>
      <Table className="w-full text-sm border-separate border-spacing-y-4">
        <TableHeader>
          <TableRow className="bg-gray-800 rounded-md">
            <TableHead className="w-[120px] text-center px-4 py-2 cursor-default">
              Coin
            </TableHead>
            <TableHead className="text-center px-4 py-2 cursor-default">
              Symbol
            </TableHead>
            <TableHead className="text-center px-4 py-2 cursor-default">
              24h Change
            </TableHead>
            <TableHead className="text-center px-4 py-2 cursor-default">
              Total Supply
            </TableHead>
            <TableHead className="text-center px-4 py-2 cursor-default">
              Price
            </TableHead>
            <TableHead className="text-center px-4 py-2 cursor-default">
              Market Cap Rank
            </TableHead>
            <TableHead className="text-center px-4 py-2 cursor-default">
              Remove
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {watchList?.watchlist?.coins?.map((item, index) => (
            <TableRow
              key={index}
              className="hover:scale-[1.01] transition-transform duration-200 shadow-sm rounded-md"
            >
              <TableCell className="font-medium flex items-center gap-4 px-4 py-3">
                <Avatar className="w-8 h-8">
                  <AvatarImage
                    src={item?.image || bitcoinImg}
                    alt={item?.name}
                    className="rounded-full"
                  />
                </Avatar>
                <span>{item?.name}</span>
              </TableCell>
              <TableCell className="text-center px-4 py-3">
                {item?.symbol?.toUpperCase()}
              </TableCell>
              <TableCell className="text-center px-4 py-3">
                {item?.price_change_24h}
              </TableCell>
              <TableCell className="text-center px-4 py-3">
                {item?.total_supply || "N/A"}
              </TableCell>
              <TableCell className="text-center px-4 py-3">
                {item?.current_price}
              </TableCell>
              <TableCell className="text-center px-4 py-3">
                {item?.market_cap_rank}
              </TableCell>
              <TableCell className="text-right px-4 py-3">
                <Button
                  variant="ghost"
                  onClick={() => handleRemoveToWatchList(item)}
                  size="icon"
                  className="h-10 w-10"
                >                  
                  <BookmarkFilledIcon className="w-5 h-5 sm:w-4 sm:h-4 lg:w-6 lg:h-6" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default WatchList;
