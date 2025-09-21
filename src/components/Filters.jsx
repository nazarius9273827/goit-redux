import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFilter, clearCompleted } from "../redux/actions";
import styles from "./Filters.module.css";


export default function Filters() {
    const dispatch = useDispatch();
    const filter = useSelector((s) => s.filter);
    const todos = useSelector((s) => s.todos);
    const remaining = todos.filter((t) => !t.completed).length;


    return (
        <div className={styles.filters}>
            <div>{remaining} залишилося</div>
            <div className={styles.buttons}>
                {["all", "active", "completed"].map((f) => (
                    <button key={f} className={filter === f ? styles.active : ""} onClick={() => dispatch(setFilter(f))}>
                        {f === "all" ? "Усі" : f === "active" ? "Активні" : "Виконані"}
                    </button>
                ))}
            </div>
            <button onClick={() => dispatch(clearCompleted())}>Очистити виконані</button>
        </div>
    );
}