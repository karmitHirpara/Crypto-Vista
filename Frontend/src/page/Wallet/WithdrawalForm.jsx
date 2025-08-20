import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { bank } from "@/img/image";
import { getUserWallet } from "@/redux/Wallet/Action";
import {
  getPaymentDetails,
  withdrawalRequest,
} from "@/redux/Withdrawal/Action";
import React from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

const WithdrawalForm = () => {
  const dispatch = useDispatch();

  const [amount, setAmount] = React.useState("");
  const { wallet, withdrawal } = useSelector((store) => store);

  const { details } = withdrawal.paymentDetails;
  // console.log("wallet", wallet);

  const handleChange = (e) => {
    setAmount(e.target.value);
  };

  useEffect(() => {
    const jwt = localStorage.getItem("jwt");
    dispatch(getUserWallet(jwt));
    dispatch(getPaymentDetails({ jwt }));
  }, []);
  const handleSubmit = () => {
    if (details == null) {
      toast.info("Payment details is not submited...");
      return;
    }
    if(amount<0){
      toast.info("Please enter a valid amount");
      return;
    }
  
    if (wallet?.wallet?.user?.twoFactorAuth?.enable) {
      dispatch(withdrawalRequest({ amount, jwt: localStorage.getItem("jwt") }));
      console.log(amount);
    } else {
      toast.info("Two Factor Authentication is not enabled");
    }
  };

  return (
    <div className="pt-10 space-y-10 ">
      <div className="flex items-center justify-between px-5 py-4 text-xl font-bold rounded-md bg-slate-900">
        <p>Available Balance</p>
        <p>${wallet?.wallet.balance}</p>
      </div>

      <div className="flex flex-col items-center f">
        <h1>Enter Withdrawal amount</h1>
        <div className="flex items-center justify-center ">
          <Input
            onChange={handleChange}
            value={amount}
            className="px-0 text-2xl text-center border-none outline-none withdrawalInput py-7 focus:outline-none"
            placeholder="$9999"
            type="number"
          />
        </div>
      </div>
      <div>
        <p className="pb-2 ">Transfer To</p>
        <div className="flex items-center gap-5 px-5 py-2 border rounded-md ">
          <img className="rounded-sm h-11 w-11" src={bank} alt="" />
          <div>
            <p className="text-xl font-bold ">{details?.bankName}</p>
            <p className="text-xs ">
              {"*"
                .repeat(details?.accountNumber.length - 4)
                .concat(
                  details?.accountNumber.substring(
                    details.accountNumber.length - 4,
                    details?.accountNumber.length
                  )
                )}
            </p>
          </div>
        </div>
      </div>
      <DialogClose className="w-full">
        <Button
          onClick={handleSubmit}
          className="w-full text-xl font-semibold py-7"
        >
          Withdrew
        </Button>
      </DialogClose>
    </div>
  );
};

export default WithdrawalForm;
