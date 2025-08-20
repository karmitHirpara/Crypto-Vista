import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import InputOTPForm from "../Otp/Otp";
import { sendOtp } from "@/redux/Auth/Action";

const AccountVerificationForm = () => {
  const [otpValue, setOtpValue] = useState("");
  const { auth } = useSelector((store) => store);

  const dispatch = useDispatch();
  console.log("auth", auth);

  const handleOtpChange = (value) => {
    setOtpValue(value);
  };

  const handleSubmit = () => {
    console.log("Submitted OTP:", otpValue);
    dispatch(sendOtp({ jwt: localStorage.getItem("jwt") }));
  };

  return (
    <div className="flex justify-center">
      <div className="space-y-5 mt-10 w-full max-w-md">
        <div className="flex justify-between items-center">
          <p className="font-medium text-gray-600">Email : </p>
          <p>{auth?.user?.email || "Email"}</p>
          <Dialog>
            <DialogTrigger asChild>
              <Button
                className="bg-slate-200 text-gray-900"
                onClick={handleSubmit}
                variant="primary"
              >
                Send OTP
              </Button>
            </DialogTrigger>
            <DialogContent>
              <InputOTPForm className=" w-full" />
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
};

export default AccountVerificationForm;
