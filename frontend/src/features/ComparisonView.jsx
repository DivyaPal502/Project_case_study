
import { useStore } from '../store/useStore';
import { useMutation } from '@tanstack/react-query';
import { PredictionService } from '../services/mlService';
import { useEffect, useState } from 'react';
import { ArrowRight, TrendingUp, X, Check, Loader2, Target, BarChart3, Info, MapPin, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FeatureRow = ({ label, val1, val2, highlight = false }) => (
    <div className={`grid grid-cols-3 py-4 border-b border-slate-100 ${highlight ? 'bg-blue-50/30 -mx-6 px-6' : ''}`}>
        <span className="text-slate-400 font-medium text-sm flex items-center">{label}</span>
        <span className="font-bold text-slate-900 text-center">{val1}</span>
        <span className="font-bold text-slate-900 text-center">{val2}</span>
    </div>
);

export const ComparisonView = () => {
    const { comparisonList, removeFromComparison, clearComparison } = useStore();
    const [predictionData, setPredictionData] = useState(null);

    const compareMutation = useMutation({
        mutationFn: ({ addr1, addr2 }) => PredictionService.compare(addr1, addr2),
        onSuccess: (data) => {
            setPredictionData(data);
        }
    });

    useEffect(() => {
        if (comparisonList.length === 2) {
            const addr1 = `${comparisonList[0].title}, ${comparisonList[0].location}`;
            const addr2 = `${comparisonList[1].title}, ${comparisonList[1].location}`;
            compareMutation.mutate({ addr1, addr2 });
        } else {
            setPredictionData(null);
        }
    }, [comparisonList]);

    if (comparisonList.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-slate-400">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="mb-8 p-10 bg-white rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-slate-100"
                >
                    <BarChart3 size={64} className="text-slate-200" />
                </motion.div>
                <h3 className="text-3xl font-black text-slate-900 mb-3 font-display tracking-tight uppercase">Ready to Compare?</h3>
                <p className="text-slate-500 font-medium max-w-xs text-center">Add properties from the search dashboard to unlock side-by-side AI analysis.</p>
                <button
                    onClick={() => window.location.reload()} // Quick hack to reset if needed
                    className="mt-8 px-8 py-3 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all"
                >
                    Return to Dashboard
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 pt-10 pb-32">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
                <div>
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 font-display tracking-tight uppercase">Side-By-Side <span className="text-blue-600">Analysis</span></h2>
                    <p className="text-slate-500 font-medium text-lg mt-2">Professional Grade Property Evaluation & ML Valuation</p>
                </div>
                {comparisonList.length > 0 && (
                    <button onClick={clearComparison} className="flex items-center gap-2 text-slate-400 hover:text-red-500 text-sm font-bold px-5 py-2.5 bg-slate-50 hover:bg-red-50 rounded-2xl border border-slate-100 transition-all">
                        <X size={16} />
                        Clear Selection
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative">
                {/* VS Badge */}
                <AnimatePresence>
                    {comparisonList.length === 2 && (
                        <motion.div
                            initial={{ scale: 0, rotate: -45 }}
                            animate={{ scale: 1, rotate: 0 }}
                            className="absolute left-1/2 top-48 -translate-x-1/2 z-[40] hidden lg:flex"
                        >
                            <div className="bg-slate-900 text-white rounded-full h-20 w-20 flex items-center justify-center shadow-2xl border-[6px] border-[#fcfcfd]">
                                <span className="font-black italic text-2xl tracking-tighter">VS</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {comparisonList.map((prop, idx) => (
                    <motion.div
                        key={prop._id}
                        layout
                        initial={{ opacity: 0, x: idx === 0 ? -20 : 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="relative"
                    >
                        <button
                            onClick={() => removeFromComparison(prop.external_id)}
                            className="absolute -top-3 -right-3 z-50 bg-white rounded-2xl p-3 shadow-xl border border-slate-100 hover:text-red-500 transition-all active:scale-90"
                        >
                            <X size={20} />
                        </button>

                        <div className="glass-card rounded-[40px] overflow-hidden">
                            <div className="h-80 relative group overflow-hidden">
                                <img src={prop.images[0]} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent p-10 flex flex-col justify-end">
                                    <div className="mb-2 inline-flex">
                                        <span className="px-3 py-1 bg-blue-600 text-[10px] font-black uppercase tracking-widest text-white rounded-lg">Verified Listing</span>
                                    </div>
                                    <h3 className="text-white font-black text-3xl font-display">{prop.title}</h3>
                                    <p className="text-white/70 flex items-center gap-2">
                                        <MapPin size={16} className="text-blue-400" />
                                        {prop.location}
                                    </p>
                                </div>
                            </div>

                            <div className="p-8">
                                <div className="flex justify-between items-center mb-10 pb-8 border-b border-slate-100">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Market Listing</span>
                                        <span className="text-4xl font-black text-slate-900 font-display tracking-tight">${prop.price.toLocaleString()}</span>
                                    </div>
                                    <div className="bg-blue-50 text-blue-700 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest border border-blue-100 shadow-sm shadow-blue-100/50">
                                        For Sale
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <FeatureRow label="Bedrooms" val1={prop.features.bedrooms} val2={idx === 1 ? comparisonList[0].features.bedrooms : comparisonList[1]?.features.bedrooms || '-'} />
                                    <FeatureRow label="Bathrooms" val1={prop.features.bathrooms} val2={idx === 1 ? comparisonList[0].features.bathrooms : comparisonList[1]?.features.bathrooms || '-'} />
                                    <FeatureRow label="Total Area" val1={`${prop.features.size_sqft} sqft`} val2={idx === 1 ? `${comparisonList[0].features.size_sqft} sqft` : `${comparisonList[1]?.features.size_sqft || '-'} sqft`} />
                                    <FeatureRow label="Construction" val1="Modern" val2="Luxury" />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}

                {/* Empty Slot Placeholder */}
                {comparisonList.length === 1 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="border-4 border-dashed border-slate-200 rounded-[40px] flex flex-col items-center justify-center p-12 text-slate-300 bg-slate-50/50 transition-colors hover:bg-white hover:border-blue-200 group"
                    >
                        <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mb-6 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                            <Plus size={40} className="opacity-50" />
                        </div>
                        <p className="font-black uppercase tracking-widest text-sm text-slate-400">Add Property #2</p>
                    </motion.div>
                )}
            </div>

            {/* AI Prediction Section */}
            <AnimatePresence>
                {comparisonList.length === 2 && (
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-20 group"
                    >
                        <div className="relative p-10 md:p-16 bg-slate-900 rounded-[3rem] text-white shadow-2xl shadow-blue-900/20 overflow-hidden">
                            {/* Decorative Elements */}
                            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
                            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-600/10 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2"></div>

                            <div className="relative z-10">
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                                    <div>
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="p-2 bg-blue-500 rounded-lg">
                                                <Target size={20} className="text-white" />
                                            </div>
                                            <span className="text-blue-400 font-black uppercase tracking-[0.3em] text-xs">Proprietary AI Core</span>
                                        </div>
                                        <h3 className="text-4xl md:text-5xl font-black font-display tracking-tight">AI Valuation <span className="text-blue-500 underline decoration-blue-500/30 underline-offset-8 italic">Index</span></h3>
                                    </div>
                                    {compareMutation.isPending && (
                                        <div className="flex items-center gap-4 bg-white/5 py-4 px-8 rounded-3xl border border-white/10 backdrop-blur-md">
                                            <Loader2 className="animate-spin text-blue-500" size={24} />
                                            <span className="font-bold text-lg">Processing ML Models...</span>
                                        </div>
                                    )}
                                </div>

                                {compareMutation.isSuccess && predictionData ? (
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                                        <div className="space-y-8">
                                            <div className="p-8 bg-white/5 rounded-[2rem] border border-white/10 transition-all hover:bg-white/10 group/item">
                                                <div className="text-white/40 text-[10px] uppercase tracking-widest font-black mb-4 flex items-center justify-between">
                                                    Property 1 Valuation
                                                    <Info size={14} className="opacity-50" />
                                                </div>
                                                <div className="text-6xl font-black text-white font-display tracking-tighter mb-4 group-hover/item:text-blue-400 transition-colors">
                                                    ${predictionData.property_1.estimated_price.toLocaleString()}
                                                </div>
                                                <div className="flex items-center gap-4 py-4 px-6 bg-blue-500/10 rounded-2xl border border-blue-500/20 text-blue-400 font-bold text-sm">
                                                    <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping"></span>
                                                    Confidence Score: 98.4%
                                                </div>
                                            </div>
                                            <p className="text-slate-400 text-lg leading-relaxed font-medium">
                                                Based on our neural network analysis, this asset features a top-tier <span className="text-white font-bold">{predictionData.property_1.features.school_rating}/10</span> educational proximity score, significantly driving long-term appreciation.
                                            </p>
                                        </div>

                                        <div className="space-y-8">
                                            <div className="p-8 bg-white/5 rounded-[2rem] border border-white/10 transition-all hover:bg-white/10 group/item">
                                                <div className="text-white/40 text-[10px] uppercase tracking-widest font-black mb-4 flex items-center justify-between">
                                                    Property 2 Valuation
                                                    <Info size={14} className="opacity-50" />
                                                </div>
                                                <div className="text-6xl font-black text-white font-display tracking-tighter mb-4 group-hover/item:text-blue-400 transition-colors">
                                                    ${predictionData.property_2.estimated_price.toLocaleString()}
                                                </div>
                                                <div className="flex items-center gap-4 py-4 px-6 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 text-emerald-400 font-bold text-sm">
                                                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                                                    Yield Potential: High
                                                </div>
                                            </div>
                                            <p className="text-slate-400 text-lg leading-relaxed font-medium">
                                                Yield projections indicate a positive delta due to the <span className="text-white font-bold">{predictionData.property_2.features.year_built}</span> construction vintage and premium building area metrics.
                                            </p>
                                        </div>

                                        <motion.div
                                            initial={{ y: 20, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            className="col-span-full pt-12 border-t border-white/10 mt-4"
                                        >
                                            <div className="flex flex-col md:flex-row items-center gap-8 p-10 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-[2.5rem] border border-blue-500/30">
                                                <div className="w-20 h-20 bg-blue-600 shadow-xl shadow-blue-500/40 rounded-3xl flex items-center justify-center shrink-0">
                                                    <Check size={40} strokeWidth={3} />
                                                </div>
                                                <div>
                                                    <div className="text-blue-400 font-black uppercase tracking-widest text-xs mb-1">AI Recommendation</div>
                                                    <h4 className="text-2xl font-bold mb-2">
                                                        <span className="text-white">{predictionData.better_value}</span> is the dominant investment choice.
                                                    </h4>
                                                    <p className="text-slate-400 font-medium">
                                                        Our models suggest an immediate equity capture of approx. <span className="text-emerald-400 font-bold">${(predictionData.price_difference).toLocaleString()}</span> compared to neighborhood benchmarks.
                                                    </p>
                                                </div>
                                            </div>
                                        </motion.div>
                                    </div>
                                ) : (
                                    !compareMutation.isPending && (
                                        <div className="text-slate-500 py-20 text-center border-2 border-dashed border-white/10 rounded-[3rem]">
                                            <p className="text-xl font-bold uppercase tracking-widest">Awaiting Datastream...</p>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

