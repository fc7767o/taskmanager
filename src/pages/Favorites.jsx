import { useTasks } from "../context/TaskContext";
import TaskList from "../components/TaskList";
import Narwhal from "../components/Narwhal"; // Импортируем кита (файл называется Narwhal, но внутри он уже кит)

function Favorites() {
    const { tasks, favorites } = useTasks();
    
    const favoriteTasks = tasks.filter(
        task => favorites.includes(task.id)
    );

    return (
        <main className="container">
            <h1>Избранные задачи</h1>
            
            {/* Если задач нет, показываем кита и текст */}
            {favoriteTasks.length === 0 ? (
                <div className="empty-state">
                    <Narwhal />
                    <p>Здесь пока пусто... Добавьте задачу в избранное, нажав на звездочку!</p>
                </div>
            ) : (
                <TaskList tasks={favoriteTasks} />
            )}
        </main>
    );
}

export default Favorites;