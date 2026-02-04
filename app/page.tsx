'use client'

import { useState } from 'react'
import { RestaurantHero3D } from '@/components/three/RestaurantHero3D'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Phone, MessageCircle, ChefHat, UtensilsCrossed, Clock, MapPin } from 'lucide-react'

// بيانات المطعم
const restaurantData = {
  name: 'مطعم النكهات الشرقية',
  phone: '+966501234567', // استبدل برقمك
  whatsapp: '+966501234567', // استبدل برقم الواتساب
  address: 'الرياض، حي الملقا',
  workingHours: 'السبت - الخميس: 12:00 ظهراً - 12:00 منتصف الليل',
}

// قوائم الطعام مع الصور
const menuCategories = [
  {
    id: 'appetizers',
    name: 'المقبلات',
    icon: '🥗',
    dishes: [
      {
        id: 1,
        name: 'حمص بالطحينة',
        description: 'حمص طازج مع الطحينة وزيت الزيتون',
        price: '15 ريال',
        image: 'https://placehold.co/400x300?text=Creamy+hummus+with+tahini+olive+oil+and+chickpeas+on+rustic+plate',
        popular: true,
      },
      {
        id: 2,
        name: 'متبل باذنجان',
        description: 'باذنجان مشوي مع الطحينة والثوم',
        price: '18 ريال',
        image: 'https://placehold.co/400x300?text=Smoky+roasted+eggplant+mutabbal+with+tahini+and+pomegranate+seeds',
        popular: false,
      },
      {
        id: 3,
        name: 'فتوش',
        description: 'سلطة خضراء مع الخبز المحمص',
        price: '20 ريال',
        image: 'https://placehold.co/400x300?text=Fresh+fattoush+salad+with+crispy+pita+chips+vegetables+and+sumac',
        popular: true,
      },
      {
        id: 4,
        name: 'تبولة',
        description: 'بقدونس طازج مع البرغل والطماطم',
        price: '16 ريال',
        image: 'https://placehold.co/400x300?text=Traditional+tabbouleh+with+fresh+parsley+bulgur+and+tomatoes',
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
        description: 'تشكيلة من كباب اللحم والدجاج',
        price: '55 ريال',
        image: 'https://placehold.co/400x300?text=Mixed+grilled+kebab+platter+with+lamb+and+chicken+on+skewers',
        popular: true,
      },
      {
        id: 6,
        name: 'شاورما عربي',
        description: 'شاورما لحم أو دجاج مع الخضار',
        price: '25 ريال',
        image: 'https://placehold.co/400x300?text=Arabic+shawarma+wrap+with+meat+vegetables+and+tahini+sauce',
        popular: true,
      },
      {
        id: 7,
        name: 'مشاوي مشكلة',
        description: 'تشكيلة من الريش والكفتة والكباب',
        price: '85 ريال',
        image: 'https://placehold.co/400x300?text=Mixed+grill+platter+with+lamb+chops+kofta+and+kebab',
        popular: false,
      },
      {
        id: 8,
        name: 'دجاج مشوي',
        description: 'دجاج كامل مشوي مع الصوص الخاص',
        price: '45 ريال',
        image: 'https://placehold.co/400x300?text=Whole+grilled+chicken+with+special+marinade+and+garlic+sauce',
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
        description: 'أرز بسمتي مع لحم الخروف المطهو',
        price: '50 ريال',
        image: 'https://placehold.co/400x300?text=Traditional+kabsa+with+aromatic+rice+and+tender+lamb+meat',
        popular: true,
      },
      {
        id: 10,
        name: 'مندي دجاج',
        description: 'دجاج مدخن مع أرز بالبهارات',
        price: '40 ريال',
        image: 'https://placehold.co/400x300?text=Mandi+chicken+with+smoked+flavor+and+yellow+spiced+rice',
        popular: true,
      },
      {
        id: 11,
        name: 'مقلوبة',
        description: 'أرز مع الخضار واللحم المقلوب',
        price: '45 ريال',
        image: 'https://placehold.co/400x300?text=Maqluba+upside+down+rice+with+vegetables+and+meat',
        popular: false,
      },
      {
        id: 12,
        name: 'برياني',
        description: 'أرز بسمتي مع اللحم والبهارات الهندية',
        price: '48 ريال',
        image: 'https://placehold.co/400x300?text=Aromatic+biryani+rice+with+spiced+meat+and+saffron',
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
        description: 'كنافة طازجة مع القطر والفستق',
        price: '22 ريال',
        image: 'https://placehold.co/400x300?text=Kunafa+with+sweet+cheese+syrup+and+crushed+pistachios',
        popular: true,
      },
      {
        id: 14,
        name: 'بقلاوة',
        description: 'بقلاوة محشوة بالفستق والعسل',
        price: '18 ريال',
        image: 'https://placehold.co/400x300?text=Golden+baklava+layers+with+pistachios+honey+and+phyllo+dough',
        popular: true,
      },
      {
        id: 15,
        name: 'أم علي',
        description: 'حلى أم علي الساخن مع المكسرات',
        price: '20 ريال',
        image: 'https://placehold.co/400x300?text=Warm+umm+ali+bread+pudding+with+nuts+and+cream',
        popular: false,
      },
      {
        id: 16,
        name: 'حلاوة الجبن',
        description: 'حلاوة جبن مع القشطة والفستق',
        price: '25 ريال',
        image: 'https://placehold.co/400x300?text=Sweet+cheese+halawa+with+cream+and+pistachio+topping',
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
        description: 'عصير برتقال طبيعي 100%',
        price: '12 ريال',
        image: 'https://placehold.co/400x300?text=Fresh+orange+juice+in+glass+with+orange+slices',
        popular: true,
      },
      {
        id: 18,
        name: 'ليموناضة بالنعناع',
        description: 'ليمون طازج مع النعناع',
        price: '10 ريال',
        image: 'https://placehold.co/400x300?text=Mint+lemonade+with+fresh+lemon+and+mint+leaves',
        popular: true,
      },
      {
        id: 19,
        name: 'قهوة عربية',
        description: 'قهوة عربية بنكهة الهيل',
        price: '8 ريال',
        image: 'https://placehold.co/400x300?text=Traditional+Arabic+coffee+in+dallah+pot+with+cardamom',
        popular: false,
      },
      {
        id: 20,
        name: 'شاي بالنعناع',
        description: 'شاي طازج مع أوراق النعناع',
        price: '7 ريال',
        image: 'https://placehold.co/400x300?text=Moroccan+mint+tea+in+glass+cup+with+fresh+mint',
        popular: false,
      },
    ],
  },
]

