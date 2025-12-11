import { Brain, Heart, Sparkles, Users, Target, Smile } from "lucide-react";
import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const services = [
  {
    icon: Brain,
    title: "Тревожность и стресс",
    description: "Работа с тревожными расстройствами, паническими атаками, хроническим стрессом",
    image: "https://images.unsplash.com/photo-1764192114257-ae9ecf97eb6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxtJTIwbWVkaXRhdGlvbiUyMG5hdHVyZXxlbnwxfHx8fDE3NjQ5NDg1OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Heart,
    title: "Отношения",
    description: "Семейные конфликты, отношения с партнёром, созависимость, расставания",
    image: "https://images.unsplash.com/photo-1563899371025-f63c39efa10a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGNvdXBsZSUyMHJlbGF0aW9uc2hpcHxlbnwxfHx8fDE3NjQ5NDg1OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: Sparkles,
    title: "Самооценка",
    description: "Работа с неуверенностью, низкой самооценкой, самокритикой",
    image: "https://images.unsplash.com/photo-1551678843-b1dc560f1688?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25maWRlbnQlMjBwZXJzb24lMjBzZWxmJTIwZXN0ZWVtfGVufDF8fHx8MTc2NDk0ODU5M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    color: "from-purple-500 to-indigo-500",
  },
  {
    icon: Users,
    title: "Личная терапия",
    description: "Индивидуальная работа с личностными особенностями и глубинными запросами",
    image: "https://images.unsplash.com/photo-1594830877931-28a20abe4bba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb25hbCUyMHRoZXJhcHklMjBzZXNzaW9uJTIwY296eXxlbnwxfHx8fDE3NjUwNTEyMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    color: "from-orange-500 to-amber-500",
  },
  {
    icon: Target,
    title: "Карьера и цели",
    description: "Профессиональное самоопределение, достижение целей, баланс работы и жизни",
    image: "https://images.unsplash.com/photo-1605514449459-5a9cfa0b9955?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJlZXIlMjBzdWNjZXNzJTIwZ29hbHMlMjBvZmZpY2UlMjB3aW5kb3d8ZW58MXx8fHwxNzY1MDUxMjAyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Smile,
    title: "Эмоциональное выгорание",
    description: "Восстановление энергии, профилактика выгорания, возвращение радости жизни",
    image: "https://images.unsplash.com/photo-1608850313607-663992838fe6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjZWZ1bCUyMG5hdHVyZSUyMHJlbGF4JTIwYnVybm91dCUyMHJlY292ZXJ5fGVufDF8fHx8MTc2NTA1MTIwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    color: "from-yellow-500 to-orange-500",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl mb-4">
            С чем я помогаю
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Выберите направление, которое откликается вам. Мы вместе найдём путь к решению
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index}
                className="group hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer border-0"
              >
                <div className="relative h-48 overflow-hidden">
                  {service.image ? (
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-br ${service.color}`}></div>
                  )}
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  
                  <div className={`absolute top-4 left-4 w-12 h-12 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center shadow-lg`}>
                    <Icon className="text-white" size={24} />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl mb-2 group-hover:text-purple-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600">
                    {service.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Не нашли свой запрос?</p>
          <button 
            onClick={() => {
              const element = document.getElementById("contacts");
              if (element) {
                element.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="text-purple-600 hover:text-purple-700 underline underline-offset-4 cursor-pointer text-lg font-medium transition-colors"
          >
            Напишите мне, и мы обсудим вашу ситуацию
          </button>
        </div>
      </div>
    </section>
  );
}
