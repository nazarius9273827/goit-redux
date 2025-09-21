import React from "react";
import { useSelector } from "react-redux";
import TodoItem from "./TodoItem";
import styles from "./TodoList.module.css";


export default function TodoList() {
    const todos = useSelector((s) => s.todos);
    const filter = useSelector((s) => s.filter);


    const filtered = todos.filter((t) => (filter === "all" ? true : filter === "active" ? !t.completed : t.completed));


    if (filtered.length === 0) return <p className={styles.empty}>Немає задач</p>;


    return <ul className={styles.list}>{filtered.map((t) => <TodoItem key={t.id} todo={t} />)}</ul>;
}