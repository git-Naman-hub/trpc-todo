import {pgTable,uuid,varchar,text,boolean,date,timestamp} from 'drizzle-orm/pg-core'

export const todosTable = pgTable('todos',{
    id: uuid('id').primaryKey().defaultRandom(),
    title: varchar('title',{length:255}),
    task: text('task'),
    completed: boolean('completed').default(false),
    deadline: date('deadline'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').$onUpdate(()=>new Date()).notNull(),
})