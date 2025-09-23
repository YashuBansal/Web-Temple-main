import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MessageCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface EnquiryFormData {
  name: string;
  phone: string;
  topic: string;
  message?: string;
}

interface EnquiryDialogProps {
  trigger?: React.ReactNode;
}

export function EnquiryDialog({ trigger }: EnquiryDialogProps) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<EnquiryFormData>({
    defaultValues: {
      name: "",
      phone: "",
      topic: "",
      message: "",
    },
  });

  const onSubmit = async (data: EnquiryFormData) => {
    setIsLoading(true);

    // Simulate form submission (since no backend is connected)
    setTimeout(() => {
      console.log("Enquiry submitted:", data);
      toast.success("Enquiry sent successfully! We will get back to you soon.");
      form.reset();
      setOpen(false);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
         {trigger ?? (
        <Button
          variant="outline"
          className="hover:bg-primary hover:text-primary-foreground transition-colors btn-primary text-lg py-4"
        >
          <MessageCircle className="h-4 w-4 mr-2" />
          Enquiry
        </Button>
         )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-surface backdrop-blur-lg border border-border/50 shadow-lg max-h-[80vh] flex flex-col">
        <DialogHeader className="shrink-0">
          <DialogTitle className="flex items-center gap-2 text-primary">
            <MessageCircle className="h-5 w-5 text-foreground" />
            Send Enquiry
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Fill out the form below and we'll get back to you as soon as
            possible.
          </DialogDescription>
        </DialogHeader>

        <div className="overflow-y-auto pr-2 -mr-2 flex-1">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                rules={{ required: "Name is required" }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your full name"
                        {...field}
                        className="focus:ring-primary bg-foreground text-background"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                rules={{
                  required: "Phone number is required",
                  pattern: {
                    value: /^[0-9+\-\s()]+$/,
                    message: "Please enter a valid phone number",
                  },
                }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your phone number"
                        {...field}
                        className="focus:ring-primary bg-foreground text-background"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="topic"
                rules={{ required: "Topic is required" }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Enquiry Topic</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="What is your enquiry about?"
                        {...field}
                        className="focus:ring-primary bg-foreground text-background"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Additional Message (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Please provide more details about your enquiry..."
                        className="min-h-[80px] focus:ring-primary bg-foreground text-background"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </div>
        <div className="flex gap-3 bottom-0 bg-surface mb-0">
          <Button
            type="button"
            variant="outline"
            onClick={() => setOpen(false)}
            className="flex-1 bg-foreground text-background hover:bg-foreground/90"
          >
            Cancel
          </Button>
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1"
          >
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary hover:bg-background/90"
            >
              {isLoading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="h-4 w-4 border-2 border-white border-t-transparent rounded-full"
                />
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Send Enquiry
                </>
              )}
            </Button>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
