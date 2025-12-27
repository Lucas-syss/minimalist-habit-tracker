import { Layout } from './components/Layout';
import { HabitInput } from './components/HabitInput';
import { HabitList } from './components/HabitList';
import { useHabits } from './hooks/useHabits';

function App() {
    const { habits, addHabit, toggleHabit, deleteHabit } = useHabits();

    const completedToday = habits.filter(h => h.completed).length;
    const total = habits.length;
    const progress = total === 0 ? 0 : Math.round((completedToday / total) * 100);

    return (
        <Layout>
            {total > 0 && (
                <div className="mb-2">
                    <div className="flex justify-between text-xs text-stone-400 mb-2 font-medium">
                        <span>Today's Progress</span>
                        <span>{progress}%</span>
                    </div>
                    <div className="h-2 bg-stone-800 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-rose-500 to-orange-500 transition-all duration-500 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            )}

            <HabitInput onAdd={addHabit} />
            <HabitList
                habits={habits}
                onToggle={toggleHabit}
                onDelete={deleteHabit}
            />
        </Layout>
    );
}

export default App;
