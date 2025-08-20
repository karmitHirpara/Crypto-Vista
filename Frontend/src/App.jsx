import "./App.css";
import Home from "./page/Home/Home";
import { Route, Routes } from "react-router-dom";
import Portfolio from "./page/Portfolio/Portfolio";
import Activity from "./page/Activity/Activity";
import Withdrawal from "./page/Withdrawal/Withdrawal";
import PaymentDetails from "./page/Payment-Details/PaymentDetails";
import StockDetails from "./page/Stock-Details/StockDetails";
import Profile from "./page/Profile/Profile";
import WatchList from "./page/WatchList/WatchList";
import Notfound from "./page/Notfound/Notfound";
import Wallet from "./page/Wallet/Wallet";
import { useEffect } from "react";
import ForgotPasswordForm from "./page/Auth1/ForgotPasswordForm";
import { useDispatch, useSelector } from "react-redux";
import { getUser } from "./redux/Auth/Action";
import Navbar from "./page/Navbar/Navbar";
import Signin from "./page/Auth1/Signin";
import Signup from "./page/Auth1/Signup";
// import ForgotPassword from "./page/Auth1/ForgotPass";

function App() {
  const { auth } = useSelector((store) => store);
  const dispatch = useDispatch();

  const jwt = localStorage.getItem("jwt");

  useEffect(() => {
    if (jwt) {
      dispatch(getUser(jwt));
    }
  }, [jwt, dispatch]);

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     localStorage.setItem("heartbeat", Date.now());
  //   }, 10000);

  //   return () => clearInterval(interval);
  // }, []);

  window.onunload = () => {
    window.MyStorage.clear();
  };

  return (
    <>
      {auth?.user && <Navbar />}
      <Routes>
        {auth?.user ? (
          <>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/activity" element={<Activity />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="/withdrawal" element={<Withdrawal />} />
            <Route path="/paymentdetails" element={<PaymentDetails />} />
            <Route path="/market/:id" element={<StockDetails />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/watchlist" element={<WatchList />} />
            {/* <Route path="/forgot-password" element={<ForgotPassword />} /> */}
            <Route path="/*" element={<Notfound />} />
          </>
        ) : (
          <>
            <Route path="/" element={<Signin />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPasswordForm />} />
            <Route path="/*" element={<Notfound />} />
          </>
        )}
      </Routes>
    </>
  );
}

export default App;
