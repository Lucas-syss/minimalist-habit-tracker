import { useState } from 'react';
import { Plus } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

export function HabitInput({ onAdd }) {
    const [name, setName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim()) {
            onAdd(name);
            setName('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-rose-500 to-orange-500 rounded-xl opacity-20 group-hover:opacity-40 transition duration-500 blur"></div>
            <div className="relative flex items-center bg-stone-900 rounded-xl p-1 shadow-xl border border-stone-800 focus-within:border-stone-700 transition-colors">
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Add a new habit..."
                    className="flex-1 bg-transparent border-none outline-none px-4 py-3 text-stone-200 placeholder:text-stone-500 text-base"
                />
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    disabled={!name.trim()}
                    className="p-3 rounded-lg bg-stone-800 text-stone-400 hover:bg-stone-700 hover:text-white disabled:opacity-50 disabled:hover:bg-stone-800 disabled:hover:text-stone-400 transition-colors"
                >
                    <Plus className="w-5 h-5" />
                </motion.button>
            </div>
        </form>
    );
}
