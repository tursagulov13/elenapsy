import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { Card } from "./ui/card";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Как понять, нужна ли мне психологическая помощь?",
    answer: "Если вы испытываете повторяющиеся трудности, которые мешают вам жить полноценной жизнью - это уже повод обратиться к психологу. Не нужно ждать критической ситуации. Психотерапия эффективна и для профилактики, и для развития.",
  },
  {
    question: "Это точно поможет? А вдруг не сработает?",
    answer: "Эффективность психотерапии научно доказана множеством исследований. Важно понимать, что это совместная работа - результат зависит от готовности клиента к изменениям и от профессионализма терапевта. Мы будем регулярно отслеживать прогресс и корректировать работу при необходимости.",
  },
  {
    question: "Как долго нужно ходить к психологу?",
    answer: "Длительность работы индивидуальна. Некоторые запросы решаются за 4-6 встреч, другие требуют более длительной работы (от 3 месяцев до года). На первой консультации мы обсудим примерный план работы и сможем скорректировать его в процессе.",
  },
  {
    question: "Я боюсь осуждения. Вы будете меня судить?",
    answer: "Абсолютно нет. Одна из главных ценностей психотерапии - это безоценочное принятие. Я создаю безопасное пространство, где вы можете говорить о чём угодно без страха осуждения. Профессиональная этика запрещает мне оценивать клиента.",
  },
  {
    question: "Чем вы отличаетесь от друзей или близких, с которыми я могу поговорить?",
    answer: "Друзья дают советы на основе своего опыта и могут быть субъективны. Психолог использует профессиональные методы, помогает вам самим найти решения, сохраняет нейтральность и конфиденциальность. Кроме того, у психолога есть специальные техники для работы с глубинными проблемами.",
  },
  {
    question: "Как проходит онлайн-консультация?",
    answer: "Онлайн-консультация по эффективности не уступает очной встрече. Мы встречаемся в Zoom или другом удобном мессенджере. Главное - иметь стабильный интернет, наушники и уединённое место, где вас никто не побеспокоит 50 минут.",
  },
  {
    question: "Гарантируете ли вы конфиденциальность?",
    answer: "Да, конфиденциальность - основа моей работы. Всё, что вы говорите на сессиях, остаётся между нами. Исключение - случаи, когда есть угроза жизни (вашей или других людей), но об этом я предупрежу заранее.",
  },
  {
    question: "Сколько стоит консультация?",
    answer: "Первая консультация - 3000 рублей (50 минут). Регулярные сессии - 4000 рублей. Также есть выгодные пакеты из 4, 8 или 12 сессий с экономией до 25%. Подробнее в разделе 'Пакеты услуг'.",
  },
  {
    question: "Что делать, если мне не подойдёт ваш подход?",
    answer: "После первой консультации вы поймёте, подходит ли вам моя манера работы. Если нет - это нормально, и я помогу подобрать другого специалиста. Важно найти 'своего' психолога, с которым вы чувствуете контакт.",
  },
  {
    question: "Можно ли перенести или отменить встречу?",
    answer: "Да, вы можете перенести или отменить встречу за 24 часа - бесплатно. При отмене менее чем за 24 часа сессия оплачивается полностью, так как это время было зарезервировано для вас.",
  },
];

export default function FAQ() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <HelpCircle className="mx-auto mb-4 text-purple-600" size={48} />
          <h2 className="text-4xl lg:text-5xl mb-4">
            Частые вопросы
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ответы на вопросы, которые часто волнуют клиентов
          </p>
        </div>

        <Card className="max-w-4xl mx-auto p-8 border-0 shadow-lg">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b-0">
                <AccordionTrigger className="text-left hover:text-purple-600 transition-colors py-4">
                  <span className="pr-4">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Card>

        <div className="max-w-4xl mx-auto mt-8 text-center">
          <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-0">
            <h3 className="text-xl mb-2">Не нашли ответ на свой вопрос?</h3>
            <p className="text-gray-600 mb-4">
              Напишите мне, и я с удовольствием отвечу на все ваши вопросы
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://wa.me/79999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
              >
                Написать в WhatsApp
              </a>
              <a
                href="https://t.me/psychologist"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
              >
                Написать в Telegram
              </a>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
