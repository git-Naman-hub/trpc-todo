"use client";

import Image from "next/image";
import TodoBox from "@/components/todoBox/page";
import Button from "@/components/button/page";
import { useState } from "react";
import { trpc } from "@/trpc/client/client";

export interface Todo {
  id: string;
  title: string;
  task: string;
  deadline: string;
  completed: boolean;
}



export default function Home() {

 const createTodoMutation = trpc.createTodo.useMutation()

 const [todos,setTodos] = useState<Todo[]>([])

 console.log(todos)

 function handleDeleteTodo(id: string){
  setTodos(todos.filter((todo)=>todo.id !== id))
 }

  function addNewTodo(){
    setTodos([
      ...todos,
      {id: Date.now().toString(),
      title: "",
      task: "",
      deadline: "",
      completed: false,
      }
    ])
  }

  function updateTodo(id:string,  field:keyof Todo, value:string | boolean){
    setTodos(
      todos.map((todo)=>{
        return (
          todo.id === id ? {
            ...todo,
            [field]:value
          } : todo

        )
      })
    )
  }

  function handleSave(title:string , task:string, deadline:string){
    createTodoMutation.mutate({title,task,deadline})
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-gray-900 to-slate-950 text-gray-100 flex flex-col items-center gap-8 px-6 py-16  font-bold tracking-tight">
      <h1 className="text-4xl font-bold tracking-wider">Todo App</h1>
    <Button onClick={addNewTodo}
    >
      Add Todo
    </Button>
    {todos.map((todo,index)=>(
      <TodoBox 
        key={todo.id} 
        index={(index+1).toLocaleString()} 
        handleDeleteTodo={()=>(handleDeleteTodo(todo.id))}
        todo={todo}
        updateTodo={updateTodo}
        handleSave={()=>handleSave(todo.title,todo.task,todo.deadline)}
      />
    ))}
    
    </div>
    
  );
}
