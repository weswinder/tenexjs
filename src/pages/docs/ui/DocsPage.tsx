import { DocsLayout } from './DocsLayout';
import { Code, Terminal, Folder, ArrowRight } from 'lucide-react';

export function DocsPage() {
  return (
    <DocsLayout>
      <div className="prose prose-gray dark:prose-invert max-w-none">
        <div className="not-prose mb-8">
          <h1 className="text-4xl font-bold text-te-black dark:text-te-white font-mono mb-4">
            Getting Started
          </h1>
          <p className="text-xl text-te-gray-600 dark:text-te-gray-400 font-mono">
            Get up and running with tenex in minutes
          </p>
        </div>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <Terminal className="w-6 h-6 text-te-red mr-2" />
              Quick Start
            </h2>
            
            <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
              <div className="text-te-gray-600 dark:text-te-gray-400 mb-2"># Clone the repository</div>
              <div className="text-te-black dark:text-te-white">git clone &lt;your-repo&gt; my-app</div>
              <div className="text-te-black dark:text-te-white">cd my-app</div>
              <br />
              <div className="text-te-gray-600 dark:text-te-gray-400 mb-2"># Install dependencies</div>
              <div className="text-te-black dark:text-te-white">npm install</div>
              <br />
              <div className="text-te-gray-600 dark:text-te-gray-400 mb-2"># Set up environment</div>
              <div className="text-te-black dark:text-te-white">cp .env.example .env.local</div>
              <br />
              <div className="text-te-gray-600 dark:text-te-gray-400 mb-2"># Start development servers</div>
              <div className="text-te-black dark:text-te-white">npm run dev</div>
              <div className="text-te-black dark:text-te-white">npx convex dev</div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
              <p className="text-blue-800 dark:text-blue-200 font-mono text-sm">
                <strong>Note:</strong> You'll need to run both commands in separate terminals. 
                The frontend runs on port 5173, Convex dashboard on port 3210.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <Code className="w-6 h-6 text-te-red mr-2" />
              Tech Stack
            </h2>
            
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="border border-te-gray-200 dark:border-te-gray-800 rounded-lg p-4">
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Frontend</h3>
                <ul className="space-y-1 font-mono text-sm text-te-gray-600 dark:text-te-gray-400">
                  <li>• React 19 + TypeScript</li>
                  <li>• Vite (build tool)</li>
                  <li>• React Router (routing)</li>
                  <li>• Tailwind CSS (styling)</li>
                  <li>• ShadCN (UI components)</li>
                </ul>
              </div>
              
              <div className="border border-te-gray-200 dark:border-te-gray-800 rounded-lg p-4">
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Backend & Services</h3>
                <ul className="space-y-1 font-mono text-sm text-te-gray-600 dark:text-te-gray-400">
                  <li>• Convex (database + backend)</li>
                  <li>• Better Auth (authentication)</li>
                  <li>• Autumn (billing/pricing)</li>
                  <li>• TypeScript (end-to-end)</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <Folder className="w-6 h-6 text-te-red mr-2" />
              Project Structure
            </h2>
            
            <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
              <div className="text-te-black dark:text-te-white">
                <div>tenex/</div>
                <div className="ml-2">├── convex/          <span className="text-te-gray-600 dark:text-te-gray-400"># Backend (MSC pattern)</span></div>
                <div className="ml-4">│   ├── models/      <span className="text-te-gray-600 dark:text-te-gray-400"># Data access layer</span></div>
                <div className="ml-4">│   ├── services/    <span className="text-te-gray-600 dark:text-te-gray-400"># Business logic</span></div>
                <div className="ml-4">│   └── controllers/ <span className="text-te-gray-600 dark:text-te-gray-400"># API endpoints</span></div>
                <div className="ml-2">├── src/</div>
                <div className="ml-4">│   ├── app/         <span className="text-te-gray-600 dark:text-te-gray-400"># App-level (router, providers)</span></div>
                <div className="ml-4">│   ├── pages/       <span className="text-te-gray-600 dark:text-te-gray-400"># Feature pages (FSD)</span></div>
                <div className="ml-4">│   ├── shared/      <span className="text-te-gray-600 dark:text-te-gray-400"># Shared components & utils</span></div>
                <div className="ml-4">│   └── contexts/    <span className="text-te-gray-600 dark:text-te-gray-400"># React contexts</span></div>
                <div className="ml-2">└── public/          <span className="text-te-gray-600 dark:text-te-gray-400"># Static assets</span></div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4">
              Environment Setup
            </h2>
            
            <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-4">
              Copy <code className="bg-te-gray-100 dark:bg-te-gray-800 px-2 py-1 rounded">.env.example</code> to 
              <code className="bg-te-gray-100 dark:bg-te-gray-800 px-2 py-1 rounded ml-1">.env.local</code> and configure:
            </p>
            
            <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-6">
              <div className="text-te-gray-600 dark:text-te-gray-400 mb-2"># Convex</div>
              <div className="text-te-black dark:text-te-white">VITE_CONVEX_URL=your-convex-url</div>
              <div className="text-te-black dark:text-te-white">VITE_CONVEX_SITE_URL=http://localhost:5173</div>
              <br />
              <div className="text-te-gray-600 dark:text-te-gray-400 mb-2"># Better Auth</div>
              <div className="text-te-black dark:text-te-white">BETTER_AUTH_SECRET=your-secret-key</div>
              <div className="text-te-black dark:text-te-white">BETTER_AUTH_URL=http://localhost:5173</div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4">
              Next Steps
            </h2>
            
            <div className="grid gap-4">
              <a href="/docs/architecture" className="flex items-center p-4 border border-te-gray-200 dark:border-te-gray-800 rounded-lg hover:border-te-red transition-colors group">
                <div className="flex-1">
                  <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-1">Learn the Architecture</h3>
                  <p className="font-mono text-sm text-te-gray-600 dark:text-te-gray-400">
                    Understand Feature Sliced Design and MSC patterns
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-te-gray-400 group-hover:text-te-red transition-colors" />
              </a>
              
              <a href="/docs/authentication" className="flex items-center p-4 border border-te-gray-200 dark:border-te-gray-800 rounded-lg hover:border-te-red transition-colors group">
                <div className="flex-1">
                  <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-1">Set Up Authentication</h3>
                  <p className="font-mono text-sm text-te-gray-600 dark:text-te-gray-400">
                    Configure Better Auth and user management
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-te-gray-400 group-hover:text-te-red transition-colors" />
              </a>
              
              <a href="/docs/convex" className="flex items-center p-4 border border-te-gray-200 dark:border-te-gray-800 rounded-lg hover:border-te-red transition-colors group">
                <div className="flex-1">
                  <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-1">Build Your Backend</h3>
                  <p className="font-mono text-sm text-te-gray-600 dark:text-te-gray-400">
                    Create queries, mutations, and database schema
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-te-gray-400 group-hover:text-te-red transition-colors" />
              </a>
            </div>
          </section>
        </div>
      </div>
    </DocsLayout>
  );
}