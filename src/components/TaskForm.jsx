import { useState } from 'react';

export default function TaskForm({ onAdd }) {
    const [title, setTitle] = useState("");

    function treatSubmit(event) {
        event.preventDefault();

        if (!title) return;

        onAdd(title);
        setTitle("");
    }

    return (
        <form onSubmit={treatSubmit}>
            <input
                type="text"
                placeholder="Digite sua tarefa"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
            />
            <button type="submit">Adicionar</button>
        </form>
    )
}
