import React, { useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';

const ScheduleCalendar = () => {
  const [events, setEvents] = useState([]);

  const handleDateClick = async (info) => {
    const volunteerId = prompt('Enter Volunteer ID');
    const subject = prompt('Enter Subject');
    const school = prompt('Enter School Name');
    const grade = prompt('Enter Grade');
    const startTime = prompt('Enter Start Time (HH:MM, 24hr)');
    const endTime = prompt('Enter End Time (HH:MM, 24hr)');

    if (volunteerId && subject && school && grade && startTime && endTime) {
      const date = info.dateStr; // YYYY-MM-DD
      const newEvent = {
        title: `${subject} (Grade ${grade})`,
        start: `${date}T${startTime}`,
        end: `${date}T${endTime}`,
        extendedProps: {
          volunteerId,
          school,
          subject,
          grade,
        },
      };
      setEvents((prev) => [...prev, newEvent]);

      // Optional: Save to backend
      fetch('http://localhost:5000/api/schedule', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newEvent),
      });
    }
  };

  const renderEventContent = (eventInfo) => {
    const { extendedProps, start, end, title } = eventInfo.event;
    const formatTime = (timeStr) =>
      new Date(timeStr).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
    return (
      <div style={{ lineHeight: '1.4', fontSize: '0.85rem' }}>
        <strong style={{ display: 'block', marginBottom: 2 }}>{title}</strong>
        <span style={{ display: 'block', color: '#555' }}>
          {formatTime(start)} - {formatTime(end)}
        </span>
        <span style={{ display: 'block', color: '#777' }}>
          Volunteer ID: {extendedProps.volunteerId}
        </span>
      </div>
    );
  };
  

  return (
    <FullCalendar
      plugins={[dayGridPlugin, interactionPlugin]}
      initialView="dayGridMonth"
      dateClick={handleDateClick}
      events={events}
      eventContent={renderEventContent}
    />
  );
};

export default ScheduleCalendar;
