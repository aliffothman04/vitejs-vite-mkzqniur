import React, { useState, useEffect } from 'react';
import { Users, BookOpen, ClipboardCheck, Plus, Trash2, Save, X, Search, Upload, User, MapPin, Mail, Phone, Award, BarChart2, Calendar, FileText, CheckCircle, XCircle, GraduationCap, Eye, TrendingUp, ChevronDown, ChevronRight, LayoutGrid, List, Building, CheckSquare, Square, Camera, Download, Printer, ClipboardList, AlertCircle, PieChart, Loader2, Plane, Lightbulb, Image as ImageIcon } from 'lucide-react';

// --- FIREBASE IMPORTS ---
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, collection, doc, setDoc, getDocs, onSnapshot, updateDoc, deleteDoc, writeBatch } from 'firebase/firestore';

// --- FIREBASE SETUP ---
const firebaseConfig = {
  apiKey: "AIzaSyBKyAYYS5NzI0uoU2hWp7uI6MVgdrKC7rg",
  authDomain: "e-jasspro.firebaseapp.com",
  projectId: "e-jasspro",
  storageBucket: "e-jasspro.firebasestorage.app",
  messagingSenderId: "791414873931",
  appId: "1:791414873931:web:6a21acc106f82dd69212ce"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-mrsm-app';

// --- UI COMPONENTS ---
const Card = ({ children, className = "", onClick }) => (
  <div onClick={onClick} className={`bg-white rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-slate-100 overflow-hidden hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 cursor-pointer group ${className}`}>
    {children}
  </div>
);

const GlassHeader = ({ children }) => (
  <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 shadow-sm transition-all">{children}</header>
);

const InputField = ({ label, value, onChange, disabled, type = "text", placeholder = "", className = "" }) => (
  <div className={`group ${className}`}>
    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">{label}</label>
    <input 
      type={type}
      value={value || ""}
      onChange={(e) => onChange && onChange(e.target.value)}
      disabled={disabled}
      placeholder={placeholder}
      className={`w-full px-4 py-3 text-sm bg-slate-50 border-0 ring-1 ring-slate-200 rounded-xl text-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500/50 focus:bg-white transition-all outline-none disabled:opacity-60 disabled:cursor-not-allowed disabled:bg-slate-100`}
    />
  </div>
);

const SelectField = ({ label, value, onChange, disabled, options }) => (
  <div className="group">
    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">{label}</label>
    <div className="relative">
      <select 
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="w-full px-4 py-3 text-sm bg-slate-50 border-0 ring-1 ring-slate-200 rounded-xl text-slate-700 appearance-none focus:ring-2 focus:ring-blue-500/50 focus:bg-white transition-all outline-none cursor-pointer disabled:opacity-60"
      >
        <option value="">- Sila Pilih -</option>
        {options.map((opt, idx) => <option key={idx} value={opt}>{opt}</option>)}
      </select>
      <ChevronDown className="absolute right-3 top-3.5 text-slate-400 pointer-events-none" size={16}/>
    </div>
  </div>
);

const Badge = ({ children, color = "blue" }) => {
  const colors = {
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    green: "bg-emerald-50 text-emerald-600 border-emerald-100",
    red: "bg-rose-50 text-rose-600 border-rose-100",
    purple: "bg-violet-50 text-violet-600 border-violet-100",
    gray: "bg-slate-50 text-slate-600 border-slate-200",
    yellow: "bg-amber-50 text-amber-600 border-amber-100",
    gold: "bg-yellow-100 text-yellow-700 border-yellow-200",
    silver: "bg-slate-200 text-slate-700 border-slate-300",
    bronze: "bg-orange-100 text-orange-800 border-orange-200",
    orange: "bg-orange-50 text-orange-600 border-orange-100"
  };
  return <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide border ${colors[color] || colors.gray}`}>{children}</span>;
};

// --- KOMPONEN LANDING PAGE ---
const LandingPage = ({ onEnter }) => (
  <div className="min-h-screen bg-[#F5F5F7] flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-200/40 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-200/40 rounded-full blur-[120px] pointer-events-none animate-pulse" style={{animationDelay: '2s'}}></div>

    <div className="max-w-2xl w-full bg-white/60 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-white/60 p-12 text-center relative z-10 animate-in fade-in zoom-in-95 duration-1000 slide-in-from-bottom-10">
      <div className="mb-10 flex justify-center">
        <div className="w-28 h-28 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2rem] flex items-center justify-center shadow-xl shadow-blue-500/30 ring-4 ring-white">
          <BookOpen size={56} className="text-white drop-shadow-md" />
        </div>
      </div>
      
      <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-4 leading-tight">Selamat Datang</h1>
      
      <div className="space-y-2 mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-blue-600 tracking-tight">e-JaSS</h2>
        <p className="text-slate-500 font-medium text-lg leading-relaxed max-w-md mx-auto">Sistem Pengurusan Maklumat & Pengurusan <br/>Jabatan Sains Sosial MRSM Kota Kinabalu</p>
      </div>

      <button onClick={onEnter} className="group relative inline-flex items-center justify-center px-10 py-4 text-lg font-bold text-white transition-all duration-300 bg-slate-900 rounded-full hover:bg-slate-800 hover:scale-105 hover:shadow-2xl hover:shadow-slate-900/30 focus:outline-none focus:ring-4 focus:ring-slate-200">
        <span>Masuk</span>
        <ChevronRight className="ml-2 -mr-1 transition-transform group-hover:translate-x-1" size={20} />
      </button>

      <div className="mt-16 flex items-center justify-center gap-2 opacity-50">
        <div className="h-px w-8 bg-slate-300"></div>
        <span className="text-[10px] text-slate-400 font-bold tracking-[0.2em] uppercase">MRSM Kota Kinabalu</span>
        <div className="h-px w-8 bg-slate-300"></div>
      </div>
    </div>
  </div>
);

// --- KOMPONEN GRAF ---
const SimpleBarChart = ({ title, data, colorClass = "bg-blue-500" }) => {
  const maxValue = Math.max(...data.map(d => d.value), 1); 
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-full flex flex-col">
      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">{title}</h4>
      <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
        {data.map((item, idx) => (
          <div key={idx} className="flex items-center gap-4 text-sm group">
            <div className="w-24 shrink-0 font-medium text-slate-500 text-xs truncate text-right group-hover:text-slate-800 transition-colors">{item.label}</div>
            <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div className={`h-full rounded-full ${colorClass} opacity-80 group-hover:opacity-100 shadow-[0_0_10px_rgba(0,0,0,0.1)] transition-all duration-700 ease-out`} style={{ width: `${(item.value / (maxValue || 1)) * 100}%` }}></div>
            </div>
            <div className="w-6 shrink-0 font-bold text-slate-700 text-xs text-left">{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const SimpleLineChart = ({ title, data }) => {
  const width = 100;
  const height = 40;
  const padding = 5;
  const points = data.map((d, i) => {
    const x = padding + (i / (data.length - 1)) * (width - 2 * padding);
    const y = height - padding - (d.value / 100) * (height - 2 * padding);
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">{title}</h4>
      <div className="relative w-full aspect-[2.5/1]">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1={padding} y1={padding} x2={width-padding} y2={padding} stroke="#f1f5f9" strokeWidth="0.5" strokeDasharray="2" />
          <line x1={padding} y1={height/2} x2={width-padding} y2={height/2} stroke="#f1f5f9" strokeWidth="0.5" strokeDasharray="2" />
          <line x1={padding} y1={height-padding} x2={width-padding} y2={height-padding} stroke="#f1f5f9" strokeWidth="0.5" />
          <polygon points={`${padding},${height-padding} ${points} ${width-padding},${height-padding}`} fill="url(#gradient)" />
          <polyline fill="none" stroke="#3b82f6" strokeWidth="1.5" points={points} strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-sm" />
          {data.map((d, i) => {
            const x = padding + (i / (data.length - 1)) * (width - 2 * padding);
            const y = height - padding - (d.value / 100) * (height - 2 * padding);
            return (
              <g key={i} className="group">
                <circle cx={x} cy={y} r="2" className="fill-white stroke-blue-500 stroke-[1.5] transition-all group-hover:r-3" />
                <rect x={x-6} y={y-8} width="12" height="6" rx="2" className="fill-slate-800 opacity-0 group-hover:opacity-100 transition-opacity" />
                <text x={x} y={y - 4} fontSize="3" textAnchor="middle" fill="white" fontWeight="bold" className="opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">{d.value}</text>
                <text x={x} y={height + 6} fontSize="2.5" textAnchor="middle" fill="#94a3b8" fontWeight="500">{d.label}</text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

// --- DATA INITIAL ---
const initialTeachersList = [
  { 
    id: "1", nama: "Mohammad Aliff bin Othman", jawatan: "Ketua Jabatan", subjek: "Sejarah", noGaji: "12345678", noTel: "012-3456789", 
    thnAPC: "2022", agama: "Islam", gred: "DG44", bangsa: "Melayu", asal: "Sabah", anak: 2, email: "aliff@mrsm.edu.my", 
    thnMula: "2010", thnTetap: "2012", dg10: "2010", dg12: "2018", dg13: "", trkhMula: "2010-01-15", jantina: "Lelaki", tarikhLahir: "1985-05-20", image: null,
    penandaSPM: "Ya", jurulatihUtama: "Tidak", akademikTertinggi: "Ijazah Sarjana Muda",
    edu_dip_nama: "", edu_dip_uni: "",
    edu_deg_nama: "B.Ed Sejarah", edu_deg_uni: "UPSI",
    edu_mas_nama: "", edu_mas_uni: "",
    edu_phd_nama: "", edu_phd_uni: "",
    pencerapan: { "2026": { pencerap: "En. Azman", tarikh: "2026-02-15", markah: 88 } }
  },
   ...[
    "Ahmad Farhan bin Selamat", "Basirah Binti Othman", "Datu Dickwill Bin Datu Abidin", "Ermie Binti Eddy", "Farell Binti Zaitol", "Ghani Bin Maruji", "Mohammad Hafiza Bin Hasni", "Mohd Hasrul Bin Jakir", "Mohd Khairul Anwar Bin Rifin", "Mohd Mahadzir Rahimi bin Mohamed Nawi", "Mohd Zul Fadlan Bin Abu Hassan", "Muhammad Asmawi Bin Awang", "Muhammad Azfar Bin Dolmat", "Nurmiyati Binti Ab. Hamid", "Raindy Anduroh", "Rianty binti Alik", "Ronnie Bin Sinin", "Suzie Ambrong", "Syukree Syah Bin Ag Besar", "Putri Hidayatul Istiqamah Husain", "Priscilla Binti Freddy"
   ].map((name, i) => ({
    id: (i + 2).toString(),
    nama: name,
    jawatan: "Guru Akademik",
    subjek: ["Pendidikan Islam", "Geografi", "Sejarah", "Pendidikan Moral", "Sejarah", "Reka Bentuk dan Teknologi", "Pendidikan Jasmani dan Kesihatan", "Sejarah", "Pendidikan Islam", "Prinsip Perakaunan", "Pendidikan Jasmani dan Kesihatan", "Pendidikan Islam", "Sejarah", "Pendidikan Seni", "Geografi", "Sejarah", "Pendidikan Moral", "Pendidikan Seni", "Pendidikan Islam", "Pendidikan Islam", "Pendidikan Moral"][i] || "Lain-lain",
    gred: "DG41",
    jantina: i % 3 === 0 ? "Perempuan" : "Lelaki",
    penandaSPM: i % 2 === 0 ? "Ya" : "Tidak",
    jurulatihUtama: i % 5 === 0 ? "Ya" : "Tidak",
    akademikTertinggi: "Ijazah Sarjana Muda",
    pencerapan: { "2026": { pencerap: "", tarikh: "", markah: "" } } 
  }))
];

const facilityTypes = {
  "Stor PJPK": ["Stor PJPK 1", "Stor PJPK 2", "Stor PJPK 3"],
  "Studio Seni": ["Studio Seni 1", "Studio Seni 2"],
  "Bengkel RBT": ["Studio RBT", "Bengkel RBT 1", "Bengkel RBT 2"]
};

const facilityPICs = {
  "Stor PJPK 1": "Suzie Ambrong", "Stor PJPK 2": "Ghani Bin Maruji", "Stor PJPK 3": "Ronnie Bin Sinin",
  "Studio Seni 1": "Syukree Syah Bin Ag Besar", "Studio Seni 2": "Basirah Binti Othman",
  "Studio RBT": "Muhammad Azfar Bin Dolmat", "Bengkel RBT 1": "Muhammad Asmawi Bin Awang", "Bengkel RBT 2": "Dr Mohd Mahadzir Rahimi bin Mohamed Nawi"
};

const efrmDates = [
  { id: 'b1', label: 'Bil 1', date: '4 Feb' }, { id: 'b2', label: 'Bil 2', date: '27 Feb' },
  { id: 'b3', label: 'Bil 3', date: '12 Mac' }, { id: 'b4', label: 'Bil 4', date: '30 Apr' },
  { id: 'b5', label: 'Bil 5', date: '22 Mei' }, { id: 'b6', label: 'Bil 6', date: '30 Jun' },
  { id: 'b7', label: 'Bil 7', date: '31 Jul' }, { id: 'b8', label: 'Bil 8', date: '31 Ogos' },
  { id: 'b9', label: 'Bil 9', date: '30 Sep' }, { id: 'b10', label: 'Bil 10', date: '30 Okt' },
  { id: 'b11', label: 'Bil 11', date: '30 Nov' }, { id: 'b12', label: 'Bil 12', date: '4 Dis' },
];

const availableYears = ["2026", "2027", "2028", "2029", "2030"];
const subjects = ["Sejarah", "Pendidikan Islam", "Pendidikan Moral", "Prinsip Perakaunan"];
const categories = ["Tingkatan 4 (Semester 2)", "Tingkatan 5 (Semester 1)", "Tingkatan 5 (SPMRSM)", "Tingkatan 5 (SPM)"];

// --- CONSTANTS KEBERADAAN ---
const presenceTypes = [
  "Cuti Sakit", "Cuti Rehat Khas (CRK)", "CTR Berkelompok", "CTR Pengasingan Anak (Penyakit Berjangkit)",
  "Mengiringi Pelajar Mewakili Maktab", "Kursus Rasmi MARA", "Menyertai Sukan/Persidangan/Aktiviti Luar"
];
const achievementLevels = ["Pusat", "Daerah", "Negeri", "Negara", "Antarabangsa"];
const achievementAwards = ["Emas", "Perak", "Gangsa", "Platinum", "Penyertaan", "Johan", "Naib Johan", "Ketiga", "Keempat"];

// --- CONSTANTS INOVASI (NEW) ---
const innovationCategories = ["Inovasi", "Aktiviti Kreativiti PdPc", "Kajian Tindakan", "Penulisan"];
const innovationLevels = ["Pusat", "Daerah", "Negeri", "Negara", "Antarabangsa"];

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showLanding, setShowLanding] = useState(true);
  const [activeTab, setActiveTab] = useState('teachers');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedYear, setSelectedYear] = useState('2026');
  
  // Data States
  const [teachers, setTeachers] = useState([]);
  const [facilityRecords, setFacilityRecords] = useState([]);
  const [efrmData, setEfrmData] = useState({});
  const [strategicFiles, setStrategicFiles] = useState({});
  const [presenceRecords, setPresenceRecords] = useState([]);
  const [achievementRecords, setAchievementRecords] = useState([]);
  const [innovationRecords, setInnovationRecords] = useState([]);

  // UI States
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [analysisTeacher, setAnalysisTeacher] = useState(null);
  const [selectedEfrmTeacher, setSelectedEfrmTeacher] = useState(null);
  const [viewingRecord, setViewingRecord] = useState(null);
  const [selectedPresenceAnalysisId, setSelectedPresenceAnalysisId] = useState(null);
  const [selectedAchievementAnalysis, setSelectedAchievementAnalysis] = useState(null);
  const [selectedInnovationAnalysis, setSelectedInnovationAnalysis] = useState(null);
  const [activePlanSubject, setActivePlanSubject] = useState(subjects[0]);
  
  // Forms
  const [monitoringForm, setMonitoringForm] = useState({
    type: "Stor PJPK", name: "Stor PJPK 1", pic: "Suzie Ambrong", month: "April",
    date: new Date().toISOString().split('T')[0], mark: "", summary: "",
    findings: [{ id: Date.now(), text: "", image: null }]
  });

  const [presenceForm, setPresenceForm] = useState({
    teacherId: "", startDate: "", endDate: "", type: "", details: "", programName: "", place: ""
  });

  const [achievementForm, setAchievementForm] = useState({
    teacherId: "", title: "", date: "", level: "", award: ""
  });
  
  const [innovationForm, setInnovationForm] = useState({
    teacherId: "", category: "Inovasi", title: "", level: "Pusat", date: "", images: []
  });

  // --- FIREBASE AUTH & SYNC ---
  useEffect(() => {
    const initAuth = async () => {
      if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
        await signInWithCustomToken(auth, __initial_auth_token);
      } else {
        await signInAnonymously(auth);
      }
    };
    initAuth();
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;

    // Load Collections
    const teachersRef = collection(db, 'artifacts', appId, 'public', 'data', 'teachers');
    onSnapshot(teachersRef, (snapshot) => {
      if (snapshot.empty) {
        const batch = writeBatch(db);
        initialTeachersList.forEach(t => batch.set(doc(teachersRef, t.id), t));
        batch.commit();
      } else {
        const loaded = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setTeachers(loaded.sort((a, b) => parseInt(a.id) - parseInt(b.id)));
      }
    });

    onSnapshot(collection(db, 'artifacts', appId, 'public', 'data', 'facilities'), (s) => setFacilityRecords(s.docs.map(d => d.data())));
    onSnapshot(collection(db, 'artifacts', appId, 'public', 'data', 'efrm'), (s) => {
      const data = {}; s.docs.forEach(doc => data[doc.id] = doc.data()); setEfrmData(data);
    });
    onSnapshot(collection(db, 'artifacts', appId, 'public', 'data', 'strategic_plans'), (s) => {
      const data = {}; s.docs.forEach(doc => data[doc.id] = doc.data()); setStrategicFiles(data);
    });
    onSnapshot(collection(db, 'artifacts', appId, 'public', 'data', 'presence'), (s) => setPresenceRecords(s.docs.map(d => d.data())));
    onSnapshot(collection(db, 'artifacts', appId, 'public', 'data', 'achievements'), (s) => setAchievementRecords(s.docs.map(d => d.data())));
    onSnapshot(collection(db, 'artifacts', appId, 'public', 'data', 'innovations'), (s) => setInnovationRecords(s.docs.map(d => d.data())));

    setLoading(false);
  }, [user]);

  // --- HANDLERS ---
  const handleUpdateTeacher = async (id, field, value) => {
    if (!user) return;
    const teacherRef = doc(db, 'artifacts', appId, 'public', 'data', 'teachers', id);
    await updateDoc(teacherRef, { [field]: value });
    if (selectedTeacher && selectedTeacher.id === id) {
       setSelectedTeacher(prev => ({ ...prev, [field]: value }));
    }
  };

  const handleUpdatePencerapan = async (id, field, value) => {
    if (!user) return;
    const teacher = teachers.find(t => t.id === id);
    const currentPencerapan = teacher.pencerapan || {};
    const yearData = currentPencerapan[selectedYear] || {};
    const updatedPencerapan = {
        ...currentPencerapan,
        [selectedYear]: { ...yearData, [field]: value }
    };
    const teacherRef = doc(db, 'artifacts', appId, 'public', 'data', 'teachers', id);
    await updateDoc(teacherRef, { pencerapan: updatedPencerapan });
  };

  const handleEfrmChange = async (teacherId, dateId, value) => {
    if (!user) return;
    const yearDocRef = doc(db, 'artifacts', appId, 'public', 'data', 'efrm', selectedYear);
    await setDoc(yearDocRef, {
      [teacherId]: { [dateId]: value }
    }, { merge: true });
  };

  const submitFacilityMonitoring = async () => {
    if (!monitoringForm.mark) return alert("Sila masukkan markah.");
    if (!user) return;
    const newRecord = {
      ...monitoringForm,
      id: Date.now().toString(),
      year: selectedYear,
      timestamp: new Date().toLocaleString()
    };
    const docRef = doc(db, 'artifacts', appId, 'public', 'data', 'facilities', newRecord.id);
    await setDoc(docRef, newRecord);
    setMonitoringForm({
      type: "Stor PJPK", name: "Stor PJPK 1", pic: "Suzie Ambrong",
      month: "April", date: new Date().toISOString().split('T')[0],
      mark: "", summary: "", findings: [{ id: Date.now(), text: "", image: null }]
    });
    alert("Rekod berjaya disimpan ke awan!");
  };

  const handleFileUpload = async (subject, category, e) => {
    const file = e.target.files[0];
    if (!file || !user) return;
    const fileData = {
      id: Date.now(),
      name: file.name,
      url: "#", 
      type: file.type,
      date: new Date().toLocaleDateString()
    };
    const yearDocRef = doc(db, 'artifacts', appId, 'public', 'data', 'strategic_plans', selectedYear);
    const currentYearData = strategicFiles[selectedYear] || {};
    const subjectData = currentYearData[subject] || {};
    const categoryData = subjectData[category] || [];
    const newData = {
        ...currentYearData,
        [subject]: {
            ...subjectData,
            [category]: [...categoryData, fileData]
        }
    };
    await setDoc(yearDocRef, newData);
  };

  const deleteFile = async (subject, category, fileId) => {
    if(!user) return;
    const currentYearData = strategicFiles[selectedYear] || {};
    const subjectData = currentYearData[subject] || {};
    const categoryData = subjectData[category] || [];
    const newData = {
        ...currentYearData,
        [subject]: {
            ...subjectData,
            [category]: categoryData.filter(f => f.id !== fileId)
        }
    };
    const yearDocRef = doc(db, 'artifacts', appId, 'public', 'data', 'strategic_plans', selectedYear);
    await setDoc(yearDocRef, newData);
  };

  const handleFacilityFormChange = (field, value) => {
    setMonitoringForm(prev => {
      if (field === 'type') {
        const first = facilityTypes[value][0];
        return { ...prev, type: value, name: first, pic: facilityPICs[first] || "" };
      }
      if (field === 'name') return { ...prev, name: value, pic: facilityPICs[value] || "" };
      return { ...prev, [field]: value };
    });
  };

  const handleImageUpload = (id, e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      handleUpdateTeacher(id, 'image', imageUrl);
    }
  };

  const addFinding = () => setMonitoringForm(p => ({...p, findings: [...p.findings, { id: Date.now(), text: "", image: null }]}));
  const updateFinding = (id, field, val) => setMonitoringForm(p => ({...p, findings: p.findings.map(f => f.id === id ? {...f, [field]: val} : f)}));
  const handleFindingChange = (id, text) => updateFinding(id, 'text', text);
  const handleFindingImage = (id, e) => {
    const file = e.target.files[0];
    if (file) updateFinding(id, 'image', URL.createObjectURL(file));
  };
  const removeFinding = (id) => setMonitoringForm(p => ({...p, findings: p.findings.filter(f => f.id !== id)}));

  const handlePresenceSubmit = async () => {
    if (!presenceForm.teacherId || !presenceForm.startDate || !presenceForm.type) return alert("Sila isi maklumat wajib.");
    if (!user) return;
    const teacher = teachers.find(t => t.id === presenceForm.teacherId);
    const start = new Date(presenceForm.startDate);
    const end = presenceForm.endDate ? new Date(presenceForm.endDate) : start;
    const days = Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1;
    const newRecord = {
      id: Date.now().toString(), teacherId: presenceForm.teacherId, teacherName: teacher?.nama,
      unit: teacher?.subjek, ...presenceForm, days, year: selectedYear
    };
    await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'presence', newRecord.id), newRecord);
    setPresenceForm({ teacherId: "", startDate: "", endDate: "", type: "", details: "", programName: "", place: "" });
    alert("Rekod keberadaan disimpan.");
  };

  const handleAchievementSubmit = async () => {
    if (!achievementForm.teacherId || !achievementForm.title) return alert("Sila isi maklumat wajib.");
    const teacher = teachers.find(t => t.id === achievementForm.teacherId);
    const newRecord = {
      id: Date.now().toString(), teacherName: teacher?.nama, ...achievementForm, year: selectedYear
    };
    await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'achievements', newRecord.id), newRecord);
    setAchievementForm({ teacherId: "", title: "", date: "", level: "", award: "" });
    alert("Pencapaian disimpan.");
  };

  const handleInnovationImage = (e) => {
    const files = Array.from(e.target.files);
    if (innovationForm.images.length + files.length > 3) {
      alert("Maksimum 3 gambar sahaja dibenarkan.");
      return;
    }
    const newImages = files.map(file => URL.createObjectURL(file));
    setInnovationForm(prev => ({ ...prev, images: [...prev.images, ...newImages] }));
  };

  const removeInnovationImage = (index) => {
    setInnovationForm(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== index) }));
  };

  const handleInnovationSubmit = async () => {
    if (!innovationForm.teacherId || !innovationForm.title || !innovationForm.date) return alert("Sila isi maklumat wajib (Nama, Tajuk, Tarikh).");
    const teacher = teachers.find(t => t.id === innovationForm.teacherId);
    const newRecord = {
      id: Date.now().toString(),
      teacherId: innovationForm.teacherId,
      teacherName: teacher?.nama,
      unit: teacher?.subjek,
      ...innovationForm,
      year: selectedYear
    };
    await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'innovations', newRecord.id), newRecord);
    setInnovationForm({ teacherId: "", category: "Inovasi", title: "", level: "Pusat", date: "", images: [] });
    alert("Rekod inovasi berjaya disimpan.");
  };

  const getStatusColor = (mark) => {
    if (mark >= 80) return "green";
    if (mark >= 60) return "yellow";
    return "red";
  };

  const getEfrmStats = (teacherId) => {
    let sent = 0, notSent = 0;
    const records = efrmData[selectedYear]?.[teacherId] || {};
    efrmDates.forEach(d => {
      const s = records[d.id];
      if (['cemerlang', 'baik', 'lemah'].includes(s)) sent++;
      else if (s === 'tidak') notSent++;
    });
    return { sent, notSent, sentPercent: Math.round((sent/12)*100), notSentPercent: Math.round((notSent/12)*100) };
  };

  const getTeacherAchievementCount = (teacherId) => achievementRecords.filter(r => r.teacherId === teacherId && r.year === selectedYear).length;
  const sortedTeachersByAchievement = [...teachers].sort((a, b) => {
    const countA = achievementRecords.filter(r => r.teacherName === a.nama && r.year === selectedYear).length;
    const countB = achievementRecords.filter(r => r.teacherName === b.nama && r.year === selectedYear).length;
    return countB - countA;
  });
  const getFilteredPresenceRecords = () => presenceRecords.filter(r => r.year === selectedYear).sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
  const getPresenceChartData = () => {
    const counts = {}; presenceTypes.forEach(t => counts[t] = 0);
    presenceRecords.filter(r => r.year === selectedYear).forEach(r => { counts[r.type] = (counts[r.type] || 0) + 1; });
    return Object.keys(counts).map(key => ({ label: key.split(' ')[0], value: counts[key], fullLabel: key }));
  };

  // Innovation Analysis & Sorting
  const getInnovationAnalysis = () => {
    const records = innovationRecords.filter(r => r.year === selectedYear);
    // Unique teachers who have implemented AT LEAST ONE innovation/action research/etc.
    const uniqueTeachersWithRecords = new Set(records.map(r => r.teacherId)).size;
    
    const categoriesCount = {
       "Inovasi": records.filter(r => r.category === "Inovasi").length,
       "Kajian Tindakan": records.filter(r => r.category === "Kajian Tindakan").length,
       "Aktiviti Kreativiti PdPc": records.filter(r => r.category === "Aktiviti Kreativiti PdPc").length,
       "Penulisan": records.filter(r => r.category === "Penulisan").length
    }
    return { uniqueTeachersWithRecords, categoriesCount };
  };

  const sortedInnovators = [...teachers].sort((a, b) => {
    const countA = innovationRecords.filter(r => r.teacherId === a.id && r.year === selectedYear).length;
    const countB = innovationRecords.filter(r => r.teacherId === b.id && r.year === selectedYear).length;
    return countB - countA;
  });

  const getChartData = () => {
    const countBy = (field, def) => teachers.reduce((acc, curr) => { const k = curr[field]||def; acc[k]=(acc[k]||0)+1; return acc; }, {});
    const mapData = (o) => Object.keys(o).map(k => ({ label: k, value: o[k] }));
    const pencerapanStats = teachers.reduce((acc, t) => {
      const d = t.pencerapan?.[selectedYear];
      const s = (d?.markah && d?.tarikh) ? "Selesai" : "Belum Selesai";
      acc[s] = (acc[s]||0)+1; 
      return acc;
    }, {});

    const pencerapanScores = teachers.reduce((acc, t) => {
        const d = t.pencerapan?.[selectedYear];
        if (d?.markah) {
            const mark = parseInt(d.markah);
            if (mark >= 85) acc['≥ 85%'] = (acc['≥ 85%'] || 0) + 1;
            else acc['< 85%'] = (acc['< 85%'] || 0) + 1;
        }
        return acc;
    }, {});
    
    // Innovation Chart Data
    const { uniqueTeachersWithRecords, categoriesCount } = getInnovationAnalysis();
    const innovationStatusData = [
       { label: "Telah Buat", value: uniqueTeachersWithRecords },
       { label: "Belum Buat", value: teachers.length - uniqueTeachersWithRecords }
    ];
    const innovationCategoryData = Object.keys(categoriesCount).map(k => ({ label: k.split(' ')[0], fullLabel: k, value: categoriesCount[k] }));

    return {
      jantina: mapData(countBy('jantina', 'Tidak Dinyatakan')),
      subjek: mapData(countBy('subjek', 'Lain-lain')),
      akademik: mapData(countBy('akademikTertinggi', 'Tiada')),
      gred: mapData(countBy('gred', 'Tiada')),
      penanda: mapData(countBy('penandaSPM', 'Tidak')),
      ju: mapData(countBy('jurulatihUtama', 'Tidak')),
      pencerapanStatus: mapData(pencerapanStats),
      pencerapanScores: mapData(pencerapanScores),
      innovationStatus: innovationStatusData,
      innovationCategories: innovationCategoryData
    };
  };
  const charts = getChartData();
  const getTeacherPerformanceData = (t) => availableYears.map(y => ({ label: y, value: t?.pencerapan?.[y]?.markah ? parseInt(t.pencerapan[y].markah) : 0 }));

  const filteredTeachers = teachers.filter(t => 
    t.nama?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.subjek?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-slate-100"><Loader2 className="animate-spin text-blue-600" size={40}/></div>;
  if (showLanding) return <LandingPage onEnter={() => setShowLanding(false)} />;

  return (
    <div className="min-h-screen bg-[#F5F5F7] font-sans text-slate-800 pb-20 selection:bg-blue-200">
      <GlassHeader>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => setShowLanding(true)}>
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30"><BookOpen size={20} /></div>
            <div><h1 className="text-lg font-bold text-slate-900 tracking-tight leading-none">e-JaSS</h1><p className="text-xs font-medium text-slate-500 mt-0.5">MRSM Kota Kinabalu</p></div>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden sm:block relative"><Search className="absolute left-3 top-2.5 text-slate-400" size={18} /><input type="text" placeholder="Cari..." className="pl-10 pr-4 py-2 w-64 bg-slate-100/50 border border-slate-200 rounded-full text-sm outline-none focus:bg-white" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} /></div>
            <div className="flex bg-slate-100/80 p-1 rounded-xl overflow-x-auto max-w-md no-scrollbar">
              {[{id:'teachers',icon:Users,l:'Guru'}, {id:'presence',icon:Plane,l:'Keberadaan'}, {id:'observation',icon:Eye,l:'Pencerapan'},{id:'plans',icon:ClipboardCheck,l:'Pelan'},{id:'facilities',icon:Building,l:'Fasiliti'},{id:'efrm',icon:ClipboardList,l:'E-FRM'}, {id:'innovation', icon:Lightbulb, l:'Inovasi'}].map(t => (
                <button key={t.id} onClick={() => setActiveTab(t.id)} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${activeTab===t.id?'bg-white text-slate-900 shadow-sm':'text-slate-500 hover:text-slate-700'}`}><t.icon size={16}/><span className="hidden lg:inline">{t.l}</span></button>
              ))}
            </div>
          </div>
        </div>
      </GlassHeader>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8 flex justify-between items-center animate-in fade-in slide-in-from-top-4">
           <div><h2 className="text-2xl font-bold text-slate-900 tracking-tight">{activeTab === 'presence' ? 'Rekod Keberadaan' : activeTab === 'teachers' ? 'Guru-Guru Jabatan Sains Sosial MRSM Kota Kinabalu' : activeTab === 'efrm' ? 'Rekod E-FRM' : activeTab === 'observation' ? 'Rekod Pencerapan' : activeTab === 'plans' ? 'Fail Pelan Strategik' : activeTab === 'innovation' ? 'Inovasi & Kajian Tindakan' : 'Pengurusan Fasiliti'}</h2><p className="text-slate-500 text-sm mt-1">Sesi Akademik {selectedYear}</p></div>
           <div className="bg-white p-1 rounded-xl shadow-sm border border-slate-200 inline-flex">{availableYears.map(y => <button key={y} onClick={() => setSelectedYear(y)} className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${selectedYear===y?'bg-slate-900 text-white shadow-md':'text-slate-500 hover:bg-slate-50'}`}>{y}</button>)}</div>
        </div>

        {/* ... (Previous tabs for Teachers, Presence, Observation, Plans, Facilities, EFRM remain unchanged) ... */}
        {activeTab === 'teachers' && (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <SimpleBarChart title="Jantina" data={charts.jantina} colorClass="bg-pink-500" />
                <SimpleBarChart title="Subjek" data={charts.subjek} colorClass="bg-indigo-500" />
                <SimpleBarChart title="Gred" data={charts.gred} colorClass="bg-blue-500" />
                <SimpleBarChart title="Kelayakan Akademik" data={charts.akademik} colorClass="bg-purple-500" />
                <Card className="p-6 flex flex-col justify-center items-center">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Penanda Kertas SPM</h4>
                    <div className="text-4xl font-bold text-rose-600">{charts.penanda.find(p=>p.label==='Ya')?.value || 0}</div>
                    <div className="text-xs text-slate-500 mt-1">Orang Guru</div>
                </Card>
                <Card className="p-6 flex flex-col justify-center items-center">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Jurulatih Utama (JU)</h4>
                    <div className="text-4xl font-bold text-emerald-600">{charts.ju.find(p=>p.label==='Ya')?.value || 0}</div>
                    <div className="text-xs text-slate-500 mt-1">Orang Guru</div>
                </Card>
             </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredTeachers.map((teacher) => (
                <Card key={teacher.id} onClick={() => setSelectedTeacher(teacher)} className="flex flex-col h-full bg-white/70 backdrop-blur-md">
                  <div className="p-8 flex flex-col items-center text-center relative z-10">
                    <div className="relative w-28 h-28 mb-5 group-hover:scale-105 transition-transform duration-500">
                      <img src={teacher.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${teacher.nama}`} alt="" className="w-full h-full rounded-full object-cover shadow-xl shadow-slate-200 border-4 border-white"/>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 leading-tight mb-2 min-h-[3rem] flex items-center justify-center">{teacher.nama}</h3>
                    <Badge color="blue">{teacher.jawatan}</Badge>
                  </div>
                  <div className="px-6 pb-6 flex-grow space-y-3">
                      <div className="bg-slate-50 rounded-xl p-4 space-y-2 border border-slate-100">
                        <div className="flex items-center gap-3 text-xs font-medium text-slate-600"><BookOpen size={14} className="text-slate-400 shrink-0"/> <span className="truncate">{teacher.subjek}</span></div>
                      </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'presence' && (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4 mb-6 flex items-center gap-2"><ClipboardCheck size={20} className="text-blue-600"/> Bahagian 1: Borang Rekod Keberadaan</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="group">
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Nama Guru</label>
                    <select value={presenceForm.teacherId} onChange={(e) => setPresenceForm({...presenceForm, teacherId: e.target.value})} className="w-full px-4 py-3 text-sm bg-slate-50 border-0 ring-1 ring-slate-200 rounded-xl text-slate-700 focus:ring-2 focus:ring-blue-500/50 outline-none">
                      <option value="">- Pilih Guru -</option>
                      {teachers.map(t => <option key={t.id} value={t.id}>{t.nama}</option>)}
                    </select>
                  </div>
                  <InputField label="Unit" value={teachers.find(t => t.id === presenceForm.teacherId)?.subjek || "-"} disabled={true} className="bg-slate-100" />
                  <div className="grid grid-cols-2 gap-4">
                    <InputField label="Tarikh Mula" type="date" value={presenceForm.startDate} onChange={v => setPresenceForm({...presenceForm, startDate: v})} />
                    <InputField label="Tarikh Akhir" type="date" value={presenceForm.endDate} onChange={v => setPresenceForm({...presenceForm, endDate: v})} />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="group">
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Jenis Keberadaan</label>
                    <select value={presenceForm.type} onChange={(e) => setPresenceForm({...presenceForm, type: e.target.value})} className="w-full px-4 py-3 text-sm bg-slate-50 border-0 ring-1 ring-slate-200 rounded-xl text-slate-700 focus:ring-2 focus:ring-blue-500/50 outline-none">
                      <option value="">- Pilih Jenis -</option>
                      {presenceTypes.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  {presenceForm.type === "CTR Berkelompok" && (<InputField label="Maklumat CTR" placeholder="Nyatakan jenis CTR..." value={presenceForm.details} onChange={v => setPresenceForm({...presenceForm, details: v})} />)}
                  {["Mengiringi Pelajar Mewakili Maktab", "Kursus Rasmi MARA", "Menyertai Sukan/Persidangan/Aktiviti Luar"].includes(presenceForm.type) && (
                    <>
                      <InputField label="Nama Program" placeholder="Nama program..." value={presenceForm.programName} onChange={v => setPresenceForm({...presenceForm, programName: v})} />
                      <InputField label="Tempat" placeholder="Lokasi..." value={presenceForm.place} onChange={v => setPresenceForm({...presenceForm, place: v})} />
                    </>
                  )}
                  <div className="pt-4"><button onClick={handlePresenceSubmit} className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold shadow-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2"><Save size={18}/> Simpan Rekod</button></div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm min-h-[400px]">
                  <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4 mb-4 flex items-center gap-2"><List size={20} className="text-blue-600"/> Bahagian 2: Analisis Keberadaan</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 text-slate-500">
                        <tr>
                          <th className="px-4 py-3 rounded-l-lg text-[11px] uppercase">Bil</th>
                          <th className="px-4 py-3 text-[11px] uppercase">Nama</th>
                          <th className="px-4 py-3 text-[11px] uppercase">Tarikh & Hari</th>
                          <th className="px-4 py-3 text-[11px] uppercase">Keberadaan</th>
                          <th className="px-4 py-3 rounded-r-lg text-[11px] uppercase">Tempat/Program</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {getFilteredPresenceRecords().map((rec, i) => (
                          <tr key={rec.id} className="hover:bg-slate-50 cursor-pointer" onClick={() => setSelectedPresenceAnalysisId(rec.teacherId)}>
                            <td className="px-4 py-3 font-medium text-slate-500">{i + 1}</td>
                            <td className="px-4 py-3 font-bold text-slate-800">{rec.teacherName}<br/><span className="text-[10px] font-normal text-slate-400">{rec.unit}</span></td>
                            <td className="px-4 py-3">
                              <div className="flex flex-col"><span className="text-xs font-bold text-slate-700">{rec.startDate}</span><span className="text-[10px] text-slate-500">{rec.days} Hari</span></div>
                            </td>
                            <td className="px-4 py-3"><Badge color="purple">{rec.type}</Badge></td>
                            <td className="px-4 py-3 text-xs text-slate-600">{rec.programName || rec.details || "-"} <br/><span className="text-[10px] text-slate-400">{rec.place}</span></td>
                          </tr>
                        ))}
                        {getFilteredPresenceRecords().length === 0 && <tr><td colSpan="5" className="p-8 text-center text-slate-400 text-sm">Tiada rekod.</td></tr>}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-1">
                 <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-full flex flex-col">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Statistik Jenis Keberadaan</h4>
                    <div className="flex-1 space-y-4">
                      {getPresenceChartData().map((d, i) => (
                        <div key={i}>
                          <div className="flex justify-between text-xs mb-1"><span className="font-bold text-slate-700">{d.label}</span><span className="text-slate-500">{d.value}</span></div>
                          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500 rounded-full" style={{width: `${(d.value / Math.max(...getPresenceChartData().map(x=>x.value), 1)) * 100}%`}}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                 </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex flex-col md:flex-row justify-between items-center border-b border-slate-100 pb-4 mb-6 gap-4">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2"><Award size={20} className="text-amber-500"/> Bahagian 3: Pencapaian & Pengiktirafan</h3>
                <div className="flex gap-2 w-full md:w-auto">
                   <select className="text-xs border rounded p-1" onChange={e => setAchievementForm({...achievementForm, teacherId: e.target.value})} value={achievementForm.teacherId}>
                     <option value="">Pilih Guru...</option>
                     {teachers.map(t => <option key={t.id} value={t.id}>{t.nama}</option>)}
                   </select>
                   <input type="text" placeholder="Tajuk..." className="text-xs border rounded p-1 w-24" value={achievementForm.title} onChange={e => setAchievementForm({...achievementForm, title: e.target.value})} />
                   <select className="text-xs border rounded p-1" value={achievementForm.level} onChange={e => setAchievementForm({...achievementForm, level: e.target.value})}><option value="">Peringkat</option>{achievementLevels.map(l=><option key={l}>{l}</option>)}</select>
                   <select className="text-xs border rounded p-1" value={achievementForm.award} onChange={e => setAchievementForm({...achievementForm, award: e.target.value})}><option value="">Pencapaian</option>{achievementAwards.map(a=><option key={a}>{a}</option>)}</select>
                   <button onClick={handleAchievementSubmit} className="bg-blue-600 text-white p-1 rounded text-xs"><Plus size={14}/></button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-500">
                    <tr>
                      <th className="px-4 py-3 rounded-l-lg text-[11px] uppercase">Rank</th>
                      <th className="px-4 py-3 text-[11px] uppercase">Nama Guru</th>
                      <th className="px-4 py-3 text-[11px] uppercase">Pencapaian Terkini</th>
                      <th className="px-4 py-3 rounded-r-lg text-[11px] uppercase text-center">Jumlah Anugerah</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {sortedTeachersByAchievement.map((t, index) => {
                      const count = getTeacherAchievementCount(t.id);
                      const latest = achievementRecords.filter(r => r.teacherId === t.id && r.year === selectedYear).sort((a,b) => b.id - a.id)[0];
                      return (
                        <tr key={t.id} onClick={() => setSelectedAchievementAnalysis(t)} className="hover:bg-amber-50 cursor-pointer group transition-colors">
                          <td className="px-4 py-3 font-bold text-slate-400 group-hover:text-amber-600">#{index + 1}</td>
                          <td className="px-4 py-3 font-bold text-slate-800">{t.nama}</td>
                          <td className="px-4 py-3 text-xs text-slate-600">{latest ? (<div><span className="font-bold text-slate-800">{latest.title}</span><div className="flex gap-1 mt-1"><Badge color="gold">{latest.award}</Badge><span className="text-[10px] text-slate-400">({latest.level})</span></div></div>) : <span className="text-slate-300">-</span>}</td>
                          <td className="px-4 py-3 text-center"><span className={`px-2 py-1 rounded-lg font-bold text-xs ${count > 0 ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-400'}`}>{count}</span></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* --- TAB: INOVASI & KAJIAN TINDAKAN (BARU) --- */}
        {activeTab === 'innovation' && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-6">
            
            {/* BAHAGIAN 1: BORANG REKOD */}
            <div className="space-y-6">
               <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4 mb-6 flex items-center gap-2">
                    <Lightbulb size={20} className="text-amber-500"/> Bahagian 1: Borang Rekod
                  </h3>
                  <div className="space-y-5">
                     <div className="group">
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Nama Guru</label>
                        <select value={innovationForm.teacherId} onChange={(e) => setInnovationForm({...innovationForm, teacherId: e.target.value})} className="w-full px-4 py-3 text-sm bg-slate-50 border-0 ring-1 ring-slate-200 rounded-xl text-slate-700 focus:ring-2 focus:ring-blue-500/50 outline-none">
                           <option value="">- Pilih Guru -</option>
                           {teachers.map(t => <option key={t.id} value={t.id}>{t.nama}</option>)}
                        </select>
                     </div>
                     <InputField label="Unit" value={teachers.find(t => t.id === innovationForm.teacherId)?.subjek || "-"} disabled={true} className="bg-slate-100" />
                     <div className="grid grid-cols-2 gap-5">
                       <SelectField label="Kategori" value={innovationForm.category} options={innovationCategories} onChange={v => setInnovationForm({...innovationForm, category: v})} />
                       <SelectField label="Peringkat" value={innovationForm.level} options={innovationLevels} onChange={v => setInnovationForm({...innovationForm, level: v})} />
                     </div>
                     <InputField label="Tajuk Inovasi / Kajian" placeholder="Masukkan tajuk penuh..." value={innovationForm.title} onChange={v => setInnovationForm({...innovationForm, title: v})} />
                     
                     <div className="grid grid-cols-1 gap-5">
                        <InputField label="Tarikh" type="date" value={innovationForm.date} onChange={v => setInnovationForm({...innovationForm, date: v})} />
                     </div>

                     {/* Image Upload for Innovation */}
                     <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                        <div className="flex justify-between items-center">
                           <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Gambar Bukti (Max 3)</label>
                           <label className="cursor-pointer text-xs text-blue-600 font-bold hover:underline flex items-center gap-1">
                              <Plus size={14}/> Tambah Gambar
                              <input type="file" accept="image/*" multiple className="hidden" onChange={handleInnovationImage} />
                           </label>
                        </div>
                        <div className="flex gap-2 overflow-x-auto pb-2">
                           {innovationForm.images.length === 0 && <span className="text-xs text-slate-400 italic">Tiada gambar dipilih.</span>}
                           {innovationForm.images.map((img, idx) => (
                              <div key={idx} className="relative shrink-0">
                                 <img src={img} alt={`Bukti ${idx}`} className="w-16 h-16 object-cover rounded-lg border border-slate-200" />
                                 <button onClick={() => removeInnovationImage(idx)} className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5"><X size={10}/></button>
                              </div>
                           ))}
                        </div>
                     </div>
                     
                     <div className="pt-4">
                        <button onClick={handleInnovationSubmit} className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold shadow-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2"><Save size={18}/> Simpan Rekod</button>
                     </div>
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-6">
                 {/* Analisis Grafik: Status Penglibatan */}
                 <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-full flex flex-col">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Status Penglibatan</h4>
                    <div className="space-y-4 flex-1">
                      {charts.innovationStatus.map((d, i) => (
                        <div key={i}>
                          <div className="flex justify-between text-xs mb-1"><span className="font-bold text-slate-700">{d.label}</span><span className="text-slate-500">{d.value}</span></div>
                          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${d.label === 'Telah Buat' ? 'bg-green-500' : 'bg-rose-500'}`} style={{width: `${(d.value / teachers.length) * 100}%`}}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                 </div>
                 {/* Analisis Grafik: Kategori */}
                 <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-full flex flex-col">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Pecahan Kategori</h4>
                    <div className="space-y-4 flex-1">
                      {charts.innovationCategories.map((d, i) => (
                        <div key={i}>
                          <div className="flex justify-between text-xs mb-1"><span className="font-bold text-slate-700 truncate w-20">{d.fullLabel}</span><span className="text-slate-500">{d.value}</span></div>
                          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-500 rounded-full" style={{width: `${(d.value / (Math.max(...charts.innovationCategories.map(c=>c.value), 1))) * 100}%`}}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                 </div>
               </div>
            </div>

            {/* BAHAGIAN 2: STATUS GURU */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col h-[500px]">
               <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4 mb-2 flex items-center gap-2">
                 <Users size={20} className="text-blue-600"/> Bahagian 2: Status Pelaksanaan
               </h3>
               <p className="text-xs text-slate-500 mb-4">Senarai guru mengikut jumlah sumbangan inovasi.</p>
               
               <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-2">
                  {sortedInnovators.map((teacher, index) => {
                     const count = innovationRecords.filter(r => r.teacherId === teacher.id && r.year === selectedYear).length;
                     return (
                        <div key={teacher.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-blue-50 transition-colors border border-transparent hover:border-blue-100">
                           <div className="flex items-center gap-3">
                              <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">{index + 1}</div>
                              <span className="text-sm font-bold text-slate-700">{teacher.nama}</span>
                           </div>
                           <div className="flex items-center gap-2">
                              {count > 0 ? (
                                 <span className="px-2 py-1 bg-green-100 text-green-700 rounded-md text-[10px] font-bold border border-green-200">Telah Melaksanakan ({count})</span>
                              ) : (
                                 <span className="px-2 py-1 bg-red-50 text-red-600 rounded-md text-[10px] font-bold border border-red-100">Belum Melaksanakan</span>
                              )}
                           </div>
                        </div>
                     )
                  })}
               </div>
            </div>

            {/* BAHAGIAN 3: REKOD KESELURUHAN */}
            <div className="xl:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col min-h-[600px]">
               <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4 mb-2 flex items-center gap-2">
                 <List size={20} className="text-blue-600"/> Bahagian 3: Rekod Keseluruhan
               </h3>
               <p className="text-xs text-slate-500 mb-4">Senarai Inovasi & Kajian Tindakan Tahun {selectedYear}</p>
               
               <div className="flex-1 overflow-x-auto">
                 <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-500">
                       <tr>
                          <th className="px-4 py-3 rounded-l-lg text-[11px] uppercase">Bil</th>
                          <th className="px-4 py-3 text-[11px] uppercase">Nama Guru</th>
                          <th className="px-4 py-3 text-[11px] uppercase">Unit</th>
                          <th className="px-4 py-3 text-[11px] uppercase">Tajuk</th>
                          <th className="px-4 py-3 text-[11px] uppercase">Tarikh</th>
                          <th className="px-4 py-3 text-[11px] uppercase">Kategori</th>
                          <th className="px-4 py-3 text-[11px] uppercase">Peringkat</th>
                          <th className="px-4 py-3 rounded-r-lg text-[11px] uppercase text-center">Gambar</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                       {innovationRecords.filter(r => r.year === selectedYear).length === 0 ? (
                          <tr><td colSpan="8" className="p-8 text-center text-slate-400 text-sm">Tiada rekod.</td></tr>
                       ) : (
                          innovationRecords.filter(r => r.year === selectedYear).map((rec, i) => (
                             <tr key={rec.id} className="hover:bg-slate-50 cursor-pointer transition-colors" onClick={() => setSelectedInnovationAnalysis(rec.teacherName)}>
                                <td className="px-4 py-3 font-medium text-slate-500">{i + 1}</td>
                                <td className="px-4 py-3 font-bold text-slate-800 text-xs hover:text-blue-600">{rec.teacherName}</td>
                                <td className="px-4 py-3 text-xs text-slate-600">{rec.unit}</td>
                                <td className="px-4 py-3 text-xs font-medium text-slate-700">{rec.title}</td>
                                <td className="px-4 py-3 text-xs text-slate-500">{rec.date}</td>
                                <td className="px-4 py-3"><Badge color="orange">{rec.category}</Badge></td>
                                <td className="px-4 py-3"><Badge color="blue">{rec.level}</Badge></td>
                                <td className="px-4 py-3 text-center">
                                   {rec.images && rec.images.length > 0 ? (
                                      <div className="flex -space-x-2 justify-center overflow-hidden">
                                         {rec.images.map((img, idx) => (
                                            <img key={idx} src={img} alt="Bukti" className="inline-block h-6 w-6 rounded-full ring-2 ring-white object-cover" />
                                         ))}
                                      </div>
                                   ) : <span className="text-slate-300">-</span>}
                                </td>
                             </tr>
                          ))
                       )}
                    </tbody>
                 </table>
               </div>
            </div>
          </div>
        )}

        {/* ... (Other tabs Observation, Plans, Facilities, E-FRM remain the same structure) ... */}
        {activeTab === 'observation' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/50 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
              <div className="flex flex-col md:flex-row gap-10 relative z-10">
                <div className="md:w-1/3 space-y-4">
                   <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold uppercase tracking-wider"><CheckCircle size={14}/> Sasaran 100%</div>
                   <h2 className="text-4xl font-bold text-slate-900 tracking-tight">Status <br/>Pencerapan</h2>
                   <p className="text-slate-500 leading-relaxed">Paparan masa nyata status pencerapan guru bagi sesi akademik {selectedYear}. Sila pastikan semua guru dicerap sebelum akhir tahun.</p>
                </div>
                <div className="md:w-2/3 grid grid-cols-2 gap-6">
                  <SimpleBarChart title="Status" data={charts.pencerapanStatus} colorClass="bg-green-500" />
                  <SimpleBarChart title="Pencapaian Markah" data={charts.pencerapanScores} colorClass="bg-indigo-500" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
               <div className="overflow-x-auto">
                 <table className="w-full text-left text-sm">
                   <thead className="bg-slate-50/50 border-b border-slate-200">
                     <tr>
                       <th className="px-6 py-5 font-bold text-slate-500 uppercase text-[11px] tracking-widest">Nama Guru</th>
                       <th className="px-6 py-5 font-bold text-slate-500 uppercase text-[11px] tracking-widest">Pencerap ({selectedYear})</th>
                       <th className="px-6 py-5 font-bold text-slate-500 uppercase text-[11px] tracking-widest w-40">Tarikh</th>
                       <th className="px-6 py-5 font-bold text-slate-500 uppercase text-[11px] tracking-widest w-24">Markah</th>
                       <th className="px-6 py-5 font-bold text-slate-500 uppercase text-[11px] tracking-widest text-center w-32">Status</th>
                       <th className="px-6 py-5 font-bold text-slate-500 uppercase text-[11px] tracking-widest text-center w-24">Trend</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100">
                     {teachers.map((teacher) => {
                       const dataPencerapan = teacher.pencerapan?.[selectedYear] || {};
                       const isDone = dataPencerapan.markah && dataPencerapan.tarikh;
                       return (
                         <tr key={teacher.id} className="hover:bg-blue-50/30 transition-colors group">
                           <td className="px-6 py-4">
                             <div className="flex items-center gap-4">
                               <img src={teacher.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${teacher.nama}`} className={`w-10 h-10 rounded-full object-cover border-2 ${isDone ? 'border-green-400' : 'border-slate-200'}`} alt=""/>
                               <div><div className="font-bold text-slate-900">{teacher.nama}</div><div className="text-[11px] font-medium text-slate-400">{teacher.subjek}</div></div>
                             </div>
                           </td>
                           <td className="px-6 py-4"><input type="text" placeholder="Nama Pencerap..." value={dataPencerapan.pencerap || ""} onChange={(e) => handleUpdatePencerapan(teacher.id, 'pencerap', e.target.value)} className="w-full bg-transparent border-b border-transparent focus:border-blue-500 focus:bg-white outline-none py-1.5 transition-all text-slate-600 placeholder:text-slate-300"/></td>
                           <td className="px-6 py-4"><input type="date" value={dataPencerapan.tarikh || ""} onChange={(e) => handleUpdatePencerapan(teacher.id, 'tarikh', e.target.value)} className="w-full bg-slate-100/50 border-0 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500/20 text-slate-600 cursor-pointer"/></td>
                           <td className="px-6 py-4"><input type="number" placeholder="-" value={dataPencerapan.markah || ""} onChange={(e) => handleUpdatePencerapan(teacher.id, 'markah', e.target.value)} className="w-full bg-slate-100/50 border-0 rounded-lg px-2 py-2 text-sm font-bold text-center focus:ring-2 focus:ring-blue-500/20 text-slate-800"/></td>
                           <td className="px-6 py-4 text-center">{isDone ? <Badge color="green">Selesai</Badge> : <Badge color="red">Belum</Badge>}</td>
                           <td className="px-6 py-4 text-center"><button onClick={() => setAnalysisTeacher(teacher)} className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-all"><TrendingUp size={18}/></button></td>
                         </tr>
                       );
                     })}
                   </tbody>
                 </table>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'plans' && (
           <div className="flex flex-col lg:flex-row gap-10 animate-in fade-in slide-in-from-bottom-6">
             <div className="w-full lg:w-72 shrink-0 space-y-6">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2"><List size={20} className="text-slate-400"/> Subjek Pilihan</h3>
                  <div className="space-y-1">
                    {subjects.map(sub => (
                      <button key={sub} onClick={() => setActivePlanSubject(sub)} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all flex items-center justify-between group ${activePlanSubject === sub ? 'bg-slate-900 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}>{sub}{activePlanSubject === sub && <ChevronRight size={16} className="text-slate-400"/>}</button>
                    ))}
                  </div>
                </div>
                <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100"><h4 className="font-bold text-blue-900 text-sm mb-2">Panduan</h4><p className="text-xs text-blue-700/80 leading-relaxed">Sila muat naik dokumen dalam format PDF sahaja. Fail akan disimpan mengikut tahun {selectedYear}.</p></div>
             </div>
             <div className="flex-1 space-y-8">
               <div className="flex justify-between items-end border-b border-slate-200 pb-4">
                 <div><h2 className="text-3xl font-bold text-slate-900 tracking-tight">{activePlanSubject}</h2><p className="text-slate-500 mt-2 font-medium">Dokumen Perancangan & Analisis {selectedYear}</p></div>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {categories.map((category) => (
                   <div key={category} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-full group hover:shadow-md transition-shadow duration-300">
                     <div className="bg-slate-50/80 px-6 py-4 border-b border-slate-100 flex justify-between items-center backdrop-blur-sm">
                       <h3 className="font-bold text-sm text-slate-700">{category}</h3>
                       <label className="cursor-pointer bg-white border border-slate-200 hover:border-blue-400 text-slate-600 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-all shadow-sm"><Upload size={14}/> <span className="hidden sm:inline">Upload</span><input type="file" accept="application/pdf" className="hidden" onChange={(e) => handleFileUpload(activePlanSubject, category, e)} /></label>
                     </div>
                     <div className="p-6 flex-1 bg-white min-h-[140px]">
                        {(!strategicFiles[selectedYear]?.[activePlanSubject]?.[category] || strategicFiles[selectedYear][activePlanSubject][category].length === 0) ? (
                          <div className="h-full flex flex-col items-center justify-center text-slate-300 text-xs text-center border-2 border-dashed border-slate-100 rounded-xl p-4"><FileText size={32} className="mb-3 opacity-50"/><p>Tiada dokumen</p></div>
                        ) : (
                          <ul className="space-y-3">
                            {strategicFiles[selectedYear][activePlanSubject][category].map((file) => (
                              <li key={file.id} className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-100 group/item hover:border-blue-200 hover:bg-blue-50/30 transition-all">
                                <a href={file.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-slate-700 hover:text-blue-600 truncate flex-1"><div className="bg-white p-1.5 rounded-lg shadow-sm text-rose-500"><FileText size={16}/></div><span className="truncate font-medium">{file.name}</span></a>
                                <button onClick={() => deleteFile(activePlanSubject, category, file.id)} className="text-slate-300 hover:text-rose-500 p-2 rounded-lg transition-colors opacity-0 group-hover/item:opacity-100"><Trash2 size={16}/></button>
                              </li>
                            ))}
                          </ul>
                        )}
                     </div>
                   </div>
                 ))}
               </div>
             </div>
           </div>
        )}

        {activeTab === 'facilities' && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-6">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4 mb-6 flex items-center gap-2"><ClipboardCheck size={20} className="text-blue-600"/> Bahagian 1: Borang Pemantauan</h3>
                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-5">
                    <SelectField label="Jenis Fasiliti" value={monitoringForm.type} options={Object.keys(facilityTypes)} onChange={(v) => handleFacilityFormChange('type', v)} />
                    <SelectField label="Lokasi / Bilik" value={monitoringForm.name} options={facilityTypes[monitoringForm.type]} onChange={(v) => handleFacilityFormChange('name', v)} />
                  </div>
                  <div className="grid grid-cols-1 gap-5"><InputField label="Nama PIC (Pegawai Bertanggungjawab)" value={monitoringForm.pic} disabled={true} className="bg-slate-100" /></div>
                  <div className="grid grid-cols-2 gap-5">
                    <SelectField label="Bulan Pemantauan" value={monitoringForm.month} options={['April', 'Julai', 'Oktober']} onChange={(v) => handleFacilityFormChange('month', v)} />
                    <InputField label="Tarikh" type="date" value={monitoringForm.date} onChange={(v) => handleFacilityFormChange('date', v)} />
                  </div>
                  <div className="grid grid-cols-3 gap-5 items-end">
                    <div className="col-span-1"><InputField label="Markah (%)" type="number" placeholder="0-100" value={monitoringForm.mark} onChange={(v) => handleFacilityFormChange('mark', v)} /></div>
                    <div className="col-span-2"><p className="text-xs text-slate-400 mb-2">Penunjuk Status:</p><div className="flex gap-2"><Badge color="red">&lt; 60%</Badge><Badge color="yellow">&lt; 80%</Badge><Badge color="green">≥ 80%</Badge></div></div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                    <div className="flex justify-between items-center"><label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Penemuan & Bukti Bergambar</label><button onClick={addFinding} className="text-xs text-blue-600 font-bold hover:underline flex items-center gap-1"><Plus size={14}/> Tambah Point</button></div>
                    {monitoringForm.findings.map((finding, idx) => (
                      <div key={finding.id} className="flex gap-3 items-start">
                        <span className="text-xs font-bold text-slate-400 mt-2">{idx + 1}.</span>
                        <div className="flex-1 space-y-2">
                          <input type="text" placeholder="Tulis penemuan di sini..." value={finding.text} onChange={(e) => handleFindingChange(finding.id, e.target.value)} className="w-full p-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 outline-none"/>
                          <div className="flex items-center gap-2">
                            <label className="cursor-pointer bg-white border border-slate-200 text-slate-500 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-slate-100 transition-colors flex items-center gap-2"><Camera size={14}/> {finding.image ? "Tukar Gambar" : "Upload Gambar"}<input type="file" accept="image/*" className="hidden" onChange={(e) => handleFindingImage(finding.id, e)} /></label>
                            {finding.image && <span className="text-xs text-green-600 flex items-center gap-1"><CheckCircle size={12}/> Gambar dilampirkan</span>}
                          </div>
                        </div>
                        {monitoringForm.findings.length > 1 && <button onClick={() => removeFinding(finding.id)} className="text-slate-300 hover:text-red-500 mt-2"><Trash2 size={16}/></button>}
                      </div>
                    ))}
                  </div>
                  <div><label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Rumusan Keseluruhan</label><textarea rows="3" value={monitoringForm.summary} onChange={(e) => handleFacilityFormChange('summary', e.target.value)} className="w-full px-4 py-3 text-sm bg-slate-50 border-0 ring-1 ring-slate-200 rounded-xl text-slate-700 focus:ring-2 focus:ring-blue-500/50 focus:bg-white transition-all outline-none resize-none" placeholder="Ulasan ketua jabatan..."></textarea></div>
                  <div className="pt-4 border-t border-slate-100"><p className="text-xs text-slate-400 mb-1">Disediakan oleh:</p><p className="font-bold text-slate-900">Mohammad Aliff Bin Othman</p><p className="text-xs text-slate-500">Ketua Jabatan Sains Sosial</p></div>
                  <button onClick={submitFacilityMonitoring} className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold shadow-lg shadow-slate-900/20 hover:bg-slate-800 transition-all flex items-center justify-center gap-2"><Save size={18}/> Simpan Rekod Pemantauan</button>
                </div>
              </div>
            </div>
            <div className="space-y-6">
               <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm min-h-[600px] flex flex-col">
                 <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4 mb-2 flex items-center gap-2"><List size={20} className="text-blue-600"/> Bahagian 2: Senarai Rekod Pemantauan</h3>
                 <p className="text-xs text-slate-500 mb-4">Rekod bagi tahun {selectedYear}</p>
                 <div className="flex-1 overflow-x-auto">
                   <table className="w-full text-left text-sm">
                     <thead className="bg-slate-50 border-b border-slate-100 text-slate-500">
                       <tr>
                         <th className="px-4 py-3 font-bold text-[11px] uppercase tracking-wider">Bulan</th>
                         <th className="px-4 py-3 font-bold text-[11px] uppercase tracking-wider">Lokasi</th>
                         <th className="px-4 py-3 font-bold text-[11px] uppercase tracking-wider">PIC</th>
                         <th className="px-4 py-3 font-bold text-[11px] uppercase tracking-wider text-center">Markah</th>
                         <th className="px-4 py-3 font-bold text-[11px] uppercase tracking-wider text-center">Status</th>
                         <th className="px-4 py-3 font-bold text-[11px] uppercase tracking-wider text-right">Tindakan</th>
                       </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-100">
                       {facilityRecords.filter(r => r.year === selectedYear).length === 0 ? (
                         <tr><td colSpan="6" className="px-4 py-8 text-center text-slate-400 text-xs">Tiada rekod pemantauan untuk tahun {selectedYear}.</td></tr>
                       ) : (
                         facilityRecords.filter(r => r.year === selectedYear).map((record) => (
                           <tr key={record.id} className="hover:bg-slate-50 transition-colors">
                             <td className="px-4 py-3"><div className="font-bold text-slate-800">{record.month}</div><div className="text-[10px] text-slate-400">{record.date}</div></td>
                             <td className="px-4 py-3 text-xs font-medium text-slate-600">{record.name}</td>
                             <td className="px-4 py-3 text-xs font-medium text-slate-500">{record.pic}</td>
                             <td className="px-4 py-3 text-center font-bold text-slate-700">{record.mark}%</td>
                             <td className="px-4 py-3 text-center"><Badge color={getStatusColor(record.mark)}>{getStatusColor(record.mark) === 'green' ? 'Baik' : getStatusColor(record.mark) === 'yellow' ? 'Sederhana' : 'Lemah'}</Badge></td>
                             <td className="px-4 py-3 text-right"><div className="flex justify-end gap-2"><button onClick={() => setViewingRecord(record)} className="p-1.5 text-blue-600 bg-blue-50 rounded hover:bg-blue-100" title="Lihat PDF"><Eye size={14}/></button><button onClick={() => alert("Muat turun PDF dimulakan...")} className="p-1.5 text-slate-600 bg-slate-100 rounded hover:bg-slate-200" title="Download PDF"><Download size={14}/></button></div></td>
                           </tr>
                         ))
                       )}
                     </tbody>
                   </table>
                 </div>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'efrm' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col lg:flex-row justify-between items-start gap-6">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2"><ClipboardList size={24} className="text-blue-600"/> Jadual Penghantaran E-FRM</h3>
                <p className="text-slate-500 text-sm mt-1">Pemantauan penghantaran fail rekod mengajar bagi tahun {selectedYear}</p>
                <p className="text-xs font-bold italic text-slate-500 mt-2">*Rujuk Rekod E-FRM menerusi Microsoft Teams.</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 min-w-[320px]">
                <h4 className="text-xs font-bold text-slate-500 uppercase mb-3 tracking-wider border-b border-slate-200 pb-2">Panduan Pemarkahan</h4>
                <div className="grid grid-cols-1 gap-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0"/>
                    <div>
                      <span className="text-sm font-bold text-slate-800 block">Cemerlang</span>
                      <span className="text-xs text-slate-500 leading-tight block">Markah 8-10 (Lengkap)</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-blue-500 mt-0.5 shrink-0"/>
                    <div>
                      <span className="text-sm font-bold text-slate-800 block">Baik</span>
                      <span className="text-xs text-slate-500 leading-tight block">Markah 6-7 (Ada beberapa bahagian tidak lengkap)</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-red-500 mt-0.5 shrink-0"/>
                    <div>
                      <span className="text-sm font-bold text-slate-800 block">Lemah</span>
                      <span className="text-xs text-slate-500 leading-tight block">Markah 1-5 (Banyak bahagian tidak lengkap)</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <XCircle size={16} className="text-red-600 mt-0.5 shrink-0"/>
                    <div>
                      <span className="text-sm font-bold text-slate-800 block">Tiada Rekod</span>
                      <span className="text-xs text-slate-500 leading-tight block">Gagal menghantar</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto custom-scrollbar pb-2">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="sticky left-0 z-10 bg-slate-50 px-6 py-4 font-bold text-slate-700 uppercase text-[11px] tracking-wider border-r border-slate-200 shadow-[4px_0_10px_-2px_rgba(0,0,0,0.05)]">Nama Guru</th>
                      {efrmDates.map((date) => (<th key={date.id} className="px-4 py-4 font-bold text-slate-500 uppercase text-[10px] tracking-wider text-center min-w-[100px]"><div>{date.label}</div><div className="text-slate-400 mt-0.5">{date.date}</div></th>))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {teachers
                      .filter(t => t.nama !== "Mohammad Aliff bin Othman") // Exclude HOD
                      .map((teacher) => (
                      <tr key={teacher.id} className="hover:bg-slate-50 transition-colors">
                        <td onClick={() => setSelectedEfrmTeacher(teacher)} className="sticky left-0 z-10 bg-white px-6 py-3 font-medium text-slate-800 border-r border-slate-100 text-xs shadow-[4px_0_10px_-2px_rgba(0,0,0,0.05)] group-hover:bg-slate-50 cursor-pointer hover:text-blue-600 transition-colors">{teacher.nama}</td>
                        {efrmDates.map((date) => {
                          const status = efrmData[selectedYear]?.[teacher.id]?.[date.id] || "";
                          const Display = () => {
                             if(status==='cemerlang') return <CheckCircle size={18} className="text-green-600"/>;
                             if(status==='baik') return <CheckCircle size={18} className="text-blue-600"/>;
                             if(status==='lemah') return <CheckCircle size={18} className="text-red-500"/>;
                             if(status==='tidak') return <XCircle size={18} className="text-red-600"/>;
                             return <span className="text-slate-200">-</span>;
                          };
                          return (
                            <td key={date.id} className="px-2 py-2 text-center relative group">
                              <div className="relative inline-block w-full h-full flex justify-center">
                                <select value={status} onChange={(e) => handleEfrmChange(teacher.id, date.id, e.target.value)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"><option value="">- Pilih -</option><option value="cemerlang">Hantar (Cemerlang)</option><option value="baik">Hantar (Baik)</option><option value="lemah">Hantar (Lemah)</option><option value="tidak">Tidak Hantar</option></select>
                                <div className="h-8 flex items-center justify-center rounded-lg border border-transparent group-hover:border-slate-200 transition-all"><Display/></div>
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {selectedTeacher && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in">
           <div className="bg-white w-full max-w-5xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col">
              <div className="bg-slate-50 border-b border-slate-200 p-6 flex justify-between">
                 <h2 className="text-xl font-bold">{selectedTeacher.nama}</h2>
                 <button onClick={() => setSelectedTeacher(null)}><X/></button>
              </div>
              <div className="p-8 overflow-y-auto bg-white grid grid-cols-2 gap-8">
                 <div className="space-y-8">
                    <div className="space-y-5">
                       <h3 className="font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3 text-lg"><User size={20} className="text-blue-500"/> Maklumat Peribadi</h3>
                       <InputField label="Nama Penuh" value={selectedTeacher.nama} onChange={v => handleUpdateTeacher(selectedTeacher.id, 'nama', v)}/>
                       <div className="grid grid-cols-2 gap-5">
                          <SelectField label="Jantina" value={selectedTeacher.jantina} options={["Lelaki", "Perempuan"]} onChange={v => handleUpdateTeacher(selectedTeacher.id, 'jantina', v)}/>
                          <InputField label="Tarikh Lahir" type="date" value={selectedTeacher.tarikhLahir} onChange={v => handleUpdateTeacher(selectedTeacher.id, 'tarikhLahir', v)}/>
                       </div>
                       <div className="grid grid-cols-2 gap-5">
                          <InputField label="Bangsa" value={selectedTeacher.bangsa} onChange={v => handleUpdateTeacher(selectedTeacher.id, 'bangsa', v)}/>
                          <InputField label="Agama" value={selectedTeacher.agama} onChange={v => handleUpdateTeacher(selectedTeacher.id, 'agama', v)}/>
                       </div>
                       <div className="grid grid-cols-2 gap-5">
                          <InputField label="Asal (Negeri)" value={selectedTeacher.asal} onChange={v => handleUpdateTeacher(selectedTeacher.id, 'asal', v)}/>
                          <InputField label="Bil. Anak" type="number" value={selectedTeacher.anak} onChange={v => handleUpdateTeacher(selectedTeacher.id, 'anak', v)}/>
                       </div>
                       <div className="grid grid-cols-2 gap-5">
                          <InputField label="Email" value={selectedTeacher.email} onChange={v => handleUpdateTeacher(selectedTeacher.id, 'email', v)}/>
                          <InputField label="No. Tel" value={selectedTeacher.noTel} onChange={v => handleUpdateTeacher(selectedTeacher.id, 'noTel', v)}/>
                       </div>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-5">
                       <h3 className="font-bold text-slate-900 flex items-center gap-2 text-sm uppercase tracking-wide"><CheckCircle size={18} className="text-emerald-500"/> Tugas Khas</h3>
                       <div className="grid grid-cols-2 gap-5">
                          <SelectField label="Penanda Kertas SPM" value={selectedTeacher.penandaSPM} options={["Ya", "Tidak"]} onChange={v => handleUpdateTeacher(selectedTeacher.id, 'penandaSPM', v)}/>
                          <SelectField label="Jurulatih Utama (JU)" value={selectedTeacher.jurulatihUtama} options={["Ya", "Tidak"]} onChange={v => handleUpdateTeacher(selectedTeacher.id, 'jurulatihUtama', v)}/>
                       </div>
                    </div>
                 </div>
                 <div className="space-y-8">
                    <div className="space-y-5">
                       <h3 className="font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3 text-lg"><GraduationCap size={20} className="text-violet-500"/> Kelayakan Akademik</h3>
                       <SelectField label="Tahap Tertinggi" value={selectedTeacher.akademikTertinggi} options={["Diploma", "Ijazah Sarjana Muda", "Sarjana (Master)", "Doktor Falsafah (PhD)"]} onChange={v => handleUpdateTeacher(selectedTeacher.id, 'akademikTertinggi', v)}/>
                       <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4">
                          <div className="grid grid-cols-1 gap-3"><InputField label="PhD - Bidang" placeholder="-" value={selectedTeacher.edu_phd_nama} onChange={v => handleUpdateTeacher(selectedTeacher.id, 'edu_phd_nama', v)}/><InputField label="PhD - Universiti" placeholder="-" value={selectedTeacher.edu_phd_uni} onChange={v => handleUpdateTeacher(selectedTeacher.id, 'edu_phd_uni', v)}/></div>
                          <div className="h-px bg-slate-200 my-2"></div>
                          <div className="grid grid-cols-1 gap-3"><InputField label="Sarjana - Bidang" placeholder="-" value={selectedTeacher.edu_mas_nama} onChange={v => handleUpdateTeacher(selectedTeacher.id, 'edu_mas_nama', v)}/><InputField label="Sarjana - Universiti" placeholder="-" value={selectedTeacher.edu_mas_uni} onChange={v => handleUpdateTeacher(selectedTeacher.id, 'edu_mas_uni', v)}/></div>
                          <div className="h-px bg-slate-200 my-2"></div>
                          <div className="grid grid-cols-1 gap-3"><InputField label="Ijazah - Bidang" placeholder="-" value={selectedTeacher.edu_deg_nama} onChange={v => handleUpdateTeacher(selectedTeacher.id, 'edu_deg_nama', v)}/><InputField label="Ijazah - Universiti" placeholder="-" value={selectedTeacher.edu_deg_uni} onChange={v => handleUpdateTeacher(selectedTeacher.id, 'edu_deg_uni', v)}/></div>
                       </div>
                    </div>
                    <div className="space-y-5">
                       <h3 className="font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3 text-lg"><Award size={20} className="text-amber-500"/> Perkhidmatan</h3>
                       <div className="grid grid-cols-2 gap-5">
                          <SelectField label="Subjek Diajar" value={selectedTeacher.subjek} options={["Sejarah", "Pendidikan Islam", "Pendidikan Moral", "Geografi", "Reka Bentuk dan Teknologi", "Prinsip Perakaunan", "Pendidikan Jasmani dan Kesihatan", "Pendidikan Seni"]} onChange={v => handleUpdateTeacher(selectedTeacher.id, 'subjek', v)}/>
                          <InputField label="Gred Jawatan" value={selectedTeacher.gred} onChange={v => handleUpdateTeacher(selectedTeacher.id, 'gred', v)}/>
                       </div>
                       <div className="grid grid-cols-2 gap-5">
                          <InputField label="No. Gaji" value={selectedTeacher.noGaji} onChange={v => handleUpdateTeacher(selectedTeacher.id, 'noGaji', v)}/>
                          <InputField label="Tahun APC" value={selectedTeacher.thnAPC} onChange={v => handleUpdateTeacher(selectedTeacher.id, 'thnAPC', v)}/>
                       </div>
                    </div>
                 </div>
              </div>
              <div className="p-4 bg-slate-50 border-t flex justify-end"><button onClick={() => setSelectedTeacher(null)} className="px-6 py-2 bg-slate-900 text-white rounded-lg">Tutup</button></div>
           </div>
        </div>
      )}

      {selectedEfrmTeacher && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in zoom-in-95">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden">
            <div className="bg-white border-b border-slate-100 p-6 flex justify-between items-center">
              <h3 className="font-bold text-lg text-slate-900">Analisis E-FRM {selectedYear}</h3>
              <button onClick={() => setSelectedEfrmTeacher(null)} className="p-2 rounded-full hover:bg-slate-100"><X size={20}/></button>
            </div>
            <div className="p-8">
              <div className="flex flex-col items-center gap-4 mb-8 text-center">
                <img src={selectedEfrmTeacher.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedEfrmTeacher.nama}`} alt="" className="w-24 h-24 rounded-full border-4 border-slate-50 shadow-md"/>
                <h4 className="font-bold text-xl text-slate-900">{selectedEfrmTeacher.nama}</h4>
              </div>
              {(() => {
                const stats = getEfrmStats(selectedEfrmTeacher.id);
                return (
                  <div className="grid grid-cols-2 gap-4">
                    <Card className="p-4 flex flex-col items-center bg-green-50 border-green-100 shadow-none hover:shadow-none hover:translate-y-0">
                      <p className="text-[10px] font-bold text-green-600 uppercase mb-1">Bilangan Hantar</p>
                      <div className="text-3xl font-extrabold text-green-700">{stats.sent} <span className="text-sm font-medium opacity-60">/ 12</span></div>
                      <div className="mt-2 text-xs font-bold bg-white text-green-600 px-2 py-1 rounded-full shadow-sm">{stats.sentPercent}%</div>
                    </Card>
                    <Card className="p-4 flex flex-col items-center bg-red-50 border-red-100 shadow-none hover:shadow-none hover:translate-y-0">
                      <p className="text-[10px] font-bold text-red-600 uppercase mb-1">Tidak Hantar</p>
                      <div className="text-3xl font-extrabold text-red-700">{stats.notSent} <span className="text-sm font-medium opacity-60">/ 12</span></div>
                      <div className="mt-2 text-xs font-bold bg-white text-red-600 px-2 py-1 rounded-full shadow-sm">{stats.notSentPercent}%</div>
                    </Card>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {viewingRecord && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-3xl max-h-[90vh] rounded-xl shadow-2xl overflow-hidden flex flex-col">
            <div className="bg-slate-900 text-white p-4 flex justify-between items-center">
              <h3 className="font-bold text-lg flex items-center gap-2"><FileText size={20}/> Rekod Pemantauan Fasiliti</h3>
              <button onClick={() => setViewingRecord(null)} className="p-1 hover:bg-white/10 rounded-full"><X size={20}/></button>
            </div>
            
            <div className="p-8 overflow-y-auto custom-scrollbar bg-white flex-1 text-slate-800">
               <div className="text-center mb-8 border-b-2 border-slate-800 pb-4">
                 <h2 className="text-xl font-bold uppercase tracking-wider mb-1">Laporan Pemantauan Fasiliti</h2>
                 <p className="text-sm text-slate-500 font-semibold">Jabatan Sains Sosial MRSM Kota Kinabalu</p>
               </div>
               <div className="grid grid-cols-2 gap-6 mb-8">
                 <div className="space-y-1">
                   <p className="text-xs text-slate-400 uppercase font-bold">Lokasi / Fasiliti</p>
                   <p className="font-bold text-lg">{viewingRecord.name}</p>
                   <Badge color="blue">{viewingRecord.type}</Badge>
                 </div>
                 <div className="space-y-1 text-right">
                   <p className="text-xs text-slate-400 uppercase font-bold">Tarikh & Bulan</p>
                   <p className="font-bold text-lg">{viewingRecord.date}</p>
                   <p className="text-sm text-slate-500">Pemantauan Bulan {viewingRecord.month}</p>
                 </div>
               </div>
               <div className="mb-8 p-4 bg-blue-50 border border-blue-100 rounded-xl">
                  <p className="text-xs text-blue-400 uppercase font-bold mb-1">Pegawai Bertanggungjawab (PIC)</p>
                  <p className="font-bold text-blue-900 text-lg">{viewingRecord.pic}</p>
               </div>
               <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 mb-8">
                 <div className="flex justify-between items-center mb-4">
                   <h4 className="font-bold text-slate-700 uppercase text-sm">Skor Penarafan</h4>
                   <div className="text-3xl font-bold text-slate-900">{viewingRecord.mark}%</div>
                 </div>
                 <div className="w-full bg-slate-200 h-2 rounded-full mb-4">
                    <div className={`h-full rounded-full ${viewingRecord.mark >= 80 ? 'bg-green-500' : viewingRecord.mark >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{width: `${viewingRecord.mark}%`}}></div>
                 </div>
                 <div>
                   <h4 className="font-bold text-slate-700 uppercase text-sm mb-2">Rumusan / Ulasan</h4>
                   <p className="text-sm text-slate-600 italic">"{viewingRecord.summary || "Tiada ulasan."}"</p>
                 </div>
               </div>
               <div className="mb-8">
                 <h4 className="font-bold text-slate-900 border-b border-slate-200 pb-2 mb-4">Dapatan / Penemuan</h4>
                 <div className="space-y-6">
                   {viewingRecord.findings.map((f, i) => (
                     <div key={i} className="flex gap-4">
                       <span className="font-bold text-slate-400">{i+1}.</span>
                       <div className="flex-1">
                         <p className="font-medium text-slate-800 mb-2">{f.text}</p>
                         {f.image && (
                           <div className="mt-2 w-full h-48 bg-slate-100 rounded-lg border border-slate-200 flex items-center justify-center overflow-hidden">
                             <img src={f.image} alt="Bukti" className="h-full object-contain" />
                           </div>
                         )}
                       </div>
                     </div>
                   ))}
                 </div>
               </div>
               <div className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-end">
                 <div>
                   <p className="text-xs text-slate-400 mb-1">Disediakan oleh:</p>
                   <p className="font-bold text-slate-900">Mohammad Aliff Bin Othman</p>
                   <p className="text-xs text-slate-500">Ketua Jabatan Sains Sosial</p>
                 </div>
                 <div className="text-right">
                   <p className="text-[10px] text-slate-400 uppercase tracking-widest">e-JaSS Generated Report</p>
                 </div>
               </div>
            </div>
            <div className="bg-slate-50 p-4 border-t border-slate-200 flex justify-end gap-3">
              <button onClick={() => alert("Mencetak...")} className="px-4 py-2 bg-white border border-slate-300 text-slate-700 font-bold rounded-lg hover:bg-slate-100 flex items-center gap-2 text-sm"><Printer size={16}/> Cetak</button>
              <button onClick={() => alert("Muat turun PDF...")} className="px-4 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 flex items-center gap-2 text-sm"><Download size={16}/> Download PDF</button>
            </div>
          </div>
        </div>
      )}

      {selectedPresenceAnalysisId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in zoom-in-95">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              {(() => {
                const teacherObj = teachers.find(t => t.id === selectedPresenceAnalysisId);
                return (
                  <div className="flex items-center gap-4">
                    {teacherObj && (
                      <img src={teacherObj.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${teacherObj.nama}`} alt="Profile" className="w-12 h-12 rounded-full border-2 border-slate-200 shadow-sm" />
                    )}
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Rekod Keberadaan: {teacherObj ? teacherObj.nama : 'Unknown'}</h3>
                      <p className="text-xs text-slate-500">Laporan Tahun {selectedYear}</p>
                    </div>
                  </div>
                );
              })()}
              <button onClick={() => setSelectedPresenceAnalysisId(null)}><X size={20} className="text-slate-400 hover:text-slate-800"/></button>
            </div>
            <div className="p-6 overflow-y-auto custom-scrollbar">
               <div className="space-y-4">
                 {presenceRecords.filter(r => r.teacherId === selectedPresenceAnalysisId && r.year === selectedYear).length === 0 ? (
                   <p className="text-center text-slate-400 py-10">Tiada rekod keberadaan.</p>
                 ) : (
                   presenceRecords.filter(r => r.teacherId === selectedPresenceAnalysisId && r.year === selectedYear).map(r => (
                     <div key={r.id} className="border border-slate-100 p-4 rounded-xl flex justify-between items-center hover:bg-slate-50">
                        <div>
                          <p className="font-bold text-slate-800 text-sm">{r.type}</p>
                          <p className="text-xs text-slate-500">{r.startDate} - {r.endDate} ({r.days} Hari)</p>
                          {r.programName && <p className="text-xs text-blue-600 mt-1">{r.programName} @ {r.place}</p>}
                        </div>
                        <Badge color="purple">{r.days} Hari</Badge>
                     </div>
                   ))
                 )}
               </div>
            </div>
          </div>
        </div>
      )}

      {selectedAchievementAnalysis && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in zoom-in-95">
          <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-amber-50">
              <div className="flex items-center gap-4">
                 <div className="bg-white p-2 rounded-full shadow-sm"><Award size={24} className="text-amber-500"/></div>
                 <div><h3 className="text-lg font-bold text-slate-900">{selectedAchievementAnalysis.nama}</h3><p className="text-xs text-slate-500">Rekod Pencapaian Cemerlang</p></div>
              </div>
              <button onClick={() => setSelectedAchievementAnalysis(null)}><X size={20} className="text-slate-400 hover:text-slate-800"/></button>
            </div>
            <div className="p-8 overflow-y-auto custom-scrollbar">
               <div className="text-center mb-8">
                 <h2 className="text-2xl font-bold text-slate-900">Senarai Pencapaian & Pengiktirafan</h2>
                 <p className="text-sm text-slate-500 uppercase tracking-widest mt-1">Tahun {selectedYear}</p>
               </div>
               
               <div className="space-y-2">
                 <div className="grid grid-cols-12 gap-4 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-200 pb-2 mb-2">
                   <div className="col-span-1">No</div>
                   <div className="col-span-5">Tajuk / Program</div>
                   <div className="col-span-3">Peringkat</div>
                   <div className="col-span-3 text-right">Pencapaian</div>
                 </div>
                 {achievementRecords.filter(r => r.teacherName === selectedAchievementAnalysis.nama && r.year === selectedYear).length === 0 ? (
                   <p className="text-center text-slate-400 py-4">Tiada rekod pencapaian.</p>
                 ) : (
                   achievementRecords.filter(r => r.teacherName === selectedAchievementAnalysis.nama && r.year === selectedYear).map((r, i) => (
                     <div key={r.id} className="grid grid-cols-12 gap-4 text-sm items-center p-3 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all">
                       <div className="col-span-1 font-bold text-slate-400">{i+1}</div>
                       <div className="col-span-5 font-bold text-slate-800">{r.title}</div>
                       <div className="col-span-3"><Badge color="blue">{r.level}</Badge></div>
                       <div className="col-span-3 text-right"><Badge color="gold">{r.award}</Badge></div>
                     </div>
                   ))
                 )}
               </div>

               <div className="mt-8 flex justify-end">
                 <button onClick={() => alert("Downloading PDF Report...")} className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-bold hover:bg-slate-800"><Download size={16}/> Muat Turun PDF</button>
               </div>
            </div>
          </div>
        </div>
      )}

      {selectedInnovationAnalysis && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in zoom-in-95">
           <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-blue-50">
                 <div className="flex items-center gap-4">
                    <div className="bg-white p-2 rounded-full shadow-sm"><Lightbulb size={24} className="text-amber-500"/></div>
                    <div><h3 className="text-lg font-bold text-slate-900">{selectedInnovationAnalysis}</h3><p className="text-xs text-slate-500">Laporan Inovasi & Kajian Tindakan</p></div>
                 </div>
                 <button onClick={() => setSelectedInnovationAnalysis(null)}><X size={20} className="text-slate-400 hover:text-slate-800"/></button>
              </div>
              <div className="p-8 overflow-y-auto custom-scrollbar">
                 <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-slate-900">Senarai Sumbangan Inovasi</h2>
                    <p className="text-sm text-slate-500 uppercase tracking-widest mt-1">Tahun {selectedYear}</p>
                 </div>
                 <div className="space-y-2">
                    <div className="grid grid-cols-12 gap-4 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-200 pb-2 mb-2">
                       <div className="col-span-1">No</div>
                       <div className="col-span-5">Tajuk / Projek</div>
                       <div className="col-span-3">Kategori</div>
                       <div className="col-span-3 text-right">Peringkat</div>
                    </div>
                    {innovationRecords.filter(r => r.teacherName === selectedInnovationAnalysis && r.year === selectedYear).length === 0 ? (
                       <p className="text-center text-slate-400 py-4">Tiada rekod inovasi.</p>
                    ) : (
                       innovationRecords.filter(r => r.teacherName === selectedInnovationAnalysis && r.year === selectedYear).map((r, i) => (
                          <div key={r.id} className="grid grid-cols-12 gap-4 text-sm items-center p-3 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all">
                             <div className="col-span-1 font-bold text-slate-400">{i+1}</div>
                             <div className="col-span-5 font-bold text-slate-800">{r.title}</div>
                             <div className="col-span-3"><Badge color="orange">{r.category}</Badge></div>
                             <div className="col-span-3 text-right"><Badge color="blue">{r.level}</Badge></div>
                          </div>
                       ))
                    )}
                 </div>
                 <div className="mt-8 flex justify-end">
                    <button onClick={() => alert("Downloading PDF Report...")} className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-bold hover:bg-slate-800"><Download size={16}/> Muat Turun PDF</button>
                 </div>
              </div>
           </div>
        </div>
      )}

      {analysisTeacher && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 ring-1 ring-black/5">
            <div className="bg-white border-b border-slate-100 p-6 flex justify-between items-center">
              <h3 className="font-bold text-lg text-slate-900">Prestasi Individu</h3>
              <button onClick={() => setAnalysisTeacher(null)} className="p-2 bg-slate-50 rounded-full hover:bg-slate-100 text-slate-500"><X size={20}/></button>
            </div>
            <div className="p-8">
              <div className="flex items-center gap-5 mb-8">
                <img src={analysisTeacher.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${analysisTeacher.nama}`} alt="Profile" className="w-16 h-16 rounded-full border-4 border-slate-50 shadow-sm"/>
                <div><h4 className="font-bold text-xl text-slate-900 leading-none mb-1">{analysisTeacher.nama}</h4><Badge color="blue">Trend Markah (2026 - 2030)</Badge></div>
              </div>
              <SimpleLineChart title="Markah Pencerapan" data={getTeacherPerformanceData(analysisTeacher)} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}