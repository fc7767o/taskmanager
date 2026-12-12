import { useTasks } from "../context/TaskContext";
import TaskList from "../components/TaskList";
import Narwhal from "../components/Narwhal"; // Импортируем кита

function Hidden() {
    const { tasks, hidden } = useTasks();
    
    const hiddenTasks = tasks.filter(
        task => hidden.includes(task.id)
    );

    return (
        <main className="container">
            <h1>Скрытые задачи</h1>
            
            {hiddenTasks.length === 0 ? (
                <div className="empty-state">
                    <Narwhal />
                    <p>У вас нет скрытых задач. Здесь тихо и спокойно!</p>
                </div>
            ) : (
                <TaskList tasks={hiddenTasks} />
            )}
        </main>
    );
}

export default Hidden;