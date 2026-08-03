export const weekDays = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
];

export function generateMonth(year: number, month: number) {
  const days: Date[] = [];

  const firstDay = new Date(year, month, 1);

  const lastDay = new Date(year, month + 1, 0);

  const startDay = firstDay.getDay();

  const offset = startDay === 0 ? 6 : startDay - 1;

  for (let i = 0; i < offset; i++) {
    days.push(new Date(year, month, -(offset - i - 1)));
  }

  for (let i = 1; i <= lastDay.getDate(); i++) {
    days.push(new Date(year, month, i));
  }

  while (days.length % 7 !== 0) {
    days.push(
      new Date(
        year,
        month + 1,
        days.length - lastDay.getDate() - offset + 1
      )
    );
  }

  return days;
}