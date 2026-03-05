import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    MapPin,
    Globe,
    CheckCircle2,
    Sparkles,
    Landmark,
    Flag
} from 'lucide-react';

export default function RegionalSettings() {
    const navigate = useNavigate();
    const [selectedCountry, setSelectedCountry] = useState('Ghana');
    const [selectedRegion, setSelectedRegion] = useState('Volta Region');
    const [selectedDistrict, setSelectedDistrict] = useState('Ho Municipal');
    const [isSaving, setIsSaving] = useState(false);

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
        // Simulate API sync
        setTimeout(() => {
            setIsSaving(false);
            navigate('/student');
        }, 1500);
    };

    return (
        <div className="space-y-12 pb-20">
            {/* Header */}
            <div className="bg-netflix-gray p-12 rounded-[4rem] border border-white/5 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-5 text-indigo-500 -translate-y-8 translate-x-8">
                    <Globe className="w-64 h-64" />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 text-indigo-400 mb-4">
                        <MapPin className="w-6 h-6 animate-pulse" />
                        <span className="text-sm font-black uppercase tracking-[0.4em]">Geographic Context</span>
                    </div>
                    <h1 className="text-6xl font-black text-white italic tracking-tighter uppercase mb-2">Regional <span className="text-indigo-400">Identity</span></h1>
                    <p className="text-slate-500 text-xs font-black uppercase tracking-widest leading-relaxed max-w-xl">
                        Define your location to synchronize regional rankings, curriculum variations, and transition simulations.
                    </p>
                </div>
            </div>

            <div className="max-w-4xl mx-auto space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Country Selection */}
                    <div className="bg-netflix-gray p-10 rounded-[3rem] border border-white/5 space-y-8 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-3 text-slate-500 mb-6 font-black uppercase tracking-[0.2em] text-[10px]">
                                <Flag className="w-4 h-4" /> Country
                            </div>
                            <div className="space-y-4">
                                {locations.countries.map(country => (
                                    <button
                                        key={country}
                                        onClick={() => setSelectedCountry(country)}
                                        className={`w-full p-6 rounded-2xl flex items-center justify-between transition-all ${selectedCountry === country ? 'bg-indigo-600 text-white shadow-xl translate-x-2' : 'bg-black/40 text-slate-500 border border-white/5 hover:border-white/20'}`}
                                    >
                                        <span className="text-xs font-black uppercase tracking-widest italic">{country}</span>
                                        {selectedCountry === country && <CheckCircle2 className="w-4 h-4" />}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Region Selection */}
                    <div className="bg-netflix-gray p-10 rounded-[3rem] border border-white/5 space-y-8 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-3 text-slate-500 mb-6 font-black uppercase tracking-[0.2em] text-[10px]">
                                <MapPin className="w-4 h-4" /> State / Region
                            </div>
                            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 scrollbar-none">
                                {locations.regions[selectedCountry as keyof typeof locations.regions]?.map(region => (
                                    <button
                                        key={region}
                                        onClick={() => setSelectedRegion(region)}
                                        className={`w-full p-6 rounded-2xl flex items-center justify-between transition-all ${selectedRegion === region ? 'bg-indigo-600 text-white shadow-xl translate-x-2' : 'bg-black/40 text-slate-500 border border-white/5 hover:border-white/20'}`}
                                    >
                                        <span className="text-xs font-black uppercase tracking-widest italic">{region}</span>
                                        {selectedRegion === region && <CheckCircle2 className="w-4 h-4" />}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* District Selection */}
                    <div className="bg-netflix-gray p-10 rounded-[3rem] border border-white/5 space-y-8 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-3 text-slate-500 mb-6 font-black uppercase tracking-[0.2em] text-[10px]">
                                <Landmark className="w-4 h-4" /> Local District
                            </div>
                            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 scrollbar-none">
                                {locations.districts[selectedRegion as keyof typeof locations.districts]?.map(district => (
                                    <button
                                        key={district}
                                        onClick={() => setSelectedDistrict(district)}
                                        className={`w-full p-6 rounded-2xl flex items-center justify-between transition-all ${selectedDistrict === district ? 'bg-indigo-600 text-white shadow-xl translate-x-2' : 'bg-black/40 text-slate-500 border border-white/5 hover:border-white/20'}`}
                                    >
                                        <span className="text-xs font-black uppercase tracking-widest italic">{district}</span>
                                        {selectedDistrict === district && <CheckCircle2 className="w-4 h-4" />}
                                    </button>
                                ))}
                                {(!locations.districts[selectedRegion as keyof typeof locations.districts]) && (
                                    <div className="p-8 text-center text-slate-600 italic text-[10px] uppercase font-black">
                                        Select a primary region to load districts.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Summary & Sync Card */}
                <div className="bg-indigo-600 p-12 rounded-[4rem] flex flex-col md:flex-row justify-between items-center gap-10 relative overflow-hidden group shadow-2xl shadow-indigo-500/30">
                    <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform">
                        <Sparkles className="w-48 h-48" />
                    </div>
                    <div className="relative z-10 flex items-center gap-8">
                        <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center text-4xl font-black italic text-white shadow-2xl">
                            {selectedCountry.charAt(0)}
                        </div>
                        <div>
                            <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter leading-tight">Sync Regional <br /> Intelligence</h3>
                            <p className="text-[10px] font-black text-indigo-200 uppercase tracking-widest mt-1 italic">
                                {selectedDistrict}, {selectedRegion} • {selectedCountry}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="relative z-10 bg-white text-indigo-600 px-12 py-6 rounded-3xl font-black text-xs uppercase italic tracking-widest shadow-2xl hover:bg-black hover:text-white transition-all disabled:opacity-50"
                    >
                        {isSaving ? 'SYNCHRONIZING...' : 'AUTHORIZE SYNC'}
                    </button>
                </div>
            </div>
        </div>
    );
}
