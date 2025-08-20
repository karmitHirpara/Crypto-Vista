import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import Sidebar from "./Sidebar";
import { useSelector } from "react-redux";
import { CgMenuGridO } from "react-icons/cg";
import SearchButton from "./SearchButton";

const Navbar = () => {
  const { auth } = useSelector((store) => store);
  const [isCommandMenuOpen, setIsCommandMenuOpen] = useState(false);

  return (
    <div className="w-full border-b sticky top-0 bg-gray-900 left-0 right-0 flex justify-between items-center z-50 px-4">
      <div className="flex items-center gap-3">
        <Sheet>
          <SheetTrigger>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full w-11 h-11"
            >
              <CgMenuGridO />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 border-r-0 flex flex-col">
            <SheetHeader>
              <SheetTitle>
                <div className="text-3xl flex justify-center items-center gap-2">
                  {/* <Avatar>
                    <AvatarImage src="src/img/bitcoin.png" alt="Bitcoin Icon" />
                    <AvatarFallback>KB</AvatarFallback>
                  </Avatar> */}
                  <div>
                    <span className="font-bold text-orange-700">TreadNest</span>
                  </div>
                </div>
              </SheetTitle>
            </SheetHeader>
            <Sidebar />
          </SheetContent>
        </Sheet>
        <p className="text-sm lg:text-base text-[#A9A9A9] font-semibold">
          TreadNest
        </p>
        <Button
          className="btn-primary rounded-full w-auto px-4 py-2"
          onClick={() => setIsCommandMenuOpen(true)}
        >
          Search
        </Button>
        <SearchButton open={isCommandMenuOpen} setOpen={setIsCommandMenuOpen} />
      </div>
      <Avatar>
        <AvatarFallback className="cursor-default">
          {auth.user.fname[0].toUpperCase()}
          {auth.user.lname[0].toUpperCase()}
        </AvatarFallback>
      </Avatar>
    </div>
  );
};

export default Navbar;
