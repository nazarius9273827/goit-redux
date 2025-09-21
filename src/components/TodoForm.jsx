import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../redux/actions";
import styles from "./TodoForm.module.css";


export default function TodoForm() {
    const dispatch = useDispatch();
    const [text, setText] = useState("");


    function onSubmit(e) {
        e.preventDefault();
        if (!text.trim()) return;
        dispatch(addTodo(text));
        setText("");
    }


    return (
        <form onSubmit={onSubmit} className={styles.form}>
            <input
                className={styles.input}
                placeholder="Що потрібно зробити..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button className={styles.button} type="submit">
                Додати
            </button>
        </form>
    );
}