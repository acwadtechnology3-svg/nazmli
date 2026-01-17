import { Globe, Menu, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "البرامج", href: "#programs", isLink: false },
    { label: "مجالات العمل", href: "/industries", isLink: true },
    { label: "الأسعار", href: "#pricing", isLink: false },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* CTA Button - Left side for RTL */}
          <div className="flex items-center gap-3">
            <Link to="/signup">
              <Button variant="cta" size="lg" className="hidden md:flex">
                ابدأ الاستخدام مجانًا
              </Button>
            </Link>
            <span className="hidden md:block text-xs text-muted-foreground">
              دون الحاجة لبطاقة ائتمان
            </span>
          </div>

          {/* Center Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/login" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <BarChart3 className="w-4 h-4" />
              <span>تسجيل الدخول</span>
            </Link>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <Globe className="w-5 h-5" />
            </button>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <Menu className="w-5 h-5" />
            </button>
            {navItems.map((item) => (
              item.isLink ? (
                <Link
                  key={item.label}
                  to={item.href}
                  className="text-foreground font-medium hover:text-accent transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-foreground font-medium hover:text-accent transition-colors"
                >
                  {item.label}
                </a>
              )
            ))}
          </nav>

          {/* Logo - Right side for RTL */}
          <div className="flex items-center gap-3">
            <Link to="/">
              <h1 className="text-3xl md:text-4xl font-bold text-primary">دفترة</h1>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="w-6 h-6 text-foreground" />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                item.isLink ? (
                  <Link
                    key={item.label}
                    to={item.href}
                    className="text-foreground font-medium py-2 hover:text-accent transition-colors text-right"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-foreground font-medium py-2 hover:text-accent transition-colors text-right"
                  >
                    {item.label}
                  </a>
                )
              ))}
              <Link to="/login" className="text-muted-foreground py-2 text-right">
                تسجيل الدخول
              </Link>
              <Link to="/signup">
                <Button variant="cta" className="mt-4 w-full">
                  ابدأ الاستخدام مجانًا
                </Button>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
