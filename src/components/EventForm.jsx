import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Gunakan hook ini

export default function EventForm({ onAddEvent, userRole }) {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '', date: '', location: '', description: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        // --- PROTEKSI ROLE DI SINI ---
        // Jika Mahasiswa mencoba submit, langsung redirect ke 403
        if (userRole !== 'admin') {
        navigate('/403');
        return; 
        }

        if (!formData.title || !formData.date || !formData.location) {
        alert("Lengkapi data!"); return;
        }

        onAddEvent(formData);
        setFormData({ title: '', date: '', location: '', description: '' });
        alert("Event berhasil ditambahkan!");
    };

    const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

    return (
        <div className="form-container">
        <h2 style={{marginTop:0}}>📝 Tambah Event Baru</h2>
        <p style={{fontSize:'0.9rem', color:'#666', marginBottom:'1rem'}}>
            Login sebagai: <b>{userRole.toUpperCase()}</b>
        </p>
        
        <form onSubmit={handleSubmit} className="event-form">
            <input name="title" value={formData.title} onChange={handleChange} placeholder="Nama Acara" />
            <div style={{display:'flex', gap:'10px'}}>
            <input type="date" name="date" value={formData.date} onChange={handleChange} />
            <input name="location" value={formData.location} onChange={handleChange} placeholder="Lokasi" />
            </div>
            <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Deskripsi..." rows="3" />
            
            <button type="submit" className="btn btn-primary" style={{marginTop:'10px', width:'100%'}}>
            Simpan Event
            </button>
        </form>
        </div>
    );
}