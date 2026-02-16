
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { PropertyService } from '../services/propertyService';
import { useStore } from '../store/useStore';
import { Search, MapPin, Bed, Bath, Square, Heart, Plus, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PropertyCard = ({ property }) => {
    const { addToSaved, addToComparison, comparisonList } = useStore();
    const isComparing = comparisonList.find(p => p.external_id === property.external_id);

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8 }}
            className="group glass-card rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.12)]"
        >
            <div className="relative h-64 w-full overflow-hidden">
                <img
                    src={property.images?.[0] || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1073&q=80'}
                    alt={property.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute top-4 right-4 flex gap-2">
                    <button
                        onClick={() => addToSaved(property)}
                        className="p-3 bg-white/80 backdrop-blur-md rounded-2xl hover:bg-white text-gray-600 hover:text-red-500 transition-all duration-300 shadow-sm"
                    >
                        <Heart size={20} className="transition-transform active:scale-125" />
                    </button>
                </div>

                <div className="absolute bottom-4 left-4">
                    <div className="px-4 py-2 bg-blue-600/90 backdrop-blur-md text-white rounded-2xl text-lg font-bold shadow-lg">
                        ${property.price.toLocaleString()}
                    </div>
                </div>
            </div>

            <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2 font-display group-hover:text-blue-600 transition-colors uppercase tracking-tight">
                    {property.title}
                </h3>

                <div className="flex items-center text-slate-500 text-sm mb-6 bg-slate-50 p-2 rounded-xl border border-slate-100/50">
                    <MapPin size={16} className="mr-2 text-blue-500" />
                    {property.location}
                </div>

                <div className="grid grid-cols-3 gap-2 mb-8">
                    <div className="flex flex-col items-center justify-center p-3 bg-slate-50/80 rounded-2xl border border-slate-100 cursor-default hover:bg-white hover:shadow-sm transition-all">
                        <Bed size={18} className="mb-1 text-slate-400" />
                        <span className="text-xs font-bold text-slate-900">{property.features.bedrooms} Beds</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-3 bg-slate-50/80 rounded-2xl border border-slate-100 cursor-default hover:bg-white hover:shadow-sm transition-all">
                        <Bath size={18} className="mb-1 text-slate-400" />
                        <span className="text-xs font-bold text-slate-900">{property.features.bathrooms} Baths</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-3 bg-slate-50/80 rounded-2xl border border-slate-100 cursor-default hover:bg-white hover:shadow-sm transition-all">
                        <Square size={18} className="mb-1 text-slate-400" />
                        <span className="text-xs font-bold text-slate-900 uppercase">{property.features.size_sqft} ft²</span>
                    </div>
                </div>

                <button
                    onClick={() => addToComparison(property)}
                    disabled={!!isComparing}
                    className={`w-full py-4 px-6 rounded-2xl flex items-center justify-center gap-2 font-bold transition-all duration-300 ${isComparing
                        ? 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100 cursor-default'
                        : 'bg-slate-900 text-white hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-200 active:scale-95'
                        }`}
                >
                    {isComparing ? (
                        <>
                            <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-3 h-3 text-white" strokeWidth="4">
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                            </div>
                            Ready to Compare
                        </>
                    ) : (
                        <><Plus size={20} /> Add to Compare</>
                    )}
                </button>
            </div>
        </motion.div>
    );
};

