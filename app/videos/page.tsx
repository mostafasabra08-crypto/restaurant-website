'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { VideoPlayer } from '@/components/video/VideoPlayer'
import { VideoCard } from '@/components/video/VideoCard'
import { ChefHat, Video, X, ArrowRight, Sparkles, TrendingUp } from 'lucide-react'
import Link from 'next/link'

// بيانات الفيديوهات الاحترافية لسناب شات
const snapchatVideos = [
  {
    id: 1,
    title: 'كباب مشوي طازج - تحضير مباشر',
    category: 'مشاوي',
    thumbnail: 'https://placehold.co/1080x1920/ea580c/ffffff?text=Sizzling+Grilled+Kebab+Skewers+on+Charcoal+Grill+with+Smoke',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', // استبدل برابط الفيديو الحقيقي
    views: '12.5K',
    likes: '2.3K',
  },
  {
    id: 2,
    title: 'كنافة نابلسية ساخنة بالقطر',
    category: 'حلويات',
    thumbnail: 'https://placehold.co/1080x1920/f97316/ffffff?text=Golden+Kunafa+with+Melted+Cheese+and+Syrup+Drizzle',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    views: '18.2K',
    likes: '3.8K',
  },
  {
    id: 3,
    title: 'شاورما عربي - من المشوى للساندويش',
    category: 'مشاوي',
    thumbnail: 'https://placehold.co/1080x1920/ea580c/ffffff?text=Shawarma+Meat+Rotating+on+Vertical+Spit+Being+Sliced',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    views: '25.7K',
    likes: '5.1K',
  },
  {
    id: 4,
    title: 'كبسة لحم - الطريقة التقليدية',
    category: 'أطباق رئيسية',
    thumbnail: 'https://placehold.co/1080x1920/c2410c/ffffff?text=Traditional+Kabsa+Rice+with+Tender+Lamb+and+Spices',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    views: '15.3K',
    likes: '2.9K',
  },
  {
    id: 5,
    title: 'عصير برتقال طازج - من الحبة للكوب',
    category: 'مشروبات',
    thumbnail: 'https://placehold.co/1080x1920/fb923c/ffffff?text=Fresh+Orange+Juice+Being+Squeezed+into+Glass',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    views: '9.8K',
    likes: '1.7K',
  },
  {
    id: 6,
    title: 'بقلاوة بالفستق - صناعة يدوية',
    category: 'حلويات',
    thumbnail: 'https://placehold.co/1080x1920/f97316/ffffff?text=Handmade+Baklava+Layers+with+Pistachio+and+Honey',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    views: '21.4K',
    likes: '4.2K',
  },
  {
    id: 7,
    title: 'مندي دجاج - طريقة التدخين الأصلية',
    category: 'أطباق رئيسية',
    thumbnail: 'https://placehold.co/1080x1920/c2410c/ffffff?text=Smoked+Mandi+Chicken+with+Yellow+Rice+and+Steam',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    views: '17.6K',
    likes: '3.4K',
  },
  {
    id: 8,
    title: 'حمص بالطحينة - وصفة الشيف',
    category: 'مقبلات',
    thumbnail: 'https://placehold.co/1080x1920/fb923c/ffffff?text=Creamy+Hummus+with+Tahini+Swirl+and+Olive+Oil',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    views: '11.2K',
    likes: '2.1K',
  },
  {
    id: 9,
    title: 'قهوة عربية - التحضير التقليدي',
    category: 'مشروبات',
    thumbnail: 'https://placehold.co/1080x1920/78350f/ffffff?text=Arabic+Coffee+Pouring+from+Dallah+with+Cardamom',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    views: '13.9K',
    likes: '2.6K',
  },
]

