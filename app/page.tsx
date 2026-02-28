'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Phone, MessageCircle, ChefHat, UtensilsCrossed, Clock, MapPin, Star, Flame, ArrowDown, Sparkles, Heart, Users, Award } from 'lucide-react'

// بيانات المطعم
const restaurantData = {
  name: 'مطعم النكهات الشرقية',
  tagline: 'حيث تلتقي الأصالة بالمذاق',
  phone: '+966501234567',
  whatsapp: '+966501234567',
  address: 'الرياض، حي الملقا، شارع الأمير محمد بن عبدالعزيز',
  workingHours: 'السبت - الخميس: 12:00 ظهراً - 12:00 منتصف الليل',
  fridayHours: 'الجمعة: 1:00 ظهراً - 12:00 منتصف الليل',
}

// الإحصائيات
const stats = [
  { label: 'عميل سعيد', value: '+10,000', icon: Users },
  { label: 'طبق مميز', value: '+50', icon: UtensilsCrossed },
  { label: 'سنوات خبرة', value: '+15', icon: Award },
  { label: 'تقييم', value: '4.9', icon: Star },
]

// آراء العملاء
const testimonials = [
  {
    name: 'أحمد الشمري',
    text: 'أفضل كبسة تذوقتها في حياتي! اللحم طري والأرز بنكهة لا تُقاوم. أنصح الجميع بتجربة هذا المطعم الرائع.',
    rating: 5,
    dish: 'كبسة لحم',
  },
  {
    name: 'سارة العتيبي',
    text: 'المشاوي المشكلة كانت استثنائية. الطعم أصيل والخدمة ممتازة. سأعود بالتأكيد مع العائلة.',
    rating: 5,
    dish: 'مشاوي مشكلة',
  },
  {
    name: 'محمد القحطاني',
    text: 'الكنافة النابلسية هنا لا مثيل لها! طازجة ومقرمشة مع كمية مثالية من القطر. حلوى مثالية بعد وجبة رائعة.',
    rating: 5,
    dish: 'كنافة نابلسية',
  },
]

// العروض الخاصة
const specialOffers = [
  {
    title: 'عرض العائلة',
    description: 'كبسة لحم كاملة + 4 مشروبات + حلويات',
    originalPrice: '120',
    offerPrice: '89',
    badge: 'توفير 26%',
  },
  {
    title: 'وجبة الأصدقاء',
    description: 'مشاوي مشكلة + حمص + فتوش + مشروبات',
    originalPrice: '150',
    offerPrice: '110',
    badge: 'الأكثر طلباً',
  },
  {
    title: 'عرض الغداء',
    description: 'أي طبق رئيسي + مقبلة + مشروب',
    originalPrice: '75',
    offerPrice: '55',
    badge: 'يومياً',
  },
]

