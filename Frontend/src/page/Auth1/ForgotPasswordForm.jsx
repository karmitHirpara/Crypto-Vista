// import { Button } from "@/components/ui/button";
// import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import {
//   InputOTP,
//   InputOTPGroup,
//   InputOTPSlot,
// } from "@/components/ui/input-otp";
// import {
//   resetPasswordVerification,
//   sendForgotPasswordOtp,
// } from "@/redux/Profile/Action";
// import { DialogTitle } from "@radix-ui/react-dialog";
// import { useEffect, useState } from "react";
// import { useForm } from "react-hook-form";
// import { useDispatch, useSelector } from "react-redux";
// import { toast } from "react-toastify";

// const ForgotPasswordForm = () => {
//   const { profile } = useSelector((store) => store);
//   const dispatch = useDispatch();
//   const form = useForm({
//     defaultValues: {
//       email: "",
//       password: "",
//       confirmPassword: "",
//       pin: "",
//     },
//   });

//   const [isOTPRequested, setIsOTPRequested] = useState(false);
//   const [timer, setTimer] = useState(0);
//   const isResendDisabled = timer > 0;

//   useEffect(() => {
//     if (timer > 0) {
//       const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
//       return () => clearInterval(interval);
//     }
//   }, [timer]);

//   const handleSendOTP = () => {
//     const { email, password, confirmPassword } = form.getValues();

//     console.log(form.getValues());
//     if (!email.trim().endsWith("@gmail.com")) {
//       toast.error("Please enter a valid email address.");
//       return;
//     }
//     if (!password || !confirmPassword) {
//       toast.error("All fields are required.");
//       return;
//     }
//     if (password !== confirmPassword) {
//       toast.error("Passwords do not match.");
//       return;
//     }

//     dispatch(sendForgotPasswordOtp({ email }));
//     setIsOTPRequested(true);
//     setTimer(20);
//     // toast.success("OTP has been sent to your email.");
//   };

//   const handleVerificationOtp = () => {
//     const { pin } = form.getValues();
//     if (pin.length !== 6 || isNaN(pin)) {
//       toast.error("Invalid OTP. Please try again.");
//       return;
//     }
//     try {
//       dispatch(
//         resetPasswordVerification({
//           req: form.getValues(),
//           id: profile?.otpSession,
//         })
//       );
//       profile.otpSession = null;
//       console.log("profile", profile);
//       if (profile.error) throw new Error(profile.error);
//       setIsOTPRequested(false);
//     } catch (e) {
//       console.log(e);
//     }
//   };

//   return (
//     <div className="flex justify-center">
//       <div className="w-full max-w-md mt-10 space-y-5">
//         <Form {...form}>
//           {["email", "password", "confirmPassword"].map((field, index) => (
//             <FormField
//               key={index}
//               control={form.control}
//               name={field}
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>
//                     {field.name.replace(/([A-Z])/g, " $1").trim()}
//                   </FormLabel>
//                   <FormControl>
//                     <input
//                       type={
//                         field.name.includes("password") ? "password" : "email"
//                       }
//                       placeholder={`Enter your ${field.name}`}
//                       {...field}
//                       className="w-full p-2 text-white bg-gray-800 border rounded"
//                     />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />
//           ))}
//         </Form>

//         <div className="flex flex-row justify-between py-2">
//           <Button
//             onClick={handleSendOTP}
//             type="button"
//             className={`w-full md:w-auto rounded-full px-10 ${
//               isResendDisabled
//                 ? "bg-gray-500 cursor-not-allowed"
//                 : "bg-slate-200 text-gray-900"
//             } shadow-sm shadow-gray-200`}
//             disabled={isResendDisabled}
//           >
//             {isResendDisabled ? `Resend OTP in ${timer}s` : "Send OTP"}
//           </Button>

//           {isOTPRequested && (
//             <Dialog>
//               <DialogTrigger asChild>
//                 <Button
//                   type="button"
//                   className="w-full px-10 py-2 text-gray-900 rounded-full shadow-sm md:w-auto bg-slate-200 shadow-gray-200"
//                 >
//                   Verify OTP
//                 </Button>
//               </DialogTrigger>
//               <DialogContent>
//                 <DialogTitle>Verify OTP</DialogTitle>
//                 <Form {...form}>
//                   <FormField
//                     control={form.control}
//                     name="pin"
//                     render={({ field }) => (
//                       <FormItem>
//                         <FormControl>
//                           <InputOTP className="w-full" maxLength={6} {...field}>
//                             <InputOTPGroup>
//                               {[...Array(6)].map((_, index) => (
//                                 <InputOTPSlot key={index} index={index} />
//                               ))}
//                             </InputOTPGroup>
//                           </InputOTP>
//                         </FormControl>
//                         <FormMessage />
//                       </FormItem>
//                     )}
//                   />

