import express from "express"
import { createExpressMiddleware } from '@trpc/server/adapters/express'
import { appRouter } from "@/trpc/routers/_app"
import cors from "cors"
import "dotenv/config"
import http from "node:http"

async function main(){
    const app = express()

    const server = http.createServer(app)

    const PORT = 5001

    app.use(express.json())

    app.use(cors({
        origin: "http://localhost:3000",
        credentials: true,
      }))

    app.use('/trpc',createExpressMiddleware({
        router: appRouter
    }))

    server.listen(PORT,()=>{
        console.log(`Server is running on http://localhost:${PORT}`)
    })
}

main()
