import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const links = {
    products: [
      { label: "الفواتير الإلكترونية", href: "#" },
      { label: "إدارة المخزون", href: "#" },
      { label: "المحاسبة", href: "#" },
      { label: "إدارة الموارد البشرية", href: "#" },
    ],
    company: [
      { label: "عن دفترة", href: "#" },
      { label: "وظائف", href: "#" },
      { label: "المدونة", href: "#" },
      { label: "الشركاء", href: "#" },
    ],
    support: [
      { label: "مركز المساعدة", href: "#" },
      { label: "الدروس التعليمية", href: "#" },
      { label: "تواصل معنا", href: "#" },
      { label: "حالة النظام", href: "#" },
    ],
  };

  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold mb-4">دفترة</h2>
            <p className="text-primary-foreground/80 mb-6 leading-relaxed">
              نظام ERP متكامل لإدارة أعمالك بسهولة واحترافية
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 flex-row-reverse">
                <span className="text-primary-foreground/80">info@daftra.com</span>
                <Mail className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-3 flex-row-reverse">
                <span className="text-primary-foreground/80">+966 12 345 6789</span>
                <Phone className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-3 flex-row-reverse">
                <span className="text-primary-foreground/80">الرياض، المملكة العربية السعودية</span>
                <MapPin className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-right">المنتجات</h3>
            <ul className="space-y-3">
              {links.products.map((link, index) => (
                <li key={index} className="text-right">
                  <a
                    href={link.href}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-right">الشركة</h3>
            <ul className="space-y-3">
              {links.company.map((link, index) => (
                <li key={index} className="text-right">
                  <a
                    href={link.href}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-right">الدعم</h3>
            <ul className="space-y-3">
              {links.support.map((link, index) => (
                <li key={index} className="text-right">
                  <a
                    href={link.href}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-primary-foreground/60 text-sm">
              © 2024 دفترة. جميع الحقوق محفوظة
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground text-sm transition-colors">
                سياسة الخصوصية
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground text-sm transition-colors">
                الشروط والأحكام
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
