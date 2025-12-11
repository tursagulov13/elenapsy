import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Brain, Heart, Sparkles, TrendingUp, ChevronRight, ChevronLeft } from "lucide-react";

const questions = [
  {
    id: 1,
    question: "Что беспокоит вас больше всего в последнее время?",
    options: [
      { text: "Постоянная тревога и беспокойство", category: "anxiety" },
      { text: "Проблемы в отношениях", category: "relationships" },
      { text: "Низкая самооценка и неуверенность", category: "selfEsteem" },
      { text: "Отсутствие целей и мотивации", category: "motivation" },
    ],
  },
  {
    id: 2,
    question: "Как часто вы испытываете эти трудности?",
    options: [
      { text: "Постоянно, каждый день", category: "anxiety" },
      { text: "Несколько раз в неделю", category: "anxiety" },
      { text: "Периодически, в определенных ситуациях", category: "selfEsteem" },
      { text: "Редко, но интенсивно", category: "relationships" },
    ],
  },
  {
    id: 3,
    question: "Что вы хотели бы изменить в первую очередь?",
    options: [
      { text: "Научиться справляться со стрессом", category: "anxiety" },
      { text: "Улучшить отношения с близкими", category: "relationships" },
      { text: "Повысить уверенность в себе", category: "selfEsteem" },
      { text: "Найти свой путь и цели", category: "motivation" },
    ],
  },
  {
    id: 4,
    question: "Как вы обычно реагируете на сложные ситуации?",
    options: [
      { text: "Паникую и избегаю проблем", category: "anxiety" },
      { text: "Обвиняю себя или других", category: "relationships" },
      { text: "Чувствую себя беспомощным", category: "selfEsteem" },
      { text: "Теряю интерес и мотивацию", category: "motivation" },
    ],
  },
  {
    id: 5,
    question: "Что поможет вам почувствовать себя лучше?",
    options: [
      { text: "Внутреннее спокойствие и уверенность", category: "anxiety" },
      { text: "Гармоничные отношения", category: "relationships" },
      { text: "Вера в свои силы", category: "selfEsteem" },
      { text: "Ясное видение будущего", category: "motivation" },
    ],
  },
];

const results = {
  anxiety: {
    title: "Работа с тревожностью и стрессом",
    icon: Brain,
    description: "Ваши ответы показывают, что вас беспокоит повышенный уровень тревоги и стресса. Это очень распространённый запрос, и с ним можно эффективно работать.",
    recommendations: [
      "Когнитивно-поведенческая терапия (КПТ) для работы с тревожными мыслями",
      "Техники релаксации и дыхательные практики",
      "Работа с триггерами тревожности",
      "Развитие навыков саморегуляции",
    ],
    package: "Рекомендуем пакет из 8 сессий для устойчивого результата",
    color: "from-blue-500 to-cyan-500",
  },
  relationships: {
    title: "Работа с отношениями",
    icon: Heart,
    description: "Ваши ответы указывают на сложности в отношениях. Это важная сфера жизни, и её улучшение может значительно повысить качество вашей жизни.",
    recommendations: [
      "Анализ паттернов поведения в отношениях",
      "Работа с границами и коммуникацией",
      "Проработка детских травм и привязанности",
      "Развитие эмоционального интеллекта",
    ],
    package: "Рекомендуем пакет из 4-8 сессий",
    color: "from-pink-500 to-rose-500",
  },
  selfEsteem: {
    title: "Работа с самооценкой",
    icon: Sparkles,
    description: "Ваши ответы говорят о том, что вы хотели бы повысить уверенность в себе и улучшить самооценку. Это фундамент для многих позитивных изменений.",
    recommendations: [
      "Работа с самокритикой и внутренним критиком",
      "Выявление и изменение негативных убеждений",
      "Развитие self-compassion (самосострадания)",
      "Укрепление сильных сторон личности",
    ],
    package: "Рекомендуем пакет из 8 сессий",
    color: "from-purple-500 to-indigo-500",
  },
  motivation: {
    title: "Карьера и жизненные цели",
    icon: TrendingUp,
    description: "Ваши ответы показывают потребность в поиске направления и целей. Это важный этап личностного роста и самопознания.",
    recommendations: [
      "Работа с ценностями и приоритетами",
      "Поиск смыслов и жизненных целей",
      "Преодоление прокрастинации",
      "Построение плана личностного развития",
    ],
    package: "Рекомендуем пакет из 4-6 сессий",
    color: "from-green-500 to-emerald-500",
  },
};

