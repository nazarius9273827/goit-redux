import { ADD_TODO, TOGGLE_TODO, DELETE_TODO, EDIT_TODO, SET_FILTER, CLEAR_COMPLETED } from "./actions";


const initialState = {
    todos: [],
    filter: "all",
};


function generateId() {
    return Math.random().toString(36).slice(2, 9);
}


export default function todoReducer(state = initialState, action) {
    switch (action.type) {
        case ADD_TODO: {
            const { text } = action.payload;
            if (!text.trim()) return state;
            const newTodo = { id: generateId(), text: text.trim(), completed: false, createdAt: Date.now() };
            return { ...state, todos: [newTodo, ...state.todos] };
        }
        case TOGGLE_TODO:
            return { ...state, todos: state.todos.map((t) => (t.id === action.payload.id ? { ...t, completed: !t.completed } : t)) };
        case DELETE_TODO:
            return { ...state, todos: state.todos.filter((t) => t.id !== action.payload.id) };
        case EDIT_TODO:
            return { ...state, todos: state.todos.map((t) => (t.id === action.payload.id ? { ...t, text: action.payload.text } : t)) };
        case SET_FILTER:
            return { ...state, filter: action.payload.filter };
        case CLEAR_COMPLETED:
            return { ...state, todos: state.todos.filter((t) => !t.completed) };
        default:
            return state;
    }
}