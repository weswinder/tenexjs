import { DocsLayout } from './DocsLayout';
import { Database, Layers, Zap, Code } from 'lucide-react';

export function ConvexPage() {
  return (
    <DocsLayout>
      <div className="prose prose-gray dark:prose-invert max-w-none">
        <div className="not-prose mb-8">
          <h1 className="text-4xl font-bold text-te-black dark:text-te-white font-mono mb-4">
            Convex Backend
          </h1>
          <p className="text-xl text-te-gray-600 dark:text-te-gray-400 font-mono">
            Real-time backend with MSC architecture
          </p>
        </div>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <Database className="w-6 h-6 text-te-red mr-2" />
              Convex Overview
            </h2>
            
            <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-4">
              Convex is a full-stack TypeScript platform that provides real-time database, 
              serverless functions, and automatic scaling for modern applications.
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="border border-te-gray-200 dark:border-te-gray-800 rounded-lg p-4">
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Key Features</h3>
                <ul className="space-y-1 font-mono text-sm text-te-gray-600 dark:text-te-gray-400">
                  <li>• Real-time data synchronization</li>
                  <li>• Type-safe database operations</li>
                  <li>• Automatic scaling</li>
                  <li>• Built-in authentication support</li>
                  <li>• Edge-deployed functions</li>
                </ul>
              </div>
              
              <div className="border border-te-gray-200 dark:border-te-gray-800 rounded-lg p-4">
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Development Benefits</h3>
                <ul className="space-y-1 font-mono text-sm text-te-gray-600 dark:text-te-gray-400">
                  <li>• Zero infrastructure management</li>
                  <li>• Instant deploys</li>
                  <li>• Built-in observability</li>
                  <li>• Development dashboard</li>
                  <li>• TypeScript end-to-end</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <Layers className="w-6 h-6 text-te-red mr-2" />
              MSC Architecture
            </h2>
            
            <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-4">
              The backend follows Model-Service-Controller pattern for maintainable, 
              testable, and scalable code organization.
            </p>

            <div className="space-y-6">
              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2 text-te-red">Models Layer</h3>
                <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-3">
                  Direct database operations with Convex queries and mutations.
                </p>
                
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2">// convex/models/user.ts</div>
                  <div className="text-te-black dark:text-te-white">
                    import &#123; v &#125; from "convex/values";<br />
                    import &#123; GenericQueryCtx, GenericMutationCtx &#125; from "convex/server";<br /><br />
                    
                    export async function getUserById(<br />
                    &nbsp;&nbsp;ctx: GenericQueryCtx&lt;any&gt;,<br />
                    &nbsp;&nbsp;id: string<br />
                    ) &#123;<br />
                    &nbsp;&nbsp;return await ctx.db.get(id as any);<br />
                    &#125;<br /><br />
                    
                    export async function createUser(<br />
                    &nbsp;&nbsp;ctx: GenericMutationCtx&lt;any&gt;,<br />
                    &nbsp;&nbsp;data: &#123; name: string; email: string &#125;<br />
                    ) &#123;<br />
                    &nbsp;&nbsp;return await ctx.db.insert("users", data);<br />
                    &#125;
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2 text-te-red">Services Layer</h3>
                <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-3">
                  Business logic that orchestrates model operations and implements workflows.
                </p>
                
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2">// convex/services/user.ts</div>
                  <div className="text-te-black dark:text-te-white">
                    import * as UserModel from "../models/user";<br />
                    import &#123; GenericQueryCtx, GenericMutationCtx &#125; from "convex/server";<br /><br />
                    
                    export async function getUserProfile(<br />
                    &nbsp;&nbsp;ctx: GenericQueryCtx&lt;any&gt;,<br />
                    &nbsp;&nbsp;userId: string<br />
                    ) &#123;<br />
                    &nbsp;&nbsp;const user = await UserModel.getUserById(ctx, userId);<br />
                    &nbsp;&nbsp;if (!user) throw new Error("User not found");<br /><br />
                    
                    &nbsp;&nbsp;return &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;...user,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;displayName: user.name || "Anonymous"<br />
                    &nbsp;&nbsp;&#125;;<br />
                    &#125;<br /><br />
                    
                    export async function registerUser(<br />
                    &nbsp;&nbsp;ctx: GenericMutationCtx&lt;any&gt;,<br />
                    &nbsp;&nbsp;email: string,<br />
                    &nbsp;&nbsp;name: string<br />
                    ) &#123;<br />
                    &nbsp;&nbsp;// Business logic: validate email, check duplicates<br />
                    &nbsp;&nbsp;const existing = await UserModel.getUserByEmail(ctx, email);<br />
                    &nbsp;&nbsp;if (existing) throw new Error("User already exists");<br /><br />
                    
                    &nbsp;&nbsp;return await UserModel.createUser(ctx, &#123; name, email &#125;);<br />
                    &#125;
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2 text-te-red">Controllers Layer</h3>
                <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-3">
                  Public API endpoints that handle validation, authorization, and response formatting.
                </p>
                
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2">// convex/controllers/user.ts</div>
                  <div className="text-te-black dark:text-te-white">
                    import &#123; query, mutation &#125; from "./_generated/server";<br />
                    import &#123; v &#125; from "convex/values";<br />
                    import * as UserService from "../services/user";<br /><br />
                    
                    export const getProfile = query(&#123;<br />
                    &nbsp;&nbsp;args: &#123; userId: v.string() &#125;,<br />
                    &nbsp;&nbsp;handler: async (ctx, args) => &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;// Authorization check<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;const identity = await ctx.auth.getUserIdentity();<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;if (!identity) throw new Error("Unauthorized");<br /><br />
                    
                    &nbsp;&nbsp;&nbsp;&nbsp;return await UserService.getUserProfile(ctx, args.userId);<br />
                    &nbsp;&nbsp;&#125;<br />
                    &#125;);<br /><br />
                    
                    export const register = mutation(&#123;<br />
                    &nbsp;&nbsp;args: &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;email: v.string(),<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;name: v.string()<br />
                    &nbsp;&nbsp;&#125;,<br />
                    &nbsp;&nbsp;handler: async (ctx, args) => &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;// Input validation<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;if (!args.email.includes('@')) &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;throw new Error("Invalid email");<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&#125;<br /><br />
                    
                    &nbsp;&nbsp;&nbsp;&nbsp;return await UserService.registerUser(<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;ctx,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;args.email,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;args.name<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;);<br />
                    &nbsp;&nbsp;&#125;<br />
                    &#125;);
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <Code className="w-6 h-6 text-te-red mr-2" />
              Schema Definition
            </h2>
            
            <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-4">
              Define your database schema with TypeScript for type-safe operations.
            </p>
            
            <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-6">
              <div className="text-te-gray-600 dark:text-te-gray-400 mb-2">// convex/schema.ts</div>
              <div className="text-te-black dark:text-te-white">
                import &#123; defineSchema, defineTable &#125; from "convex/server";<br />
                import &#123; v &#125; from "convex/values";<br /><br />
                
                export default defineSchema(&#123;<br />
                &nbsp;&nbsp;users: defineTable(&#123;<br />
                &nbsp;&nbsp;&nbsp;&nbsp;name: v.string(),<br />
                &nbsp;&nbsp;&nbsp;&nbsp;email: v.string(),<br />
                &nbsp;&nbsp;&nbsp;&nbsp;createdAt: v.number(),<br />
                &nbsp;&nbsp;&nbsp;&nbsp;updatedAt: v.number()<br />
                &nbsp;&nbsp;&#125;)<br />
                &nbsp;&nbsp;&nbsp;&nbsp;.index("by_email", ["email"])<br />
                &nbsp;&nbsp;&nbsp;&nbsp;.index("by_created_at", ["createdAt"]),<br /><br />
                
                &nbsp;&nbsp;posts: defineTable(&#123;<br />
                &nbsp;&nbsp;&nbsp;&nbsp;title: v.string(),<br />
                &nbsp;&nbsp;&nbsp;&nbsp;content: v.string(),<br />
                &nbsp;&nbsp;&nbsp;&nbsp;authorId: v.id("users"),<br />
                &nbsp;&nbsp;&nbsp;&nbsp;published: v.boolean(),<br />
                &nbsp;&nbsp;&nbsp;&nbsp;createdAt: v.number()<br />
                &nbsp;&nbsp;&#125;)<br />
                &nbsp;&nbsp;&nbsp;&nbsp;.index("by_author", ["authorId"])<br />
                &nbsp;&nbsp;&nbsp;&nbsp;.index("by_published", ["published", "createdAt"])<br />
                &#125;);
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <Zap className="w-6 h-6 text-te-red mr-2" />
              Frontend Integration
            </h2>
            
            <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-4">
              Use Convex React hooks for real-time data synchronization in your components.
            </p>
            
            <div className="space-y-4">
              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Using Queries</h3>
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2">// React component</div>
                  <div className="text-te-black dark:text-te-white">
                    import &#123; useQuery &#125; from "convex/react";<br />
                    import &#123; api &#125; from "../convex/_generated/api";<br /><br />
                    
                    function UserProfile(&#123; userId &#125;: &#123; userId: string &#125;) &#123;<br />
                    &nbsp;&nbsp;const profile = useQuery(<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;api.controllers.user.getProfile,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&#123; userId &#125;<br />
                    &nbsp;&nbsp;);<br /><br />
                    
                    &nbsp;&nbsp;if (!profile) return &lt;div&gt;Loading...&lt;/div&gt;;<br /><br />
                    
                    &nbsp;&nbsp;return (&lt;div&gt;&#123;profile.displayName&#125;&lt;/div&gt;);<br />
                    &#125;
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Using Mutations</h3>
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2">// Form submission</div>
                  <div className="text-te-black dark:text-te-white">
                    import &#123; useMutation &#125; from "convex/react";<br />
                    import &#123; api &#125; from "../convex/_generated/api";<br /><br />
                    
                    function RegistrationForm() &#123;<br />
                    &nbsp;&nbsp;const registerUser = useMutation(<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;api.controllers.user.register<br />
                    &nbsp;&nbsp;);<br /><br />
                    
                    &nbsp;&nbsp;const handleSubmit = async (email: string, name: string) => &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;try &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;await registerUser(&#123; email, name &#125;);<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;// Success handling<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&#125; catch (error) &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;// Error handling<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&#125;<br />
                    &nbsp;&nbsp;&#125;;<br /><br />
                    
                    &nbsp;&nbsp;// Form JSX...<br />
                    &#125;
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4">
              Development Commands
            </h2>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="border border-te-gray-200 dark:border-te-gray-800 rounded-lg p-4">
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Local Development</h3>
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded p-3 font-mono text-sm">
                  <div className="text-te-black dark:text-te-white">
                    npx convex dev     <span className="text-te-gray-600 dark:text-te-gray-400"># Start dev server</span><br />
                    npx convex dashboard <span className="text-te-gray-600 dark:text-te-gray-400"># Open dashboard</span>
                  </div>
                </div>
              </div>
              
              <div className="border border-te-gray-200 dark:border-te-gray-800 rounded-lg p-4">
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Deployment</h3>
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded p-3 font-mono text-sm">
                  <div className="text-te-black dark:text-te-white">
                    npx convex deploy  <span className="text-te-gray-600 dark:text-te-gray-400"># Deploy functions</span><br />
                    npx convex docs    <span className="text-te-gray-600 dark:text-te-gray-400"># View API docs</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </DocsLayout>
  );
}