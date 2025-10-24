import React from 'react';

const CalendarHeader: React.FC<{ month: string; year: number; onPrevMonth: () => void; onNextMonth: () => void; }> = ({ month, year, onPrevMonth, onNextMonth }) => {
    return (
        <div className="calendar-header">
            <button onClick={onPrevMonth}>Previous</button>
            <h2>{month} {year}</h2>
            <button onClick={onNextMonth}>Next</button>
        </div>
    );
};

export default CalendarHeader;