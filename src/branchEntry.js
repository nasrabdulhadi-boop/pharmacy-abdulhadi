import {branchIdFromSearch} from './branchWorkspace.js';

// Use Vercel's build-time deployment target, not the generated hostname.
// Production deployments can also have generated *.vercel.app URLs.
const isVercelPreview=__VERCEL_ENV__==='preview';
const productionSupabase='https://eewjjzgwoaxhojnjvzgq.supabase.co';

// Never silently connect a preview deployment to production pharmacy data.
// Block it before the application can read or write production records.
if(isVercelPreview&&import.meta.env.VITE_SUPABASE_URL===productionSupabase){
 const root=document.getElementById('root');
 if(root)root.innerHTML='<main style="font:16px system-ui;padding:40px;max-width:760px;margin:10vh auto;color:#7f1d1d;background:#fff7f7;border:1px solid #fecaca;border-radius:16px"><h1>QA preview blocked</h1><p>This preview is configured with the production database. It has been stopped to protect production pharmacy data. Configure the isolated QA Supabase project for this preview branch and redeploy.</p></main>';
 throw new Error('QA preview blocked: production Supabase URL is not allowed.');
} else if (branchIdFromSearch(window.location.search)&&!new URLSearchParams(location.search).has('workspace')) {
 import('./BranchEntry.jsx');
} else {
 import('./main.jsx');
}
