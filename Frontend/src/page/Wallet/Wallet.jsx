import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DialogContent,
  DialogHeader,
  DialogTrigger,
  Dialog,
  DialogTitle,
} from "@/components/ui/dialog";
import { CopyIcon, ReloadIcon, UpdateIcon } from "@radix-ui/react-icons";
import { DollarSign, ShuffleIcon, UploadIcon, WalletIcon } from "lucide-react";
import TopUpForm from "./TopUpForm";
import WithdrawalForm from "./WithdrawalForm";
import Transform from "./Transform";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import {
  dipositeMoney,
  getUserWallet,
  getWalletTransactions,
} from "@/redux/Wallet/Action";
import { useLocation, useNavigate } from "react-router-dom";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const Wallet = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const wallet = useSelector((store) => store);
  const userWallet = wallet.wallet.wallet;

  const query = useQuery();
  const orderId = query.get("order_id");
  const razorpayPaymentId = query.get("razorpay_payment_id");

  const handleFetchWalletTransactions = () => {
    dispatch(getWalletTransactions(localStorage.getItem("jwt")));
  };

  useEffect(() => {
    handleFetchUserWallet();
    handleFetchWalletTransactions();
  }, []);

  useEffect(() => {
    if (orderId) {
      dispatch(
        dipositeMoney({
          jwt: localStorage.getItem("jwt"),
          orderId,
          paymentId: razorpayPaymentId,
          navigate,
        })
      );
    }
  }, [orderId, razorpayPaymentId]);

  const handleFetchUserWallet = () => {
    dispatch(getUserWallet(localStorage.getItem("jwt")));
  };

  
  const transactionsMap = wallet.wallet.transactions || [];

  return (
    <div className="flex flex-col items-center">
      <div className="pt-10 w-full lg:w-[60%]">
        <Card className="text-gray-100 shadow-lg">
          <CardHeader className="pb-9">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-5">
                <WalletIcon size={30} />
                <div>
                  <CardTitle className="text-2xl cursor-default">
                    My Wallet
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <p className="text-gray-200 text-sm cursor-default">
                      {userWallet?.id || "N/A"}
                    </p>
                    <CopyIcon className="cursor-pointer hover:text-slate-300" />
                  </div>
                </div>
              </div>
              <ReloadIcon
                onClick={handleFetchUserWallet}
                className="w-6 h-6 cursor-pointer hover:text-gray-400 transition-transform transform hover:rotate-90"
              />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center text-2xl font-semibold">
              <span className="cursor-default">
                {userWallet?.balance || "0.00"}
              </span>
              <DollarSign />
            </div>
            <div className="flex gap-7 mt-5">
              <Dialog>
                <DialogTrigger>
                  <div className="h-24 w-24 hover:bg-gray-700 cursor-pointer flex flex-col items-center justify-center rounded-md shadow-md transition-all duration-300">
                    <UploadIcon />
                    <span className="text-sm mt-2">Add Money</span>
                  </div>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Top Up Your Wallet</DialogTitle>
                  </DialogHeader>
                  <TopUpForm />
                </DialogContent>
              </Dialog>
              <Dialog>
                <DialogTrigger>
                  <div className="h-24 w-24 hover:bg-gray-700 cursor-pointer flex flex-col items-center justify-center rounded-md shadow-md transition-all duration-300">
                    <ShuffleIcon />
                    <span className="text-sm mt-2">Withdrawal</span>
                  </div>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Request Withdrawal</DialogTitle>
                  </DialogHeader>
                  <WithdrawalForm />
                </DialogContent>
              </Dialog>
              <Dialog>
                <DialogTrigger>
                  <div className="h-24 w-24 hover:bg-gray-700 cursor-pointer flex flex-col items-center justify-center rounded-md shadow-md transition-all duration-300">
                    <ShuffleIcon />
                    <span className="text-sm mt-2">Transform</span>
                  </div>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle className="text-center text-xl">
                      Transfer To Other Wallet
                    </DialogTitle>
                  </DialogHeader>
                  <Transform />
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>
        <div className="py-5 pt-10">
          <div className="flex gap-2 items-center pb-5">
            <h1 className="text-2xl font-semibold cursor-default">History</h1>
            <UpdateIcon 
            onClick={handleFetchWalletTransactions}
            className="h-7 w-7 cursor-pointer hover:text-gray-500 transition-transform transform hover:rotate-45" />
          </div>
          <div className="space-y-5">
            {transactionsMap.length > 0 ? (
              transactionsMap.slice().reverse().map((item, i) => (
                <div key={i}>
                  <Card className="px-5 py-3 flex justify-between items-center hover:shadow-lg transition-shadow duration-300">
                    <div className="flex items-center space-x-4">
                      <Avatar>
                        <AvatarFallback>
                          {/* <ShuffleIcon className="h-6 w-6" /> */}
                          <img className="h-10 w-10" src={'src/img/Addwallet.png'} alt='Avatar' />
                        </AvatarFallback>
                      </Avatar>
                      <div className="space-y-1">
                        <h1 className="text-lg text-left font-semibold cursor-default">
                          {item.walletTransactionType != null
                            ? item?.walletTransactionType
                            : "Transaction"}
                        </h1>
                        <p className="text-sm text-gray-500 cursor-default">
                          {new Date(item.dateTime).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <p
                      className={`cursor-default ${
                        item.walletTransactionType === "ADD_MONEY"
                          ? "text-green-500"
                          : item.walletTransactionType === "BUY_ASSET"
                          ? "text-blue-500"
                          : item.walletTransactionType==="WITHDRAWAL" 
                          ? "text-red-500"
                          : item.walletTransactionType==="WALLET_TRANSFER" 
                          ? "text-white"
                          : "text-gray-500"
                      }`}
                    >
                      ${item.amount || "0.00"}
                    </p>
                  </Card>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500">
                No transactions found.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wallet;
