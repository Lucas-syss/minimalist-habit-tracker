import { motion } from 'framer-motion';
import { Check, Trash2, Flame } from 'lucide-react';
import { cn } from '../lib/utils';

export function HabitItem({ habit, onToggle, onDelete }) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            whileHover={{ scale: 1.02, backgroundColor: "rgba(255, 255, 255, 0.03)" }}
            className={cn(
                "group flex items-center justify-between p-4 rounded-xl bg-stone-900 border border-stone-800 transition-all",
                habit.completed && "border-stone-800 bg-stone-900/50"
            )}
        >
            <div className="flex items-center gap-4 flex-1">
                <button
                    onClick={() => onToggle(habit.id)}
                    className={cn(
                        "flex items-center justify-center w-6 h-6 rounded-lg border-2 transition-all duration-300",
                        habit.completed
                            ? "bg-rose-500 border-rose-500 text-white shadow-lg shadow-rose-500/20"
                            : "border-stone-600 text-transparent hover:border-rose-400"
                    )}
                >
                    <Check className="w-4 h-4" strokeWidth={3} />
                </button>

                <div className="flex flex-col">
                    <span
                        className={cn(
                            "font-medium text-stone-200 transition-all duration-300",
                            habit.completed && "text-stone-500 line-through decoration-stone-600"
                        )}
                    >
                        {habit.name}
                    </span>
                    {habit.streak > 0 && (
                        <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold text-orange-500/80">
                            <Flame className="w-3 h-3 text-orange-500 fill-orange-500" />
                            <span>{habit.streak} Day Streak</span>
                        </div>
                    )}
                </div>
            </div>

            <button
                onClick={() => onDelete(habit.id)}
                className="opacity-0 group-hover:opacity-100 p-2 text-stone-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                aria-label="Delete habit"
            >
                <Trash2 className="w-5 h-5" />
            </button>
        </motion.div>
    );
}
