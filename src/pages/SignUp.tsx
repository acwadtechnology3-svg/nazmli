import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff, ChevronDown } from "lucide-react";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    companyName: "",
    email: "",
    phone: "",
    subdomain: "",
    password: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Frontend only - no actual signup
    console.log("Form submitted:", formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary/30 via-background to-accent/5" dir="rtl">
      {/* Header */}
      <header className="py-4 px-6">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="text-muted-foreground hover:text-foreground text-sm">
              English
            </button>
            <Link to="/" className="text-accent hover:underline text-sm">
              الرئيسية
            </Link>
          </div>
          <Link to="/" className="text-3xl font-bold text-primary">
            دفترة
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto bg-card rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-primary text-center mb-8">
            إنشاء حساب
          </h1>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Company Name */}
            <div>
              <Input
                type="text"
                placeholder="الاسم التجاري *"
                value={formData.companyName}
                onChange={(e) =>
                  setFormData({ ...formData, companyName: e.target.value })
                }
                className="text-right h-12 border-border focus:border-accent"
                required
              />
            </div>

            {/* Email */}
            <div>
              <Input
                type="email"
                placeholder="البريد الإلكتروني *"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="text-right h-12 border-border focus:border-accent"
                required
              />
            </div>

            {/* Phone */}
            <div className="flex gap-2">
              <div className="flex-1">
                <Input
                  type="tel"
                  placeholder="رقم الجوال *"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="text-right h-12 border-border focus:border-accent"
                  required
                />
              </div>
              <button
                type="button"
                className="flex items-center gap-1 px-3 h-12 border border-border rounded-md bg-background text-sm"
              >
                <span>🇪🇬</span>
                <span>+20</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* Subdomain */}
            <div className="flex items-center gap-0">
              <span className="text-muted-foreground text-sm bg-muted px-3 h-12 flex items-center rounded-r-none rounded-l-md border border-l-0 border-border">
                .daftra.com
              </span>
              <Input
                type="text"
                placeholder="صفحة الدخول *"
                value={formData.subdomain}
                onChange={(e) =>
                  setFormData({ ...formData, subdomain: e.target.value })
                }
                className="text-right h-12 border-border focus:border-accent rounded-l-none flex-1"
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
                className="text-right h-12 border-border focus:border-accent pr-4 pl-12"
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

            {/* Submit Button */}
            <Button type="submit" variant="cta" className="w-full h-14 text-lg">
              ابدأ الاستخدام مجاناً
            </Button>
          </form>

          {/* Terms */}
          <p className="text-center text-sm text-muted-foreground mt-4">
            بتسجيلك، فإنك توافق على{" "}
            <a href="#" className="text-accent hover:underline">
              الشروط و الأحكام
            </a>{" "}
            و{" "}
            <a href="#" className="text-accent hover:underline">
              سياسة الخصوصية
            </a>
            .
          </p>

          {/* Login Link */}
          <p className="text-center mt-6">
            <span className="text-muted-foreground">هل لديك حساب؟</span>{" "}
            <Link to="/login" className="text-accent hover:underline font-medium">
              تسجيل الدخول
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default SignUp;
