import React from 'react';
import EventList from '../components/EventList';

export default function Home({ events }) {
    return (
        <div className="container">
        {/* HEADER DASHBOARD BARU */}
        <div style={{ textAlign: 'center', marginBottom: '3rem', marginTop: '1rem' }}>
            
            <h1 style={{ 
            color: '#1E293B', 
            fontSize: '2.2rem', 
            marginBottom: '15px',
            fontWeight: '800' 
            }}>
            📅 Agenda Kampus Terkini
            </h1>
            
            <p style={{ 
            color: '#64748B', 
            fontSize: '1.1rem', 
            maxWidth: '600px', 
            margin: '0 auto',
            lineHeight: '1.6'
            }}>
            Jangan lewatkan kesempatan untuk mengembangkan diri. 
            Ikuti seminar, workshop, dan kompetisi terbaru di sini.
            </p>
            
            {/* Garis pemanis */}
            <div style={{
            height: '4px',
            width: '60px',
            background: '#2563EB',
            margin: '25px auto',
            borderRadius: '2px'
            }}></div>
        </div>
        
        <EventList events={events} />
        </div>
    );
}