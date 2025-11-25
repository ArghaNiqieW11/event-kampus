import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation, Link } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import DetailEvent from './pages/DetailEvent';
import AddEvent from './pages/AddEvent'; 
import Forbidden from './pages/Forbidden';
import NotFound from './pages/NotFound';

export default function App() {
  const [user, setUser] = useState(null); 
  const [userName, setUserName] = useState('');
  
  // --- DATA DUMMY DENGAN DESKRIPSI DETAIL & GAMBAR ---
  const [events, setEvents] = useState([
    { 
      id: 1, 
      title: "Workshop React Enterprise", 
      date: "2026-05-10", 
      location: "Lab Komputer 1", 
      description: "Belajar routing tingkat lanjut dan manajemen state global untuk membangun aplikasi skala besar.",
      details: "Dalam workshop intensif ini, peserta akan diajak membedah arsitektur aplikasi React skala industri. Materi mencakup penggunaan Custom Hooks, optimasi performa dengan useMemo/useCallback, serta manajemen state global menggunakan Redux Toolkit dan Zustand. Peserta wajib membawa laptop dengan Node.js terinstal.",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=600&auto=format&fit=crop"
    },
    { 
      id: 2, 
      title: "Seminar Cyber Security", 
      date: "2026-06-12", 
      location: "Aula Utama", 
      description: "Tips dan trik melindungi data pribadi di era digital yang semakin rentan terhadap serangan siber.",
      details: "Kejahatan siber meningkat drastis tahun ini. Seminar ini menghadirkan pakar keamanan dari BSSN yang akan mendemokan teknik 'Ethical Hacking' sederhana, cara mengamankan password, serta simulasi pencegahan serangan Phishing dan Malware. Tersedia sertifikat elektronik bagi seluruh peserta.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=600&auto=format&fit=crop"
    },
    { 
      id: 3, 
      title: "Pekan Olahraga Mahasiswa", 
      date: "2026-07-20", 
      location: "Stadion Kampus", 
      description: "Ajang kompetisi olahraga antar fakultas. Siapkan tim terbaikmu untuk memenangkan piala rektor!",
      details: "Cabang olahraga yang dipertandingkan meliputi: Futsal, Bola Basket, Voli, Badminton, dan E-Sports (Mobile Legends & Valorant). Pendaftaran tim dibuka hingga H-7 acara. Rebut total hadiah uang tunai puluhan juta rupiah dan piala bergilir Rektor!",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=600&auto=format&fit=crop"
    },
    { 
      id: 4, 
      title: "Pameran Seni Rupa", 
      date: "2026-08-05", 
      location: "Galeri Seni", 
      description: "Menampilkan karya-karya terbaik dari mahasiswa jurusan Seni Rupa dan Desain.",
      details: "Pameran bertajuk 'Ekspresi Tanpa Batas' ini menampilkan lebih dari 50 karya lukis, patung, dan instalasi digital. Selain menikmati karya, pengunjung dapat mengikuti workshop menyablon Tote Bag gratis dan sesi 'Artist Talk' bersama kurator ternama.",
      image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=600&auto=format&fit=crop"
    },
    { 
      id: 5, 
      title: "Hackathon 24 Jam", 
      date: "2026-09-15", 
      location: "Coworking Space", 
      description: "Kompetisi coding nonstop 24 jam untuk menciptakan solusi inovatif bagi masalah lingkungan.",
      details: "Tantang batasanmu! Peserta akan dikarantina selama 24 jam untuk membangun aplikasi bertema 'Green Tech'. Fasilitas meliputi internet berkecepatan tinggi, konsumsi penuh (3x makan + snack), dan sleeping pod. Mentor dari startup Unicorn siap membimbing tim kalian.",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=600&auto=format&fit=crop" 
    }
  ]);
  
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const savedRole = localStorage.getItem('eventUser');
    const registeredUser = localStorage.getItem('registeredUser');
    
    if (registeredUser) {
      const parsedUser = JSON.parse(registeredUser);
      setUserName(parsedUser.name);
    }

    if (savedRole) {
      setUser(savedRole);
    } else {
      if (location.pathname !== '/' && location.pathname !== '/register') {
        navigate('/');
      }
    }
  }, [location.pathname]);

  const handleLogin = (role) => {
    setUser(role);
    localStorage.setItem('eventUser', role);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('eventUser');
    navigate('/');
  };

  const addEvent = (newEvent) => {
    // Tambahkan gambar default random jika user tidak upload (simulasi)
    const eventWithImage = { 
      ...newEvent, 
      id: Date.now(),
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=600&auto=format&fit=crop" 
    };
    setEvents([eventWithImage, ...events]);
  };

  return (
    <>
      {/* HEADER NAVBAR */}
      {user && location.pathname !== '/' && location.pathname !== '/register' && (
        <header>
          {/* LOGO */}
          <Link to="/dashboard" style={{ textDecoration: 'none' }}>
            <div style={{ fontWeight: '800', fontSize: '1.4rem', color: '#2563EB', display:'flex', alignItems:'center', gap:'8px' }}>
              Event Kampus
            </div>
          </Link>

          <div className="nav-user" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            
            {/* UPDATE: KITA HAPUS SYARAT {user === 'admin'} 
              Agar tombol ini muncul untuk Admin DAN Mahasiswa.
              Nanti 'AddEvent.jsx' yang bertugas menendang Mahasiswa ke halaman error.
            */}
            <Link to="/add-event" className="nav-link-btn">
              ➕ Tambah Event
            </Link>

            <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
              <span style={{fontSize:'0.9rem', color:'#475569'}}>
                Halo, <b>{userName ? userName : (user === 'admin' ? 'Admin' : 'Mahasiswa')}</b>
              </span>
              <button onClick={handleLogout} className="btn btn-danger" style={{ fontSize: '0.75rem', padding: '6px 12px' }}>
                Logout
              </button>
            </div>
          </div>
        </header>
      )}

      <Routes>
        <Route path="/" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register />} />
        
        {/* HALAMAN HOME (LIST) */}
        <Route path="/dashboard" element={<Home events={events} />} />
        
        {/* HALAMAN TAMBAH EVENT (BARU) */}
        <Route path="/add-event" element={<AddEvent onAddEvent={addEvent} userRole={user} />} />
        
        <Route path="/event/:id" element={<DetailEvent events={events} />} />
        <Route path="/403" element={<Forbidden />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}