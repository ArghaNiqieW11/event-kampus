import React from 'react'; 
import { Link } from 'react-router-dom';

export default function EventCard({ id, title, date, location, description, image }) {
  const formattedDate = new Date(date);
  const dayName = formattedDate.toLocaleString('id-ID', { weekday: 'long' }); 
  const day = formattedDate.getDate(); 
  const monthYear = formattedDate.toLocaleString('id-ID', { month: 'short', year: 'numeric' }); 
  
  // Potong deskripsi
  const words = description.split(' ');
  const shortSummary = words.slice(0, 12).join(' ') + (words.length > 12 ? '...' : '');

  return (
    <div className="event-card">
      {/* 1. GAMBAR EVENT (Baru) */}
      <div className="event-image-wrapper">
        <img src={image} alt={title} className="event-image" />
      </div>

      {/* 2. KOTAK TANGGAL */}
      <div className="event-date-box">
        <span className="date-day-name">{dayName.toUpperCase()}</span> 
        <span className="date-day-number">{day}</span> 
        <span className="date-month-year">{monthYear.toUpperCase()}</span> 
      </div>
      
      {/* 3. INFO EVENT */}
      <div className="event-info">
        <h3>{title}</h3> 
        <div className="event-meta">
            <span style={{ fontStyle: 'italic', color: '#64748B' }}>📍 {location}</span>
        </div>
        
        <p className="event-summary">{shortSummary}</p> 
        
        <Link to={`/event/${id}`} className="detail-link-btn">
          Lihat Detail ➜
        </Link>
      </div>
    </div>
  );
}