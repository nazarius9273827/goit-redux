import { createStore } from "redux";
import todoReducer from "./reducer";


const LS_KEY = "redux_todo_app_v1";


function loadState() {
    try {
        const raw = localStorage.getItem(LS_KEY);
        if (!raw) return undefined;
        return JSON.parse(raw);
    } catch (e) {
        return undefined;
    }
}


function saveState(state) {
    try {
        localStorage.setItem(LS_KEY, JSON.stringify(state));
    } catch (e) { }
}


const persisted = loadState();
const store = createStore(todoReducer, persisted || undefined);
store.subscribe(() => saveState(store.getState()));


export default store;