export default function RestaurantPage() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id)

  const handleWhatsAppOrder = (dishName: string) => {
    const message = `مرحباً، أود طلب: ${dishName}`
    const whatsappUrl = `https://wa.me/${restaurantData.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const currentCategory = menuCategories.find((cat) => cat.id === activeCategory)

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50">
      {/* Header / Hero Section */}
      <header className="relative bg-gradient-to-l from-orange-600 to-amber-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>

        {/* 3D scene (decorative) */}
        <div className="absolute inset-0 z-0 opacity-[0.9]">
          <div className="container mx-auto px-4 py-10 md:py-14 h-full">
            <div className="grid h-full items-center gap-10 lg:grid-cols-2">
              <div className="hidden lg:block" />
              <RestaurantHero3D />
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-4">
              <ChefHat className="w-16 h-16" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg">
              {restaurantData.name}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-amber-50">
              تذوق أشهى النكهات العربية الأصيلة
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <MapPin className="w-5 h-5" />
                <span>{restaurantData.address}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <Clock className="w-5 h-5" />
                <span>{restaurantData.workingHours}</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                className="bg-green-500 hover:bg-green-600 text-white gap-2 text-lg px-8"
                onClick={() => window.open(`https://wa.me/${restaurantData.whatsapp.replace(/[^0-9]/g, '')}`, '_blank')}
              >
                <MessageCircle className="w-5 h-5" />
                اطلب عبر الواتساب
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white text-orange-600 hover:bg-orange-50 gap-2 text-lg px-8 border-2"
                onClick={() => window.open(`tel:${restaurantData.phone}`, '_blank')}
              >
                <Phone className="w-5 h-5" />
                اتصل بنا
              </Button>
            </div>
          </div>
        </div>
        
        {/* Decorative wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-12">
            <path
              fill="#fffbeb"
              fillOpacity="1"
              d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            ></path>
          </svg>
        </div>
      </header>

      {/* Menu Categories Navigation */}
      <div className="sticky top-0 z-40 bg-white shadow-md border-b-2 border-orange-200">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto gap-2 py-4 scrollbar-hide">
            {menuCategories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? 'default' : 'outline'}
                className={`flex-shrink-0 gap-2 text-lg ${
                  activeCategory === category.id
                    ? 'bg-orange-600 hover:bg-orange-700 text-white'
                    : 'border-orange-300 text-orange-700 hover:bg-orange-50'
                }`}
                onClick={() => setActiveCategory(category.id)}
              >
                <span className="text-2xl">{category.icon}</span>
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items Grid */}
      <main className="container mx-auto px-4 py-12">
        <div className="mb-8 text-center">
          <h2 className="text-4xl font-bold text-orange-800 mb-2 flex items-center justify-center gap-3">
            <UtensilsCrossed className="w-10 h-10" />
            {currentCategory?.name}
          </h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {currentCategory?.dishes.map((dish) => (
            <Card
              key={dish.id}
              className="group overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-orange-100 hover:border-orange-300"
            >
              <div className="relative overflow-hidden">
                <img
                  src={dish.image || "/placeholder.svg"}
                  alt={dish.name}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {dish.popular && (
                  <Badge className="absolute top-3 right-3 bg-red-500 text-white text-sm px-3 py-1">
                    الأكثر طلباً
                  </Badge>
                )}
              </div>
              
              <CardContent className="p-5">
                <h3 className="text-xl font-bold text-orange-900 mb-2">{dish.name}</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{dish.description}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-orange-600">{dish.price}</span>
                </div>

                <Button
                  className="w-full bg-green-500 hover:bg-green-600 text-white gap-2"
                  onClick={() => handleWhatsAppOrder(dish.name)}
                >
                  <MessageCircle className="w-4 h-4" />
                  اطلب الآن
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 left-6 z-50">
        <Button
          size="lg"
          className="rounded-full w-16 h-16 bg-green-500 hover:bg-green-600 shadow-2xl hover:shadow-green-500/50 transition-all duration-300 hover:scale-110"
          onClick={() => window.open(`https://wa.me/${restaurantData.whatsapp.replace(/[^0-9]/g, '')}`, '_blank')}
        >
          <MessageCircle className="w-8 h-8" />
        </Button>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-l from-orange-600 to-amber-600 text-white mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-right">
            <div>
              <h3 className="text-2xl font-bold mb-4 flex items-center justify-center md:justify-start gap-2">
                <ChefHat className="w-6 h-6" />
                {restaurantData.name}
              </h3>
              <p className="text-amber-100">
                نقدم لكم أشهى الأطباق العربية والشرقية بجودة عالية وأسعار مناسبة
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-4">ساعات العمل</h3>
              <p className="text-amber-100">{restaurantData.workingHours}</p>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-4">تواصل معنا</h3>
              <div className="space-y-2">
                <p className="text-amber-100 flex items-center justify-center md:justify-start gap-2">
                  <Phone className="w-4 h-4" />
                  {restaurantData.phone}
                </p>
                <p className="text-amber-100 flex items-center justify-center md:justify-start gap-2">
                  <MapPin className="w-4 h-4" />
                  {restaurantData.address}
                </p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-amber-400 mt-8 pt-8 text-center text-amber-100">
            <p>© 2024 {restaurantData.name} - جميع الحقوق محفوظة</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
