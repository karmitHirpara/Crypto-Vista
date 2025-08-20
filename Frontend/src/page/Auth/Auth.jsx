import "./Auth.css";
import SignUpForm from "./SignUpForm";
import { Button } from "@/components/ui/button";
import { useLocation, useNavigate } from "react-router-dom";
import SigninForm from "./SigninForm";
import ForgotPasswordForm from "../Auth1/ForgotPasswordForm";

const Auth = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="h-screen relative authContainer">
      <div className="absolute top-0 right-0 left-0 bottom-0 bg-opacity-50 bg-[#030712]">
        <div
          className="bgBlure absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
            flex flex-col items-center justify-center h-[35rem] w-[32rem] rounded-md z-50 bg-transparent
             bg-opacity-50 shadow-2xl shadow-white"
        >
          <h1 className="text-6xl font-bold pb-9">TradeNest</h1>

          {location.pathname === "/signup" ? (
            <section className="w-full">
              <SignUpForm />
              <div className="flex items-center justify-center mt-4">
                <span>Already have an account?</span>
                <Button
                  onClick={() => navigate("/signin")}
                  variant="ghost"
                  className="bg-inherit mx-5 border border-gray-500"
                >
                  Sign In
                </Button>
              </div>
            </section>
          ) : location.pathname === "/signin" ? (
            <section className="w-full">
              <SigninForm />
              <div className="flex items-center justify-center mt-4">
                <span>Dont have an account?</span>
                <Button
                  onClick={() => navigate("/signup")}
                  variant="ghost"
                  className="bg-inherit mx-5 border border-gray-500"
                >
                  Sign Up
                </Button>
              </div>

              <div className="w-full py-5 mt-5">
                <Button
                  onClick={() => navigate("/forgot-password")}
                  variant="outline"
                  className="bg-inherit border border-gray-500"
                >
                  Forgot Password
                </Button>
              </div>
            </section>
          ) : location.pathname === "/forgot-password" ? (
            <section className="w-full">
              <ForgotPasswordForm />
              <div className="flex items-center justify-center mt-4">
                <Button
                  onClick={() => navigate("/signin")}
                  variant="ghost"
                  className="bg-inherit mx-5 border border-gray-500"
                >
                  Back to Sign In
                </Button>
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default Auth;
