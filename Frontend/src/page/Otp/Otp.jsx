import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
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
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { VerifyOtp } from "@/redux/Auth/Action";

const InputOTPForm = () => {

  const form = useForm({
    defaultValues: {
      pin: "",
    },
  });

  const dispatch = useDispatch();

  const onSubmit = (data) => {
    console.log("here", data);

    if (data.pin.length !== 6) {
      toast.info("our one-time password must be 6 digits.");
      return;
    } else if (data.pin === "") {
      toast.error("OTP is required");
      return;
    }

    const otp = form.getValues().pin;
    console.log("form input", otp);
    if (otp.length == 6) {
      console.log("here");
      dispatch(VerifyOtp({ jwt: localStorage.getItem("jwt"), otp: otp }));
      toast.success("OTP verified successfully");
    } else {
      toast.error("OTP is incorrect");
      return;
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-6">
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
                Please enter the OTP sent to your gmail.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">Submit</Button>
      </form>
    </Form>
  );
};

export default InputOTPForm;
