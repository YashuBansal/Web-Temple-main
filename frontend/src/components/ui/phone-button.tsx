import React from "react";
import { Phone } from "lucide-react";
import { cn } from "@/lib/utils";

interface CallButtonProps {
  phoneNumber?: string;
  className?: string;
}

export const PhoneButton = ({
  phoneNumber = "9541628007",
  className,
}: CallButtonProps) => {
  const handleClick = () => {
    window.open(`tel:${phoneNumber}`, "_self");
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        "fixed bottom-16 right-3 lg:bottom-24 lg:right-6 z-50",
        "w-10 h-10 lg:w-12 lg:h-12 rounded-full",
        "bg-green-600 hover:bg-green-700",
        "text-white shadow-lg hover:shadow-xl",
        "transition-all duration-500",
        "animate-bounce hover:animate-none",
        "flex items-center justify-center",
        "focus:outline-none focus:ring-4 focus:ring-green-600/30",
        className
      )}
      aria-label="Call us"
    >
      <Phone className="h-5 w-5 lg:h-6 lg:w-6" />
    </button>
  );
};
