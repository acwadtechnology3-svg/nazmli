import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const PricingSection = () => {
  const plans = [
    {
      name: "أساسي",
      price: "49",
      period: "شهريًا",
      features: [
        "الفواتير الإلكترونية",
        "إدارة العملاء",
        "تقارير أساسية",
        "مستخدم واحد",
        "دعم عبر البريد",
      ],
      popular: false,
    },
    {
      name: "احترافي",
      price: "99",
      period: "شهريًا",
      features: [
        "جميع مميزات الأساسي",
        "إدارة المخزون",
        "المحاسبة والحسابات",
        "5 مستخدمين",
        "دعم مباشر",
        "تقارير متقدمة",
      ],
      popular: true,
    },
    {
      name: "مؤسسي",
      price: "199",
      period: "شهريًا",
      features: [
        "جميع مميزات الاحترافي",
        "مستخدمين غير محدود",
        "API متقدم",
        "تخصيص كامل",
        "مدير حساب مخصص",
        "تدريب متخصص",
      ],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            خطط أسعار مرنة
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            اختر الخطة المناسبة لحجم عملك وابدأ مجانًا
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-2xl border-2 transition-all duration-300 ${
                plan.popular
                  ? "border-success bg-background shadow-xl scale-105"
                  : "border-border bg-background hover:border-accent/50 hover:shadow-lg"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-success text-success-foreground text-sm font-medium px-4 py-1 rounded-full">
                    الأكثر شيوعًا
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-xl font-bold text-primary mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-primary">{plan.price}</span>
                  <span className="text-muted-foreground">ر.س</span>
                  <span className="text-muted-foreground">/ {plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3 text-right flex-row-reverse">
                    <span className="text-foreground">{feature}</span>
                    <Check className="w-5 h-5 text-success flex-shrink-0" />
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? "cta" : "outline"}
                className="w-full"
                size="lg"
              >
                ابدأ الآن
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
