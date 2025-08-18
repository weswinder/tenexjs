import { DocsLayout } from './DocsLayout';
import { Settings, File, Key, Palette } from 'lucide-react';

export function ConfigurationPage() {
  return (
    <DocsLayout>
      <div className="prose prose-gray dark:prose-invert max-w-none">
        <div className="not-prose mb-8">
          <h1 className="text-4xl font-bold text-te-black dark:text-te-white font-mono mb-4">
            Configuration
          </h1>
          <p className="text-xl text-te-gray-600 dark:text-te-gray-400 font-mono">
            Customize and configure your tenex application
          </p>
        </div>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <File className="w-6 h-6 text-te-red mr-2" />
              Environment Variables
            </h2>
            
            <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-4">
              Configure your application with environment variables for different deployment environments.
            </p>

            <div className="space-y-6">
              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Development (.env.local)</h3>
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2"># Convex Configuration</div>
                  <div className="text-te-black dark:text-te-white">
                    VITE_CONVEX_URL=https://your-dev-deployment.convex.cloud<br />
                    VITE_CONVEX_SITE_URL=http://localhost:5173<br /><br />
                    
                    <span className="text-te-gray-600 dark:text-te-gray-400"># Better Auth Configuration</span><br />
                    BETTER_AUTH_SECRET=dev-secret-key-at-least-32-chars<br />
                    BETTER_AUTH_URL=http://localhost:5173<br /><br />
                    
                    <span className="text-te-gray-600 dark:text-te-gray-400"># Optional: Email Configuration (for production)</span><br />
                    SMTP_HOST=smtp.your-provider.com<br />
                    SMTP_PORT=587<br />
                    SMTP_USER=your-email@domain.com<br />
                    SMTP_PASS=your-email-password
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Production Environment</h3>
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2"># Production values</div>
                  <div className="text-te-black dark:text-te-white">
                    VITE_CONVEX_URL=https://your-prod-deployment.convex.cloud<br />
                    VITE_CONVEX_SITE_URL=https://yourdomain.com<br />
                    BETTER_AUTH_SECRET=secure-production-secret-64-chars-minimum<br />
                    BETTER_AUTH_URL=https://yourdomain.com
                  </div>
                </div>

                <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
                  <p className="text-red-800 dark:text-red-200 font-mono text-sm">
                    <strong>Security:</strong> Never commit secrets to version control. Use different secrets for development and production.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <Settings className="w-6 h-6 text-te-red mr-2" />
              Build Configuration
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Vite Configuration</h3>
                <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-3 text-sm">
                  Customize build behavior and development server settings.
                </p>
                
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2">// vite.config.ts</div>
                  <div className="text-te-black dark:text-te-white">
                    import &#123; defineConfig &#125; from 'vite';<br />
                    import react from '@vitejs/plugin-react';<br />
                    import path from 'path';<br /><br />
                    
                    export default defineConfig(&#123;<br />
                    &nbsp;&nbsp;plugins: [react()],<br />
                    &nbsp;&nbsp;resolve: &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;alias: &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"@": path.resolve(__dirname, "./src"),<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&#125;,<br />
                    &nbsp;&nbsp;&#125;,<br />
                    &nbsp;&nbsp;optimizeDeps: &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;include: ["react", "react-dom", "convex/react"],<br />
                    &nbsp;&nbsp;&#125;,<br />
                    &nbsp;&nbsp;build: &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;sourcemap: true,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;rollupOptions: &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;output: &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;manualChunks: &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;vendor: ['react', 'react-dom'],<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;convex: ['convex/react']<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#125;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#125;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&#125;<br />
                    &nbsp;&nbsp;&#125;<br />
                    &#125;);
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">TypeScript Configuration</h3>
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2">// tsconfig.json</div>
                  <div className="text-te-black dark:text-te-white">
                    &#123;<br />
                    &nbsp;&nbsp;"compilerOptions": &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;"target": "ES2020",<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;"lib": ["ES2020", "DOM", "DOM.Iterable"],<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;"module": "ESNext",<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;"skipLibCheck": true,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;"moduleResolution": "bundler",<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;"allowImportingTsExtensions": true,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;"resolveJsonModule": true,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;"isolatedModules": true,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;"noEmit": true,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;"jsx": "react-jsx",<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;"strict": true,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;"paths": &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"@/*": ["./src/*"]<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&#125;<br />
                    &nbsp;&nbsp;&#125;<br />
                    &#125;
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Convex Configuration</h3>
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2">// convex.config.ts</div>
                  <div className="text-te-black dark:text-te-white">
                    import &#123; defineConfig &#125; from "convex/server";<br />
                    import betterAuth from '@convex-dev/better-auth/convex.config';<br /><br />
                    
                    export default defineConfig(&#123;<br />
                    &nbsp;&nbsp;plugins: [betterAuth],<br />
                    &nbsp;&nbsp;functions: &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;// Custom function configuration<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;timeout: &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;default: 10000, // 10 seconds<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;query: 5000,   // 5 seconds for queries<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&#125;<br />
                    &nbsp;&nbsp;&#125;<br />
                    &#125;);
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <Palette className="w-6 h-6 text-te-red mr-2" />
              Theme Customization
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Color System</h3>
                <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-3 text-sm">
                  Customize the color palette by modifying Tailwind configuration and CSS variables.
                </p>
                
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2">// tailwind.config.js</div>
                  <div className="text-te-black dark:text-te-white">
                    colors: &#123;<br />
                    &nbsp;&nbsp;'te': &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;base: '#ffffff',<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;'base-dark': '#000000',<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;red: &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;DEFAULT: '#dc2626',  // Primary red<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;dark: '#b91c1c',     // Darker red<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;light: '#ef4444'     // Lighter red<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&#125;,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;gray: &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;// Custom gray scale<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;50: '#fafafa',<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;100: '#f5f5f5',<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;// ... more gray shades<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&#125;<br />
                    &nbsp;&nbsp;&#125;<br />
                    &#125;
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">CSS Variables</h3>
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2">/* src/index.css */</div>
                  <div className="text-te-black dark:text-te-white">
                    :root &#123;<br />
                    &nbsp;&nbsp;--primary: 0 74% 42%;        <span className="text-te-gray-600 dark:text-te-gray-400">/* Red primary color */</span><br />
                    &nbsp;&nbsp;--primary-foreground: 0 0% 100%; <span className="text-te-gray-600 dark:text-te-gray-400">/* White text */</span><br />
                    &nbsp;&nbsp;--background: 0 0% 100%;      <span className="text-te-gray-600 dark:text-te-gray-400">/* White background */</span><br />
                    &nbsp;&nbsp;--foreground: 0 0% 7%;       <span className="text-te-gray-600 dark:text-te-gray-400">/* Dark text */</span><br />
                    &#125;<br /><br />
                    
                    .dark &#123;<br />
                    &nbsp;&nbsp;--primary: 0 74% 42%;        <span className="text-te-gray-600 dark:text-te-gray-400">/* Same red in dark mode */</span><br />
                    &nbsp;&nbsp;--background: 0 0% 0%;       <span className="text-te-gray-600 dark:text-te-gray-400">/* Black background */</span><br />
                    &nbsp;&nbsp;--foreground: 0 0% 100%;     <span className="text-te-gray-600 dark:text-te-gray-400">/* White text */</span><br />
                    &#125;
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Typography</h3>
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2">// Font configuration</div>
                  <div className="text-te-black dark:text-te-white">
                    fontFamily: &#123;<br />
                    &nbsp;&nbsp;mono: ['IBM Plex Mono', 'monospace'],<br />
                    &nbsp;&nbsp;sans: ['Inter', 'sans-serif'],<br />
                    &#125;
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4 flex items-center">
              <Key className="w-6 h-6 text-te-red mr-2" />
              Authentication Configuration
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Better Auth Settings</h3>
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2">// convex/createAuth.ts</div>
                  <div className="text-te-black dark:text-te-white">
                    export const createAuth = (ctx: GenericCtx) =><br />
                    &nbsp;&nbsp;betterAuth(&#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;database: convexAdapter(ctx, betterAuthComponent),<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;secret: process.env.BETTER_AUTH_SECRET,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;trustedOrigins: [siteUrl],<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;session: &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;expiresIn: 60 * 60 * 24 * 7, // 7 days<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;updateAge: 60 * 60 * 24,     // 1 day<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&#125;,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;emailAndPassword: &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;enabled: true,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;requireEmailVerification: false, // Set true for prod<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;sendEmailVerificationOnSignUp: false<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&#125;,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;plugins: [<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;convex(),<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;crossDomain(&#123; siteUrl &#125;),<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;autumn() // Billing integration<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;]<br />
                    &nbsp;&nbsp;&#125;);
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Email Configuration</h3>
                <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-3 text-sm">
                  Configure email settings for password resets and verification emails.
                </p>
                
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded-lg p-4 font-mono text-sm mb-4">
                  <div className="text-te-gray-600 dark:text-te-gray-400 mb-2">// Email provider configuration</div>
                  <div className="text-te-black dark:text-te-white">
                    emailProvider: &#123;<br />
                    &nbsp;&nbsp;type: "smtp",<br />
                    &nbsp;&nbsp;host: process.env.SMTP_HOST,<br />
                    &nbsp;&nbsp;port: parseInt(process.env.SMTP_PORT || "587"),<br />
                    &nbsp;&nbsp;secure: false,<br />
                    &nbsp;&nbsp;auth: &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;user: process.env.SMTP_USER,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;pass: process.env.SMTP_PASS<br />
                    &nbsp;&nbsp;&#125;<br />
                    &#125;
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-te-black dark:text-te-white font-mono mb-4">
              Development Scripts
            </h2>
            
            <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-4">
              Available npm scripts for development and build processes.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="border border-te-gray-200 dark:border-te-gray-800 rounded-lg p-4">
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Development</h3>
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded p-3 font-mono text-sm">
                  <div className="text-te-black dark:text-te-white">
                    npm run dev        <span className="text-te-gray-600 dark:text-te-gray-400"># Start dev server</span><br />
                    npm run build      <span className="text-te-gray-600 dark:text-te-gray-400"># Build for production</span><br />
                    npm run preview    <span className="text-te-gray-600 dark:text-te-gray-400"># Preview build</span><br />
                    npm run lint       <span className="text-te-gray-600 dark:text-te-gray-400"># Run ESLint</span>
                  </div>
                </div>
              </div>
              
              <div className="border border-te-gray-200 dark:border-te-gray-800 rounded-lg p-4">
                <h3 className="font-mono font-bold text-te-black dark:text-te-white mb-2">Convex</h3>
                <div className="bg-te-gray-100 dark:bg-te-gray-800 rounded p-3 font-mono text-sm">
                  <div className="text-te-black dark:text-te-white">
                    npx convex dev     <span className="text-te-gray-600 dark:text-te-gray-400"># Start Convex dev</span><br />
                    npx convex deploy  <span className="text-te-gray-600 dark:text-te-gray-400"># Deploy functions</span><br />
                    npx convex dashboard <span className="text-te-gray-600 dark:text-te-gray-400"># Open dashboard</span>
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