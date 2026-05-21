import { createTodoInput, CreateTodoInput } from "./model";
import { db } from "@/db";
import { todosTable } from "@/db/schema";

class todoService{

    public async createTodo(payload:CreateTodoInput){
        //get the input data
        const {title,task,deadline} = await createTodoInput.parseAsync(payload)
        
        //store in database
        const result = await db.insert(todosTable).values({
            title,
            task,
            deadline
        }).returning({
            id:todosTable.id
        })
        //return id
        if(!result || result.length===0 || !result[0].id) throw new Error("Something went wrong while creating a todo.");
        return {
            id:result[0].id
        }
    }

}

export default todoService
