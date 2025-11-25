import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Forbidden() {
    const navigate = useNavigate();

    return (
        <div className="error-page">
        <h1 className="error-code">403</h1>
        <h2 className="error-title">Akses Ditolak! ✋</h2>
        <p className="error-desc">
            Oops! Kamu terdeteksi sebagai <b>Mahasiswa</b>. Hanya <b>Admin</b> yang memiliki izin 
            untuk menambahkan event baru ke dalam sistem.
        </p>
        <button onClick={() => navigate('/dashboard')} className="btn btn-primary">
            Kembali ke Jalan yang Benar (Dashboard)
        </button>
        </div>
    );
}