export default function VideosPage() {
  const [selectedVideo, setSelectedVideo] = useState<typeof snapchatVideos[0] | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50">
      {/* Header */}
      <header className="relative bg-gradient-to-l from-orange-600 to-amber-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-4 py-12 relative z-10">
          <div className="flex items-center justify-between mb-6">
            <Link href="/">
              <Button variant="ghost" className="text-white hover:bg-white/20 gap-2">
                <ArrowRight className="w-5 h-5" />
                العودة للقائمة
              </Button>
            </Link>
          </div>
          
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                <Video className="w-12 h-12" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg flex items-center justify-center gap-3">
              <Sparkles className="w-8 h-8" />
              فيديوهات احترافية لسناب شات
              <Sparkles className="w-8 h-8" />
            </h1>
            <p className="text-xl md:text-2xl mb-4 text-amber-50">
              شاهد أشهى أطباقنا في فيديوهات قصيرة ومميزة
            </p>
            <div className="flex items-center justify-center gap-2 text-amber-100">
              <TrendingUp className="w-5 h-5" />
              <span className="text-lg">محتوى حصري بجودة عالية - مُحسّن لسناب شات</span>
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

      {/* Video Grid */}
      <main className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-1 w-12 bg-orange-600 rounded-full"></div>
            <h2 className="text-3xl font-bold text-orange-800">معرض الفيديوهات</h2>
            <div className="h-1 w-12 bg-orange-600 rounded-full"></div>
          </div>
          <p className="text-center text-gray-600 text-lg">
            فيديوهات بنسبة عرض 9:16 - مثالية لسناب شات وإنستغرام ستوريز
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {snapchatVideos.map((video) => (
            <VideoCard
              key={video.id}
              title={video.title}
              thumbnail={video.thumbnail}
              views={video.views}
              likes={video.likes}
              category={video.category}
              onClick={() => setSelectedVideo(video)}
            />
          ))}
        </div>

        {/* Video Tips Section */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8 border-2 border-orange-100">
          <div className="text-center mb-6">
            <ChefHat className="w-12 h-12 text-orange-600 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-orange-800 mb-2">نصائح للفيديوهات الاحترافية</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">📱</span>
              </div>
              <h4 className="font-bold text-orange-900 mb-2">نسبة العرض المثالية</h4>
              <p className="text-gray-600 text-sm">
                جميع الفيديوهات بنسبة 9:16 لتناسب سناب شات وإنستغرام ستوريز بشكل مثالي
              </p>
            </div>
            
            <div className="text-center p-4">
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">⚡</span>
              </div>
              <h4 className="font-bold text-orange-900 mb-2">محتوى سريع وجذاب</h4>
              <p className="text-gray-600 text-sm">
                فيديوهات قصيرة (15-60 ثانية) تركز على أهم اللحظات لجذب الانتباه
              </p>
            </div>
            
            <div className="text-center p-4">
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">🎬</span>
              </div>
              <h4 className="font-bold text-orange-900 mb-2">جودة احترافية</h4>
              <p className="text-gray-600 text-sm">
                تصوير عالي الجودة مع إضاءة مناسبة وزوايا مميزة لإبراز الأطباق
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-md">
            <Button
              variant="ghost"
              size="lg"
              className="absolute -top-12 left-0 text-white hover:bg-white/20 gap-2"
              onClick={() => setSelectedVideo(null)}
            >
              <X className="w-6 h-6" />
              إغلاق
            </Button>
            
            <VideoPlayer
              url={selectedVideo.url}
              thumbnail={selectedVideo.thumbnail}
              title={selectedVideo.title}
            />
            
            <div className="mt-4 text-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <p className="text-white text-sm mb-2">{selectedVideo.category}</p>
                <div className="flex items-center justify-center gap-6 text-white/80 text-sm">
                  <span>👁️ {selectedVideo.views} مشاهدة</span>
                  <span>❤️ {selectedVideo.likes} إعجاب</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gradient-to-l from-orange-600 to-amber-600 text-white mt-20">
        <div className="container mx-auto px-4 py-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <ChefHat className="w-6 h-6" />
            <span className="text-xl font-bold">مطعم النكهات الشرقية</span>
          </div>
          <p className="text-amber-100 mb-4">
            تابعنا على سناب شات للمزيد من الفيديوهات الحصرية
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/">
              <Button variant="outline" className="bg-white/20 border-white/40 text-white hover:bg-white/30">
                العودة للقائمة
              </Button>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
