import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function NotFound() {
    const navigate = useNavigate();

    return (
        <div className="error-page">
        <h1 className="error-code" style={{ filter: 'grayscale(100%)' }}>404</h1>
        <h2 className="error-title">Halaman Hilang 🌑</h2>
        <p className="error-desc">
            Sepertinya kamu tersesat di antah berantah. Halaman yang kamu cari tidak ditemukan di server kami.
        </p>
        <button onClick={() => navigate('/dashboard')} className="btn btn-primary">
            Pulang ke Rumah
        </button>
        </div>
    );
    }