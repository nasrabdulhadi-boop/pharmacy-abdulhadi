import StaffCenter from './StaffCenter.jsx';
import ManagerRecovery from './ManagerRecovery.jsx';
import {CenterAppearance,useCenterAppearance} from './CenterAppearance.jsx';
import './CenterLayout.css';
import {ManagerMembers,ManagerArchive,ChangeManagerPassword} from './ManagerServices.jsx';
import BranchManagement from './BranchManagement.jsx';
import StationTools from './StationTools.jsx';
import {SYSTEM_LANGUAGES} from './systemLanguages.js';
import {uiText,getSystemDirection,setSystemLanguage,useSystemLanguage} from './systemLocale.js';
import LocalizedTree from './LocalizedTree.jsx';
import React, {useEffect, useState} from 'react';
import {Home, Users, ShieldCheck, Sparkles} from 'lucide-react';
import {verifiedSystemRole} from './systemAdminRoleGate.js';
import {readAdminPreferences, writeAdminPreferences} from './systemAdminPreferences.js';
import './SYSTEM_ADMIN_WINDOW_POLISH.css';
import './SYSTEM_ADMIN_REBUILD_V3.css';

const defaultSections = [
  ['overview', 'نظرة عامة', Home],
  ['profile', 'الملف الشخصي', Users],
  ['accounts','الأدوار والصلاحيات',Users],
  ['branches','الفروع',Home],
  ['backup','النسخ الاحتياطي',ShieldCheck],
  ['tools','أدوات الإدارة',Sparkles],
  ['preferences', 'المظهر', Sparkles],
];

