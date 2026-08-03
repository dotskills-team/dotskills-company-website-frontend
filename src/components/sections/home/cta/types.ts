export interface BookingEvent {
  id: string;
  company: string;
  title: string;
  duration: number;
  logo: string;
}

export interface DayItem {
  date: Date;
  currentMonth: boolean;
  selected: boolean;
}

export interface TimeSlot {
  id: string;
  time: string;
}