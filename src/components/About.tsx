import image_9efe725250ebdabcfde3c664970f1e518d67b750 from 'figma:asset/9efe725250ebdabcfde3c664970f1e518d67b750.png';
import { CheckCircle, Shield, Heart, Clock } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const methods = [
  {
    title: "Когнитивно-поведенческая терапия (КПТ)",
    description: "Работа с мыслями, убеждениями и поведенческими паттернами",
  },
  {
    title: "Гештальт-терапия",
    description: "Фокус на осознавании настоящего момента и контакте с собой",
  },
  {
    title: "Схема-терапия",
    description: "Работа с глубинными убеждениями и детскими травмами",
  },
  {
    title: "Терапия принятия и ответственности (ACT)",
    description: "Развитие психологической гибкости и осознанности",
  },
];

const guarantees = [
  {
    icon: Shield,
    title: "Конфиденциальность",
    description: "Все наши встречи полностью конфиденциальны",
  },
  {
    icon: Heart,
    title: "Безопасное пространство",
    description: "Отсутствие осуждения и полное принятие",
  },
  {
    icon: Clock,
    title: "Гибкий график",
    description: "Онлайн и офлайн встречи в удобное время",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left - Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src={image_9efe725250ebdabcfde3c664970f1e518d67b750}
                alt="Как я работаю"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-3xl opacity-50 -z-10"></div>
          </div>

          {/* Right - Content */}
          <div>
            <h2 className="text-4xl lg:text-5xl mb-6">
              Как я работаю
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Я использую интегративный подход, сочетая различные методы терапии в зависимости от ваших запросов и особенностей. Моя цель — помочь вам обрести внутренний баланс и научиться справляться с трудностями.
            </p>

            <div className="space-y-4">
              {methods.map((method, index) => (
                <div key={index} className="flex gap-4 p-4 bg-gray-50 rounded-xl hover:bg-purple-50 transition-colors">
                  <div className="flex-shrink-0 mt-1">
                    <CheckCircle className="text-purple-600" size={24} />
                  </div>
                  <div>
                    <h4 className="mb-1">{method.title}</h4>
                    <p className="text-gray-600">{method.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Guarantees Section */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-12">
          <h3 className="text-3xl text-center mb-12">
            Что вы получаете на консультации
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {guarantees.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl items-center justify-center mb-4">
                    <Icon className="text-white" size={28} />
                  </div>
                  <h4 className="text-xl mb-2">{item.title}</h4>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 p-6 bg-white rounded-2xl border-2 border-purple-200">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-full md:w-1/3">
                <div className="relative rounded-2xl overflow-hidden">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1592895792095-85fa785192a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwcHJhY3RpY2UlMjBtaW5kZnVsbmVzc3xlbnwxfHx8fDE3NjUwNTE3NDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Практики осознанности"
                    className="w-full h-48 object-cover"
                  />
                </div>
              </div>
              <div className="w-full md:w-2/3">
                <h4 className="text-2xl mb-3">Практические инструменты</h4>
                <p className="text-gray-600 mb-4">
                  После каждой сессии вы получите индивидуальные рекомендации и техники, которые помогут вам в повседневной жизни. Это могут быть упражнения на осознанность, дыхательные практики или способы работы с эмоциями.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                    Дыхательные техники
                  </span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                    Медитации
                  </span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                    Работа с мыслями
                  </span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                    Телесные практики
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