export default function Quiz() {
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (category: string) => {
    const newAnswers = [...answers, category];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setAnswers(answers.slice(0, -1));
    }
  };

  const getResult = () => {
    const categoryCounts: Record<string, number> = {};
    answers.forEach((answer) => {
      categoryCounts[answer] = (categoryCounts[answer] || 0) + 1;
    });

    const topCategory = Object.keys(categoryCounts).reduce((a, b) =>
      categoryCounts[a] > categoryCounts[b] ? a : b
    );

    return results[topCategory as keyof typeof results];
  };

  const resetQuiz = () => {
    setStarted(false);
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (!started) {
    return (
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto px-4">
          <Card className="max-w-3xl mx-auto p-12 text-center border-0 shadow-2xl">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl mx-auto mb-6 flex items-center justify-center">
              <Brain className="text-white" size={40} />
            </div>
            
            <h2 className="text-4xl mb-4">
              Определите свой запрос
            </h2>
            
            <p className="text-xl text-gray-600 mb-8">
              Пройдите короткий тест из 5 вопросов, и я помогу определить оптимальный формат работы для вас
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="p-4">
                <div className="text-3xl mb-2">⏱️</div>
                <div className="text-sm text-gray-600">2 минуты</div>
              </div>
              <div className="p-4">
                <div className="text-3xl mb-2">❓</div>
                <div className="text-sm text-gray-600">5 вопросов</div>
              </div>
              <div className="p-4">
                <div className="text-3xl mb-2">🎯</div>
                <div className="text-sm text-gray-600">Персональные рекомендации</div>
              </div>
            </div>

            <Button
              size="lg"
              onClick={() => setStarted(true)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-lg px-8 cursor-pointer"
            >
              Начать тест
            </Button>
          </Card>
        </div>
      </section>
    );
  }

  if (showResult) {
    const result = getResult();
    const Icon = result.icon;

    return (
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto p-12 border-0 shadow-2xl">
            <div className="text-center mb-8">
              <div className={`w-24 h-24 bg-gradient-to-br ${result.color} rounded-3xl mx-auto mb-6 flex items-center justify-center`}>
                <Icon className="text-white" size={48} />
              </div>
              
              <h2 className="text-4xl mb-4">
                {result.title}
              </h2>
              
              <p className="text-xl text-gray-600">
                {result.description}
              </p>
            </div>

            <div className="mb-8">
              <h3 className="text-2xl mb-4">Что я рекомендую:</h3>
              <div className="space-y-3">
                {result.recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-white rounded-lg">
                    <ChevronRight className="text-purple-600 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">{rec}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl mb-8">
              <h4 className="text-xl mb-2">Формат работы:</h4>
              <p className="text-gray-700">{result.package}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={() => {
                  const bookingSection = document.getElementById("booking");
                  if (bookingSection) {
                    bookingSection.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                Записаться на консультацию
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={resetQuiz}
                className="flex-1"
              >
                Пройти тест заново
              </Button>
            </div>
          </Card>
        </div>
      </section>
    );
  }

  const question = questions[currentQuestion];

  return (
    <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="container mx-auto px-4">
        <Card className="max-w-3xl mx-auto p-8 md:p-12 border-0 shadow-2xl">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600">
                Вопрос {currentQuestion + 1} из {questions.length}
              </span>
              <span className="text-sm text-purple-600">
                {Math.round(progress)}% завершено
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <h3 className="text-2xl md:text-3xl mb-8">
            {question.question}
          </h3>

          <div className="space-y-4 mb-8">
            {question.options.map((option, index) => (
              <Button
                key={index}
                variant="outline"
                onClick={() => handleAnswer(option.category)}
                className="w-full text-left justify-start h-auto py-4 px-6 hover:bg-purple-50 hover:border-purple-300 transition-all text-base"
              >
                <span className="flex items-center gap-3">
                  <span className="w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span>{option.text}</span>
                </span>
              </Button>
            ))}
          </div>

          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentQuestion === 0}
              className="gap-2"
            >
              <ChevronLeft size={20} />
              Назад
            </Button>
            
            <Button
              variant="ghost"
              onClick={resetQuiz}
              className="text-gray-600"
            >
              Начать заново
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}
