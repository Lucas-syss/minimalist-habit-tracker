import { AnimatePresence, motion } from 'framer-motion';
import { HabitItem } from './HabitItem';

export function HabitList({ habits, onToggle, onDelete }) {
    if (habits.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
            >
                <div className="w-16 h-16 mb-4 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-stone-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                </div>
                <p className="text-stone-400 font-medium">No habits yet</p>
                <p className="text-sm text-stone-600 mt-1">Add one to get started on your journey.</p>
            </motion.div>
        );
    }

    return (
        <div className="flex flex-col gap-3">
            <AnimatePresence mode='popLayout'>
                {habits.map((habit) => (
                    <HabitItem
                        key={habit.id}
                        habit={habit}
                        onToggle={onToggle}
                        onDelete={onDelete}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
}
