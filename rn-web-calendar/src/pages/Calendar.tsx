import React from 'react';
import CalendarGrid from '../components/CalendarGrid';
import CalendarHeader from '../components/CalendarHeader';

const Calendar: React.FC = () => {
    return (
        <div className="calendar-container">
            <CalendarHeader />
            <CalendarGrid />
        </div>
    );
};

export default Calendar;