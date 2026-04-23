import TaskItem from './TaskItem';

export default function TaskList({tasks, onToggle, onDelete}) {
    return (
        <div>
            {tasks.map((task, index) => (
                <TaskItem 
                key={index} 
                task={task} 
                onToggle={() => onToggle(index)}
                onDelete={() => onDelete(index)}
                />
            ))}
        </div>
    );
}