import {input, string, z} from 'zod'
import {createTrpcRouter,baseProcedure} from '../trpc'
import { createTodoInput, CreateTodoInput,createTodoOutput,CreateTodoOutput } from './model'
import todoService from './todo'

const TodoService = new todoService()

export const appRouter = createTrpcRouter({
   createTodo: baseProcedure
                .input(createTodoInput)
                .output(createTodoOutput)
                .mutation(async({input})=>{
                    const {id} = await TodoService.createTodo(input)
                    return {id}
                })
})

export type AppRouter = typeof appRouter