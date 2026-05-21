import {z} from "zod"

export const createTodoInput = z.object({
    title: z.string().describe('title of the todo').optional(),
    task: z.string().describe('complete description of the task'),
    deadline: z.string().optional().describe('deadline of the task')
})

export const createTodoOutput = z.object({
    id:z.string().describe('id of the todo')
})

export type CreateTodoInput = z.infer<typeof createTodoInput>
export type CreateTodoOutput = z.infer<typeof createTodoOutput>