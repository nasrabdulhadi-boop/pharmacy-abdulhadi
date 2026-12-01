import {branchIdFromSearch} from './branchWorkspace.js';

const isVercelPreview=/^pharmacy-abdulhadi-[a-z0-9]{9}-naser9\\.vercel\\.app$/.test(location.hostname);
const productionSupabase='https://eewjjzgwoaxhojnjvzgq.supabase.co';

// Never silently redirect a preview build to production. If a preview is
// accidentally configured with production credentials, stop before loading
// the application so QA cannot read or write production pharmacy data.
if(isVercelPreview&&import.meta.env.VITE_SUPABASE_URL===productionSupabase){
 const root=document.getElementById('root');
 if(root)root.innerHTML='<main style="font:16px system-ui;padding:40px;max-width:760px;margin:10vh auto;color:#7f1d1d;background:#fff7f7;border:1px solid #fecaca;border-radius:16px"><h1>QA preview blocked</h1><p>This preview is configured with the production database. It has been stopped to protect production pharmacy data. Configure the isolated QA Supabase project for this preview branch and redeploy.</p></main>';
 throw new Error('QA preview blocked: production Supabase URL is not allowed.');
} else if (branchIdFromSearch(window.location.search)&&!new URLSearchParams(location.search).has('workspace')) {
 import('./BranchEntry.jsx');
} else {
 import('./main.jsx');
}
