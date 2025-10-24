export type CalendarEvent = {
    id: string;
    title: string;
    start: Date;
    end: Date;
    allDay?: boolean;
};

export type CalendarDate = {
    date: Date;
    events: CalendarEvent[];
};

export type MonthView = {
    month: number; // 0-11 for January-December
    year: number;
    days: CalendarDate[];
};