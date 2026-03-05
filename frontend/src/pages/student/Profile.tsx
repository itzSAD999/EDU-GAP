import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    User,
    Mail,
    Phone,
    MapPin,
    Globe,
    Sparkles,
    Landmark,
    Flag,
    Camera,
    ShieldCheck,
    CreditCard,
    Plus,
    Check,
    X,
    Users,
    BookOpen
} from 'lucide-react';

export default function Profile() {
    const navigate = useNavigate();
    const [selectedCountry, setSelectedCountry] = useState('Ghana');
    const [selectedRegion, setSelectedRegion] = useState('Volta Region');
    const [selectedDistrict, setSelectedDistrict] = useState('Ho Municipal');
    const [isSaving, setIsSaving] = useState(false);

    // Join Class state
    const [classCode, setClassCode] = useState('');
    const [isJoining, setIsJoining] = useState(false);
    const [joinSuccess, setJoinSuccess] = useState(false);
    const [joinError, setJoinError] = useState('');
    const [enrolledClasses, setEnrolledClasses] = useState([
        { id: 1, name: 'Form 3 Science A', teacher: 'Ms. Abena Mensah', code: 'SC3A01' },
        { id: 2, name: 'Form 3 Mathematics', teacher: 'Mr. Kwesi Boateng', code: 'MT3B02' },
    ]);

    const handleJoinClass = () => {
        if (classCode.length < 4) {
            setJoinError('Enter a valid class code.');
            return;
        }
        setJoinError('');
        setIsJoining(true);
        setTimeout(() => {
            setIsJoining(false);
            setJoinSuccess(true);
            setEnrolledClasses(prev => [...prev, {
                id: Date.now(),
                name: 'New Joined Class',
                teacher: 'Assigned Teacher',
                code: classCode.toUpperCase()
            }]);
            setClassCode('');
            setTimeout(() => setJoinSuccess(false), 3000);
        }, 1500);
    };

    const handleLeaveClass = (id: number) => {
        setEnrolledClasses(prev => prev.filter(c => c.id !== id));
    };

    const locations = {
        countries: ['Ghana', 'Nigeria', 'Kenya', 'Sierra Leone'],
        regions: {
            'Ghana': ['Greater Accra', 'Ashanti Region', 'Volta Region', 'Central Region', 'Northern Region', 'Eastern Region'],
            'Nigeria': ['Lagos', 'Abuja', 'Kano', 'Rivers'],
            'Kenya': ['Nairobi', 'Mombasa', 'Kisumu'],
            'Sierra Leone': ['Western Area', 'Northern Province']
        },
        districts: {
            'Volta Region': ['Ho Municipal', 'Keta Municipal', 'Hohoe Municipal', 'Akatsi South'],
            'Greater Accra': ['Accra Metropolitan', 'Tema Metropolitan', 'Ga East'],
            'Ashanti Region': ['Kumasi Metropolitan', 'Obuasi Municipal']
        }
    };

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            navigate('/student');
        }, 1500);
    };

    return (
        <div className="space-y-12 pb-20">
            {/* Immersive Profile Header */}
            <div className="relative h-[300px] rounded-[4rem] overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-b from-indigo-600/20 to-netflix-black z-10"></div>
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center brightness-50"></div>

                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pt-20">
                    <div className="relative group">
                        <div className="w-32 h-32 rounded-[2.5rem] bg-indigo-500 flex items-center justify-center text-4xl font-black text-white shadow-2xl border-4 border-white/10 group-hover:scale-105 transition-all">
                            OK
                        </div>
                        <button className="absolute bottom-0 right-0 w-10 h-10 bg-white text-black rounded-2xl flex items-center justify-center shadow-2xl hover:bg-netflix-red hover:text-white transition-all transform translate-x-2 translate-y-2">
                            <Camera className="w-5 h-5" />
                        </button>
                    </div>
                    <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase mt-6 leading-none">Osmond Kwame</h1>
                    <div className="flex items-center gap-2 text-indigo-400 text-[10px] font-black tracking-widest uppercase mt-2 italic shadow-lg">
                        <ShieldCheck className="w-4 h-4" /> STUDENT ID: EG-2026-0894
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Account Details Sidebar */}
                <div className="space-y-8">
                    <div className="bg-netflix-gray p-10 rounded-[3rem] border border-white/5 shadow-2xl">
                        <h3 className="text-xs font-black text-white uppercase tracking-widest mb-8 flex items-center gap-3">
                            <User className="w-4 h-4 text-indigo-400" /> Account Security
                        </h3>
                        <div className="space-y-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Email Address</label>
                                <div className="flex items-center gap-3 bg-black/40 p-5 rounded-2xl border border-white/5 text-slate-300 text-xs font-medium italic">
                                    <Mail className="w-4 h-4 opacity-50" /> osmond.kwame@edu.gh
                                </div>
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Phone Number</label>
                                <div className="flex items-center gap-3 bg-black/40 p-5 rounded-2xl border border-white/5 text-slate-300 text-xs font-medium italic">
                                    <Phone className="w-4 h-4 opacity-50" /> +233 55 123 4567
                                </div>
                            </div>
                            <div className="pt-4">
                                <button className="w-full py-4 bg-white/5 text-slate-400 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all">
                                    RECOVER PIN / PASSWORD
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="bg-black/40 p-10 rounded-[3rem] border border-white/5">
                        <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6 flex items-center gap-3">
                            <CreditCard className="w-4 h-4 text-emerald-500" /> Scholarship Status
                        </h3>
                        <div className="text-3xl font-black text-emerald-400 italic tracking-tighter mb-2 italic">FULLY FUNDED</div>
                        <p className="text-[8px] font-black text-slate-600 uppercase tracking-widest leading-relaxed">
                            MoE Merit-Based Grant #4092-X. Your profile portability enables automatic funding transfer to SHS/TVET.
                        </p>
                    </div>
                </div>

                {/* Geographic Sync Main Section */}
                <div className="lg:col-span-2 space-y-10">
                    <div className="bg-netflix-gray p-12 rounded-[4rem] border border-white/5 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-12 opacity-5 text-indigo-500 -translate-y-8 translate-x-8">
                            <Globe className="w-64 h-64" />
                        </div>
                        <div className="relative z-10">
                            <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase mb-2">Regional <span className="text-indigo-400">Settings</span></h2>
                            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-10">Synchronize your curricular context and competitive standings.</p>

                            <div className="grid md:grid-cols-3 gap-6">
                                {/* Selector Pills */}
                                <div className="space-y-4">
                                    <label className="text-[8px] font-black text-slate-600 uppercase tracking-[0.2em] px-2 flex items-center gap-2">
                                        <Flag className="w-3 h-3" /> Country
                                    </label>
                                    <select
                                        value={selectedCountry}
                                        onChange={(e) => setSelectedCountry(e.target.value)}
                                        className="w-full bg-black/60 p-5 rounded-2xl border border-white/10 text-white text-xs font-black uppercase tracking-widest outline-none focus:border-indigo-500 transition-all appearance-none cursor-pointer italic"
                                    >
                                        {locations.countries.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[8px] font-black text-slate-600 uppercase tracking-[0.2em] px-2 flex items-center gap-2">
                                        <MapPin className="w-3 h-3" /> State/Region
                                    </label>
                                    <select
                                        value={selectedRegion}
                                        onChange={(e) => setSelectedRegion(e.target.value)}
                                        className="w-full bg-black/60 p-5 rounded-2xl border border-white/10 text-white text-xs font-black uppercase tracking-widest outline-none focus:border-indigo-500 transition-all appearance-none cursor-pointer italic"
                                    >
                                        {locations.regions[selectedCountry as keyof typeof locations.regions]?.map(r => <option key={r} value={r}>{r}</option>)}
                                    </select>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[8px] font-black text-slate-600 uppercase tracking-[0.2em] px-2 flex items-center gap-2">
                                        <Landmark className="w-3 h-3" /> Local District
                                    </label>
                                    <select
                                        value={selectedDistrict}
                                        onChange={(e) => setSelectedDistrict(e.target.value)}
                                        className="w-full bg-black/60 p-5 rounded-2xl border border-white/10 text-white text-xs font-black uppercase tracking-widest outline-none focus:border-indigo-500 transition-all appearance-none cursor-pointer italic"
                                    >
                                        {locations.districts[selectedRegion as keyof typeof locations.districts]?.map(d => <option key={d} value={d}>{d}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div className="mt-12 flex justify-between items-center bg-black/40 p-8 rounded-[2.5rem] border border-white/5">
                                <div className="flex items-center gap-6">
                                    <div className="w-16 h-16 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400">
                                        <Sparkles className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Active Identity Context</div>
                                        <div className="text-xl font-black text-white italic tracking-tighter uppercase">{selectedDistrict}, {selectedRegion}</div>
                                    </div>
                                </div>
                                <button
                                    onClick={handleSave}
                                    disabled={isSaving}
                                    className="bg-indigo-600 text-white px-10 py-5 rounded-2xl font-black text-[10px] uppercase italic tracking-[0.3em] shadow-2xl hover:bg-white hover:text-indigo-600 transition-all disabled:opacity-50"
                                >
                                    {isSaving ? 'UPDATING...' : 'SAVE CHANGES'}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Join New Class */}
                    <div className="bg-netflix-gray p-10 rounded-[3.5rem] border border-white/5 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-10 opacity-5">
                            <BookOpen className="w-48 h-48 text-indigo-400" />
                        </div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-12 bg-indigo-600/20 rounded-2xl flex items-center justify-center text-indigo-400 border border-indigo-500/20">
                                    <Users className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-black text-white italic uppercase tracking-tighter leading-none">My Classes</h3>
                                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-0.5">Enrolled & Join New</p>
                                </div>
                            </div>

                            {/* Enrolled Classes */}
                            <div className="space-y-3 mb-8">
                                {enrolledClasses.map(cls => (
                                    <div key={cls.id} className="flex items-center justify-between bg-black/40 p-5 rounded-2xl border border-white/5 group">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-indigo-600/20 rounded-xl flex items-center justify-center text-indigo-400 font-black text-xs">
                                                {cls.code.slice(0, 2)}
                                            </div>
                                            <div>
                                                <div className="font-black text-white text-sm">{cls.name}</div>
                                                <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{cls.teacher}</div>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleLeaveClass(cls.id)}
                                            className="text-slate-700 hover:text-netflix-red transition-colors opacity-0 group-hover:opacity-100"
                                            title="Leave class"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                                {enrolledClasses.length === 0 && (
                                    <div className="text-center py-8 text-slate-700 text-xs font-black uppercase tracking-widest">
                                        No classes enrolled. Join one below.
                                    </div>
                                )}
                            </div>

                            {/* Join Input */}
                            {joinSuccess && (
                                <div className="mb-4 flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 px-5 py-3 rounded-2xl">
                                    <Check className="w-4 h-4 text-emerald-400" />
                                    <span className="text-xs font-black text-emerald-400 uppercase tracking-widest">Successfully joined class!</span>
                                </div>
                            )}
                            {joinError && (
                                <div className="mb-4 flex items-center gap-3 bg-netflix-red/10 border border-netflix-red/20 px-5 py-3 rounded-2xl">
                                    <X className="w-4 h-4 text-netflix-red" />
                                    <span className="text-xs font-black text-netflix-red uppercase tracking-widest">{joinError}</span>
                                </div>
                            )}
                            <div className="flex gap-3">
                                <input
                                    type="text"
                                    value={classCode}
                                    onChange={(e) => setClassCode(e.target.value.toUpperCase().slice(0, 8))}
                                    placeholder="ENTER CLASS CODE"
                                    className="flex-1 bg-black/60 border border-white/10 focus:border-indigo-500 rounded-2xl px-6 py-4 text-white font-black text-xs uppercase tracking-widest outline-none transition-all placeholder:text-slate-700"
                                />
                                <button
                                    onClick={handleJoinClass}
                                    disabled={isJoining || classCode.length < 4}
                                    className="px-6 py-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white rounded-2xl font-black transition-all flex items-center gap-2 text-xs uppercase tracking-widest shadow-lg shadow-indigo-500/20"
                                >
                                    {isJoining ? (
                                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                                    ) : (
                                        <Plus className="w-4 h-4" />
                                    )}
                                    Join
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="bg-netflix-red/10 p-10 rounded-[4rem] border border-netflix-red/20 flex items-center justify-between gap-10">
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 bg-netflix-red/20 rounded-2xl flex items-center justify-center text-netflix-red">
                                <ShieldCheck className="w-8 h-8" />
                            </div>
                            <div>
                                <h3 className="text-xl font-black text-white italic uppercase tracking-tighter leading-none mb-1">MoE Data Sync</h3>
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest italic">All changes are mirrored to the National Portability Database.</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest border border-emerald-500/20 px-4 py-2 rounded-xl bg-emerald-500/5">AUTO-VERIFIED</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