//                   <Button
//                     type="button"
//                     onClick={handleVerificationOtp}
//                     className="w-full bg-green-600 hover:bg-green-500"
//                   >
//                     Verify OTP & Reset Password
//                   </Button>
//                 </Form>
//               </DialogContent>
//             </Dialog>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ForgotPasswordForm;

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import {
  resetPasswordVerification,
  sendForgotPasswordOtp,
} from "@/redux/Profile/Action";
import { DialogTitle } from "@radix-ui/react-dialog";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

const ForgotPasswordForm = () => {
  const { profile } = useSelector((store) => store);
  const dispatch = useDispatch();
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
      pin: "",
    },
  });

  const [isOTPRequested, setIsOTPRequested] = useState(false);
  const [timer, setTimer] = useState(0);
  const isResendDisabled = timer > 0;

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleSendOTP = () => {
    const { email, password, confirmPassword } = form.getValues();

    console.log(form.getValues());
    if (!email.trim().endsWith("@gmail.com")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    if (!password || !confirmPassword) {
      toast.error("All fields are required.");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    dispatch(sendForgotPasswordOtp({ email }));
    setIsOTPRequested(true);
    setTimer(20);
  };

  const handleVerificationOtp = () => {
    const { pin } = form.getValues();
    if (pin.length !== 6 || isNaN(pin)) {
      toast.error("Invalid OTP. Please try again.");
      return;
    }
    try {
      dispatch(
        resetPasswordVerification({
          req: form.getValues(),
          id: profile?.otpSession,
        })
      );
      profile.otpSession = null;
      console.log("profile", profile);
      if (profile.error) throw new Error(profile.error);
      setIsOTPRequested(false);
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-md mt-10 space-y-5">
        <Form {...form}>
          {["email", "password", "confirmPassword"].map((field, index) => (
            <FormField
              key={index}
              control={form.control}
              name={field}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {field.name.replace(/([A-Z])/g, " $1").trim()}
                  </FormLabel>
                  <FormControl>
                    <input
                      type={
                        field.name.includes("password") ? "password" : "email"
                      }
                      placeholder={`Enter your ${field.name}`}
                      {...field}
                      className="w-full p-2 text-white bg-gray-800 border rounded"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
        </Form>

        <div className="flex flex-row justify-between py-2">
          <Button
            onClick={handleSendOTP}
            type="button"
            className={`w-full md:w-auto rounded-full px-10 ${
              isResendDisabled
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-slate-200 text-gray-900"
            } shadow-sm shadow-gray-200`}
            disabled={isResendDisabled}
          >
            {isResendDisabled ? `Resend OTP in ${timer}s` : "Send OTP"}
          </Button>

          {isOTPRequested ? (
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  type="button"
                  className="w-full px-10 py-2 text-gray-900 rounded-full shadow-sm md:w-auto bg-slate-200 shadow-gray-200"
                >
                  Verify OTP
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogTitle>Verify OTP</DialogTitle>
                <Form {...form}>
                  <FormField
                    control={form.control}
                    name="pin"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <InputOTP className="w-full" maxLength={6} {...field}>
                            <InputOTPGroup>
                              {[...Array(6)].map((_, index) => (
                                <InputOTPSlot key={index} index={index} />
                              ))}
                            </InputOTPGroup>
                          </InputOTP>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="button"
                    onClick={handleVerificationOtp}
                    className="w-full bg-green-600 hover:bg-green-500"
                  >
                    Verify OTP & Reset Password
                  </Button>
                </Form>
              </DialogContent>
            </Dialog>
          ) : (
            <Button
              type="button"
              onClick={setIsOTPRequested(true)}
              className="w-full px-10 py-2 text-gray-900 rounded-full shadow-sm md:w-auto bg-slate-200 shadow-gray-200"
            >
              Verify OTP
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordForm;
