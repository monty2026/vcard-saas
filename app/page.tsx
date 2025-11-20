import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-background via-background to-primary/10">
      <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-6xl font-bold bg-gradient-to-l from-primary to-blue-400 bg-clip-text text-transparent">
            أعلاناتك
          </h1>
          <p className="text-2xl text-muted-foreground">
            منصة التسويق بالذكاء الاصطناعي
          </p>
        </div>

        <p className="text-lg text-foreground/80 max-w-2xl mx-auto leading-relaxed">
          أنشئ إعلانات احترافية، صور مذهلة، فيديوهات ترويجية، وصفحات هبوط كاملة
          باستخدام الذكاء الاصطناعي. انشر على جميع منصات التواصل الاجتماعي بضغطة
          زر واحدة.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <Link href="/onboarding">
            <Button size="lg" className="text-lg px-8 py-6">
              ابدأ الآن مجاناً
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline" className="text-lg px-8 py-6">
              تسجيل الدخول
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
          <div className="p-6 rounded-lg bg-card border border-border">
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="text-xl font-bold mb-2">توليد الصور بالذكاء الاصطناعي</h3>
            <p className="text-muted-foreground">
              أنشئ صور إعلانات احترافية باستخدام Nano Banana Pro
            </p>
          </div>

          <div className="p-6 rounded-lg bg-card border border-border">
            <div className="text-4xl mb-4">🎬</div>
            <h3 className="text-xl font-bold mb-2">فيديوهات ترويجية</h3>
            <p className="text-muted-foreground">
              حول صورك إلى فيديوهات متحركة باستخدام Veo 3
            </p>
          </div>

          <div className="p-6 rounded-lg bg-card border border-border">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-bold mb-2">نشر تلقائي</h3>
            <p className="text-muted-foreground">
              انشر على Meta وTwitter وLinkedIn بنقرة واحدة
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
