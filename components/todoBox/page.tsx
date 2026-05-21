"use client";


import { Todo } from "@/app/page";
import Button from "../button/page";
import type { CreateTodoInput } from "@/trpc/routers/model";

export default function TodoBox({index,handleDeleteTodo,todo,updateTodo,handleSave}:{index:string,handleDeleteTodo:()=>void,todo:{id:string,title:string,task:string,deadline:string,completed:boolean},updateTodo:(
    id:string,
    field: keyof Todo,
    value:string | boolean
)=>void,
handleSave:(todoInput:CreateTodoInput)=>void
}) {

  return (
    <div className="w-full max-w-3xl mx-auto bg-linear-to-br from-gray-900 to-gray-800 p-6 rounded-2xl shadow-2xl border border-gray-700/50">
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="title"
              className="text-sm font-medium text-gray-300 tracking-wide"
            >
              Title
            </label>
            <input
              type="text"
              id="title"
              placeholder="Enter your title"
              className="bg-gray-800/60 border border-gray-700 text-gray-100 placeholder-gray-500 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-transparent transition-all"
              value={todo.title}
              onChange={(e)=>
                updateTodo(todo.id, "title", e.target.value)
              }
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="deadline"
              className="text-sm font-medium text-gray-300 tracking-wide"
            >
              Deadline
            </label>
            <input
              type="date"
              id="deadline"
              className="bg-gray-800/60 border border-gray-700 text-gray-100 placeholder-gray-500 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-transparent transition-all scheme-dark"
              value={todo.deadline}
              onChange={(e)=>
                updateTodo(todo.id, "deadline", e.target.value)
              }
            />
          </div>

          <div className="flex items-end">
            <label
              htmlFor="completed"
              className="flex items-center gap-3 cursor-pointer select-none bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 w-full hover:bg-gray-800 transition-colors"
            >
              <input
                type="checkbox"
                id="completed"
                className="w-4 h-4 accent-blue-500 cursor-pointer"
                checked={todo.completed}
                onChange={(e)=>
                  updateTodo(todo.id, "completed", e.target.checked)
                }
              />
              <span className="text-sm font-medium text-gray-300">
                Completed
              </span>
            </label>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="task"
            className="text-sm font-medium text-gray-300 tracking-wide"
          >
            Task
          </label>
          <textarea
            id="task"
            rows={4}
            placeholder="Describe your task in detail..."
            className="bg-gray-800/60 border border-gray-700 text-gray-100 placeholder-gray-500 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-transparent transition-all resize-y min-h-[120px]"
            value={todo.task}
            onChange={(e)=>
              updateTodo(todo.id, "task", e.target.value)
            }
          />
        </div>
        <div>{index}</div>
      
        <Button onClick={handleDeleteTodo} color="red">Delete</Button>
        <Button 
          color="green"
          onClick={()=>handleSave({
            title:todo.title,
            task:todo.task,
            deadline:todo.deadline
          })}
          >Save</Button>
      </div>
    </div>
  );
}
