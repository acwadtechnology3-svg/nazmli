import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Eye, EyeOff } from "lucide-react";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Frontend only - no actual login
    console.log("Login submitted:", formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary/30 via-background to-accent/5" dir="rtl">
      {/* Header */}
      <header className="py-4 px-6">
        <div className="container mx-auto flex items-center justify-between">
          <Link to="/" className="text-accent hover:underline text-sm">
            الرئيسية
          </Link>
          <Link to="/" className="text-3xl font-bold text-primary">
            دفترة
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto bg-card rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-primary text-center mb-8">
            تسجيل الدخول إلى حسابك
          </h1>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <Input
                type="email"
                placeholder="البريد الإلكتروني *"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="text-right h-12 border-border focus:border-primary"
                required
              />
            </div>

            {/* Password */}
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="كلمة السر *"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                className="text-right h-12 border-border focus:border-primary pr-4 pl-12"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <a href="#" className="text-accent hover:underline text-sm">
                نسيت كلمة المرور؟
              </a>
              <div className="flex items-center gap-2">
                <label htmlFor="remember" className="text-sm text-foreground cursor-pointer">
                  تذكرني
                </label>
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                />
              </div>
            </div>

            {/* Submit Button */}
            <Button type="submit" className="w-full h-14 text-lg bg-primary hover:bg-primary/90">
              تسجيل الدخول
            </Button>
          </form>

          {/* Sign Up Link */}
          <p className="text-center mt-6">
            <span className="text-muted-foreground">لا تملك حساباً؟</span>{" "}
            <Link to="/signup" className="text-accent hover:underline font-medium">
              إنشاء حساب
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Login;
