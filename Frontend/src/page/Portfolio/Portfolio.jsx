import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getUserAssets } from "@/redux/Asset/Action";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const Portfolio = () => {

  const dispatch = useDispatch();
  const {asset} = useSelector(store=>store);


  console.log('asset', asset);
  useEffect(()=>{
      dispatch(getUserAssets(localStorage.getItem("jwt")))
  },[])

  return (
    <div className=" p-5 lg:px-20">
      <h1 className=" font-bold text-3xl pb-5">Portfolio</h1>
        <Table className="w-full text-sm border-separate border-spacing-y-4">
        <TableHeader>
          <TableRow className="bg-gray-800 rounded-md">
            <TableHead className="w-[120px] text-center px-4 py-2 cursor-default">Asset</TableHead>
            <TableHead className="text-center px-4 py-2 cursor-default">Price</TableHead>
            <TableHead className="text-center px-4 py-2 cursor-default">Units</TableHead>
            <TableHead className="text-center px-4 py-2 cursor-default">Change-[24H]%</TableHead>
            <TableHead className="text-center px-4 py-2 cursor-default">Marketcap-Rank</TableHead>
            <TableHead className="text-center px-4 py-2 cursor-default">Marketcap-[24H]</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {asset.userAssets.map((item, index) => (
            <TableRow
              key={index}
              className="hover:scale-[1.01] transition-transform duration-200 shadow-sm rounded-md"
            >
              <TableCell className="font-medium flex items-center gap-4 px-4 py-3">
                <Avatar className="w-8 h-8">
                  <AvatarImage
                    src={item?.coin.image}
                    className="rounded-full"
                  />
                </Avatar>
                <span>{item.coin.name}</span>
              </TableCell>
              <TableCell className=" text-center px-4 py-3">{item?.coin.current_price}</TableCell>
              <TableCell className=" text-center px-4 py-3">{(item?.quantity?.toFixed(3) || "0.00000")}</TableCell>
              <TableCell className=" text-center px-4 py-3">{item?.coin.price_change_percentage_24h}</TableCell>
              <TableCell className=" text-center px-4 py-3">{item?.coin.market_cap_rank}</TableCell>
              <TableCell className=" text-center px-4 py-3">{item?.coin.market_cap_change_24h}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
export default Portfolio
