import { useState } from "react";
import { useTasks } from "../context/TaskContext";

function TaskItem({ task }) {
    const { 
        deleteTask, 
        toggleTask, 
        updateTask, 
        toggleFavorite, 
        toggleHidden, 
        favorites,
        hidden
    } = useTasks();
    
    const [isEditing, setIsEditing] = useState(false);
    const [newTitle, setNewTitle] = useState(task.title);

    const isFavorite = favorites.includes(task.id);
    const isHidden = hidden.includes(task.id); 

    function handleSave() {
        if (newTitle.trim() === '') return;
        updateTask(task.id, newTitle);
        setIsEditing(false);
    }

    return (
        <div className={`task-item priority-border-${task.priority.toLowerCase()}`}>
            {isEditing ? (
                <>
                    <input type="text"
                        value={newTitle}
                        onChange={e => setNewTitle(e.target.value)}
                    />
                    <button onClick={handleSave}>Сохранить</button>
                    <button onClick={() => {
                        setNewTitle(task.title);
                        setIsEditing(false);
                    }}>Отменить</button>
                </>
            ) : (
                <>
                    <div className="task-content">
                        <button 
                            className={`star-btn ${isFavorite ? 'active' : ''}`} 
                            onClick={() => toggleFavorite(task.id)}
                            title="В избранное"
                        >
                            ★
                        </button>
                        <span className={task.completed ? 'completed' : ""}>
                            {task.title}
                        </span> &nbsp;
                        <b className={`priority ${task.priority.toLowerCase()}`}>
                            {task.priority}
                        </b>
                    </div>
                    <div className="task-actions">
                        <button onClick={() => setIsEditing(true)}>Изменить</button>
                        <button onClick={() => toggleTask(task.id)}>
                            {task.completed ? 'Вернуть' : 'Готово'}
                        </button>
                        
                        
                        <button onClick={() => toggleHidden(task.id)}>
                            {isHidden ? 'Вернуть из скрытых' : 'Скрыть'}
                        </button>

                        <button 
    className="delete-btn" 
    onClick={() => {
        
        if (window.confirm(`Вы уверены, что хотите удалить задачу "${task.title}"?`)) {
            deleteTask(task.id);
        }
    }}
>
    Удалить
</button>
                    </div>
                </>
            )}
        </div>
    )
}

export default TaskItem;