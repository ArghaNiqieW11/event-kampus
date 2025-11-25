import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'mahasiswa' });
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleRegister = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.password) { alert("Harap isi semua kolom!"); return; }

        const newUser = { name: formData.name, email: formData.email, password: formData.password, role: formData.role };
        localStorage.setItem('registeredUser', JSON.stringify(newUser));
        alert("Registrasi Berhasil! Silakan Login.");
        navigate('/');
    };

    return (
        <div className="login-wrapper">
        <div className="login-card" style={{ maxWidth: '450px' }}>
            <h1 style={{ color: '#0F172A', marginBottom: '0.5rem' }}>Buat Akun Baru</h1>
            <p style={{ color: '#64748B', marginBottom: '1.5rem' }}>Lengkapi data diri Anda</p>
            
            <form onSubmit={handleRegister} style={{ textAlign: 'left' }}>
            {/* ... Input Nama & Email (Sama seperti sebelumnya) ... */}
            <div style={{ marginBottom: '15px' }}>
                <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Nama Lengkap</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Nama Lengkap" />
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email Kampus" />
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Password</label>
                <div className="password-wrapper">
                <input 
                    type={showPassword ? "text" : "password"} 
                    name="password" 
                    value={formData.password} 
                    onChange={handleChange} 
                    placeholder="Buat password"
                    className="password-input"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="toggle-password-btn">
                    {showPassword ? (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="icon-svg">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                    </svg>
                    ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="icon-svg">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    )}
                </button>
                </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
                <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Daftar Sebagai</label>
                <select name="role" value={formData.role} onChange={handleChange} className="role-select" style={{ margin: '5px 0 0 0' }}>
                {/* EMOJI DIHAPUS DISINI */}
                <option value="mahasiswa">Mahasiswa</option>
                <option value="admin">Admin / Staff</option>
                </select>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Daftar Sekarang</button>
            </form>

            <p style={{ marginTop: '20px', fontSize: '0.9rem', color: '#64748B' }}>
            Sudah punya akun? <Link to="/" style={{ color: '#2563EB', fontWeight: 'bold', textDecoration: 'none' }}>Login disini</Link>
            </p>
        </div>
        </div>
    );
}