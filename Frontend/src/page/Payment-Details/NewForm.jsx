import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMediaQuery } from "@uidotdev/usehooks";
import { useForm, Controller } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addPaymentDetails } from "@/redux/Withdrawal/Action";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "react-toastify";

const DrawerDialogDemo = () => {
  const [open, setOpen] = React.useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const dispatch = useDispatch();

  const form = useForm({
    defaultValues: {
      accountHolderName: "",
      ifsc: "",
      accountNumber: "",
      bankName: "",
    },
    mode: "onSubmit",
  });

  const onSubmit = (data) => {
    if (Object.values(data).some((value) => !value?.toString().trim())) {
      toast.info("All fields are required");
      return;
    }
    const ifscPattern = new RegExp(`^${data.bankName}\\d{6}$`);
    if (!ifscPattern.test(data.ifsc)) {
      toast.error(
        "Invalid IFSC Code! It must start with the bank name and end with 6 digits."
      );
      return;
    }

    console.log("Form Data:", data);
    if (data.accountNumber.length >= 12) {
      dispatch(
        addPaymentDetails({
          paymentDetailsReq: data,
          jwt: localStorage.getItem("jwt"),
        })
      );
      setOpen(false);
    } else {
      form.setError("accountNumber", {
        type: "manual",
        message: "Account number must be at least 12 digits",
      });
    }
  };

  return isDesktop ? (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Add Payment Details</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Payment Details</DialogTitle>
        </DialogHeader>
        <ProfileForm form={form} onSubmit={onSubmit} />
      </DialogContent>
    </Dialog>
  ) : (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <Button variant="outline">Add Payment Details</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="text-left">
          <DrawerTitle>Add Payment Details</DrawerTitle>
        </DrawerHeader>
        <ProfileForm form={form} onSubmit={onSubmit} />
        <DrawerFooter className="pt-2">
          <DrawerClose asChild>
            <Button variant="outline">Cancel</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};

const ProfileForm = ({ form, onSubmit }) => {
  return (
    <form className="grid gap-4 p-4" onSubmit={form.handleSubmit(onSubmit)}>
      {renderFormField(
        form,
        "accountHolderName",
        "Account Holder Name",
        "Karmit Hirpara"
      )}
      {renderFormField(form, "ifsc", "IFSC Code", "SBI1234567")}
      {renderFormField(
        form,
        "accountNumber",
        "Account Number",
        "123456789012",
        {
          required: "Account number is required",
          pattern: {
            value: /^\d{12,18}$/,
            message: "Account number must be between 12 and 18 digits",
          },
        }
      )}

      <Controller
        control={form.control}
        name="bankName"
        render={({ field }) => (
          <div className="grid gap-2">
            <Label>Bank Name</Label>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Bank" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="KOTAK" className=" cursor-pointer">
                  KOTAK
                </SelectItem>
                <SelectItem value="SBI" className=" cursor-pointer">
                  SBI
                </SelectItem>
                <SelectItem value="HDFC" className=" cursor-pointer">
                  HDFC
                </SelectItem>
                <SelectItem value="ICICI" className=" cursor-pointer">
                  ICICI
                </SelectItem>
                <SelectItem value="AXIS" className=" cursor-pointer">
                  AXIS
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
      />

      <Button type="submit" className="w-full py-3">
        Submit
      </Button>
    </form>
  );
};

const renderFormField = (
  form,
  name,
  label,
  placeholder,
  validation = { required: `${label} is required` }
) => (
  <div className="grid gap-2">
    <Label htmlFor={name}>{label}</Label>
    <Input
      type="text"
      id={name}
      placeholder={placeholder}
      {...form.register(name, validation)}
    />
    {form.formState.errors[name] && (
      <p className="text-red-500 text-sm">
        {form.formState.errors[name]?.message}
      </p>
    )}
  </div>
);

export default DrawerDialogDemo;
