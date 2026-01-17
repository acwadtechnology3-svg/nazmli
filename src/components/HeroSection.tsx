import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const features = [
    "تجربة مجانية",
    "لا حاجة لبطاقة ائتمان",
    "جاهز للعمل فورًا",
    "شامل لجميع التطبيقات",
  ];

  return (
    <section className="hero-gradient min-h-screen pt-24 md:pt-32 pb-16 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-secondary/30 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-tight mb-8 animate-fade-up">
            نظام ERP متكامل لإدارة أعمالك
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-12 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            دفترة هو شريكك الرقمي الأمثل لإدارة جميع جوانب أعمالك. برنامج سحابي آمن بهوية عربية أصيلة وواجهة عصرية تدعم
            العربية والإنجليزية، يضمن سلامة بياناتك ويرافقك أينما كنت.{" "}
            <a href="#" className="text-accent underline hover:text-accent/80 transition-colors">
              أصدر الفواتير الإلكترونية المعتمدة
            </a>{" "}
            وأدر مبيعاتك، مخزونك، عملاءك، موظفيك، حساباتك، ودورة عملك من مكان واحد، مع حلول إدارة شاملة وقابلة للتخصيص لأكثر من 50 نشاط.
          </p>

          {/* CTA Button */}
          <div className="animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <Link to="/signup">
              <Button variant="cta" size="xl" className="shadow-lg hover:shadow-xl transition-all">
                ابدأ الاستخدام مجانًا
              </Button>
            </Link>
          </div>

          {/* Features List */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 mt-12 animate-fade-up" style={{ animationDelay: "0.6s" }}>
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="text-foreground font-medium">{feature}</span>
                <Sparkles className="w-5 h-5 text-accent" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
