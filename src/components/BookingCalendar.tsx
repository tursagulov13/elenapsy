import { useState, useEffect } from "react";
import { Calendar } from "./ui/calendar";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Clock, Check, Calendar as CalendarIcon } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner@2.0.3";

const timeSlots = [
  "10:00", "11:00", "12:00", "13:00", "14:00",
  "15:00", "16:00", "17:00", "18:00", "19:00"
];

const sessionTypes = [
  { id: "single", name: "Разовая консультация", duration: "50 мин", price: "20 000 ₸" },
  { id: "pack4", name: "Пакет 4 сессии", duration: "50 мин", price: "70 000 ₸" },
  { id: "pack8", name: "Пакет 8 сессий", duration: "50 мин", price: "130 000 ₸" },
  { id: "intensive", name: "Мини-интенсив", duration: "3 недели", price: "175 000 ₸" },
];

interface BookingCalendarProps {
  selectedService?: string;
  onSelectService?: (id: string) => void;
}

export default function BookingCalendar({ selectedService, onSelectService }: BookingCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [internalSelectedService, setInternalSelectedService] = useState<string>("single");
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  // Sync internal state with prop if provided
  const currentServiceId = selectedService !== undefined ? selectedService : internalSelectedService;
  
  const handleServiceSelect = (id: string) => {
    if (onSelectService) {
      onSelectService(id);
    } else {
      setInternalSelectedService(id);
    }
  };

  const handleBooking = () => {
    if (!selectedDate || !selectedTime) {
      toast.error("Пожалуйста, выберите дату и время");
      return;
    }
    setShowBookingForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock booking confirmation
    toast.success("Запись успешно создана! Вам придёт подтверждение на email");
    setShowBookingForm(false);
    setFormData({ name: "", email: "", phone: "", message: "" });
    setSelectedTime("");
  };

  const formatDate = (date: Date | undefined) => {
    if (!date) return "";
    return date.toLocaleDateString("ru-RU", { 
      day: "numeric", 
      month: "long", 
      year: "numeric" 
    });
  };

  const currentService = sessionTypes.find(s => s.id === currentServiceId) || sessionTypes[0];

  return (
    <section id="booking" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl mb-4">
            Онлайн-запись
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Выберите удобные дату и время для консультации
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Session Type Selection */}
          <div className="mb-8">
            <h3 className="text-2xl mb-6 text-center">Выберите тип консультации</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {sessionTypes.map((session) => (
                <Card
                  key={session.id}
                  className={`p-4 cursor-pointer transition-all border-2 flex flex-col justify-between ${
                    currentServiceId === session.id
                      ? "border-purple-600 bg-purple-50"
                      : "border-gray-200 hover:border-purple-300"
                  }`}
                  onClick={() => handleServiceSelect(session.id)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-lg font-medium leading-tight">{session.name}</h4>
                    {currentServiceId === session.id && (
                      <Check className="text-purple-600 flex-shrink-0" size={20} />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-gray-600 mb-1 text-sm">
                      <Clock size={14} />
                      <span>{session.duration}</span>
                    </div>
                    <div className="text-xl font-bold text-purple-600">{session.price}</div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Calendar */}
            <Card className="p-6">
              <h3 className="text-2xl mb-6 flex items-center gap-2">
                <CalendarIcon className="text-purple-600" size={24} />
                Выберите дату
              </h3>
              <div className="flex justify-center">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date < new Date()}
                  className="rounded-md border"
                />
              </div>
            </Card>

            {/* Time Slots */}
            <Card className="p-6">
              <h3 className="text-2xl mb-6 flex items-center gap-2">
                <Clock className="text-purple-600" size={24} />
                Выберите время
              </h3>
              
              {selectedDate && (
                <div className="mb-4 p-4 bg-purple-50 rounded-lg">
                  <p className="text-purple-700">
                    Выбрана дата: <span className="font-semibold">{formatDate(selectedDate)}</span>
                  </p>
                </div>
              )}

              <div className="grid grid-cols-3 gap-3">
                {timeSlots.map((time) => {
                  const isAvailable = Math.random() > 0.3; // Mock availability
                  return (
                    <Button
                      key={time}
                      variant={selectedTime === time ? "default" : "outline"}
                      disabled={!isAvailable}
                      onClick={() => setSelectedTime(time)}
                      className={`${
                        selectedTime === time
                          ? "bg-purple-600 hover:bg-purple-700"
                          : ""
                      } ${!isAvailable ? "opacity-50" : ""}`}
                    >
                      {time}
                    </Button>
                  );
                })}
              </div>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h4 className="mb-2">Легенда:</h4>
                <div className="flex flex-col gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-purple-600 rounded"></div>
                    <span>Выбранное время</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-gray-300 rounded"></div>
                    <span>Доступно</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-gray-200 rounded"></div>
                    <span>Занято</span>
                  </div>
                </div>
              </div>

              <Button
                size="lg"
                onClick={handleBooking}
                disabled={!selectedDate || !selectedTime}
                className="w-full mt-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                Записаться на {currentService.name}
              </Button>
            </Card>
          </div>
        </div>
      </div>

      {/* Booking Form Dialog */}
      <Dialog open={showBookingForm} onOpenChange={setShowBookingForm}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Подтверждение записи</DialogTitle>
            <DialogDescription>
              {currentService.name} <br />
              {formatDate(selectedDate)} в {selectedTime}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Имя *</Label>
              <Input
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ваше имя"
              />
            </div>

            <div>
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="your@email.com"
              />
            </div>

            <div>
              <Label htmlFor="phone">Телефон *</Label>
              <Input
                id="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+7 (999) 999-99-99"
              />
            </div>

            <div>
              <Label htmlFor="message">Комментарий (опционально)</Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Расскажите кратко о вашем запросе"
                rows={3}
              />
            </div>

            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={() => setShowBookingForm(false)} className="flex-1">
                Отмена
              </Button>
              <Button type="submit" className="flex-1 bg-purple-600 hover:bg-purple-700">
                Подтвердить запись
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}
