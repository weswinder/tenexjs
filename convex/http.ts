import { httpRouter } from 'convex/server'
import { betterAuthComponent } from './auth'
import { createAuth } from './createAuth'

const http = httpRouter()

// { cors: true } is required for client side frameworks
betterAuthComponent.registerRoutes(http, createAuth, { cors: { allowedHeaders: ['Authorization'] } })

export default http