import { useTasks } from "../context/TaskContext";
import TaskList from "../components/TaskList";

function Hidden() {
    const { tasks, hidden } = useTasks();
    
    // Оставляем только скрытые задачи
    const hiddenTasks = tasks.filter(
        task => hidden.includes(task.id)
    );

    return (
        <main className="container">
            <h1>Скрытые задачи</h1>
            
            <TaskList tasks={hiddenTasks} />
        </main>
    );
}

export default Hidden;