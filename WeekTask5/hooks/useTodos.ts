import { useReducer } from "react";
import {Task} from '../types/Task';

type Action =
| {type: 'addTask'; task:Task}
| {type: 'toggleTask'; title:string}
| {type: 'removeTask'; title:string}

const initialState: Task[] = [];

const todosReducer = (state: Task[], action:Action) => {
    switch (action.type) {
        case 'addTask':
            return [...state, action.task ]

        case 'toggleTask':
            return state.map(task =>
                task.title === action.title
                ? {...task, done: !task.done}
                :task
            )

        case 'removeTask':
            return state.filter(task => task.title !== action.title)

        default:
            return state;
    }
};

export default function useTodos() {
    const [tasks, dispatch] = useReducer(todosReducer, initialState);

    const addTask = (title: string) => {
        if (title.trim() === '') return;

        const newTask: Task = {
            title: title,
            done: false,
        };

        dispatch({ type: 'addTask', task: newTask });
    };

    const toggleTask = (title: string) => {
        dispatch({ type: 'toggleTask', title });
    };

    const removeTask = (title:string) => {
        dispatch ({type: 'removeTask', title });
    }

    return { tasks, addTask, toggleTask, removeTask};
}