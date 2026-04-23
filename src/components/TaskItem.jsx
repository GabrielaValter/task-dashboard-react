
export default function TaskItem({task, onToggle, onDelete}) {
    return (
        <div className={`task ${task.completed ? "done" : ""}`}>
            <span> 
                {task.title}
            </span>

            <div className="actions">
                <button onClick={onToggle}>
                    {task.completed ? "Desfazer" : "Concluir"}
                </button>

                <button onClick={onDelete} title="Deletar">
                    🗑️
                </button>
            </div>

        </div>
    );
}