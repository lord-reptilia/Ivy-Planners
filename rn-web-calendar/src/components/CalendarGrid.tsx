import React from 'react';
import './CalendarGrid.css';

const CalendarGrid = ({ days, month, year }) => {
    return (
        <div className="calendar-grid">
            <div className="calendar-header">
                <h2>{month} {year}</h2>
            </div>
            <div className="calendar-body">
                {days.map((day, index) => (
                    <div key={index} className="calendar-day">
                        {day}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CalendarGrid;