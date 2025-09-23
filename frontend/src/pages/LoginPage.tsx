import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Eye, EyeOff, Lock, Phone, Shield, ArrowLeft } from "lucide-react";


export default function LoginPage () {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [currentView, setCurrentView] = useState<"login" | "signup" | "forgot" | "otp">("login");
  const [previousView, setPreviousView] = useState<"login" | "signup" | "forgot">("login");
  const [formData, setFormData] = useState({
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    otp: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentView === "login") {
      console.log("Login with phone:", formData.phoneNumber);
      setPreviousView("login");
      setCurrentView("otp");
    } else if (currentView === "signup") {
      console.log("Signup with phone:", formData.phoneNumber);
      setPreviousView("signup");
      setCurrentView("otp");
    } else if (currentView === "forgot") {
      console.log("Reset password for:", formData.phoneNumber);
      setPreviousView("forgot");
      setCurrentView("otp");
    } else if (currentView === "otp") {
      console.log("OTP verification:", formData.otp);
      // Success - would redirect to dashboard
    }
  };

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const getTitle = () => {
    switch (currentView) {
      case "login": return "Welcome Back";
      case "signup": return "Create Account";
      case "forgot": return "Reset Password";
      case "otp": return "Verify Phone";
      default: return "Welcome";
    }
  };

  const getDescription = () => {
    switch (currentView) {
      case "login": return "Sign in with your phone number";
      case "signup": return "Create your new account";
      case "forgot": return "Enter your phone number to reset password";
      case "otp": return `Enter the verification code sent to ${formData.phoneNumber}`;
      default: return "";
    }
  };

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-fade-in">
        <Card className="border-0 shadow-card-hover bg-surface backdrop-blur-sm">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto w-16 h-16 bg-gradient-hover rounded-full flex items-center justify-center animate-scale-in">
              <Shield className="w-8 h-8" />
            </div>
            <CardTitle className="text-3xl font-bold bg-primary bg-clip-text text-transparent">
              {getTitle()}
            </CardTitle>
            <CardDescription className="text-lg">
              {getDescription()}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {currentView === "otp" ? (
                <div className="space-y-6 animate-fade-in">
                  {/* OTP Field */}
                  <div className="space-y-4">
                    <Label className="text-sm font-medium text-center block">
                      Enter 6-digit verification code
                    </Label>
                    <div className="flex justify-center">
                      <InputOTP
                        maxLength={6}
                        value={formData.otp}
                        onChange={(value) => handleInputChange("otp", value)}
                      >
                        <InputOTPGroup>
                          <InputOTPSlot index={0} />
                          <InputOTPSlot index={1} />
                          <InputOTPSlot index={2} />
                          <InputOTPSlot index={3} />
                          <InputOTPSlot index={4} />
                          <InputOTPSlot index={5} />
                        </InputOTPGroup>
                      </InputOTP>
                    </div>
                  </div>

                  {/* Verify Button */}
                  <Button
                    type="submit"
                    className="w-full bg-gradient-hover hover:opacity-90 transition-all duration-300 transform hover:scale-[1.02] shadow-primary"
                    size="lg"
                    disabled={formData.otp.length !== 6}
                  >
                    Verify & {previousView === "forgot" ? "Reset Password" : "Continue"}
                  </Button>

                  {/* Back Button */}
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full flex items-center gap-2"
                    onClick={() => setCurrentView("login")}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </Button>

                  {/* Resend Code */}
                  <div className="text-center">
                    <Button variant="link" className="text-sm text-muted-foreground">
                      Didn't receive code? Resend
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 animate-fade-in">
                  {/* Phone Number Field */}
                  <div className="space-y-2">
                    <Label htmlFor="phoneNumber" className="text-sm font-medium flex items-center gap-2">
                      <Phone className="w-4 h-4 text-primary" />
                      Phone Number
                    </Label>
                    <Input
                      id="phoneNumber"
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      value={formData.phoneNumber}
                      onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                      className="transition-all duration-300 focus:shadow-primary/20 focus:shadow-lg bg-foreground text-background"
                      required
                    />
                  </div>

                  {/* Password Fields for Login and Signup */}
                  {currentView !== "forgot" && (
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-sm font-medium flex items-center gap-2 ">
                        <Lock className="w-4 h-4 text-primary" />
                        Password
                      </Label>
                      <div className="relative">
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter your password"
                          value={formData.password}
                          onChange={(e) => handleInputChange("password", e.target.value)}
                          className="pr-10 transition-all duration-300 focus:shadow-primary/20 focus:shadow-lg bg-foreground text-background"
                          required
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4 text-muted-foreground" />
                          ) : (
                            <Eye className="w-4 h-4 text-muted-foreground" />
                          )}
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Confirm Password for Signup */}
                  {currentView === "signup" && (
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-medium flex items-center gap-2">
                        <Lock className="w-4 h-4 text-primary" />
                        Confirm Password
                      </Label>
                      <div className="relative">
                        <Input
                          id="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="Confirm your password"
                          value={formData.confirmPassword}
                          onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                          className="pr-10 transition-all duration-300 focus:shadow-primary/20 focus:shadow-lg bg-foreground text-background"
                          required
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                          {showConfirmPassword ? (
                            <EyeOff className="w-4 h-4 text-muted-foreground" />
                          ) : (
                            <Eye className="w-4 h-4 text-muted-foreground" />
                          )}
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    className="w-full bg-gradient-hover hover:opacity-90 transition-all duration-300 transform hover:scale-[1.02] shadow-primary"
                    size="lg"
                  >
                    {currentView === "login" && "Sign In"}
                    {currentView === "signup" && "Create Account"}
                    {currentView === "forgot" && "Send Reset Code"}
                  </Button>
                </div>
              )}
            </form>

            {/* Navigation Links */}
            {currentView !== "otp" && (
              <div className="mt-6 space-y-4 text-center animate-fade-in">
                {currentView === "login" && (
                  <div className="flex flex-col space-y-2">
                    <Button 
                      variant="link" 
                      className="text-sm"
                      onClick={() => setCurrentView("forgot")}
                    >
                      Forgot your password?
                    </Button>
                    <div className="text-sm text-muted-foreground">
                      Don't have an account?{" "}
                      <Button 
                        variant="link" 
                        className="p-0 h-auto text-primary"
                        onClick={() => setCurrentView("signup")}
                      >
                        Sign up here
                      </Button>
                    </div>
                  </div>
                )}

                {currentView === "signup" && (
                  <div className="text-sm text-muted-foreground">
                    Already have an account?{" "}
                    <Button 
                      variant="link" 
                      className="p-0 h-auto text-primary"
                      onClick={() => setCurrentView("login")}
                    >
                      Sign in here
                    </Button>
                  </div>
                )}

                {currentView === "forgot" && (
                  <div className="text-sm text-muted-foreground">
                    Remember your password?{" "}
                    <Button 
                      variant="link" 
                      className="p-0 h-auto text-primary"
                      onClick={() => setCurrentView("login")}
                    >
                      Back to login
                    </Button>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
