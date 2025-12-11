import { Card } from "./ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Жансулу, 32 года",
    issue: "Работа с тревожностью",
    text: "После работы с Еленой я наконец-то научилась справляться с паническими атаками. Она дала мне инструменты, которыми я пользуюсь каждый день. Чувствую себя намного увереннее.",
    rating: 5,
    sessions: 8,
  },
  {
    name: "Михаил, 28 лет",
    issue: "Отношения и самооценка",
    text: "Обратился после сложного расставания. Елена помогла мне разобраться не только с болью от разрыва, но и понять свои паттерны в отношениях. Сейчас я в новых, здоровых отношениях.",
    rating: 5,
    sessions: 12,
  },
  {
    name: "Екатерина, 45 лет",
    issue: "Профессиональное выгорание",
    text: "Пришла в состоянии полного выгорания. Елена помогла мне вернуть энергию и найти баланс между работой и личной жизнью. Очень благодарна за её профессионализм и поддержку.",
    rating: 5,
    sessions: 6,
  },
  {
    name: "Данияр, 35 лет",
    issue: "Депрессия и потеря смысла",
    text: "Был в глубокой депрессии, ничего не хотелось делать. Работа с психологом помогла мне постепенно вернуться к жизни. Процесс был непростым, но результат того стоил.",
    rating: 5,
    sessions: 16,
  },
  {
    name: "Айжан, 29 лет",
    issue: "Семейные отношения",
    text: "Работали с мужем над нашими отношениями. Елена помогла нам научиться слышать друг друга и находить компромиссы. Наша семья стала крепче.",
    rating: 5,
    sessions: 10,
  },
  {
    name: "Александр, 41 год",
    issue: "Карьерное самоопределение",
    text: "Долго не мог решиться на смену профессии. Благодаря терапии разобрался со своими страхами и сделал шаг к новой карьере. Очень доволен результатом.",
    rating: 5,
    sessions: 8,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl mb-4">
            Отзывы клиентов
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Истории людей, которые прошли путь к изменениям
          </p>
          <p className="text-sm text-gray-500 mt-4">
            * Все отзывы анонимизированы для защиты
            конфиденциальности клиентов
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-xl transition-all border-0 bg-gradient-to-br from-white to-gray-50"
            >
              <div className="flex items-center justify-between mb-4">
                <Quote
                  className="text-purple-600 opacity-50"
                  size={32}
                />
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map(
                    (_, i) => (
                      <Star
                        key={i}
                        className="text-yellow-500 fill-yellow-500"
                        size={16}
                      />
                    ),
                  )}
                </div>
              </div>

              <p className="text-gray-700 mb-6 italic">
                &quot;{testimonial.text}&quot;
              </p>

              <div className="border-t pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm mb-1">
                      {testimonial.name}
                    </div>
                    <div className="text-xs text-purple-600">
                      {testimonial.issue}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500">
                      {testimonial.sessions}{" "}
                      {testimonial.sessions === 1
                        ? "сессия"
                        : testimonial.sessions < 5
                          ? "сессии"
                          : "сессий"}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Statistics */}
        <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl p-12 text-white">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl mb-2">98%</div>
              <div className="text-purple-100">
                Клиентов рекомендуют
              </div>
            </div>
            <div>
              <div className="text-4xl mb-2">4.9</div>
              <div className="text-purple-100">
                Средняя оценка
              </div>
            </div>
            <div>
              <div className="text-4xl mb-2">85%</div>
              <div className="text-purple-100">
                Видят улучшения после 4 сессий
              </div>
            </div>
            <div>
              <div className="text-4xl mb-2">500+</div>
              <div className="text-purple-100">
                Довольных клиентов
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badge */}
        <Card className="mt-12 p-8 bg-gradient-to-br from-blue-50 to-purple-50 border-0">
          <div className="text-center">
            <h3 className="text-2xl mb-4">
              Конфиденциальность превыше всего
            </h3>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Я строго соблюдаю профессиональную этику и
              гарантирую полную конфиденциальность. Информация о
              наших встречах не передается третьим лицам. Все
              отзывы публикуются только с согласия клиентов и в
              анонимизированном виде.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}