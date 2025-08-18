import { DocsLayout } from './DocsLayout';
import { Rocket, Globe, Shield, Settings } from 'lucide-react';

export function DeploymentPage() {
  return (
    <DocsLayout>
      <div className="prose prose-gray dark:prose-invert max-w-none">
        <div className="not-prose mb-8">
          <h1 className="text-4xl font-bold text-te-black dark:text-te-white font-mono mb-4">
            Deployment
          </h1>
          <p className="text-xl text-te-gray-600 dark:text-te-gray-400 font-mono">
            Deploy your application to production
          </p>
        </div>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <Globe className="w-6 h-6 text-te-red mr-2" />
              Frontend Deployment (Vercel)
            </h2>
            
            <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-4">
              Deploy your React frontend to Vercel for optimal performance and global CDN distribution.
            </p>

            <div className="space-y-4">
              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">1. Connect Repository</h3>
                <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-3 text-sm">
                  Import your project from GitHub, GitLab, or Bitbucket to Vercel.
                </p>
                
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2"># Using Vercel CLI</div>
                  <div className="text-te-black dark:text-te-white">
                    npm i -g vercel<br />
                    vercel --prod
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">2. Environment Variables</h3>
                <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-3 text-sm">
                  Configure production environment variables in Vercel dashboard.
                </p>
                
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2"># Production environment variables</div>
                  <div className="text-te-black dark:text-te-white">
                    VITE_CONVEX_URL=https://your-production-convex-url<br />
                    VITE_CONVEX_SITE_URL=https://your-domain.com<br />
                    BETTER_AUTH_SECRET=your-production-secret<br />
                    BETTER_AUTH_URL=https://your-domain.com
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">3. Build Configuration</h3>
                <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-3 text-sm">
                  Vercel automatically detects Vite projects and configures build settings.
                </p>
                
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2"># vercel.json (optional custom config)</div>
                  <div className="text-te-black dark:text-te-white">
                    &#123;<br />
                    &nbsp;&nbsp;"buildCommand": "npm run build",<br />
                    &nbsp;&nbsp;"outputDirectory": "dist",<br />
                    &nbsp;&nbsp;"installCommand": "npm install",<br />
                    &nbsp;&nbsp;"rewrites": [<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&#123; "source": "/(.*)", "destination": "/index.html" &#125;<br />
                    &nbsp;&nbsp;]<br />
                    &#125;
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <Rocket className="w-6 h-6 text-te-red mr-2" />
              Backend Deployment (Convex)
            </h2>
            
            <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-4">
              Deploy your Convex backend functions to production with automatic scaling and global distribution.
            </p>

            <div className="space-y-4">
              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">1. Production Deployment</h3>
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2"># Deploy to production</div>
                  <div className="text-te-black dark:text-te-white">
                    npx convex deploy --prod<br /><br />
                    
                    <span className="text-te-gray-600 dark:text-te-gray-400"># Set production environment variables</span><br />
                    npx convex env set BETTER_AUTH_SECRET your-secret<br />
                    npx convex env set BETTER_AUTH_URL https://your-domain.com
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">2. Environment Configuration</h3>
                <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-3 text-sm">
                  Configure production-specific settings and secrets.
                </p>
                
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2"># List environment variables</div>
                  <div className="text-te-black dark:text-te-white">
                    npx convex env list<br /><br />
                    
                    <span className="text-te-gray-600 dark:text-te-gray-400"># Remove development variables</span><br />
                    npx convex env remove DEV_ONLY_VAR
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">3. Monitor Deployment</h3>
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2"># View deployment logs</div>
                  <div className="text-te-black dark:text-te-white">
                    npx convex logs --prod<br /><br />
                    
                    <span className="text-te-gray-600 dark:text-te-gray-400"># Open production dashboard</span><br />
                    npx convex dashboard --prod
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <Shield className="w-6 h-6 text-te-red mr-2" />
              Security Checklist
            </h2>
            
            <div className="space-y-4">
              <div className="bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-6">
                <p className="text-yellow-800 dark:text-yellow-200 font-mono text-sm">
                  <strong>Important:</strong> Complete these security steps before deploying to production.
                </p>
              </div>

              <div className="grid gap-4">
                <div className="flex items-start p-4 border border-te-gray-200 dark:border-te-gray-800 rounded-lg">
                  <div className="w-6 h-6 bg-te-red rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <span className="text-white text-sm font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-mono font-bold text-te-black dark:text-te-white mb-1">
                      Update Authentication URLs
                    </h4>
                    <p className="font-mono text-sm text-te-gray-600 dark:text-te-gray-400">
                      Set production URLs in Better Auth configuration and Convex environment.
                    </p>
                  </div>
                </div>

                <div className="flex items-start p-4 border border-te-gray-200 dark:border-te-gray-800 rounded-lg">
                  <div className="w-6 h-6 bg-te-red rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <span className="text-white text-sm font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-mono font-bold text-te-black dark:text-te-white mb-1">
                      Generate Strong Secrets
                    </h4>
                    <p className="font-mono text-sm text-te-gray-600 dark:text-te-gray-400">
                      Use cryptographically secure random strings for all production secrets.
                    </p>
                  </div>
                </div>

                <div className="flex items-start p-4 border border-te-gray-200 dark:border-te-gray-800 rounded-lg">
                  <div className="w-6 h-6 bg-te-red rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <span className="text-white text-sm font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-mono font-bold text-te-black dark:text-te-white mb-1">
                      Configure CORS
                    </h4>
                    <p className="font-mono text-sm text-te-gray-600 dark:text-te-gray-400">
                      Restrict API access to your production domain only.
                    </p>
                  </div>
                </div>

                <div className="flex items-start p-4 border border-te-gray-200 dark:border-te-gray-800 rounded-lg">
                  <div className="w-6 h-6 bg-te-red rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <span className="text-white text-sm font-bold">4</span>
                  </div>
                  <div>
                    <h4 className="font-mono font-bold text-te-black dark:text-te-white mb-1">
                      Enable Email Verification
                    </h4>
                    <p className="font-mono text-sm text-te-gray-600 dark:text-te-gray-400">
                      Set requireEmailVerification to true in production Better Auth config.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <Settings className="w-6 h-6 text-te-red mr-2" />
              CI/CD Pipeline
            </h2>
            
            <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-4">
              Set up automated deployments with GitHub Actions for seamless development workflow.
            </p>

            <div>
              <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">GitHub Actions Workflow</h3>
              <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-6">
                <div className="text-te-gray-600 dark:text-te-gray-400 mb-2"># .github/workflows/deploy.yml</div>
                <div className="text-te-black dark:text-te-white">
                  name: Deploy<br /><br />
                  
                  on:<br />
                  &nbsp;&nbsp;push:<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;branches: [main]<br /><br />
                  
                  jobs:<br />
                  &nbsp;&nbsp;deploy:<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;runs-on: ubuntu-latest<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;steps:<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- uses: actions/checkout@v3<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- uses: actions/setup-node@v3<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;with:<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;node-version: 18<br /><br />
                  
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- name: Install dependencies<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;run: npm ci<br /><br />
                  
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- name: Deploy to Convex<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;run: npx convex deploy --prod<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;env:<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;CONVEX_DEPLOY_KEY: $&#123;&#123; secrets.CONVEX_DEPLOY_KEY &#125;&#125;<br /><br />
                  
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- name: Deploy to Vercel<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;run: npx vercel --prod --token $&#123;&#123; secrets.VERCEL_TOKEN &#125;&#125;
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Required Secrets</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="border border-te-gray-200 dark:border-te-gray-800 rounded-lg p-4">
                  <h4 className="font-mono font-bold text-te-black dark:text-te-white mb-2">GitHub Repository Secrets</h4>
                  <ul className="space-y-1 font-mono text-sm text-te-gray-600 dark:text-te-gray-400">
                    <li>• CONVEX_DEPLOY_KEY</li>
                    <li>• VERCEL_TOKEN</li>
                    <li>• BETTER_AUTH_SECRET</li>
                  </ul>
                </div>
                
                <div className="border border-te-gray-200 dark:border-te-gray-800 rounded-lg p-4">
                  <h4 className="font-mono font-bold text-te-black dark:text-te-white mb-2">How to Get Keys</h4>
                  <ul className="space-y-1 font-mono text-sm text-te-gray-600 dark:text-te-gray-400">
                    <li>• Convex: Dashboard → Settings → Deploy Keys</li>
                    <li>• Vercel: Account → Tokens</li>
                    <li>• Auth: Generate random string</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4">
              Post-Deployment
            </h2>
            
            <div className="grid gap-4">
              <div className="flex items-center p-4 border border-te-gray-200 dark:border-te-gray-800 rounded-lg">
                <div className="flex-1">
                  <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-1">Monitor Performance</h3>
                  <p className="font-mono text-sm text-te-gray-600 dark:text-te-gray-400">
                    Use Vercel Analytics and Convex Dashboard to monitor application performance
                  </p>
                </div>
              </div>
              
              <div className="flex items-center p-4 border border-te-gray-200 dark:border-te-gray-800 rounded-lg">
                <div className="flex-1">
                  <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-1">Set Up Monitoring</h3>
                  <p className="font-mono text-sm text-te-gray-600 dark:text-te-gray-400">
                    Configure error tracking with Sentry or similar service for production issues
                  </p>
                </div>
              </div>
              
              <div className="flex items-center p-4 border border-te-gray-200 dark:border-te-gray-800 rounded-lg">
                <div className="flex-1">
                  <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-1">Custom Domain</h3>
                  <p className="font-mono text-sm text-te-gray-600 dark:text-te-gray-400">
                    Configure custom domain in Vercel and update all environment variables
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </DocsLayout>
  );
}