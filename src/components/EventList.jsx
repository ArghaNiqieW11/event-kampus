import EventCard from "./EventCard";

export default function EventList({ events }) {
  return (
    <div className="event-list-container">
      {events.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#666', marginTop: '20px' }}>
            Belum ada event yang terdaftar. Yuk, tambah event baru!
        </p>
      ) : (
        events.map(event => (
          <EventCard 
            key={event.id} // Key unik (wajib di React)
            {...event} 
          />
        ))
      )}
    </div>
  );
}