import React,{useActionState} from "react";
import "../component/TodoApp.css"

export default function TodoApp(){

    const addTodoAction=(todos,formData)=>{
        const newTask = formData.get("task");
        if (!newTask.trim()) return todos;
        return [...todos, newTask];
    };
    const [todos, formAction, isPending] = useActionState(addTodoAction, []);

    return(

        <div className="container">
            <h2 className="title">To-Do List</h2>
            <form action={formAction} className="form">
                <input type="text" name="task" placeholder="Enter a task....." className="input"/>
                <button type="submit" disabled={isPending} className="addButton">
                    {isPending ? "Adding":"Add"}
                </button>
            </form>
            <ul className="list">
                {todos.map((todo, index)=>(
                    <li key={index} className="listName">
                        {todo}
                    </li>
                ))}
            </ul>
        </div>
    )
}