import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { toggleTodo, deleteTodo, editTodo } from "../redux/actions";
import styles from "./TodoItem.module.css";


export default function TodoItem({ todo }) {
    const dispatch = useDispatch();
    const [editing, setEditing] = useState(false);
    const [value, setValue] = useState(todo.text);


    useEffect(() => setValue(todo.text), [todo.text]);


    function saveEdit() {
        const text = value.trim();
        if (!text) return;
        dispatch(editTodo(todo.id, text));
        setEditing(false);
    }


    return (
        <li className={styles.item}>
            <input type="checkbox" checked={todo.completed} onChange={() => dispatch(toggleTodo(todo.id))} />
            {editing ? (
                <input className={styles.editInput} value={value} onChange={(e) => setValue(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") saveEdit(); if (e.key === "Escape") setEditing(false); }} />
            ) : (
                <div className={`${styles.text} ${todo.completed ? styles.completed : ""}`} onDoubleClick={() => setEditing(true)}>
                    {todo.text}
                </div>
            )}
            {editing ? (
                <div className={styles.actions}>
                    <button onClick={saveEdit}>Зберегти</button>
                    <button onClick={() => setEditing(false)}>Відмінити</button>
                </div>
            ) : (
                <div className={styles.actions}>
                    <button onClick={() => setEditing(true)}>Ред.</button>
                    <button onClick={() => dispatch(deleteTodo(todo.id))}>Видал.</button>
                </div>
            )}
        </li>
    );
}