function VerifiedAppearance({identity,...props}){
 const [appearance,save]=useCenterAppearance(identity.email);
 return props.children(appearance,save);
}
export default function ManagerAdministration({client, darkMode, setDarkMode, openSection, openProduct, openAudit}) {
  const language=useSystemLanguage();
  const [section, setSection] = useState('overview');
  const [identity, setIdentity] = useState({status: 'checking'});
  const [preferences, setPreferences] = useState(() => readAdminPreferences(window.localStorage));
  const [message, setMessage] = useState('');
  useEffect(() => {
    let active = true;
    async function verify() {
      try {
        const {data, error} = await client.auth.getUser();
        const role = verifiedSystemRole(data?.user);
        if (error || !['system_admin', 'system_owner'].includes(role)) throw Error();
        if (active) setIdentity({status: 'verified', email: data.user.email, role});
      } catch {
        if (active) setIdentity({status: 'unavailable'});
      }
    }
    verify();
    return () => { active = false; };
  }, [client]);
  function changeDensity(density) {
    const next = {...preferences,language,density};
    if (writeAdminPreferences(window.localStorage, next)) {
      setPreferences(next);
      setMessage('');
    } else {
      setMessage('تعذّر حفظ الإعداد على هذا الجهاز.');
    }
  }
  if (identity.status !== 'verified') return <p role="status">{identity.status === 'checking' ? uiText("جارٍ التحقق من حساب المدير…") : uiText("تعذّر التحقق من صلاحية المدير.")}</p>;
  const roleLabel = identity.role === 'system_owner' ? 'مالك النظام' : 'مدير النظام';
  return <VerifiedAppearance identity={identity}>{(appearance,save)=>{
    const rank=id=>{const i=appearance.order.indexOf(id);return i<0?99:i;};
    const sections=[...defaultSections].sort((a,b)=>rank(a[0])-rank(b[0]));
    return <div className="panel systemAdminModern centerLayout" data-font={appearance.font} data-shape={appearance.shape} dir={getSystemDirection()} data-density={preferences.density}>
    <header className="systemAdminTopbar" style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:12,flexWrap:'wrap'}}>
      <div className="systemAdminBrand"><ShieldCheck/><h2>{uiText("مركز إدارة النظام")}</h2></div>
      <label className="systemAdminLanguageControl" style={{display:'inline-flex',alignItems:'center',gap:8,fontSize:12,fontWeight:700}}>
        <span>{uiText("لغة النظام")}</span>
        <select aria-label={uiText("لغة النظام")} value={language} onChange={e=>setSystemLanguage(e.target.value).catch(()=>setMessage(uiText('تعذّر تحميل اللغة.')))} style={{minWidth:132,minHeight:38,padding:'6px 10px',border:'1px solid #d5e4dc',borderRadius:9,background:'#fff',color:'#214638'}}>
          {SYSTEM_LANGUAGES.map(item=><option key={item.code} value={item.code}>{item.name}</option>)}
        </select>
      </label>
    </header>
    <nav className="systemAdminTabs systemAdminTabsTop" aria-label={uiText("أقسام مركز الإدارة")}>{sections.map(([id, label, Icon]) =>
      <button type="button" key={id} className={section === id ? 'primary' : ''} aria-current={section === id ? 'page' : undefined} onClick={() => setSection(id)}><Icon size={18}/>{uiText(label)}</button>)}</nav>
    <div key={section} className="systemAdminMain" style={{padding: preferences.density === 'compact' ? 12 : 24}}>
      <h3>{uiText(sections.find(([id]) => id === section)[1])}</h3>
      {section === 'overview' && <section className="systemAdminOverview"><div className="systemAdminMetrics"><article className="systemAdminMetric"><span>{uiText("جلسة الحساب")}</span><strong>{uiText("مؤكدة")}</strong></article><article className="systemAdminMetric"><span>{uiText("دور الحساب")}</span><strong>{uiText(roleLabel)}</strong></article></div><button type="button" onClick={openAudit}>{uiText("فتح الأمان والتدقيق")}</button></section>}
      {section === 'profile' && <div className="adminIdentityCard"><Users/><div><span>{uiText("البريد الإلكتروني")}</span><b dir="ltr">{identity.email}</b></div><span>{uiText(roleLabel)}</span></div>}
      {section==='profile'&&<><LocalizedTree><ChangeManagerPassword client={client}/></LocalizedTree><ManagerRecovery client={client} link/></>}
      {section==='accounts'&&<><LocalizedTree><StaffCenter client={client}/></LocalizedTree><LocalizedTree><ManagerMembers client={client}/></LocalizedTree></>}
      {section==='branches'&&<BranchManagement client={client} ownerEmail={identity.email}/>}
      {section==='backup'&&<LocalizedTree><ManagerArchive client={client}/></LocalizedTree>}
      {section==='tools'&&<LocalizedTree><StationTools client={client} openSection={openSection} openProduct={openProduct} appearance={{...preferences,language}} applyAppearance={async next=>{
        await setSystemLanguage(next.language);
        if(!writeAdminPreferences(window.localStorage,next))throw Error();
        setPreferences(next);
      }}/></LocalizedTree>}
      {section==='preferences'&&<CenterAppearance value={appearance} save={save} sections={sections}>
        <section className="appearanceFields"><label>{uiText("لغة النظام")}<select value={language} onChange={e=>setSystemLanguage(e.target.value).catch(()=>setMessage('تعذّر تحميل اللغة.'))}>{SYSTEM_LANGUAGES.map(item=><option key={item.code} value={item.code}>{item.name}</option>)}</select></label><label>{uiText("مظهر النظام")}<select value={darkMode ? 'dark' : 'light'} onChange={e => setDarkMode(e.target.value === 'dark')}><option value="light">{uiText("نهاري")}</option><option value="dark">{uiText("ليلي")}</option></select></label><label>{uiText("كثافة عرض المركز")}<select value={preferences.density} onChange={e => changeDensity(e.target.value)}><option value="comfortable">{uiText("مريح")}</option><option value="compact">{uiText("مضغوط")}</option></select></label>{message && <p role="status">{message}</p>}</section>
      </CenterAppearance>}
    </div>
  </div>;}}</VerifiedAppearance>;
}
