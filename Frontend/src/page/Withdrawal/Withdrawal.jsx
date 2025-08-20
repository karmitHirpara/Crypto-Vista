import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getUserWallet } from "@/redux/Wallet/Action";
import {
  getPaymentDetails,
  getWithdrawalHistory,
} from "@/redux/Withdrawal/Action";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const Withdrawal = () => {
  const dispatch = useDispatch();

  const { withdrawal } = useSelector((store) => store);

  useEffect(() => {
    const jwt = localStorage.getItem("jwt");
    dispatch(
      getWithdrawalHistory({
        jwt,
      })
    );
    dispatch(getUserWallet(jwt));
    dispatch(getPaymentDetails({ jwt }));
  }, []);

  return (
    <div className=" p-5 lg:px-20">
      <h1 className=" font-bold text-3xl pb-5">Withdrawal</h1>
      <Table className="w-full text-sm border-separate border-spacing-y-4">
        <TableHeader>
          <TableRow className="bg-gray-800 rounded-md">
            <TableHead className="w-[120px] text-center px-4 py-2 cursor-default">
              Date
            </TableHead>
            <TableHead className=" text-center px-4 py-2 cursor-default">
              Method
            </TableHead>
            <TableHead className="text-center px-4 py-2 cursor-default">
              Amount
            </TableHead>
            <TableHead className="text-center px-4 py-2 cursor-default">
              Status
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {withdrawal.withdrawal.history.map((item, index) => (
            <TableRow
              key={index}
              className="hover:scale-[1.01] transition-transform duration-200 shadow-sm rounded-md"
            >
              <TableCell>
                <p>{item.date}</p>
              </TableCell>
              <TableCell className=" text-center px-4 py-3">Bank</TableCell>
              <TableCell className=" text-center px-4 py-3">
                ${item.amount}
              </TableCell>
              <TableCell className=" text-center px-4 py-3">
                {item.status}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default Withdrawal;
