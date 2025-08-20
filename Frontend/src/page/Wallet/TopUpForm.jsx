import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroupItem } from "@/components/ui/radio-group";
import { razorpay, stripe } from "@/img/image";
import { paymentHandler } from "@/redux/Wallet/Action";
import { DotFilledIcon } from "@radix-ui/react-icons";
import { Label } from "@radix-ui/react-label";
import { RadioGroup } from "@radix-ui/react-radio-group";
import React from "react";
import { useDispatch } from "react-redux";

const TopUpForm = () => {
  const [amount, setAmount] = React.useState("");
  const [paymentMethod, setPaymentMethod] = React.useState("RAZORPAY");
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setAmount(e.target.value);
  };

  const handlePaymentMathod = (value) => {
    setPaymentMethod(value);
  };
  const handleSubmit = () => {
    console.log(amount, paymentMethod);
    if (paymentMethod == "RAZORPAY") {
      dispatch(
        paymentHandler({
          jwt: localStorage.getItem("jwt"),
          amount,
          paymentMethod,
        })
      );
    }
  };

  return (
    <div className=" pt-10  space-y-5">
      <div>
        <h1 className="pb-1">Enter Amount</h1>
        <Input
          onChange={handleChange}
          value={amount}
          className="py-7 text-lg"
          placeholder="$9999"
        />
      </div>
      <div>
        <h1 className=" pb-1">Select Payment Method</h1>
        <RadioGroup
          onValueChange={(value) => handlePaymentMathod(value)}
          className=" flex"
          defaultValue="RAZORPAY"
        >
          <div className="flex items-center space-x-4 border p-3 rounded-md">
            <RadioGroupItem
              icon={DotFilledIcon}
              className="h-9 w-9"
              value="RAZORPAY"
              id="r2"
            />

            <Label htmlFor="r2">
              <div
                className="bg-white rounded-md px-4 py-2 w-36 
                            flex justify-center items-center"
              >
                <img className="h-10" src={razorpay} alt="Razorpay Logo" />
              </div>
            </Label>
          </div>

          <div className="flex items-center space-x-4 border p-3 rounded-md">
            <RadioGroupItem
              icon={DotFilledIcon}
              className="h-9 w-9"
              value="STIPE"
              id="r2"
            />

            <Label htmlFor="r2">
              <div
                className="bg-white rounded-md px-4 py-2 w-36 
                            flex justify-center items-center"
              >
                <img className="h-10" src={stripe} alt="Stripe logo" />
              </div>
            </Label>
          </div>
        </RadioGroup>
      </div>
      <Button onClick={handleSubmit} className="w-full py-7">
        Submit
      </Button>
    </div>
  );
};

export default TopUpForm;
