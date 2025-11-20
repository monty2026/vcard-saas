"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";

const businessTypes = [
  { value: "ecommerce", label: "التجارة الإلكترونية" },
  { value: "services", label: "الخدمات" },
  { value: "clinic", label: "عيادة طبية" },
  { value: "restaurant", label: "مطعم" },
  { value: "education", label: "تعليم" },
  { value: "real-estate", label: "عقارات" },
  { value: "other", label: "أخرى" },
];

const marketingGoals = [
  { value: "sales", label: "زيادة المبيعات" },
  { value: "leads", label: "جمع العملاء المحتملين" },
  { value: "awareness", label: "الوعي بالعلامة التجارية" },
  { value: "engagement", label: "زيادة التفاعل" },
  { value: "traffic", label: "زيادة الزيارات" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    language: "ar",
    businessName: "",
    businessType: "",
    marketingGoal: "",
  });

  const handleSubmit = async () => {
    if (!formData.businessName || !formData.businessType || !formData.marketingGoal) {
      toast({
        title: "خطأ",
        description: "الرجاء ملء جميع الحقول المطلوبة",
        variant: "destructive",
      });
      return;
    }

    try {
      const response = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast({
          title: "تم بنجاح!",
          description: "تم إعداد حسابك بنجاح",
        });
        router.push("/dashboard");
      } else {
        throw new Error("Failed to save onboarding data");
      }
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء حفظ البيانات",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/10 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <div className="text-4xl font-bold mb-2 bg-gradient-to-l from-primary to-blue-400 bg-clip-text text-transparent">
            أعلاناتك
          </div>
          <CardTitle className="text-2xl">مرحباً بك!</CardTitle>
          <CardDescription>
            دعنا نبدأ بإعداد حسابك في بضع خطوات بسيطة
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Progress indicator */}
          <div className="flex justify-center gap-2 mb-6">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-2 w-16 rounded-full transition-colors ${
                  s <= step ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>

          {/* Step 1: Language */}
          {step === 1 && (
            <div className="space-y-4 animate-fade-in">
              <div>
                <Label className="text-lg font-semibold">اختر اللغة المفضلة</Label>
                <p className="text-sm text-muted-foreground mt-1">
                  يمكنك تغيير اللغة لاحقاً من الإعدادات
                </p>
              </div>
              <RadioGroup
                value={formData.language}
                onValueChange={(value) =>
                  setFormData({ ...formData, language: value })
                }
                className="grid grid-cols-2 gap-4"
              >
                <div>
                  <RadioGroupItem
                    value="ar"
                    id="ar"
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor="ar"
                    className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-6 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                  >
                    <span className="text-3xl mb-2">🇸🇦</span>
                    <span className="text-lg font-semibold">العربية</span>
                  </Label>
                </div>
                <div>
                  <RadioGroupItem
                    value="en"
                    id="en"
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor="en"
                    className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-6 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                  >
                    <span className="text-3xl mb-2">🇬🇧</span>
                    <span className="text-lg font-semibold">English</span>
                  </Label>
                </div>
              </RadioGroup>
              <Button onClick={() => setStep(2)} className="w-full" size="lg">
                التالي
              </Button>
            </div>
          )}

          {/* Step 2: Business Info */}
          {step === 2 && (
            <div className="space-y-4 animate-fade-in">
              <div>
                <Label htmlFor="businessName" className="text-lg font-semibold">
                  اسم النشاط التجاري
                </Label>
                <Input
                  id="businessName"
                  placeholder="مثال: متجر الأزياء العصرية"
                  value={formData.businessName}
                  onChange={(e) =>
                    setFormData({ ...formData, businessName: e.target.value })
                  }
                  className="mt-2"
                />
              </div>

              <div>
                <Label className="text-lg font-semibold">نوع النشاط التجاري</Label>
                <RadioGroup
                  value={formData.businessType}
                  onValueChange={(value) =>
                    setFormData({ ...formData, businessType: value })
                  }
                  className="grid grid-cols-2 gap-3 mt-2"
                >
                  {businessTypes.map((type) => (
                    <div key={type.value}>
                      <RadioGroupItem
                        value={type.value}
                        id={type.value}
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor={type.value}
                        className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                      >
                        {type.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setStep(1)}
                  variant="outline"
                  className="flex-1"
                  size="lg"
                >
                  السابق
                </Button>
                <Button
                  onClick={() => setStep(3)}
                  className="flex-1"
                  size="lg"
                  disabled={!formData.businessName || !formData.businessType}
                >
                  التالي
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Marketing Goal */}
          {step === 3 && (
            <div className="space-y-4 animate-fade-in">
              <div>
                <Label className="text-lg font-semibold">
                  ما هو هدفك التسويقي الرئيسي؟
                </Label>
                <p className="text-sm text-muted-foreground mt-1">
                  سنساعدك في إنشاء حملات مخصصة لتحقيق هدفك
                </p>
              </div>

              <RadioGroup
                value={formData.marketingGoal}
                onValueChange={(value) =>
                  setFormData({ ...formData, marketingGoal: value })
                }
                className="space-y-3"
              >
                {marketingGoals.map((goal) => (
                  <div key={goal.value}>
                    <RadioGroupItem
                      value={goal.value}
                      id={goal.value}
                      className="peer sr-only"
                    />
                    <Label
                      htmlFor={goal.value}
                      className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer text-lg"
                    >
                      {goal.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>

              <div className="flex gap-3">
                <Button
                  onClick={() => setStep(2)}
                  variant="outline"
                  className="flex-1"
                  size="lg"
                >
                  السابق
                </Button>
                <Button
                  onClick={handleSubmit}
                  className="flex-1"
                  size="lg"
                  disabled={!formData.marketingGoal}
                >
                  ابدأ إنشاء حملتك الآن
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
