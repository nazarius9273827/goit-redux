import React from "react";
import { useSelector } from "react-redux";
import styles from "./Footer.module.css";


export default function Footer() {
    const todos = useSelector((s) => s.todos);
    const total = todos.length;
    const completed = todos.filter((t) => t.completed).length;


    return (
        <div className={styles.footer}>
            <div>Всього: {total} — Виконано: {completed}</div>
            <div className={styles.hint}>Подвійне клацання по задачі — редагування</div>
        </div>
    );
}