import { useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from '../components/TaskList';
import Fireworks from "../components/Fireworks"; 
import { useTasks } from "../context/TaskContext";

function Home() {
    const { tasks, hidden } = useTasks();
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');
    const [sortBy, setSortBy] = useState('date');

    // 1. Фильтрация и поиск
    let processedTasks = tasks.filter(task => {
        if (hidden.includes(task.id)) return false;

        const matchesFilter =
            filter === 'all' ||
            (filter === 'active' && !task.completed) ||
            (filter === 'completed' && task.completed);
            
        const matchesSearch = task.title
            .toLowerCase().includes(search.toLowerCase());
            
        return matchesFilter && matchesSearch;
    });

    // 2. Сортировка
    processedTasks.sort((a, b) => {
        if (sortBy === 'priority') {
            const priorityWeight = { 'Высокий': 3, 'Средний': 2, 'Низкий': 1 };
            return priorityWeight[b.priority] - priorityWeight[a.priority];
        }
        if (sortBy === 'alphabet') {
            return a.title.localeCompare(b.title);
        }
        return b.id - a.id; 
    });

    // 3. Данные для цветка (используем только видимые задачи)
    const visibleTasks = tasks.filter(task => !hidden.includes(task.id));
    const totalCount = visibleTasks.length;
    const allCompleted = totalCount > 0 && visibleTasks.every(task => task.completed);

    // Вычисляем угол для каждого лепестка. Если задач нет, ставим 0.
    const angleStep = totalCount > 0 ? 360 / totalCount : 0;
    
    // Палитра пастельных цветов для лепестков (по кругу)
    const petalColors = ['#ffb3ba', '#ffdfba', '#ffffba', '#baffc9', '#bae1ff', '#e0bbff'];

    return (
        <main className="container">
            <Fireworks show={allCompleted} />

            {/* Заголовок с радужным цветком */}
            <div className="header-with-flower">
                <h1>Мои задачи</h1>
                
                <div className="flower-container">
                    {/* Генерируем лепестки на основе задач */}
                    {visibleTasks.map((task, index) => {
                        // Выбираем цвет по кругу
                        const color = petalColors[index % petalColors.length];
                        
                        return (
                            <div
                                key={task.id}
                                className={`petal ${task.completed ? 'completed' : ''}`}
                                style={{
                                    '--angle': `${index * angleStep}deg`,
                                    '--color': color,
                                }}
                            />
                        );
                    })}
                    {/* Сердцевина цветка */}
                    <div className="flower-center">✨</div>
                </div>
            </div>
            
            <TaskForm />

            <div className="controls-panel">
                <input className="search" type="text"
                    placeholder="Поиск задач..."
                    value={search}
                    onChange={e => setSearch(e.target.value)} />
                
                <select 
                    className="sort-select" 
                    value={sortBy} 
                    onChange={e => setSortBy(e.target.value)}
                >
                    <option value="date">Сначала новые</option>
                    <option value="priority">По приоритету</option>
                    <option value="alphabet">По алфавиту</option>
                </select>

                <div className="filters">
                    <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>Все</button>
                    <button className={filter === 'active' ? 'active' : ''} onClick={() => setFilter('active')}>Активные</button>
                    <button className={filter === 'completed' ? 'active' : ''} onClick={() => setFilter('completed')}>Выполненные</button>
                </div>
            </div>

            <TaskList tasks={processedTasks} />
        </main>
    )
}

export default Home;