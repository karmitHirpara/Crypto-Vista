import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VerifiedIcon } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  FormControl,
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import AccountVerificationForm from "./AccountVerificationForm";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { UpdateFullName } from "@/redux/Profile/Action";
import { toast } from "react-toastify";
import { useMemo } from "react";
import { useEffect } from "react";
import { getUser } from "@/redux/Auth/Action";

const ProfileDetail = ({ label, value }) => (
  <div className="flex">
    <p className="w-[9rem] font-medium text-gray-400">{label}:</p>
    <p className="text-gray-600">{value}</p>
  </div>
);

const Profile = () => {
  const dispatch = useDispatch();
  const { auth } = useSelector((store) => store);
  const { user } = auth || {};

  const fullName = useMemo(
    () => `${user?.fname || ""} ${user?.lname || ""}`,
    [user]
  );
  // useEffect(() => {
  //   dispatch(getUser(localStorage.getItem("jwt")));
  // },[]);

  const personalInfo = useMemo(
    () => [
      { label: "Email", value: user?.email || "N/A" },
      { label: "Full Name", value: fullName },
      { label: "Date of Birth", value: "20/04/2020" },
      { label: "Nationality", value: "Indian" },
    ],
    [fullName, user]
  );

  const updateName = useForm({
    defaultValues: { fName: "", lName: "" },
  });

  const handleTwoStepVerification = () => {
    console.log("Enabled 2 Step Verification");
  };

  const onSubmit = async (data) => {
    if (!data.fName.trim() && !data.lName.trim()) {
      return toast.info("Both First Name and Last Name are required.");
    }

    if (data.fName === user?.fname && data.lName === user?.lname) {
      return toast.info("No changes detected.");
    }

    try {
      const response = await dispatch(
        UpdateFullName({
          jwt: localStorage.getItem("jwt"),
          fName: data.fName,
          lName: data.lName,
        })
      );

      response
        ? toast.success("Profile updated successfully!")
        : toast.error("Failed to update profile.");
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("An unexpected error occurred while updating the profile.");
    }
  };

  return (
    <div className="flex flex-col items-center mb-5">
      <div className="pt-10 w-full lg:w-[60%]">
        <Card>
          <CardHeader className="pb-5">
            <CardTitle>
              <p>Your Information</p>
              <div className="flex items-center justify-end text-xs text-red-200">
                <Dialog>
                  <DialogTrigger>
                    <Button className="bg-slate-400">Edit Profile</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Update Your Profile</DialogTitle>
                    </DialogHeader>
                    <Form {...updateName}>
                      <form
                        onSubmit={updateName.handleSubmit(onSubmit)}
                        className="space-y-6"
                      >
                        <FormField
                          control={updateName.control}
                          name="fName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>First Name</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="First Name"
                                  {...field}
                                  defaultValue={user?.fname}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={updateName.control}
                          name="lName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Last Name</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Last Name"
                                  {...field}
                                  defaultValue={user?.lname}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <Button type="submit" className="w-full">
                          Confirm
                        </Button>
                      </form>
                    </Form>
                  </DialogContent>
                </Dialog>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="lg:flex gap-16">
              <div className="space-y-5">
                {personalInfo.map((info, index) => (
                  <ProfileDetail
                    key={index}
                    label={info.label}
                    value={info.value}
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6">
          <Card className="w-full">
            <CardHeader className="pb-7">
              <div className="flex items-center gap-3">
                <CardTitle>2 Step Verification</CardTitle>
                {user?.twoFactorAuth?.enable ? (
                  <Badge className="space-x-2 text-white bg-green-600 rounded-lg">
                    <VerifiedIcon />
                    <span>Enabled</span>
                  </Badge>
                ) : (
                  <Badge className="bg-orange-400 rounded-lg">Disabled</Badge>
                )}
              </div>
            </CardHeader>
            {!user?.twoFactorAuth?.enable && (
              <CardContent>
                <Dialog>
                  <DialogTrigger>
                    <Button>Enable 2-Step Verification</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Verify Your Account</DialogTitle>
                    </DialogHeader>
                    <AccountVerificationForm
                      handleSubmit={handleTwoStepVerification}
                    />
                  </DialogContent>
                </Dialog>
              </CardContent>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;
