import { useState, useEffect } from "react";
import { Button } from "./components/ui/button";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import BookingCalendar from "./components/BookingCalendar";
import Packages from "./components/Packages";
import Testimonials from "./components/Testimonials";
import Quiz from "./components/Quiz";
import FAQ from "./components/FAQ";
import Contacts from "./components/Contacts";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("single");

  useEffect(() => {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#a855f7;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#ec4899;stop-opacity:1" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="50" fill="url(#grad)" />
        <text x="50" y="65" font-family="sans-serif" font-size="45" fill="white" text-anchor="middle" font-weight="bold">ЕС</text>
      </svg>
    `.trim();

    const link = document.querySelector("link[rel*='icon']") || document.createElement('link');
    link.type = 'image/svg+xml';
    link.rel = 'shortcut icon';
    link.href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
    document.getElementsByTagName('head')[0].appendChild(link);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  const handlePackageSelect = (serviceId: string) => {
    setSelectedService(serviceId);
    scrollToSection("booking");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <span className="text-white">ЕС</span>
              </div>
              <div>
                <h1 className="text-lg">Елена Смирнова</h1>
                <p className="text-sm text-gray-600">Психолог</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <button onClick={() => scrollToSection("services")} className="text-gray-700 hover:text-purple-600 transition-colors cursor-pointer">
                Услуги
              </button>
              <button onClick={() => scrollToSection("about")} className="text-gray-700 hover:text-purple-600 transition-colors cursor-pointer">
                О методах
              </button>
              <button onClick={() => scrollToSection("booking")} className="text-gray-700 hover:text-purple-600 transition-colors cursor-pointer">
                Запись
              </button>
              <button onClick={() => scrollToSection("packages")} className="text-gray-700 hover:text-purple-600 transition-colors cursor-pointer">
                Пакеты
              </button>
              <button onClick={() => scrollToSection("testimonials")} className="text-gray-700 hover:text-purple-600 transition-colors cursor-pointer">
                Отзывы
              </button>
              <Button onClick={() => scrollToSection("booking")} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 cursor-pointer">
                Записаться
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 cursor-pointer"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
              <button onClick={() => scrollToSection("services")} className="text-left text-gray-700 hover:text-purple-600 transition-colors cursor-pointer">
                Услуги
              </button>
              <button onClick={() => scrollToSection("about")} className="text-left text-gray-700 hover:text-purple-600 transition-colors cursor-pointer">
                О методах
              </button>
              <button onClick={() => scrollToSection("booking")} className="text-left text-gray-700 hover:text-purple-600 transition-colors cursor-pointer">
                Запись
              </button>
              <button onClick={() => scrollToSection("packages")} className="text-left text-gray-700 hover:text-purple-600 transition-colors cursor-pointer">
                Пакеты
              </button>
              <button onClick={() => scrollToSection("testimonials")} className="text-left text-gray-700 hover:text-purple-600 transition-colors cursor-pointer">
                Отзывы
              </button>
              <Button onClick={() => scrollToSection("booking")} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 w-full cursor-pointer">
                Записаться
              </Button>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20">
        <Hero onBookingClick={() => scrollToSection("booking")} />
        <Services />
        <About />
        <BookingCalendar selectedService={selectedService} onSelectService={setSelectedService} />
        <Packages onSelectPackage={handlePackageSelect} />
        <Testimonials />
        <Quiz />
        <FAQ />
        <Contacts />
      </main>

      {/* Floating Contact Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
        <a
          href="https://wa.me/79999999999"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
        >
          <Phone className="text-white" size={24} />
        </a>
        <a
          href="https://t.me/psychologist"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-blue-500 hover:bg-blue-600 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
        >
          <MessageCircle className="text-white" size={24} />
        </a>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="mb-4">Елена Смирнова</h3>
              <p className="text-gray-400">
                Профессиональная психологическая помощь онлайн и офлайн
              </p>
            </div>
            <div>
              <h3 className="mb-4">Контакты</h3>
              <p className="text-gray-400 mb-2">Email: elena@psycholog.ru</p>
              <p className="text-gray-400">Телефон: +7 (999) 999-99-99</p>
            </div>
            <div>
              <h3 className="mb-4">Режим работы</h3>
              <p className="text-gray-400 mb-2">Пн-Пт: 10:00 - 20:00</p>
              <p className="text-gray-400 mb-2">Сб: 11:00 - 18:00</p>
              <p className="text-gray-400">Вс: выходной</p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>© 2025 Елена Смирнова. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}