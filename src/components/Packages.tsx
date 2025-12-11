import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Check, Star, Zap, TrendingUp, Target } from "lucide-react";

const packages = [
  {
    id: "single",
    icon: Star,
    name: "Разовая консультация",
    price: "20 000 ₸",
    period: "за сессию",
    description: "Идеально для знакомства с терапией или разбора конкретного запроса",
    features: [
      "50 минут индивидуальной работы",
      "Профессиональная обратная связь",
      "Практические рекомендации",
      "Онлайн или офлайн формат",
    ],
    color: "from-blue-500 to-cyan-500",
    popular: false,
  },
  {
    id: "pack4",
    icon: Zap,
    name: "Пакет 4 сессии",
    price: "70 000 ₸",
    period: "экономия 10 000 ₸",
    description: "Оптимальный выбор для работы с конкретным запросом",
    features: [
      "4 сессии по 50 минут",
      "Работа с конкретным запросом",
      "Домашние задания между сессиями",
      "Поддержка в мессенджерах",
      "Гибкий график встреч",
    ],
    color: "from-purple-500 to-pink-500",
    popular: true,
  },
  {
    id: "pack8",
    icon: TrendingUp,
    name: "Пакет 8 сессий",
    price: "130 000 ₸",
    period: "экономия 30 000 ₸",
    description: "Глубокая проработка запросов и устойчивые изменения",
    features: [
      "8 сессий по 50 минут",
      "Глубинная работа с запросом",
      "Индивидуальная программа",
      "Промежуточная оценка прогресса",
      "Приоритетная поддержка",
      "Дополнительные материалы",
    ],
    color: "from-orange-500 to-red-500",
    popular: false,
  },
  {
    id: "intensive",
    icon: Target,
    name: "Мини-интенсив",
    price: "175 000 ₸",
    period: "3 недели",
    description: "Интенсивная работа для быстрых изменений",
    features: [
      "12 сессий за 3 недели",
      "2-3 встречи в неделю",
      "Ежедневная поддержка в чате",
      "Персональные практики",
      "Детальный план работы",
      "Итоговая сессия через месяц",
    ],
    color: "from-green-500 to-emerald-500",
    popular: false,
  },
];

interface PackagesProps {
  onSelectPackage?: (id: string) => void;
}

export default function Packages({ onSelectPackage }: PackagesProps) {
  const scrollToBooking = () => {
    const element = document.getElementById("booking");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelect = (id: string) => {
    if (onSelectPackage) {
      onSelectPackage(id);
    } else {
      scrollToBooking();
    }
  };

  return (
    <section id="packages" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl mb-4">
            Пакеты услуг
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Выберите формат работы, который подходит именно вам
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {packages.map((pkg) => {
            const Icon = pkg.icon;
            return (
              <Card
                key={pkg.id}
                className={`relative overflow-hidden transition-all duration-300 hover:shadow-2xl flex flex-col ${
                  pkg.popular ? "border-2 border-purple-500 shadow-xl" : ""
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-1 text-sm rounded-bl-lg">
                    Популярный
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col">
                  <div className={`w-12 h-12 bg-gradient-to-br ${pkg.color} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className="text-white" size={24} />
                  </div>

                  <h3 className="text-2xl mb-2">{pkg.name}</h3>
                  
                  <div className="mb-4">
                    <div className="text-3xl">{pkg.price}</div>
                    <div className="text-sm text-gray-600">{pkg.period}</div>
                  </div>

                  <p className="text-gray-600 mb-6">{pkg.description}</p>

                  <div className="space-y-3 mb-6 flex-1">
                    {pkg.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <Check className="text-green-500 flex-shrink-0 mt-0.5" size={18} />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={() => handleSelect(pkg.id)}
                    className={`w-full ${
                      pkg.popular
                        ? "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                        : ""
                    }`}
                    variant={pkg.popular ? "default" : "outline"}
                  >
                    Выбрать пакет
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 bg-gradient-to-br from-purple-50 to-pink-50 border-0">
            <div className="text-center">
              <h3 className="text-2xl mb-4">Не знаете, что выбрать?</h3>
              <p className="text-gray-700 mb-6">
                Я помогу вам определить оптимальный формат работы на бесплатной предварительной консультации (15 минут). 
                Мы обсудим ваш запрос и я порекомендую подходящую программу.
              </p>
              <Button 
                size="lg" 
                onClick={scrollToBooking}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                Получить консультацию
              </Button>
            </div>
          </Card>

          <div className="mt-8 grid md:grid-cols-3 gap-6 text-center">
            <div className="p-6">
              <div className="text-3xl mb-2">💳</div>
              <h4 className="mb-2">Удобная оплата</h4>
              <p className="text-sm text-gray-600">Банковская карта, СБП, наличные</p>
            </div>
            <div className="p-6">
              <div className="text-3xl mb-2">🔄</div>
              <h4 className="mb-2">Гибкий график</h4>
              <p className="text-sm text-gray-600">Перенос сессий за 24 часа бесплатно</p>
            </div>
            <div className="p-6">
              <div className="text-3xl mb-2">📄</div>
              <h4 className="mb-2">Документы</h4>
              <p className="text-sm text-gray-600">Чеки и договор на услуги</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
