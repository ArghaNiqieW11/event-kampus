import React, { useEffect } from 'react'; // Import useEffect
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import EventForm from '../components/EventForm';

export default function AddEvent({ onAddEvent, userRole }) {
    const navigate = useNavigate();

    useEffect(() => {
        if (userRole !== 'admin') {
        // Jika BUKAN admin (misal: mahasiswa), lempar ke halaman Error 403
        navigate('/403');
        }
    }, [userRole, navigate]);

    return (
        <div className="container">
        {/* Form hanya akan terlihat sekilas sebelum di-redirect jika bukan admin */}
        <EventForm onAddEvent={onAddEvent} userRole={userRole} />
        </div>
    );
}