import { Card } from "./ui/card";
import {
  Mail,
  Phone,
  Clock,
  MessageCircle,
} from "lucide-react";

export default function Contacts() {
  return (
    <section id="contacts" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl mb-4">
            Контакты
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Свяжитесь со мной удобным способом
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="mb-12">
            {/* Contact Info */}
            <Card className="p-8 border-0 shadow-lg">
              <h3 className="text-2xl mb-6">
                Связаться со мной
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone
                      className="text-purple-600"
                      size={24}
                    />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">
                      Телефон
                    </div>
                    <a
                      href="tel:+79999999999"
                      className="text-lg hover:text-purple-600 transition-colors"
                    >
                      +7 (707) 599-29-99
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail
                      className="text-purple-600"
                      size={24}
                    />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">
                      Email
                    </div>
                    <a
                      href="mailto:elena@psycholog.ru"
                      className="text-lg hover:text-purple-600 transition-colors"
                    >
                      elena@psycholog.ru
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock
                      className="text-purple-600"
                      size={24}
                    />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">
                      Режим работы
                    </div>
                    <div className="text-lg">
                      <p>Пн-Пт: 10:00 - 20:00</p>
                      <p>Сб: 11:00 - 18:00</p>
                      <p className="text-gray-600">
                        Вс: выходной
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t">
                <h4 className="mb-4">Мессенджеры</h4>
                <div className="flex gap-4">
                  <a
                    href="https://wa.me/79999999999"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                  >
                    <Phone size={20} />
                    WhatsApp
                  </a>
                  <a
                    href="https://t.me/psychologist"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                  >
                    <MessageCircle size={20} />
                    Telegram
                  </a>
                </div>
              </div>
            </Card>
          </div>

          {/* Quick Contact CTA */}
          <Card className="p-8 bg-gradient-to-br from-purple-600 to-pink-600 text-white border-0 text-center">
            <h3 className="text-2xl mb-4">
              Готовы начать путь к изменениям?
            </h3>
            <p className="text-purple-100 mb-6 text-lg">
              Запишитесь на первую консультацию прямо сейчас
            </p>
            <button
              onClick={() => {
                const bookingSection =
                  document.getElementById("booking");
                if (bookingSection) {
                  bookingSection.scrollIntoView({
                    behavior: "smooth",
                  });
                }
              }}
              className="px-8 py-4 bg-white text-purple-600 hover:bg-gray-100 rounded-lg transition-colors text-lg cursor-pointer"
            >
              Записаться на консультацию
            </button>
          </Card>
        </div>
      </div>
    </section>
  );
}