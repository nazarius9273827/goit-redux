import React from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import Filters from "./components/Filters";
import Footer from "./components/Footer";
import styles from "./App.module.css";


export default function App() {
    return (
        <div className={styles.wrapper}>
            <div className={styles.container}>
                <h1 className={styles.title}>ToDo — React + Redux</h1>
                <TodoForm />
                <TodoList />
                <Filters />
                <Footer />
            </div>
        </div>
    );
}