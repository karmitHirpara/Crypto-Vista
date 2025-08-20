import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { login } from "@/redux/Auth/Action";
import showToastMessage from "../Toast/Toastify";
import LogInButton from "./LogInButton";
import Terms from "./Terms";
// import ForgotPasswordForm from "./ForgotPasswordForm";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const Signin = () => {
  const dispatch = useDispatch();
  const [formValues, setFormValues] = useState({ email: "", password: "" });
  const { auth } = useSelector((state) => state.auth);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormValues((prevValues) => ({ ...prevValues, [id]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const { email, password } = formValues;
    if (!email || !password) {
      toast.info("All fields are required.");
      return;
    }
    if (!email.endsWith("@gmail.com") && email.length > 10) {
      toast.info("Please enter a valid email address.");
      return;
    }
    try {
      dispatch(login({ userData: formValues }));
    } catch (error) {
      showToastMessage({ value: "error", msg: auth.error || error.message });
    }
  };

  return (
    <div className="container flex items-center justify-center h-screen px-4">
      <Link
        to="/signup"
        className="absolute text-sm font-medium right-5 top-5 hover:underline"
      >
        Signup
      </Link>
      <div className="w-full max-w-md p-8 text-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className="text-2xl font-semibold">Welcome back!</h1>
          <p className="text-sm text-gray-400">
            Please enter your details to access your account.
          </p>
        </div>
        <form className="mt-6 space-y-4" onSubmit={onSubmit}>
          <input
            id="email"
            type="email"
            placeholder="name@example.com"
            value={formValues.email}
            onChange={handleChange}
            className="w-full p-2 text-white placeholder-gray-400 bg-gray-800 border rounded"
          />
          <input
            id="password"
            type="password"
            placeholder="Password"
            value={formValues.password}
            onChange={handleChange}
            className="w-full p-2 text-white placeholder-gray-400 bg-gray-800 border rounded"
          />
          {/* <div className="flex justify-end text-sm">
            <Dialog>
              <DialogTrigger>
                <p className="text-xs text-gray-500 hover:underline">
                  Forgot Password?
                </p>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Forgot Password</DialogTitle>
                </DialogHeader>
                <ForgotPasswordForm />
              </DialogContent>
            </Dialog>
          </div> */}
          <Button
            className="flex items-center justify-center w-full h-12 max-w-md text-sm text-white transition-all duration-200 bg-gray-800 border rounded-md shadow-md border-white-500 hover:bg-gray-700 hover:shadow-lg"
            // type="submit"
            onSubmit={onSubmit}
          >
            Sign in
          </Button>
        </form>
        <div className="py-2 mt-2 text-xs text-center">Or continue with</div>
        <LogInButton />
        <div className="mt-4 text-xs text-center text-gray-400">
          By clicking continue, you agree to our &nbsp;
          <Dialog>
            <DialogTrigger>
              <span className="underline cursor-pointer">
                {" "}
                Terms & Condition
              </span>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Terms & Condition</DialogTitle>
              </DialogHeader>
              <Terms />
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
};

export default Signin;
