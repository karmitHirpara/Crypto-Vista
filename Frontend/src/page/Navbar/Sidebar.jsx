import { Button } from "@/components/ui/button";
import { SheetClose } from "@/components/ui/sheet";
import { logOut } from "@/redux/Auth/Action";
import {
  ActivityLogIcon,
  BookmarkIcon,
  DashboardIcon,
  ExitIcon,
  HomeIcon,
  PersonIcon,
} from "@radix-ui/react-icons";
import { CreditCardIcon, LandmarkIcon, WalletIcon } from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const menu = [
  { name: "Home", path: "/", icon: <HomeIcon className="h-6 w-6 " /> },
  {
    name: "Protfolio",
    path: "/portfolio",
    icon: <DashboardIcon className="h-6 w-6 " />,
  },
  {
    name: "Watchlist",
    path: "/watchlist",
    icon: <BookmarkIcon className="h-6 w-6 " />,
  },
  {
    name: "Activity",
    path: "/activity",
    icon: <ActivityLogIcon className="h-6 w-6 " />,
  },
  {
    name: "Wallet",
    path: "/wallet",
    icon: <WalletIcon className="h-6 w-6 " />,
  },
  {
    name: "Payment Details",
    path: "/paymentdetails",
    icon: <LandmarkIcon className="h-6 w-6 " />,
  },
  {
    name: "Withdrawal",
    path: "/withdrawal",
    icon: <CreditCardIcon className="h-6 w-6 " />,
  },
  {
    name: "Profile",
    path: "/profile",
    icon: <PersonIcon className="h-6 w-6 " />,
  },
  { name: "Logout", path: "/", icon: <ExitIcon className="h-6 w-6 " /> },
];

const Sidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogOut = () => {
    dispatch(logOut());
  };

  return (
    <div className="mt-10 space-y-6 rounded-sm">
      {menu.map((item) => (
        <div key={item.name}>
          <SheetClose className="w-full">
            <Button
              variant="outline"
              className="flex items-center gap-5 py-6 w-full"
              onClick={() => {
                navigate(item.path);
                // <Link to={item.path}>{item.name}</Link>
                if (item.name == "Logout") {
                  handleLogOut();
                }
              }}
            >
              <p className="text-white">{item.icon}</p>
              <p>{item.name}</p>
            </Button>
          </SheetClose>
        </div>
      ))}
    </div>
  );
};

export default Sidebar;
