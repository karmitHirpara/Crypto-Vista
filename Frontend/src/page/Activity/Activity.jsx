import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getAllOrdersForUser } from "@/redux/Order/Action";
import { calculateProfite } from "@/redux/Order/CalculateProfite";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const Activity = () => {
  const dispatch = useDispatch();
  const {order} = useSelector(store=>store);

  console.log(order)

  useEffect(()=>{
    dispatch(getAllOrdersForUser({jwt:localStorage.getItem('jwt'), }))
  },[])

  return (
    <div className=" p-5 lg:px-20">
    <h1 className=" font-bold text-3xl pb-5">Activity</h1>
      <Table className="w-full text-sm border-separate border-spacing-y-4">
      <TableHeader>
        <TableRow className="bg-gray-800 rounded-md">
          <TableHead className="w-[120px] text-center px-4 py-2 cursor-default">Name</TableHead>
          <TableHead className=" text-center px-4 py-2 cursor-default">Cuurent-price</TableHead>
          <TableHead className="text-center px-4 py-2 cursor-default">Buy/Sell</TableHead>
          <TableHead className="text-center px-4 py-2 cursor-default">Profite</TableHead>
          <TableHead className="text-center px-4 py-2 cursor-default">Quantity</TableHead>
          <TableHead className="text-center px-4 py-2 cursor-default">Order-amount</TableHead>
          <TableHead className="text-center px-4 py-2 cursor-default">Last-update</TableHead>
          <TableHead className="text-center px-4 py-2 cursor-default">Date & Time</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {order.orders.map((index) => (
          <TableRow
            key={index}
            className="hover:scale-[1.01] transition-transform duration-200 shadow-sm rounded-md">
             
            <TableCell className="font-medium flex items-center gap-4 px-4 py-3">
              <Avatar className="w-8 h-8">
                <AvatarImage
                  src={index?.orderItem.coin.image}
                  alt="Bitcoin"
                  className="rounded-full"
                />
              </Avatar>
              <span>{index?.orderItem.coin.name}</span>
            </TableCell>
            <TableCell className=" text-center px-4 py-3">{index?.orderItem.coin.current_price}</TableCell>
            <TableCell className=" text-center px-4 py-3">{index?.orderType}</TableCell>
            <TableCell className=" text-center px-4 py-3">{index?.orderType=="BUY" ? '-' : calculateProfite(index).toFixed(3)}</TableCell>
            <TableCell className=" text-center px-4 py-3">{index?.orderItem.quantity}</TableCell>
            <TableCell className=" text-center px-4 py-3">{index?.orderType==='BUY'? (index?.orderItem.buyPrice*index?.orderItem.quantity).toFixed(3) : (index?.orderItem.sellPrice*index?.orderItem.quantity).toFixed(3)}</TableCell>
            <TableCell className=" text-center px-4 py-3">{index?.orderItem.coin.last_updated || 'Not Updated'}</TableCell>
           <TableCell>
                
                <p className="">{index?.timestamp}</p>
              </TableCell></TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
  )
}

export default Activity
