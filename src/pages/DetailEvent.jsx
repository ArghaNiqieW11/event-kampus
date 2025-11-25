import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function DetailEvent({ events }) {
    const { id } = useParams();
    const navigate = useNavigate();

    // Cari event berdasarkan ID
    const event = events.find(e => e.id.toString() === id);

    if (!event) {
        return (
        <div className="container" style={{ textAlign: 'center', marginTop: '50px' }}>
            <h2>Event tidak ditemukan 😔</h2>
            <button onClick={() => navigate('/dashboard')} className="btn btn-primary">Kembali ke Dashboard</button>
        </div>
        );
    }

    // Format Tanggal yang Cantik
    const formattedDate = new Date(event.date).toLocaleDateString('id-ID', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    return (
        <div className="container">
        
        {/* TOMBOL KEMBALI */}
        <button onClick={() => navigate('/dashboard')} className="btn-back">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{width:'18px'}}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Kembali
        </button>

        {/* KARTU DETAIL */}
        <div className="detail-card">
            
            {/* 1. HERO IMAGE (Gambar Besar) */}
            <img src={event.image} alt={event.title} className="detail-hero-image" />

            <div className="detail-content">
            
            {/* 2. JUDUL */}
            <h1 className="detail-title">{event.title}</h1>

            {/* 3. GRID INFORMASI (Tanggal & Lokasi) */}
            <div className="detail-info-grid">
                
                {/* Item Tanggal */}
                <div className="info-item">
                <div className="info-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{width:'24px'}}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                    </svg>
                </div>
                <div className="info-text">
                    <h4>Tanggal Pelaksanaan</h4>
                    <p>{formattedDate}</p>
                </div>
                </div>

                {/* Item Lokasi */}
                <div className="info-item">
                <div className="info-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{width:'24px'}}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                </div>
                <div className="info-text">
                    <h4>Lokasi Event</h4>
                    <p>{event.location}</p>
                </div>
                </div>

            </div>

            {/* 4. DESKRIPSI LENGKAP */}
            <div className="detail-desc-box">
                <h3>📖 Deskripsi Lengkap</h3>
                
                <p style={{ fontWeight: '600', marginBottom: '1rem' }}>
                {event.description}
                </p>

                <p>
                {event.details ? event.details : "Informasi detail tambahan untuk event ini akan segera diperbarui oleh panitia."}
                </p>
            </div>
            
            {/* Tombol Daftar dihapus dari sini */}

            </div>
        </div>
        </div>
    );
}