// قوائم الطعام
const menuCategories = [
  {
    id: 'appetizers',
    name: 'المقبلات',
    icon: '🥗',
    dishes: [
      {
        id: 1,
        name: 'حمص بالطحينة',
        description: 'حمص طازج مع الطحينة وزيت الزيتون البكر الممتاز',
        price: '15 ريال',
        image: 'https://placehold.co/400x300/f97316/ffffff?text=حمص+بالطحينة',
        popular: true,
      },
      {
        id: 2,
        name: 'متبل باذنجان',
        description: 'باذنجان مشوي على الفحم مع الطحينة والثوم',
        price: '18 ريال',
        image: 'https://placehold.co/400x300/ea580c/ffffff?text=متبل+باذنجان',
        popular: false,
      },
      {
        id: 3,
        name: 'فتوش',
        description: 'سلطة خضراء طازجة مع الخبز المحمص والسماق',
        price: '20 ريال',
        image: 'https://placehold.co/400x300/65a30d/ffffff?text=فتوش',
        popular: true,
      },
      {
        id: 4,
        name: 'تبولة',
        description: 'بقدونس طازج مع البرغل والطماطم وعصير الليمون',
        price: '16 ريال',
        image: 'https://placehold.co/400x300/16a34a/ffffff?text=تبولة',
        popular: false,
      },
    ],
  },
  {
    id: 'grills',
    name: 'المشاوي',
    icon: '🍖',
    dishes: [
      {
        id: 5,
        name: 'كباب مشكل',
        description: 'تشكيلة فاخرة من كباب اللحم والدجاج على الفحم',
        price: '55 ريال',
        image: 'https://placehold.co/400x300/dc2626/ffffff?text=كباب+مشكل',
        popular: true,
      },
      {
        id: 6,
        name: 'شاورما عربي',
        description: 'شاورما لحم أو دجاج طازجة مع الخضار والصوص',
        price: '25 ريال',
        image: 'https://placehold.co/400x300/b91c1c/ffffff?text=شاورما+عربي',
        popular: true,
      },
      {
        id: 7,
        name: 'مشاوي مشكلة',
        description: 'تشكيلة ملكية من الريش والكفتة والكباب والشقف',
        price: '85 ريال',
        image: 'https://placehold.co/400x300/991b1b/ffffff?text=مشاوي+مشكلة',
        popular: false,
      },
      {
        id: 8,
        name: 'دجاج مشوي',
        description: 'دجاج كامل متبل ومشوي على الفحم مع صوص الثوم',
        price: '45 ريال',
        image: 'https://placehold.co/400x300/c2410c/ffffff?text=دجاج+مشوي',
        popular: false,
      },
    ],
  },
  {
    id: 'main',
    name: 'الأطباق الرئيسية',
    icon: '🍲',
    dishes: [
      {
        id: 9,
        name: 'كبسة لحم',
        description: 'أرز بسمتي معطر بالبهارات مع لحم خروف طري',
        price: '50 ريال',
        image: 'https://placehold.co/400x300/d97706/ffffff?text=كبسة+لحم',
        popular: true,
      },
      {
        id: 10,
        name: 'مندي دجاج',
        description: 'دجاج مدخن على الحطب مع أرز بالبهارات الخاصة',
        price: '40 ريال',
        image: 'https://placehold.co/400x300/b45309/ffffff?text=مندي+دجاج',
        popular: true,
      },
      {
        id: 11,
        name: 'مقلوبة',
        description: 'أرز مع الخضار المقلية واللحم بالبهارات الشامية',
        price: '45 ريال',
        image: 'https://placehold.co/400x300/92400e/ffffff?text=مقلوبة',
        popular: false,
      },
      {
        id: 12,
        name: 'برياني',
        description: 'أرز بسمتي فاخر مع اللحم والزعفران والبهارات',
        price: '48 ريال',
        image: 'https://placehold.co/400x300/a16207/ffffff?text=برياني',
        popular: false,
      },
    ],
  },
  {
    id: 'desserts',
    name: 'الحلويات',
    icon: '🍰',
    dishes: [
      {
        id: 13,
        name: 'كنافة نابلسية',
        description: 'كنافة طازجة مقرمشة مع الجبنة والقطر والفستق',
        price: '22 ريال',
        image: 'https://placehold.co/400x300/e11d48/ffffff?text=كنافة+نابلسية',
        popular: true,
      },
      {
        id: 14,
        name: 'بقلاوة',
        description: 'طبقات رقيقة محشوة بالفستق الحلبي والعسل الطبيعي',
        price: '18 ريال',
        image: 'https://placehold.co/400x300/be123c/ffffff?text=بقلاوة',
        popular: true,
      },
      {
        id: 15,
        name: 'أم علي',
        description: 'حلى ساخن بالعجين المورق والمكسرات والقشطة',
        price: '20 ريال',
        image: 'https://placehold.co/400x300/9f1239/ffffff?text=أم+علي',
        popular: false,
      },
      {
        id: 16,
        name: 'حلاوة الجبن',
        description: 'حلاوة جبن شامية مع القشطة الطازجة والفستق',
        price: '25 ريال',
        image: 'https://placehold.co/400x300/db2777/ffffff?text=حلاوة+الجبن',
        popular: false,
      },
    ],
  },
  {
    id: 'drinks',
    name: 'المشروبات',
    icon: '🥤',
    dishes: [
      {
        id: 17,
        name: 'عصير برتقال طازج',
        description: 'عصير برتقال طبيعي 100% معصور طازجاً',
        price: '12 ريال',
        image: 'https://placehold.co/400x300/f59e0b/ffffff?text=عصير+برتقال',
        popular: true,
      },
      {
        id: 18,
        name: 'ليموناضة بالنعناع',
        description: 'ليمون طازج مع أوراق النعناع والثلج المجروش',
        price: '10 ريال',
        image: 'https://placehold.co/400x300/84cc16/ffffff?text=ليموناضة',
        popular: true,
      },
      {
        id: 19,
        name: 'قهوة عربية',
        description: 'قهوة عربية أصيلة بنكهة الهيل والزعفران',
        price: '8 ريال',
        image: 'https://placehold.co/400x300/78350f/ffffff?text=قهوة+عربية',
        popular: false,
      },
      {
        id: 20,
        name: 'شاي بالنعناع',
        description: 'شاي مغربي ساخن مع أوراق النعناع الطازجة',
        price: '7 ريال',
        image: 'https://placehold.co/400x300/166534/ffffff?text=شاي+بالنعناع',
        popular: false,
      },
    ],
  },
]

