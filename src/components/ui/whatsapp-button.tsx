import React from 'react';
import { MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
interface WhatsAppButtonProps {
    phoneNumber?: string;
    message?: string;
    className?: string;
}
export const WhatsAppButton = ({
    phoneNumber = "9541628007",
    message = "Hello! I'm interested in your services.",
    className
    }: WhatsAppButtonProps) => {
        const handleClick = () => {
        const encodedMessage = encodeURIComponent (message);
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
        window.open(whatsappUrl, '_blank');
    };
return (
<button
onClick={handleClick}
className={cn(
    "fixed bottom-3 right-3 lg:bottom-6 lg:right-6 z-50",
    "w-10 h-10 lg:w-14 lg:h-14 rounded-full",
    "bg-[#25D366] hover:bg-[#20b55a]",
    "text-white shadow-lg hover:shadow-xl",
    "transition-all duration-300",
    "animate-bounce hover:animate-none",
    "flex items-center justify-center",
    "focus: outline-none focus:ring-4 focus:ring-[#25D366]/30",
    className
  )}
  aria-label="Contact us on WhatsApp">
<MessageCircle className="h-5 w-5 lg:h-7 lg:w-7" />
</button>
);
};