import { DocsLayout } from './DocsLayout';
import { Shield, Key, User, Settings } from 'lucide-react';

export function AuthenticationPage() {
  return (
    <DocsLayout>
      <div className="prose prose-gray dark:prose-invert max-w-none">
        <div className="not-prose mb-8">
          <h1 className="text-4xl font-bold text-te-black dark:text-te-white font-mono mb-4">
            Authentication
          </h1>
          <p className="text-xl text-te-gray-600 dark:text-te-gray-400 font-mono">
            Better Auth integration and user management
          </p>
        </div>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <Shield className="w-6 h-6 text-te-red mr-2" />
              Better Auth Overview
            </h2>
            
            <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-4">
              tenex uses Better Auth for authentication, providing enterprise-grade security 
              with seamless Convex integration.
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="border border-te-gray-200 dark:border-te-gray-800 rounded-lg p-4">
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Features</h3>
                <ul className="space-y-1 font-mono text-sm text-te-gray-600 dark:text-te-gray-400">
                  <li>• Email/password authentication</li>
                  <li>• Session management</li>
                  <li>• Password reset flows</li>
                  <li>• Role-based access control</li>
                  <li>• Cross-domain support</li>
                </ul>
              </div>
              
              <div className="border border-te-gray-200 dark:border-te-gray-800 rounded-lg p-4">
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Convex Integration</h3>
                <ul className="space-y-1 font-mono text-sm text-te-gray-600 dark:text-te-gray-400">
                  <li>• Automatic user sync</li>
                  <li>• Real-time session updates</li>
                  <li>• Database adapter</li>
                  <li>• Type-safe authentication</li>
                  <li>• Built-in authorization</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <Key className="w-6 h-6 text-te-red mr-2" />
              Configuration
            </h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Environment Variables</h3>
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2"># .env.local</div>
                  <div className="text-te-black dark:text-te-white">
                    BETTER_AUTH_SECRET=your-secret-key-here<br />
                    BETTER_AUTH_URL=http://localhost:5173<br />
                    VITE_CONVEX_SITE_URL=http://localhost:5173
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Convex Configuration</h3>
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2">// convex/createAuth.ts</div>
                  <div className="text-te-black dark:text-te-white">
                    export const createAuth = (ctx: GenericCtx) =><br />
                    &nbsp;&nbsp;betterAuth(&#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;database: convexAdapter(ctx, betterAuthComponent),<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;emailAndPassword: &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;enabled: true,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;requireEmailVerification: false<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&#125;,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;plugins: [convex(), crossDomain(&#123; siteUrl &#125;)]<br />
                    &nbsp;&nbsp;&#125;);
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <User className="w-6 h-6 text-te-red mr-2" />
              Usage Examples
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Authentication Hook</h3>
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2">// Using the authentication hook</div>
                  <div className="text-te-black dark:text-te-white">
                    import &#123; useAuth &#125; from '@/shared/lib/useAuth';<br /><br />
                    
                    function MyComponent() &#123;<br />
                    &nbsp;&nbsp;const &#123; isAuthenticated, user, authLoading &#125; = useAuth();<br /><br />
                    
                    &nbsp;&nbsp;if (authLoading) return &lt;Loading /&gt;;<br />
                    &nbsp;&nbsp;if (!isAuthenticated) return &lt;LoginPrompt /&gt;;<br /><br />
                    
                    &nbsp;&nbsp;return &lt;div&gt;Welcome, &#123;user?.name&#125;!&lt;/div&gt;;<br />
                    &#125;
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Login Form</h3>
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2">// Login with email/password</div>
                  <div className="text-te-black dark:text-te-white">
                    const handleLogin = async (email: string, password: string) => &#123;<br />
                    &nbsp;&nbsp;setLoading(true);<br />
                    &nbsp;&nbsp;setAwaitingAuth(true);<br /><br />
                    
                    &nbsp;&nbsp;const result = await authClient.signIn.email(&#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;email,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;password<br />
                    &nbsp;&nbsp;&#125;);<br /><br />
                    
                    &nbsp;&nbsp;if (result.error) &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;setError(result.error.message);<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;setLoading(false);<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;setAwaitingAuth(false);<br />
                    &nbsp;&nbsp;&#125;<br />
                    &#125;;
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Protected Routes</h3>
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2">// Protecting routes with authentication</div>
                  <div className="text-te-black dark:text-te-white">
                    function ProtectedRoute(&#123; children &#125;: &#123; children: ReactNode &#125;) &#123;<br />
                    &nbsp;&nbsp;const &#123; isAuthenticated, authLoading &#125; = useAuth();<br /><br />
                    
                    &nbsp;&nbsp;if (authLoading) &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;return &lt;div className="loading"&gt;Loading...&lt;/div&gt;;<br />
                    &nbsp;&nbsp;&#125;<br /><br />
                    
                    &nbsp;&nbsp;if (!isAuthenticated) &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;return &lt;Navigate to="/auth" replace /&gt;;<br />
                    &nbsp;&nbsp;&#125;<br /><br />
                    
                    &nbsp;&nbsp;return &lt;&gt;&#123;children&#125;&lt;/&gt;;<br />
                    &#125;
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <Settings className="w-6 h-6 text-te-red mr-2" />
              Advanced Configuration
            </h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Custom Authentication Flows</h3>
                <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-4">
                  Customize authentication behavior by modifying the Better Auth configuration:
                </p>
                
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2">// Enable email verification</div>
                  <div className="text-te-black dark:text-te-white">
                    emailAndPassword: &#123;<br />
                    &nbsp;&nbsp;enabled: true,<br />
                    &nbsp;&nbsp;requireEmailVerification: true,<br />
                    &nbsp;&nbsp;sendEmailVerificationOnSignUp: true<br />
                    &#125;
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Session Management</h3>
                <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-4">
                  Configure session duration and security settings:
                </p>
                
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2">// Session configuration</div>
                  <div className="text-te-black dark:text-te-white">
                    session: &#123;<br />
                    &nbsp;&nbsp;expiresIn: 60 * 60 * 24 * 7, // 7 days<br />
                    &nbsp;&nbsp;updateAge: 60 * 60 * 24,     // 1 day<br />
                    &nbsp;&nbsp;cookieCache: &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;enabled: true,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;maxAge: 5 * 60 * 1000 // 5 minutes<br />
                    &nbsp;&nbsp;&#125;<br />
                    &#125;
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
              <p className="text-blue-800 dark:text-blue-200 font-mono text-sm">
                <strong>Pro Tip:</strong> The "awaiting auth" pattern ensures smooth authentication 
                flows by preventing race conditions between auth state updates and UI rendering.
              </p>
            </div>
          </section>
        </div>
      </div>
    </DocsLayout>
  );
}