import { createContext, useContext, useState, useEffect } from "react";

const TaskContext = createContext();

export function TaskProvider({ children }) {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('tasks');
        return saved ? JSON.parse(saved) : [];
    });

  
    const [favorites, setFavorites] = useState(() => {
        const saved = localStorage.getItem('favorites');
        return saved ? JSON.parse(saved) : [];
    });

    const [hidden, setHidden] = useState(() => {
        const saved = localStorage.getItem('hidden');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);

    useEffect(() => {
        localStorage.setItem('hidden', JSON.stringify(hidden));
    }, [hidden]);

    function addTask(title, priority) {
        const newTask = {
            id: Date.now(),
            title,
            priority,
            completed: false
        };
        setTasks([...tasks, newTask]);
    }

    function deleteTask(id) {
        setTasks(tasks.filter(task => task.id !== id));
        setFavorites(favorites.filter(favId => favId !== id));
        setHidden(hidden.filter(hidId => hidId !== id));
    }

    function toggleTask(id) {
        setTasks(tasks.map(task =>
            task.id === id
                ? { ...task, completed: !task.completed }
                : task
        ));
    }

    function updateTask(id, newTitle) {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, title: newTitle } : task
        ));
    }

    function toggleFavorite(id) {
        setFavorites(prev =>
            prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
        );
    }

    function toggleHidden(id) {
        setHidden(prev =>
            prev.includes(id) ? prev.filter(hidId => hidId !== id) : [...prev, id]
        );
    }

    return (
        <TaskContext.Provider
            value={{
                tasks,
                favorites,
                hidden,
                addTask,
                deleteTask,
                toggleTask,
                updateTask,
                toggleFavorite,
                toggleHidden
            }}>
            {children}
        </TaskContext.Provider>
    );
}

export function useTasks() {
    return useContext(TaskContext);
}