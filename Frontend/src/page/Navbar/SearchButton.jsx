import React, { useState } from "react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Link } from "react-router-dom";

const SearchButton = ({ open, setOpen }) => {


  React.useEffect(() => {
    const down = (e) => {
      if (e.key === "m" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prevOpen) => !prevOpen);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [setOpen]);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Watchlist", path: "/watchlist" },
    { name: "Activity", path: "/activity" },
    { name: "Wallet", path: "/wallet" },
    { name: "Payment Details", path: "/paymentdetails" },
    { name: "Withdrawal", path: "/withdrawal" },
    { name: "Account", path: "/profile" },
  ];

  return (
    <div className=" scroll-hidden">
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Menu">
            {menuItems.map((item, index) => (
              <CommandItem key={index} onSelect={() => setOpen(false)}>
                <Link to={item.path} className="w-full text-sm hover:underline">
                  {item.name}
                </Link>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </div>
  );
};

export default SearchButton;
