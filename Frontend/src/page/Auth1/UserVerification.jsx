import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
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
import { gmailVerifyOtp, register } from "@/redux/Auth/Action";
import { DialogTitle } from "@radix-ui/react-dialog";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const UserVerification = ({ value }) => {
  const { auth } = useSelector((auth) => auth);
  const form = useForm({
    defaultValues: {
      pin: "",
    },
  });
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSendOTP = () => {
    console.log(value);
    dispatch(gmailVerifyOtp({ email: value.email }));
  };

  const onSubmit = (data) => {
    try {
      console.log("Submitted OTP:", data.pin);
      if (
        !isNaN(data.pin) &&
        data.pin.length == 6 &&
        data.pin == auth.gmailOtp
      ) {
        // toast.success('OTP verified successfully');
        console.log("OTP verified successfully");
        console.log("ui:", data.pin, " DB: ", auth.gmailOtp);
        dispatch(register({ userData: value, navigate }));
      } else {
        toast.error("Invalid OTP");
      }
    } catch (error) {
      console.error(error);
    } finally {
      auth.otp = null;
    }
  };

  return (
    <div className="flex justify-center">
      <div className="space-y-5 mt-10 w-full max-w-md">
        <div className="flex justify-between items-center">
          <p className="font-medium text-gray-600">Email: </p>
          <p>{value.email || "Email"}</p>

          <Dialog>
            <DialogTrigger>
              <Button
                onClick={handleSendOTP}
                className="bg-slate-200 text-gray-900"
                type="button"
              >
                Send OTP
              </Button>
            </DialogTrigger>

            <DialogContent>
              <DialogTitle>Verify Account</DialogTitle>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="w-full space-y-6"
                >
                  <FormField
                    control={form.control}
                    name="pin"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>OTP</FormLabel>
                        <FormControl>
                          <InputOTP maxLength={6} {...field}>
                            <InputOTPGroup>
                              <InputOTPSlot index={0} />
                              <InputOTPSlot index={1} />
                              <InputOTPSlot index={2} />
                              <InputOTPSlot index={3} />
                              <InputOTPSlot index={4} />
                              <InputOTPSlot index={5} />
                            </InputOTPGroup>
                          </InputOTP>
                        </FormControl>
                        <FormDescription>
                          Please enter the OTP sent to your email.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full">
                    Submit
                  </Button>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
};

export default UserVerification;
