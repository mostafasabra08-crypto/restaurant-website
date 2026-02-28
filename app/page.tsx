const menuSections = [
  {
    title: 'المقبلات الشهية',
    items: [
      {
        name: 'حمص بالطحينة',
        description: 'حمص ناعم مع زيت الزيتون والليمون الطازج.',
        price: '15 ر.س',
      },
      {
        name: 'تبولة خضراء',
        description: 'بقدونس طازج، برغل ناعم، رمان، ونعناع.',
        price: '18 ر.س',
      },
      {
        name: 'سمبوسة اللحم',
        description: 'سمبوسة مقرمشة محشوة بلحم متبل.',
        price: '12 ر.س',
      },
    ],
  },
  {
    title: 'الأطباق الرئيسية',
    items: [
      {
        name: 'مندي الدجاج',
        description: 'دجاج مدخن مع أرز بسمتي بالبهارات الخاصة.',
        price: '45 ر.س',
      },
      {
        name: 'كبسة لحم',
        description: 'لحم غنم مطهو ببطء مع أرز معطر.',
        price: '55 ر.س',
      },
      {
        name: 'مشاوي مشكلة',
        description: 'كباب، شيش طاووق، وريش مع صلصاتنا الخاصة.',
        price: '70 ر.س',
      },
    ],
  },
  {
    title: 'الحلويات',
    items: [
      {
        name: 'كنافة نابلسية',
        description: 'كنافة دافئة بالقشطة والفستق.',
        price: '22 ر.س',
      },
      {
        name: 'مهلبية زعفران',
        description: 'مهلبية ناعمة مع زعفران ومكسرات.',
        price: '16 ر.س',
      },
      {
        name: 'بقلاوة',
        description: 'طبقات مقرمشة بالعسل والفستق.',
        price: '20 ر.س',
      },
    ],
  },
]

const highlights = [
  {
    title: 'مكونات طازجة يومياً',
    description: 'نختار أجود الخضار واللحوم من الأسواق المحلية كل صباح.',
  },
  {
    title: 'جلسات عائلية مريحة',
    description: 'صالات واسعة بطابع شرقي فاخر تناسب جميع المناسبات.',
  },
  {
    title: 'توصيل سريع',
    description: 'خدمة توصيل تغطي معظم أحياء المدينة خلال 45 دقيقة.',
  },
]

const workingHours = [
  { day: 'السبت - الأربعاء', time: '12:00 ظهراً - 12:00 منتصف الليل' },
  { day: 'الخميس - الجمعة', time: '12:00 ظهراً - 1:00 بعد منتصف الليل' },
]

export default function HomePage() {
  return (
    <main className="bg-slate-50 text-slate-900" dir="rtl">
      <section className="relative overflow-hidden bg-gradient-to-l from-amber-700 via-orange-600 to-rose-500 text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -left-24 -top-20 h-72 w-72 rounded-full bg-white/30 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-white/20 blur-3xl" />
        </div>
        <div className="container relative mx-auto px-6 py-20 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-amber-100">
                مطعم دار الياسمين
              </p>
              <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">
                تجربة شرقية أصيلة بنكهات معاصرة في قلب المدينة
              </h1>
              <p className="mb-8 text-lg text-amber-50">
                من المقبلات الغنية إلى المشاوي الفاخرة، نقدّم لك رحلة ذوقية مع وصفات
                مستوحاة من تراثنا العربي.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-orange-700 shadow-lg transition hover:-translate-y-0.5"
                  href="#menu"
                >
                  تصفح القائمة
                </a>
                <a
                  className="rounded-full border border-white/70 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  href="tel:+966501112233"
                >
                  احجز طاولتك الآن
                </a>
              </div>
            </div>
            <div className="rounded-3xl bg-white/10 p-8 backdrop-blur">
              <div className="space-y-6">
                <div>
                  <p className="text-sm text-amber-100">العنوان</p>
                  <p className="text-lg font-semibold">الرياض - طريق الملك عبدالله</p>
                </div>
                <div>
                  <p className="text-sm text-amber-100">رقم التواصل</p>
                  <p className="text-lg font-semibold">+966 50 111 2233</p>
                </div>
                <div>
                  <p className="text-sm text-amber-100">واتساب الطلبات</p>
                  <p className="text-lg font-semibold">+966 50 444 8899</p>
                </div>
                <div className="rounded-2xl bg-white/15 p-4 text-sm">
                  خدمة توصيل مجانية للطلبات فوق 150 ر.س
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-3">
          {highlights.map((item) => (
            <div key={item.title} className="rounded-3xl bg-white p-8 shadow-lg">
              <h3 className="mb-3 text-xl font-bold text-orange-700">{item.title}</h3>
              <p className="text-sm text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="menu" className="bg-white">
        <div className="container mx-auto px-6 py-16">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold text-orange-600">قائمة الطعام</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              اكتشف أشهر أطباقنا المميزة
            </h2>
          </div>
          <div className="grid gap-10 lg:grid-cols-3">
            {menuSections.map((section) => (
              <div key={section.title} className="rounded-3xl bg-slate-50 p-8">
                <h3 className="mb-6 text-2xl font-bold text-orange-700">
                  {section.title}
                </h3>
                <div className="space-y-6">
                  {section.items.map((item) => (
                    <div key={item.name} className="border-b border-slate-200 pb-4">
                      <div className="flex items-center justify-between">
                        <p className="text-lg font-semibold text-slate-900">{item.name}</p>
                        <span className="text-sm font-bold text-orange-600">
                          {item.price}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-slate-600">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl bg-orange-50 p-8">
            <h3 className="mb-4 text-2xl font-bold text-orange-700">ساعات العمل</h3>
            <div className="space-y-4">
              {workingHours.map((schedule) => (
                <div
                  key={schedule.day}
                  className="flex items-center justify-between rounded-2xl bg-white px-4 py-3"
                >
                  <span className="text-sm font-semibold text-slate-700">{schedule.day}</span>
                  <span className="text-sm text-slate-600">{schedule.time}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-slate-900 p-8 text-white">
            <h3 className="mb-4 text-2xl font-bold">احجز تجربة لا تُنسى</h3>
            <p className="mb-6 text-sm text-slate-200">
              نسعد باستقبالكم في جلسات داخلية وخارجية أنيقة. احجز الآن لنضمن لك أفضل مقعد.
            </p>
            <div className="space-y-4">
              <a
                className="flex items-center justify-center rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                href="https://wa.me/966504448899"
              >
                تواصل عبر واتساب
              </a>
              <a
                className="flex items-center justify-center rounded-full border border-white/50 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                href="mailto:hello@daralyasmeen.com"
              >
                مراسلتنا بالبريد الإلكتروني
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 py-10 text-white">
        <div className="container mx-auto flex flex-col items-center gap-4 px-6 text-center">
          <p className="text-lg font-semibold">مطعم دار الياسمين</p>
          <p className="text-sm text-slate-300">
            نرحب بكم يومياً لتجربة أطباق عربية أصيلة وخدمة استثنائية.
          </p>
          <div className="text-xs text-slate-400">
            © 2024 دار الياسمين - جميع الحقوق محفوظة
          </div>
        </div>
      </footer>
    </main>
  )
}