export const ChatInterface = () => {
    const [input, setInput] = useState('');
    const [filters, setFilters] = useState({});

    const { data: properties, isLoading } = useQuery({
        queryKey: ['properties', filters],
        queryFn: () => PropertyService.getAll(filters)
    });

    const handleSearch = (e) => {
        e.preventDefault();
        const newFilters = {};
        const lowerInput = input.toLowerCase();

        if (lowerInput.includes('miami')) newFilters.location = 'Miami';
        if (lowerInput.includes('new york')) newFilters.location = 'New York';
        if (lowerInput.includes('bed')) {
            const match = lowerInput.match(/(\d+)\s*bed/);
            if (match) newFilters.bedrooms = match[1];
        }


        const priceMatch = lowerInput.match(/(?:under|max|budget|price)?\s*\$?\s*(\d+(?:,\d{3})*(?:\.\d+)?)(k|m)?/i);

        if (priceMatch) {
            let value = parseFloat(priceMatch[1].replace(/,/g, ''));
            const multiplier = priceMatch[2]?.toLowerCase();

            if (multiplier === 'k') value *= 1000;
            if (multiplier === 'm') value *= 1000000;

            // If "min" or "above" is explicitly stated, treat as minPrice (complex), 
            // but for this simple version, we assume user usually means "max budget" or "under".
            if (lowerInput.includes('min') || lowerInput.includes('above')) {
                newFilters.minPrice = value;
            } else {
                newFilters.maxPrice = value;
            }
        }

        if (lowerInput.includes('luxury')) {
            newFilters.minPrice = 750000;
        }

        setFilters(newFilters);
    };

    const suggestions = [
        { label: 'New York under 500k', query: 'New York under 500k', filters: { location: 'New York', maxPrice: 500000 } },
        { label: 'Luxury in LA', query: 'Luxury in Los Angeles', filters: { location: 'Los Angeles', minPrice: 750000 } },
        { label: '3 Bed in Miami', query: '3 bedroom in Miami', filters: { location: 'Miami', bedrooms: 3 } },
        { label: 'Penthouse Max 1.5m', query: 'Penthouse max 1.5m', filters: { maxPrice: 1500000 } }
    ];

    return (
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 pt-10">
            <div className="text-center mb-16 relative">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 font-bold text-sm mb-6 shadow-sm border border-blue-100"
                >
                    <Sparkles size={16} />
                    <span>AI-Powered Property Search</span>
                </motion.div>
                <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 font-display tracking-tight">
                    Find Your <span className="gradient-text">Forever Home</span>.
                </h1>
                <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-10">
                    Agent Mira helps you discover unique real estate opportunities with real-time AI valuation and comparison tools.
                </p>

                <div className="max-w-3xl mx-auto relative group">
                    <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 rounded-[32px] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    <form
                        onSubmit={handleSearch}
                        className="relative flex items-center bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-slate-100 p-2 pl-8 focus-within:ring-4 focus-within:ring-blue-50 transition-all duration-500"
                    >
                        <Search className="text-slate-400 mr-4 shrink-0" size={24} />
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder='Try "3 bedroom in Miami"'
                            className="w-full bg-transparent py-5 text-xl font-medium text-slate-900 outline-none placeholder:text-slate-300"
                        />
                        <button
                            type="submit"
                            className="bg-blue-600 text-white px-8 py-5 rounded-2xl font-bold text-lg hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-200 transition-all active:scale-95"
                        >
                            Search
                        </button>
                    </form>

                    <div className="flex flex-wrap gap-3 justify-center mt-6">
                        {suggestions.map(tag => (
                            <button
                                key={tag.label}
                                onClick={() => {
                                    setInput(tag.query);
                                    setFilters(tag.filters);
                                }}
                                className="px-4 py-2 rounded-xl bg-white border border-slate-100 text-slate-500 text-sm font-semibold hover:border-blue-200 hover:text-blue-600 hover:shadow-sm transition-all"
                            >
                                {tag.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mb-24">
                <div className="flex items-center justify-between mb-10">
                    <h2 className="text-2xl font-bold text-slate-900 font-display">
                        Featured <span className="text-blue-600">Opportunties</span>
                    </h2>
                    <div className="h-[1px] flex-1 bg-slate-100 mx-8 hidden md:block"></div>
                    <span className="text-slate-400 font-medium">{properties?.length || 0} Homes Available</span>
                </div>


                {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="h-[500px] bg-slate-100 animate-pulse rounded-[40px]"></div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        <AnimatePresence>
                            {properties?.map(property => (
                                <PropertyCard key={property._id} property={property} />
                            ))}
                        </AnimatePresence>
                    </div>
                )}

                {properties?.length === 0 && !isLoading && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-32 glass-card rounded-[40px]"
                    >
                        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Search size={32} className="text-slate-300" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">No Properties Found</h3>
                        <p className="text-slate-500">Try adjusting your filters or search for something else.</p>
                    </motion.div>
                )}
            </div>
        </div>
    );
};
