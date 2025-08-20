import { Link } from "react-router-dom";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import Terms from "./Terms";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/button";
import UserVerification from "./UserVerification";

const Signup = () => {
  const [formValues, setFormValues] = useState({
    fname: "",
    lname: "",
    email: "",
    password: "",
    termsAccepted: false,
  });
  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormValues((prevValues) => ({
      ...prevValues,
      [id]: type === "checkbox" ? checked : value,
    }));
  };
  const [isValid, setIsValid] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { fname, lname, email, password, termsAccepted } = formValues;

    if (!fname || !lname || !email || !password) {
      toast.info("All fields are required");
      // showToastMessage('info', 'not valid');
      return;
    }
    if (!termsAccepted) {
      toast.info("You must accept the terms and conditions.");
      return;
    }

    try {
      setIsValid(true);
    } catch (error) {
      console.error(error);
    }
  };

  const renderInput = (id, type, placeholder) => (
    <input
      id={id}
      type={type}
      placeholder={placeholder}
      value={formValues[id]}
      onChange={handleChange}
      className="h-10 w-full rounded-md border border-input bg-gray-800 px-3 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    />
  );

  return (
    <div className="container flex h-screen items-center justify-center px-4">
      <div>
        <Link
          to="/"
          className="absolute right-5 top-5 text-sm font-medium hover:underline"
        >
          Signin
        </Link>
      </div>

      <div className="w-full max-w-md p-8 rounded-lg shadow-md">
        <div className="flex flex-col space-y-6">
          <div className="text-center">
            <h1 className="text-2xl font-semibold">Create an account</h1>
            <p className="text-sm text-muted-foreground">
              Enter your details below to create your account
            </p>
          </div>

          <form className="grid gap-4" onSubmit={handleSubmit}>
            <div className="grid gap-3">
              <div className="flex gap-3">
                {renderInput("fname", "text", "First Name")}
                {renderInput("lname", "text", "Last Name")}
              </div>
              {renderInput("email", "email", "name@email.com")}
              {renderInput("password", "password", "Password")}
            </div>
            <div className="border"></div>
            {isValid ? (
              <Dialog>
                <DialogTrigger>
                  <Button
                    type="submit"
                    className="h-12 w-full max-w-md flex items-center justify-center rounded-md bg-gray-800 border border-white-500 text-sm text-white shadow-md hover:bg-gray-700 hover:shadow-lg transition-all duration-200"
                  >
                    Signup
                  </Button>
                </DialogTrigger>
                <DialogHeader>
                  {/* <DialogHeader></DialogHeader> */}
                </DialogHeader>
                <DialogContent>
                  {/* <DialogHeader>
                    <DialogTitle>Verify Your Account</DialogTitle>
                  </DialogHeader> */}
                  <UserVerification value={formValues} />
                </DialogContent>
              </Dialog>
            ) : (
              <Button
                type="submit"
                className="h-12 w-full max-w-md flex items-center justify-center rounded-md bg-gray-800 border border-white-500 text-sm text-white shadow-md hover:bg-gray-700 hover:shadow-lg transition-all duration-200"
              >
                Signup
              </Button>
            )}
          </form>

          <div className="flex text-center text-muted-foreground gap-x-1.5 items-center">
            <input
              type="checkbox"
              id="termsAccepted"
              checked={formValues.termsAccepted}
              onChange={handleChange}
            />
            <Label htmlFor="termsAccepted" className="text-x">
              <Dialog>
                <DialogTrigger>
                  <p className="underline text-xs hover:text-primary font-semibold">
                    Accept Terms & Condition
                  </p>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Terms & Condition</DialogTitle>
                  </DialogHeader>
                  <Terms />
                </DialogContent>
              </Dialog>
            </Label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
