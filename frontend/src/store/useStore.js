
import { create } from 'zustand'

export const useStore = create((set) => ({
    // State
    activeView: 'chat', // 'chat' | 'compare'
    savedProperties: [],
    comparisonList: [], // max 2

    // Actions
    setActiveView: (view) => set({ activeView: view }),
    addToSaved: (property) => set((state) => ({
        savedProperties: [...state.savedProperties, property]
    })),
    removeFromSaved: (id) => set((state) => ({
        savedProperties: state.savedProperties.filter(p => p.external_id !== id)
    })),
    addToComparison: (property) => set((state) => {
        if (state.comparisonList.length >= 2) return state;
        if (state.comparisonList.find(p => p.external_id === property.external_id)) return state;
        return { comparisonList: [...state.comparisonList, property] };
    }),
    removeFromComparison: (id) => set((state) => ({
        comparisonList: state.comparisonList.filter(p => p.external_id !== id)
    })),
    clearComparison: () => set({ comparisonList: [] })
}))