// Decorative Arabic pattern SVG component
function ArabicPattern({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" opacity="0.07">
      <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="50" cy="50" r="15" stroke="currentColor" strokeWidth="0.5" />
      <line x1="5" y1="50" x2="95" y2="50" stroke="currentColor" strokeWidth="0.5" />
      <line x1="50" y1="5" x2="50" y2="95" stroke="currentColor" strokeWidth="0.5" />
      <line x1="15" y1="15" x2="85" y2="85" stroke="currentColor" strokeWidth="0.5" />
      <line x1="85" y1="15" x2="15" y2="85" stroke="currentColor" strokeWidth="0.5" />
      <path d="M50 5 L60 50 L50 95 L40 50 Z" stroke="currentColor" strokeWidth="0.5" />
      <path d="M5 50 L50 40 L95 50 L50 60 Z" stroke="currentColor" strokeWidth="0.5" />
    </svg>
  )
}

// Star rating component
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`}
        />
      ))}
    </div>
  )
}

export default function RestaurantPage() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id)
  const [isVisible, setIsVisible] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsVisible(true)
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleWhatsAppOrder = (dishName: string) => {
    const message = `مرحباً، أود طلب: ${dishName}`
    const whatsappUrl = `https://wa.me/${restaurantData.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const scrollToMenu = () => {
    menuRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const currentCategory = menuCategories.find((cat) => cat.id === activeCategory)

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50/30 to-amber-50">
      {/* ===== HERO SECTION ===== */}
      <header className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-bl from-orange-700 via-amber-700 to-orange-900" />

        {/* Animated decorative patterns */}
        <div className="absolute inset-0 overflow-hidden">
          <ArabicPattern className="absolute -top-20 -right-20 w-96 h-96 text-white animate-[spin_60s_linear_infinite]" />
          <ArabicPattern className="absolute -bottom-20 -left-20 w-80 h-80 text-white animate-[spin_45s_linear_infinite_reverse]" />
          <ArabicPattern className="absolute top-1/4 left-1/4 w-64 h-64 text-white animate-[spin_50s_linear_infinite]" />
          <ArabicPattern className="absolute bottom-1/4 right-1/4 w-48 h-48 text-white animate-[spin_55s_linear_infinite_reverse]" />
        </div>

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />

        {/* Hero content */}
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            {/* Decorative top element */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                  <span className="text-5xl">🍽️</span>
                </div>
                <div className="absolute -inset-2 rounded-full border border-white/10 animate-pulse" />
              </div>
            </div>

            {/* Restaurant name */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-4 font-decorative leading-tight drop-shadow-2xl">
              {restaurantData.name}
            </h1>

            {/* Decorative divider */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-16 md:w-24 bg-gradient-to-l from-amber-300 to-transparent" />
              <Sparkles className="w-5 h-5 text-amber-300" />
              <div className="h-px w-16 md:w-24 bg-gradient-to-r from-amber-300 to-transparent" />
            </div>

            {/* Tagline */}
            <p className="text-xl md:text-3xl text-amber-100 mb-10 font-decorative tracking-wide">
              {restaurantData.tagline}
            </p>

            {/* Info pills */}
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/20 text-white/90">
                <MapPin className="w-4 h-4 text-amber-300" />
                <span className="text-sm">{restaurantData.address}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/20 text-white/90">
                <Clock className="w-4 h-4 text-amber-300" />
                <span className="text-sm">{restaurantData.workingHours}</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <Button
                size="lg"
                className="bg-green-500 hover:bg-green-600 text-white gap-2 text-lg px-10 py-6 rounded-full shadow-lg shadow-green-500/30 hover:shadow-green-500/50 transition-all duration-300 hover:scale-105"
                onClick={() =>
                  window.open(
                    `https://wa.me/${restaurantData.whatsapp.replace(/[^0-9]/g, '')}`,
                    '_blank'
                  )
                }
              >
                <MessageCircle className="w-5 h-5" />
                اطلب عبر الواتساب
              </Button>
              <Button
                size="lg"
                className="bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 gap-2 text-lg px-10 py-6 rounded-full border border-white/30 transition-all duration-300 hover:scale-105"
                onClick={scrollToMenu}
              >
                <UtensilsCrossed className="w-5 h-5" />
                تصفح القائمة
              </Button>
            </div>
          </div>

          {/* Scroll indicator */}
          <div
            className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-700 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <button onClick={scrollToMenu} className="text-white/60 hover:text-white transition-colors">
              <ArrowDown className="w-6 h-6 animate-bounce" />
            </button>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-16 md:h-24">
            <path
              fill="#fffbeb"
              d="M0,64L60,69.3C120,75,240,85,360,80C480,75,600,53,720,48C840,43,960,53,1080,58.7C1200,64,1320,64,1380,64L1440,64L1440,120L1380,120C1320,120,1200,120,1080,120C960,120,840,120,720,120C600,120,480,120,360,120C240,120,120,120,60,120L0,120Z"
            />
          </svg>
        </div>
      </header>

      {/* ===== STATS SECTION ===== */}
      <section className="py-16 -mt-1 bg-amber-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const IconComp = stat.icon
              return (
                <div
                  key={index}
                  className="text-center group"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-100 to-amber-100 mb-3 group-hover:scale-110 transition-transform duration-300">
                    <IconComp className="w-7 h-7 text-orange-600" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-orange-800 mb-1">{stat.value}</div>
                  <div className="text-sm text-orange-600/70">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ===== SPECIAL OFFERS ===== */}
      <section className="py-20 bg-gradient-to-b from-amber-50 to-orange-50/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              <Flame className="w-4 h-4" />
              عروض حصرية
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-orange-900 font-decorative mb-3">
              عروضنا المميزة
            </h2>
            <p className="text-orange-600/70 text-lg">وفّر أكثر مع عروضنا اليومية والأسبوعية</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {specialOffers.map((offer, index) => (
              <Card
                key={index}
                className="relative overflow-hidden border-2 border-orange-200 hover:border-orange-400 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-white"
              >
                {/* Decorative corner */}
                <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-orange-500/10 to-transparent rounded-br-full" />

                <CardContent className="p-6 relative">
                  <Badge className="bg-red-500 text-white mb-4 text-xs">{offer.badge}</Badge>
                  <h3 className="text-xl font-bold text-orange-900 mb-2">{offer.title}</h3>
                  <p className="text-gray-600 text-sm mb-5 leading-relaxed">{offer.description}</p>

                  <div className="flex items-baseline gap-3 mb-5">
                    <span className="text-3xl font-bold text-orange-600">{offer.offerPrice}</span>
                    <span className="text-sm text-orange-600">ريال</span>
                    <span className="text-lg text-gray-400 line-through">{offer.originalPrice} ريال</span>
                  </div>

                  <Button
                    className="w-full bg-gradient-to-l from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white gap-2 rounded-xl"
                    onClick={() => handleWhatsAppOrder(offer.title)}
                  >
                    <MessageCircle className="w-4 h-4" />
                    اطلب العرض
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ===== MENU SECTION ===== */}
      <div ref={menuRef} />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              <ChefHat className="w-4 h-4" />
              قائمة الطعام
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-orange-900 font-decorative mb-3">
              أطباقنا المميزة
            </h2>
            <p className="text-orange-600/70 text-lg">اختر من تشكيلتنا الواسعة من الأطباق الشرقية الأصيلة</p>
          </div>

          {/* Category Navigation */}
          <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg shadow-sm border border-orange-100 rounded-2xl mb-10 p-2">
            <div className="flex overflow-x-auto gap-2 scrollbar-hide">
              {menuCategories.map((category) => (
                <button
                  key={category.id}
                  className={`flex-shrink-0 flex items-center gap-2 px-5 py-3 rounded-xl text-base font-semibold transition-all duration-300 ${
                    activeCategory === category.id
                      ? 'bg-gradient-to-l from-orange-600 to-amber-600 text-white shadow-md shadow-orange-500/20'
                      : 'text-orange-700 hover:bg-orange-50'
                  }`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  <span className="text-xl">{category.icon}</span>
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Section title */}
          <div className="mb-8 flex items-center gap-3">
            <div className="h-px flex-1 bg-gradient-to-l from-orange-200 to-transparent" />
            <h3 className="text-2xl font-bold text-orange-800 flex items-center gap-2">
              <span className="text-3xl">{currentCategory?.icon}</span>
              {currentCategory?.name}
            </h3>
            <div className="h-px flex-1 bg-gradient-to-r from-orange-200 to-transparent" />
          </div>

          {/* Menu Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {currentCategory?.dishes.map((dish, index) => (
              <Card
                key={dish.id}
                className="group overflow-hidden border-0 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-white rounded-2xl"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Image */}
                <div className="relative overflow-hidden h-52">
                  <img
                    src={dish.image || '/placeholder.svg'}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {dish.popular && (
                    <Badge className="absolute top-3 right-3 bg-red-500/90 backdrop-blur-sm text-white text-xs px-3 py-1 border-0 shadow-lg">
                      <Flame className="w-3 h-3 ml-1" />
                      الأكثر طلباً
                    </Badge>
                  )}

                  {/* Quick order on hover */}
                  <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <Button
                      size="sm"
                      className="w-full bg-green-500/90 backdrop-blur-sm hover:bg-green-600 text-white gap-2 rounded-xl shadow-lg"
                      onClick={() => handleWhatsAppOrder(dish.name)}
                    >
                      <MessageCircle className="w-4 h-4" />
                      اطلب الآن
                    </Button>
                  </div>
                </div>

                {/* Content */}
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-bold text-gray-900">{dish.name}</h3>
                    <Heart className="w-4 h-4 text-gray-300 hover:text-red-500 cursor-pointer transition-colors flex-shrink-0 mt-1" />
                  </div>
                  <p className="text-gray-500 text-sm mb-4 leading-relaxed line-clamp-2">{dish.description}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-orange-600">{dish.price.split(' ')[0]}</span>
                      <span className="text-xs text-orange-400">ريال</span>
                    </div>
                    <Button
                      size="sm"
                      className="bg-orange-600 hover:bg-orange-700 text-white gap-1.5 rounded-xl text-xs px-4"
                      onClick={() => handleWhatsAppOrder(dish.name)}
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      اطلب
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section className="py-20 bg-gradient-to-b from-orange-50/50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Text side */}
              <div>
                <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
                  <Heart className="w-4 h-4" />
                  قصتنا
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-orange-900 font-decorative mb-6 leading-tight">
                  أصالة المذاق
                  <br />
                  <span className="text-orange-600">منذ أكثر من 15 عاماً</span>
                </h2>
                <p className="text-gray-600 leading-loose mb-6 text-lg">
                  بدأت رحلتنا بشغف حقيقي تجاه المطبخ العربي الأصيل. نحرص على اختيار أجود المكونات الطازجة يومياً، ونعد كل طبق بعناية فائقة وبوصفات توارثناها عبر الأجيال.
                </p>
                <p className="text-gray-600 leading-loose mb-8">
                  فريقنا من الطهاة المحترفين يجمع بين الخبرة العريقة والإبداع في تقديم أطباق تُرضي جميع الأذواق، في أجواء عائلية دافئة ومريحة.
                </p>

                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-orange-700">
                    <div className="w-2 h-2 rounded-full bg-orange-500" />
                    <span className="text-sm font-medium">مكونات طازجة يومياً</span>
                  </div>
                  <div className="flex items-center gap-2 text-orange-700">
                    <div className="w-2 h-2 rounded-full bg-orange-500" />
                    <span className="text-sm font-medium">وصفات أصيلة</span>
                  </div>
                  <div className="flex items-center gap-2 text-orange-700">
                    <div className="w-2 h-2 rounded-full bg-orange-500" />
                    <span className="text-sm font-medium">طهاة محترفون</span>
                  </div>
                  <div className="flex items-center gap-2 text-orange-700">
                    <div className="w-2 h-2 rounded-full bg-orange-500" />
                    <span className="text-sm font-medium">أجواء عائلية</span>
                  </div>
                </div>
              </div>

              {/* Image side */}
              <div className="relative">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="https://placehold.co/600x500/c2410c/ffffff?text=مطبخنا+العربي"
                    alt="مطبخنا العربي"
                    className="w-full h-[400px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-orange-900/30 to-transparent" />
                </div>
                {/* Floating card */}
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 border border-orange-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                      <ChefHat className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-orange-800">+15</div>
                      <div className="text-xs text-gray-500">سنة من الخبرة</div>
                    </div>
                  </div>
                </div>
                {/* Decorative element */}
                <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-orange-200 rounded-3xl -z-10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 bg-gradient-to-b from-amber-50 to-orange-50/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              <Star className="w-4 h-4" />
              آراء عملائنا
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-orange-900 font-decorative mb-3">
              ماذا يقول عملاؤنا
            </h2>
            <p className="text-orange-600/70 text-lg">تجارب حقيقية من عملائنا الكرام</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="border-0 shadow-md hover:shadow-xl transition-all duration-300 bg-white rounded-2xl overflow-hidden"
              >
                <CardContent className="p-6">
                  {/* Quote mark */}
                  <div className="text-6xl text-orange-200 font-decorative leading-none mb-2">&ldquo;</div>

                  <p className="text-gray-600 leading-relaxed mb-5 text-sm">{testimonial.text}</p>

                  <div className="flex items-center justify-between pt-4 border-t border-orange-50">
                    <div>
                      <div className="font-bold text-gray-900 text-sm">{testimonial.name}</div>
                      <div className="text-xs text-orange-500">طلب: {testimonial.dish}</div>
                    </div>
                    <StarRating rating={testimonial.rating} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACT / CTA SECTION ===== */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-0 shadow-2xl bg-gradient-to-bl from-orange-700 via-amber-700 to-orange-800 text-white rounded-3xl overflow-hidden relative">
              {/* Decorative patterns */}
              <div className="absolute inset-0 overflow-hidden">
                <ArabicPattern className="absolute -top-10 -right-10 w-60 h-60 text-white" />
                <ArabicPattern className="absolute -bottom-10 -left-10 w-48 h-48 text-white" />
              </div>

              <CardContent className="p-10 md:p-14 relative z-10 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm mb-6 border border-white/20">
                  <Phone className="w-8 h-8" />
                </div>

                <h2 className="text-3xl md:text-4xl font-bold mb-4 font-decorative">
                  جاهز لتجربة لا تُنسى؟
                </h2>
                <p className="text-amber-100 text-lg mb-8 max-w-xl mx-auto">
                  اطلب الآن واستمتع بأشهى الأطباق العربية الأصيلة. توصيل سريع لجميع أنحاء الرياض.
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                  <Button
                    size="lg"
                    className="bg-green-500 hover:bg-green-600 text-white gap-2 text-lg px-10 py-6 rounded-full shadow-lg shadow-green-500/30 hover:shadow-green-500/50 transition-all duration-300 hover:scale-105"
                    onClick={() =>
                      window.open(
                        `https://wa.me/${restaurantData.whatsapp.replace(/[^0-9]/g, '')}`,
                        '_blank'
                      )
                    }
                  >
                    <MessageCircle className="w-5 h-5" />
                    اطلب عبر الواتساب
                  </Button>
                  <Button
                    size="lg"
                    className="bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 gap-2 text-lg px-10 py-6 rounded-full border border-white/30 transition-all duration-300 hover:scale-105"
                    onClick={() => window.open(`tel:${restaurantData.phone}`, '_blank')}
                  >
                    <Phone className="w-5 h-5" />
                    اتصل بنا
                  </Button>
                </div>

                {/* Contact info */}
                <div className="flex flex-wrap justify-center gap-6 mt-10 text-amber-100/80 text-sm">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {restaurantData.address}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {restaurantData.workingHours}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ===== FLOATING WHATSAPP BUTTON ===== */}
      <div className="fixed bottom-6 left-6 z-50">
        <button
          className="relative w-16 h-16 bg-green-500 hover:bg-green-600 rounded-full shadow-2xl hover:shadow-green-500/40 transition-all duration-300 hover:scale-110 flex items-center justify-center group"
          onClick={() =>
            window.open(
              `https://wa.me/${restaurantData.whatsapp.replace(/[^0-9]/g, '')}`,
              '_blank'
            )
          }
        >
          <MessageCircle className="w-7 h-7 text-white" />
          {/* Ping animation */}
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-ping" />
        </button>
      </div>

      {/* ===== FOOTER ===== */}
      <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                  <span className="text-2xl">🍽️</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold font-decorative">{restaurantData.name}</h3>
                  <p className="text-xs text-gray-400">{restaurantData.tagline}</p>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed text-sm">
                نقدم لكم أشهى الأطباق العربية والشرقية بجودة عالية ومكونات طازجة يومياً. تجربة طعام لا تُنسى في أجواء عائلية دافئة.
              </p>
            </div>

            {/* Working Hours */}
            <div>
              <h3 className="text-lg font-bold mb-5 flex items-center gap-2">
                <Clock className="w-5 h-5 text-orange-400" />
                ساعات العمل
              </h3>
              <div className="space-y-3 text-gray-400 text-sm">
                <div className="flex justify-between items-center py-2 border-b border-gray-800">
                  <span>السبت - الخميس</span>
                  <span className="text-orange-400">12:00 ظ - 12:00 م</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-800">
                  <span>الجمعة</span>
                  <span className="text-orange-400">1:00 ظ - 12:00 م</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span>التوصيل</span>
                  <span className="text-green-400">متاح طوال ساعات العمل</span>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-bold mb-5 flex items-center gap-2">
                <Phone className="w-5 h-5 text-orange-400" />
                تواصل معنا
              </h3>
              <div className="space-y-4">
                <a
                  href={`tel:${restaurantData.phone}`}
                  className="flex items-center gap-3 text-gray-400 hover:text-orange-400 transition-colors text-sm group"
                >
                  <div className="w-10 h-10 rounded-lg bg-gray-800 group-hover:bg-orange-500/10 flex items-center justify-center transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">هاتف</div>
                    <div>{restaurantData.phone}</div>
                  </div>
                </a>
                <a
                  href={`https://wa.me/${restaurantData.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-400 hover:text-green-400 transition-colors text-sm group"
                >
                  <div className="w-10 h-10 rounded-lg bg-gray-800 group-hover:bg-green-500/10 flex items-center justify-center transition-colors">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">واتساب</div>
                    <div>{restaurantData.whatsapp}</div>
                  </div>
                </a>
                <div className="flex items-center gap-3 text-gray-400 text-sm">
                  <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">العنوان</div>
                    <div>{restaurantData.address}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} {restaurantData.name} — جميع الحقوق محفوظة
            </p>
            <div className="flex items-center gap-2 text-gray-500 text-xs">
              <span>صُنع بـ</span>
              <Heart className="w-3 h-3 text-red-500 fill-red-500" />
              <span>في المملكة العربية السعودية</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
