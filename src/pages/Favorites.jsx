import { useTasks } from "../context/TaskContext";
import TaskList from "../components/TaskList";

function Favorites() {
    const { tasks, favorites } = useTasks();
    
    // Оставляем только те задачи, которые есть в избранном и не скрыты
    const favoriteTasks = tasks.filter(
        task => favorites.includes(task.id)
    );

    return (
        <main className="container">
            <h1>⭐ Избранные задачи</h1>
            <TaskList tasks={favoriteTasks} />
        </main>
    );
}

export default Favorites;