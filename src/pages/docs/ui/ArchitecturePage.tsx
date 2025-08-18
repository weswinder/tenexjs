import { DocsLayout } from './DocsLayout';
import { Layers, Folder, GitBranch, Database } from 'lucide-react';

export function ArchitecturePage() {
  return (
    <DocsLayout>
      <div className="prose prose-gray dark:prose-invert max-w-none">
        <div className="not-prose mb-8">
          <h1 className="text-4xl font-bold text-te-black dark:text-te-white font-mono mb-4">
            Architecture
          </h1>
          <p className="text-xl text-te-gray-600 dark:text-te-gray-400 font-mono">
            Understanding the design patterns and structure
          </p>
        </div>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <Layers className="w-6 h-6 text-te-red mr-2" />
              Feature Sliced Design (FSD)
            </h2>
            
            <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-4">
              tenex follows Feature Sliced Design methodology for frontend architecture, 
              providing clear separation of concerns and scalable code organization.
            </p>

            <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-6">
              <div className="text-te-black dark:text-te-white">
                <div>src/</div>
                <div className="ml-2">├── app/            <span className="text-te-gray-600 dark:text-te-gray-400"># App-level logic</span></div>
                <div className="ml-4">│   ├── providers/  <span className="text-te-gray-600 dark:text-te-gray-400"># Global providers</span></div>
                <div className="ml-4">│   └── router/     <span className="text-te-gray-600 dark:text-te-gray-400"># Application routing</span></div>
                <div className="ml-2">├── pages/          <span className="text-te-gray-600 dark:text-te-gray-400"># Page-level features</span></div>
                <div className="ml-4">│   └── landing/</div>
                <div className="ml-6">│       ├── api/    <span className="text-te-gray-600 dark:text-te-gray-400"># Page-specific API logic</span></div>
                <div className="ml-6">│       └── ui/     <span className="text-te-gray-600 dark:text-te-gray-400"># Page components</span></div>
                <div className="ml-2">├── shared/         <span className="text-te-gray-600 dark:text-te-gray-400"># Reusable code</span></div>
                <div className="ml-4">│   ├── ui/         <span className="text-te-gray-600 dark:text-te-gray-400"># Shared components</span></div>
                <div className="ml-4">│   └── lib/        <span className="text-te-gray-600 dark:text-te-gray-400"># Utilities & helpers</span></div>
                <div className="ml-2">└── contexts/       <span className="text-te-gray-600 dark:text-te-gray-400"># React contexts</span></div>
              </div>
            </div>

            <div className="bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-6">
              <p className="text-yellow-800 dark:text-yellow-200 font-mono text-sm">
                <strong>Key Principle:</strong> Each page slice only contains <code>api/</code> and <code>ui/</code> 
                folders for simplicity. More complex applications might add <code>model/</code> and other layers.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <Database className="w-6 h-6 text-te-red mr-2" />
              MSC Backend Pattern
            </h2>
            
            <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-4">
              The Convex backend follows the Model-Service-Controller (MSC) pattern for 
              clear separation of data access, business logic, and API endpoints.
            </p>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="border border-te-gray-200 dark:border-te-gray-800 rounded-lg p-4">
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2 text-te-red">Models</h3>
                <p className="font-mono text-sm text-te-gray-600 dark:text-te-gray-400 mb-2">
                  Plain TypeScript functions for direct database operations
                </p>
                <ul className="space-y-1 font-mono text-xs text-te-gray-600 dark:text-te-gray-400">
                  <li>• CRUD operations</li>
                  <li>• Data validation</li>
                  <li>• Query building</li>
                </ul>
              </div>
              
              <div className="border border-te-gray-200 dark:border-te-gray-800 rounded-lg p-4">
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2 text-te-red">Services</h3>
                <p className="font-mono text-sm text-te-gray-600 dark:text-te-gray-400 mb-2">
                  Business logic layer using model functions
                </p>
                <ul className="space-y-1 font-mono text-xs text-te-gray-600 dark:text-te-gray-400">
                  <li>• Complex workflows</li>
                  <li>• Data processing</li>
                  <li>• Business rules</li>
                </ul>
              </div>
              
              <div className="border border-te-gray-200 dark:border-te-gray-800 rounded-lg p-4">
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2 text-te-red">Controllers</h3>
                <p className="font-mono text-sm text-te-gray-600 dark:text-te-gray-400 mb-2">
                  Public API endpoints (queries/mutations/actions)
                </p>
                <ul className="space-y-1 font-mono text-xs text-te-gray-600 dark:text-te-gray-400">
                  <li>• API endpoints</li>
                  <li>• Input validation</li>
                  <li>• Authorization</li>
                </ul>
              </div>
            </div>

            <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-6">
              <div className="text-te-gray-600 dark:text-te-gray-400 mb-2">// Example: User management</div>
              <div className="text-te-black dark:text-te-white mb-4">
                <div>convex/</div>
                <div className="ml-2">├── models/</div>
                <div className="ml-4">│   └── user.ts      <span className="text-te-gray-600 dark:text-te-gray-400"># Direct DB operations</span></div>
                <div className="ml-2">├── services/</div>
                <div className="ml-4">│   └── user.ts      <span className="text-te-gray-600 dark:text-te-gray-400"># Business logic</span></div>
                <div className="ml-2">└── controllers/</div>
                <div className="ml-4">    └── user.ts      <span className="text-te-gray-600 dark:text-te-gray-400"># API endpoints</span></div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <GitBranch className="w-6 h-6 text-te-red mr-2" />
              Data Flow
            </h2>
            
            <div className="bg-te-gray-50 dark:bg-te-gray-900 rounded-lg p-6 mb-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="text-center">
                  <div className="w-16 h-16 bg-te-red rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <span className="text-white font-mono font-bold">UI</span>
                  </div>
                  <p className="font-mono text-sm text-te-gray-600 dark:text-te-gray-400">React Components</p>
                </div>
                
                <div className="text-te-gray-400">
                  <span className="font-mono">→</span>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-te-gray-600 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <span className="text-white font-mono font-bold">API</span>
                  </div>
                  <p className="font-mono text-sm text-te-gray-600 dark:text-te-gray-400">Page API Layer</p>
                </div>
                
                <div className="text-te-gray-400">
                  <span className="font-mono">→</span>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <span className="text-white font-mono font-bold">CTL</span>
                  </div>
                  <p className="font-mono text-sm text-te-gray-600 dark:text-te-gray-400">Controllers</p>
                </div>
                
                <div className="text-te-gray-400">
                  <span className="font-mono">→</span>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-600 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <span className="text-white font-mono font-bold">SVC</span>
                  </div>
                  <p className="font-mono text-sm text-te-gray-600 dark:text-te-gray-400">Services</p>
                </div>
                
                <div className="text-te-gray-400">
                  <span className="font-mono">→</span>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-600 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <span className="text-white font-mono font-bold">MDL</span>
                  </div>
                  <p className="font-mono text-sm text-te-gray-600 dark:text-te-gray-400">Models</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <Folder className="w-6 h-6 text-te-red mr-2" />
              Adding New Features
            </h2>
            
            <div className="space-y-4">
              <div className="border border-te-gray-200 dark:border-te-gray-800 rounded-lg p-4">
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">1. Frontend Feature (Page)</h3>
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded p-3 font-mono text-sm">
                  <div className="text-te-black dark:text-te-white">
                    src/pages/feature-name/<br />
                    ├── api/index.ts     <span className="text-te-gray-600 dark:text-te-gray-400"># API integration</span><br />
                    ├── ui/FeaturePage.tsx<br />
                    └── index.ts         <span className="text-te-gray-600 dark:text-te-gray-400"># Exports</span>
                  </div>
                </div>
              </div>
              
              <div className="border border-te-gray-200 dark:border-te-gray-800 rounded-lg p-4">
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">2. Backend Feature (Convex)</h3>
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded p-3 font-mono text-sm">
                  <div className="text-te-black dark:text-te-white">
                    convex/<br />
                    ├── models/feature.ts      <span className="text-te-gray-600 dark:text-te-gray-400"># Database operations</span><br />
                    ├── services/feature.ts    <span className="text-te-gray-600 dark:text-te-gray-400"># Business logic</span><br />
                    └── controllers/feature.ts <span className="text-te-gray-600 dark:text-te-gray-400"># API endpoints</span>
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