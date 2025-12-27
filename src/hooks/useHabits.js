import { useState, useEffect } from 'react';

const STORAGE_KEY = 'minimalist-habit-tracker-data';

export function useHabits() {
    const [habits, setHabits] = useState(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Failed to load habits from localStorage', error);
            return [];
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
        } catch (error) {
            console.error('Failed to save habits to localStorage', error);
        }
    }, [habits]);

    const addHabit = (name) => {
        if (!name.trim()) return;
        const newHabit = {
            id: crypto.randomUUID(),
            name: name.trim(),
            completed: false,
            streak: 0,
            createdAt: new Date().toISOString(),
        };
        setHabits((prev) => [newHabit, ...prev]);
    };

    const toggleHabit = (id) => {
        setHabits((prev) =>
            prev.map((habit) =>
                habit.id === id
                    ? { ...habit, completed: !habit.completed, streak: habit.completed ? habit.streak : habit.streak + 1 }
                    // Note: Streak logic is simplified. Real streak logic needs date tracking. Kept simple as per "Minimalist" request, can expand.
                    : habit
            )
        );
    };

    const deleteHabit = (id) => {
        setHabits((prev) => prev.filter((habit) => habit.id !== id));
    };

    return { habits, addHabit, toggleHabit, deleteHabit };
}
