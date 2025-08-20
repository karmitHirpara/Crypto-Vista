import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { transferMoney } from "@/redux/Wallet/Action";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

const Transform = () => {
  const dispatch = useDispatch();
  const wallet = useSelector((store) => store);

  const [formData, setFormData] = React.useState({
    amount: "",
    email: "",
    purpose: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    var enterAmount =formData.amount, currentBal = wallet?.wallet?.balance; 

    
    if (isNaN(enterAmount) || enterAmount < 0) {
      toast.info("Please enter a valid amount");
      return;
    }
    enterAmount = parseFloat(enterAmount);
    currentBal = parseFloat(currentBal); 
    console.log(enterAmount, '---',currentBal);
    if(enterAmount > currentBal){
      toast.info("Insufficient balance");
      return;
    }else{

    
    dispatch(
      transferMoney({
        jwt: localStorage.getItem("jwt"),
        email: formData.email,
        req: {
          amount: enterAmount,
          purpose: formData.purpose,
        },
      })
    );
  }
    console.log("formData", formData);
  };

  return (
    <div className="pt-10 space-y-10">
      <div className="pb-1">
        <h1>Enter Amount</h1>
        <Input
          name="amount"
          onChange={handleChange}
          value={formData.amount}
          className="py-7"
          placeholder="$9999"
        />
      </div>
      <div className="pb-1">
        <h1>Enter User Email</h1>
        <Input
          name="email"
          onChange={handleChange}
          value={formData.email}
          className="py-7"
          placeholder="example@gmail.com"
        />
      </div>
      <div className="pb-1">
        <h1>Enter Purpose</h1>
        <Input
          name="purpose"
          onChange={handleChange}
          value={formData.purpose}
          className="py-7"
          placeholder="Gift For You"
        />
      </div>
      <DialogClose className="w-full">
        <Button className="w-full py-5" onClick={handleSubmit}>
          Submit
        </Button>
      </DialogClose>
    </div>
  );
};

export default Transform;
