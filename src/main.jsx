import {staffClient} from './staffClient.js';
import {Staff,Recovery} from './StaffEntry.jsx';
import {printAdminDocument, printConfiguredReport} from './adminPrintSettings.js';
import {uiText, getSystemDirection, useSystemLanguage, getSystemDateLocale} from './systemLocale.js';
import LocalizedTree from './LocalizedTree.jsx';
import {createRecoveryFlow, recoveryCallbackState} from './passwordRecoveryFlow.js';
import RecoveryPasswordForm from './RecoveryPasswordForm.jsx';
import ManagerAdministration from './ManagerAdministration.jsx';
import PosCatalogMatches from './PosCatalogMatches.jsx';
import {purchaseAdvancePreview} from './supplierAdvanceMath.js';
import './SUPPLIER_ADVANCES.css';
import {supplierSettlement,supplierMoney} from './supplierPaymentMath.js';
import React,{useEffect,useMemo,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {createPortal} from 'react-dom';
import {createClient} from '@supabase/supabase-js';
import {Search,LogIn,LogOut,Package,ShoppingCart,ClipboardList,Users,Truck,BarChart3,ShieldCheck,Plus,Trash2,RefreshCw,Menu,Home,Upload,Eye,Minus,Phone,Mail,MapPin,Clock,Send,FileImage,MessageCircle,Heart,Sparkles,ChevronLeft,AlertTriangle,AlertCircle,CalendarClock,CalendarDays,TrendingUp,Download,SearchCheck,ScanLine,Receipt,Tag,Activity,FileDown,ChevronDown,ExternalLink,FileText,WalletCards,Pencil} from 'lucide-react';
import './style.css';
import './REDESIGN_V6_3.css';
import './REDESIGN_V6_3_REAL.css';
import './V6_4_1_LAYOUT_POLISH.css';
import './SMART_TOAST.css';
import './SUPPLIER_LEDGER_PREVIEW.css';
// Load scoped POS/debtor styling after legacy redesign styles so it wins the cascade.
import './POS_INVOICE_DISCOUNT.css';
import './POS_COMPACT.css';
import DailyActivityCenter from './DailyActivityCenter.jsx';
import PharmacyValuation from './PharmacyValuation.jsx';
import './ADMIN_NIGHT.css';
import './PUBLIC_STOREFRONT.css';

const url=import.meta.env.VITE_SUPABASE_URL; const key=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const recoveryIntent=recoveryCallbackState(window.location,true);
const managerRecovery=createRecoveryFlow(recoveryIntent==='pending_invite'?'idle':recoveryIntent);
const workspace=new URLSearchParams(location.search).get('workspace');
const supabase=workspace==='staff'?staffClient:url&&key?createClient(url,key):null;
supabase?.auth.onAuthStateChange((event,session)=>managerRecovery.onAuthEvent(event,session));
async function fetchAllAdminProducts({customerVisible=null,pageSize=500}={}){
 if(!supabase) throw new Error('اتصال قاعدة البيانات غير متاح');
 const out=[]; let offset=0;
 while(true){
  const args={p_limit:pageSize,p_offset:offset};
  if(customerVisible!==null) args.p_customer_visible=customerVisible;
  const {data,error}=await supabase.rpc('admin_get_products_page',args);
  if(error) throw error;
  const page=Array.isArray(data)?data:[];
  out.push(...page);
  if(page.length<pageSize) break;
  offset+=page.length;
  if(offset>100000) throw new Error('توقف تحميل المنتجات لحماية الواجهة من حلقة غير منتهية');
 }
 return out;
}

const CFG={name:'صيدلية عبدالهادي',owner:'نصر عبدالهادي',phone:'0995008129',whatsapp:'963995008129',email:'drnaser@pharmahadi.com',address:'حلب — الحاضر — شارع سيرياتيل',hours:'8:00 صباحاً — 12:00 منتصف الليل',maps:'https://maps.app.goo.gl/ZQ9LvYcxYA4cnvYZ9'};

const toastListeners=new Set();
let toastSequence=0;
function notify(message,variant){
 const text=String(message?.message||message||'').trim();
 if(!text)return;
 const errorPattern=/تعذر|فشل|خطأ|غير موجود|لا يمكن|لا يوجد|غير متاح|غير متوفر|غير كاف|تجاوز|أكبر من|أقل من|مطلوب|يجب|يرجى|لا بد|مكرر|غير صحيح|غير صالح|انتهت|رفض|حدث خطأ|error|failed|invalid|insufficient|not found|cannot|could not|unable|denied/i;
 const successPattern=/تم |بنجاح|نجح|اكتمل|حُفظ|تمت /i;
 const kind=variant||(errorPattern.test(text)?'error':successPattern.test(text)?'success':'info');
 const item={id:++toastSequence,text,kind,duration:kind==='error'?7000:kind==='warning'?6000:kind==='success'?4000:3000};
 for(const fn of toastListeners)fn(item);
}
function useSingleSubmission(action){
 const locked=useRef(false);
 const [pending,setPending]=useState(false);
 const submit=async()=>{
  if(locked.current)return;
  locked.current=true;
  setPending(true);
  try{
   await action();
  }catch(error){
   notify(error?.message||'تعذر تنفيذ العملية');
  }finally{
   locked.current=false;
   setPending(false);
  }
 };
 return [submit,pending];
}

function SmartToastHost(){
 const [items,setItems]=useState([]);
 const timers=useRef(new Map());
 const [dialogTarget,setDialogTarget]=useState(null);
 useEffect(()=>{
  const current=()=>{const dialogs=document.querySelectorAll('dialog[open]');return dialogs.length?dialogs[dialogs.length-1]:null};
  let last=current();setDialogTarget(last);
  const observer=new MutationObserver(()=>{const next=current();if(next!==last){last=next;setDialogTarget(next)}});
  observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open']});
  return()=>observer.disconnect();
 },[]);
 const dismiss=id=>{clearTimeout(timers.current.get(id));timers.current.delete(id);setItems(list=>list.filter(x=>x.id!==id))};
 useEffect(()=>{
  const handler=item=>setItems(list=>[...list.slice(-2),item]);
  toastListeners.add(handler);
  return()=>{toastListeners.delete(handler);for(const timer of timers.current.values())clearTimeout(timer);timers.current.clear()};
 },[]);
 useEffect(()=>{
  for(const item of items)if(!timers.current.has(item.id))timers.current.set(item.id,setTimeout(()=>dismiss(item.id),item.duration));
  for(const [id,timer] of timers.current)if(!items.some(x=>x.id===id)){clearTimeout(timer);timers.current.delete(id)}
 },[items]);
 const target=dialogTarget?.isConnected&&dialogTarget.open?dialogTarget:document.body;
 const view=<div className="smartToastStack" dir="rtl" aria-live="polite" aria-atomic="false">{items.map(item=><div className={`smartToast smartToast--${item.kind}`} role={item.kind==='error'?'alert':'status'} key={item.id}><span className="smartToastIcon" aria-hidden="true">{item.kind==='success'?'✓':item.kind==='error'?'!':item.kind==='warning'?'⚠':'i'}</span><span className="smartToastMessage">{item.text}</span><button type="button" className="smartToastClose" aria-label={uiText("إغلاق الإشعار")} onClick={()=>dismiss(item.id)}>×</button><span className="smartToastProgress" style={{animationDuration:`${item.duration}ms`}}/></div>)}</div>;
 return createPortal(view,target);
}

// Display-only normalization: preserve original product records, barcodes and accounting values.
const latinDigits=value=>String(value??'').replace(/[\u0660-\u0669\u06F0-\u06F9]/g,ch=>String(ch.charCodeAt(0)-(ch.charCodeAt(0)<=0x0669?0x0660:0x06F0)));
const money=v=>{const n=Number(v);return Number.isFinite(n)?new Intl.NumberFormat('en-US',{useGrouping:true,maximumFractionDigits:2}).format(n):'0'};
const localDateKey=d=>{const x=d instanceof Date?d:new Date(d);return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`};
const localDateTime=d=>{if(!d)return '—';try{const dt=new Date(d);const tz=Intl.DateTimeFormat().resolvedOptions().timeZone||undefined;const locale=(navigator.language||'ar-SY').replace(/-u(?:-[a-z0-9]{2,8})+/i,'')+'-u-nu-latn';return new Intl.DateTimeFormat(locale,{dateStyle:'medium',timeStyle:'short',hour12:false,timeZone:tz}).format(dt)}catch{return new Date(d).toLocaleString('en-US')}};
function useUsbBarcodeCapture(enabled,onCode){
 const callbackRef=useRef(onCode); const bufferRef=useRef(''); const lastRef=useRef(0); const timerRef=useRef(null);
 useEffect(()=>{callbackRef.current=onCode},[onCode]);
 useEffect(()=>{
  if(!enabled)return;
  const reset=()=>{bufferRef.current='';lastRef.current=0;if(timerRef.current){clearTimeout(timerRef.current);timerRef.current=null}};
  const onKey=e=>{
   const target=e.target; const tag=(target?.tagName||'').toUpperCase();
   const isEditable=tag==='TEXTAREA'||target?.isContentEditable;
   const now=Date.now();
   if(e.key==='Enter'){
    const rapid=now-lastRef.current<=220;
    const targetValue=tag==='INPUT'&&typeof target.value==='string'?target.value.trim():'';
    const code=(bufferRef.current||targetValue).trim();
    if(code.length>=4 && (rapid || bufferRef.current.length>=4)){
      if(!isEditable){e.preventDefault()}
      reset();
      callbackRef.current?.(code);
    }
    return;
   }
   if(typeof e.key!=='string'||e.key.length!==1)return;
   if(tag==='TEXTAREA'||target?.isContentEditable)return;
   if(now-lastRef.current>90)bufferRef.current=e.key; else bufferRef.current+=e.key;
   lastRef.current=now;
   if(timerRef.current)clearTimeout(timerRef.current);
   timerRef.current=setTimeout(reset,260);
  };
  window.addEventListener('keydown',onKey,true);
  return()=>{window.removeEventListener('keydown',onKey,true);reset()};
 },[enabled]);
}

const readCart=()=>{try{const v=JSON.parse(localStorage.getItem('pharma_cart')||'[]');return Array.isArray(v)?v.filter(x=>x&&x.id):[]}catch{return[]}};
const writeCart=v=>{try{localStorage.setItem('pharma_cart',JSON.stringify(v));}catch(e){console.warn('cart storage',e)}};
const POS_DRAFT_KEY='pharma_pos_draft_v1';
const readPosDraft=()=>{try{const v=JSON.parse(localStorage.getItem(POS_DRAFT_KEY)||'null');return v&&typeof v==='object'&&Array.isArray(v.cart)?v:null}catch{return null}};
const writePosDraft=v=>{try{localStorage.setItem(POS_DRAFT_KEY,JSON.stringify(v))}catch(e){console.warn('pos draft storage',e)}};
const clearPosDraft=()=>{try{localStorage.removeItem(POS_DRAFT_KEY)}catch(e){console.warn('pos draft clear',e)}};
function App(){const [session,setSession]=useState(null); const [admin,setAdmin]=useState(false); const [loading,setLoading]=useState(true);
 useEffect(()=>{if('serviceWorker' in navigator){navigator.serviceWorker.register('/sw.js').catch(()=>{})}},[]);
 useEffect(()=>{if(!supabase){setLoading(false);return} supabase.auth.getSession().then(({data})=>{setSession(data.session);setAdmin(data.session?.user?.app_metadata?.role==='admin');setLoading(false)}); const {data:{subscription}}=supabase.auth.onAuthStateChange((_e,s)=>{setSession(s);setAdmin(s?.user?.app_metadata?.role==='admin')});return()=>subscription.unsubscribe()},[]);
 if(loading)return <Splash/>; if(!supabase)return <ConfigError/>; return admin?<Admin onLogout={()=>supabase.auth.signOut()}/>:<Customer session={session}/>}

class AppErrorBoundary extends React.Component {
  constructor(props){super(props);this.state={error:null}}
  static getDerivedStateFromError(error){return {error}}
  componentDidCatch(error,info){console.error('Pharmacy UI error',error,info)}
  render(){
    if(this.state.error) return <div className="center" dir="rtl"><h1>{uiText("حدث خطأ في واجهة الصيدلية")}</h1><p>{uiText("السلة أو إحدى الواجهات واجهت خطأ غير متوقع.")}</p><button className="primary" onClick={()=>this.setState({error:null})}>{uiText("إعادة المحاولة")}</button><small style={{display:'block',marginTop:12,opacity:.7}}>{this.state.error?.message||'Unknown error'}</small></div>;
    return this.props.children;
  }
}

function Splash(){return <div className="splash brandSplash"><img className="officialLogo splashLogo" src="/logo.png" alt={uiText("شعار صيدلية عبدالهادي")}/><h1>{uiText("صيدلية عبدالهادي")}</h1><p>{uiText("جاري تشغيل النظام…")}</p></div>}
function ConfigError(){return <div className="center"><h1>{uiText("إعداد النظام غير مكتمل")}</h1><p>{uiText("أضف VITE_SUPABASE_URL و VITE_SUPABASE_PUBLISHABLE_KEY في Vercel ثم أعد النشر.")}</p></div>}
function BrandLogo({compact=false}){return <div className={`brandLogo ${compact?'compact':''}`}><img className="officialLogo" src="/logo.png" alt={uiText("صيدلية عبدالهادي")}/><div className="brandWords"><b>{uiText("صيدلية عبدالهادي")}</b><small>PHARMACY ABDULHADI</small></div></div>}
function Customer(){
 const [products,setProducts]=useState([]),[offers,setOffers]=useState([]),[q,setQ]=useState(''),[cart,setCart]=useState(()=>readCart()),[open,setOpen]=useState(false),[orderForm,setOrderForm]=useState({name:'',phone:'',address:'',notes:''}),[trackOpen,setTrackOpen]=useState(false),[track,setTrack]=useState({code:'',phone:''}),[trackResult,setTrackResult]=useState(null),[trackBusy,setTrackBusy]=useState(false),[rxOpen,setRxOpen]=useState(false),[rxForm,setRxForm]=useState({name:'',phone:'',notes:''}),[rxFile,setRxFile]=useState(null),[rxBusy,setRxBusy]=useState(false),[missingOpen,setMissingOpen]=useState(false),[missing,setMissing]=useState({name:'',strength:'',phone:''}),[waOpen,setWaOpen]=useState(false),[favorites,setFavorites]=useState(()=>JSON.parse(localStorage.getItem('pharma_favs')||'[]')), [lastOrder,setLastOrder]=useState(()=>JSON.parse(localStorage.getItem('pharma_last_order')||'null')), [sent,setSent]=useState(false),[cartNotice,setCartNotice]=useState('');
 const load=async()=>{const [pr,of]=await Promise.all([supabase.from('products').select('id,name,active_ingredient,dosage_form,strength,manufacturer,category,unit,sale_price,sale_currency,barcode').eq('customer_visible',true).order('name'),supabase.from('offers').select('*').eq('active',true).order('created_at',{ascending:false}).limit(6)]);if(!pr.error)setProducts(pr.data||[]);if(!of.error)setOffers(of.data||[])};
 useEffect(()=>{load()},[]);
 const [catalogLimit,setCatalogLimit]=useState(24);
 useEffect(()=>{setCatalogLimit(24)},[q]);
 const shown=products.filter(p=>(p.name+' '+(p.active_ingredient||'')+' '+(p.manufacturer||'')+' '+(p.barcode||'')).toLowerCase().includes(q.toLowerCase()));
 useEffect(()=>{writeCart(cart)},[cart]);
 
 const add=p=>{
   if(!p?.id)return;
   setCart(current=>{
     const exists=current.find(i=>i.id===p.id);
     const next=exists
       ? current.map(i=>i.id===p.id?{...i,qty:Number(i.qty||0)+1}:i)
       : [...current,{...p,qty:1}];
     writeCart(next);
     return next;
   });
   setSent(false);
   setCartNotice(`تمت إضافة ${p.name||'الدواء'} إلى السلة`);
   setOpen(true);
   window.clearTimeout(window.__pharmaCartNoticeTimer);
   window.__pharmaCartNoticeTimer=window.setTimeout(()=>setCartNotice(''),2500);
 };
 const inc=id=>setCart(c=>{const n=c.map(i=>i.id===id?{...i,qty:Number(i.qty||0)+1}:i);writeCart(n);return n});
 const dec=id=>setCart(c=>{const n=c.map(i=>i.id===id?{...i,qty:Math.max(1,Number(i.qty||1)-1)}:i);writeCart(n);return n});
 const remove=id=>setCart(c=>{const n=c.filter(i=>i.id!==id);writeCart(n);return n});
 const clear=()=>{setCart([]);writeCart([])};
 const toggleFav=id=>{const next=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];setFavorites(next);localStorage.setItem('pharma_favs',JSON.stringify(next))};
 const reorder=()=>{if(lastOrder?.items?.length){setCart(lastOrder.items.map(x=>({...x})));setOpen(true)}};
 const submitOrder=async()=>{if(!cart.length)return notify('السلة فارغة');if(!orderForm.name.trim()||!orderForm.phone.trim())return notify('أدخل الاسم ورقم الهاتف');const items=cart.map(x=>({product_id:x.id,quantity:x.qty,unit_price:Number(x.sale_price||0)}));const {data,error}=await supabase.rpc('create_public_order',{p_name:orderForm.name.trim(),p_phone:orderForm.phone.trim(),p_address:orderForm.address.trim()||null,p_notes:orderForm.notes.trim()||null,p_items:items});if(error)return notify(`تعذر إرسال الطلب: ${error.message}`);const result=Array.isArray(data)?data[0]:data;const code=result?.public_code||result?.code||('ORD-'+String(result?.order_number||'').padStart(4,'0'));const saved={code,name:orderForm.name.trim(),phone:orderForm.phone.trim(),address:orderForm.address.trim(),notes:orderForm.notes.trim(),status:'new',total:Number(result?.v_total??result?.total??0),created_at:new Date().toISOString(),items:cart.map(x=>({id:x.id,name:x.name,qty:Number(x.qty||1),strength:x.strength,active_ingredient:x.active_ingredient,sale_price:Number(x.sale_price||0)}))};setLastOrder(saved);localStorage.setItem('pharma_last_order',JSON.stringify(saved));setCart([]);setOpen(false);setOrderForm({name:'',phone:'',address:'',notes:''});notify(`تم إرسال الطلب بنجاح. رقم الطلب: ${code}`)};
 const submitRx=async()=>{if(!rxFile)return notify('اختر صورة أو PDF للوصفة');if(!rxForm.name.trim()||!rxForm.phone.trim())return notify('أدخل الاسم ورقم الهاتف');if(rxFile.size>10*1024*1024)return notify('الحد الأقصى 10 MB');setRxBusy(true);try{const safe=rxFile.name.replace(/[^a-zA-Z0-9._-]/g,'_');const path=`intake/${crypto.randomUUID()}-${safe}`;const up=await supabase.storage.from('prescriptions').upload(path,rxFile,{contentType:rxFile.type,upsert:false});if(up.error)throw up.error;const r=await supabase.rpc('submit_public_prescription',{p_name:rxForm.name.trim(),p_phone:rxForm.phone.trim(),p_notes:rxForm.notes.trim()||null,p_file_path:path,p_file_name:rxFile.name,p_mime_type:rxFile.type,p_file_size:rxFile.size});if(r.error){await supabase.storage.from('prescriptions').remove([path]);throw r.error}setRxOpen(false);setRxFile(null);setRxForm({name:'',phone:'',notes:''});notify('تم إرسال الوصفة بنجاح، وسيتم التواصل معك بعد المراجعة.')}catch(e){notify(`تعذر إرسال الوصفة: ${e.message||e}`)}finally{setRxBusy(false)}};
 const submitMissing=async()=>{if(!missing.name.trim()||!missing.phone.trim())return notify('أدخل اسم الدواء والهاتف');const {error}=await supabase.rpc('submit_medicine_request',{p_name:missing.name.trim(),p_strength:missing.strength.trim()||null,p_phone:missing.phone.trim()});if(error)return notify(error.message);setMissingOpen(false);setMissing({name:'',strength:'',phone:''});notify('تم تسجيل طلب البحث عن الدواء، وسنتواصل معك.')};
 const doTrack=async()=>{if(!track.code.trim()||!track.phone.trim())return;setTrackBusy(true);setTrackResult(null);const {data,error}=await supabase.rpc('track_public_order',{p_code:track.code.trim().toUpperCase(),p_phone:track.phone.trim()});if(error)notify(error.message);else {const r=Array.isArray(data)?data[0]||null:data||null;setTrackResult(r);if(r){setLastOrder(prev=>{const next={...(prev||{}),...r,code:r.public_code||prev?.code,phone:prev?.phone||track.phone,items:Array.isArray(r.items)&&r.items.length?r.items:(prev?.items||[])};localStorage.setItem('pharma_last_order',JSON.stringify(next));return next})}}setTrackBusy(false)};
 const waMenu={order:`مرحباً، أريد طلب دواء من ${CFG.name}.`,rx:`مرحباً، أريد إرسال وصفة طبية إلى ${CFG.name}.`,question:`مرحباً، لدي سؤال صيدلاني.`,track:`مرحباً، أريد متابعة طلبي.`,call:''};
 useEffect(()=>{if(!lastOrder?.code||!lastOrder?.phone||!supabase)return;let alive=true;(async()=>{const {data}=await supabase.rpc('track_public_order',{p_code:lastOrder.code,p_phone:lastOrder.phone});const r=Array.isArray(data)?data[0]||null:data||null;if(alive&&r){setLastOrder(prev=>{const next={...(prev||{}),...r,code:r.public_code||prev?.code,items:Array.isArray(r.items)&&r.items.length?r.items:(prev?.items||[])};localStorage.setItem('pharma_last_order',JSON.stringify(next));return next})}})();return()=>{alive=false}},[]);
 const totalQty=cart.reduce((a,x)=>a+x.qty,0); const favProducts=products.filter(p=>favorites.includes(p.id));
 const statusText={new:'جديد',confirmed:'مقبول',preparing:'قيد التجهيز',ready:'جاهز',completed:'تم التسليم',cancelled:'ملغى'};
 return <div className="site publicStorefront" dir="rtl">
  <div className="publicContact"><div className="publicWidth">
   <a href={`https://wa.me/${CFG.whatsapp}`}><MessageCircle size={17}/>{uiText(" واتساب ")}<bdi>{CFG.phone}</bdi></a>
   <a href={`mailto:${CFG.email}`}><Mail size={17}/><bdi>{CFG.email}</bdi></a>
   <a href={CFG.maps} target="_blank" rel="noreferrer"><MapPin size={17}/>{CFG.address}</a>
  </div></div>
  <header className="publicHeader"><div className="publicWidth">
   <a href="#home" className="publicBrand"><BrandLogo/></a>
   <nav aria-label={uiText("أقسام الموقع")}><a href="#products">{uiText("المنتجات")}</a>{offers.length>0&&<a href="#offers">{uiText("العروض")}</a>}<a href="#rx">{uiText("الوصفات")}</a><a href="#contact">{uiText("التواصل")}</a></nav>
   <div className="publicHeaderActions">
    <button type="button" className="publicFavorite" aria-label={uiText("المفضلة")} onClick={()=>document.getElementById('favorites')?.scrollIntoView({behavior:'smooth'})}><Heart size={21}/></button>
    <button type="button" className="publicBasket" onClick={()=>setOpen(true)}><ShoppingCart size={19}/><span>{uiText("السلة")}</span><b aria-label={`${totalQty} قطعة`}>{totalQty}</b></button>
    <a className="publicAdminEntry" href="#admin"><ShieldCheck size={17}/><span>{uiText("دخول الإدارة")}</span><ChevronLeft size={17} aria-hidden="true"/></a>
   </div>
  </div></header>
  <section className="publicHero publicWidth" id="home">
   <div className="publicHeroCopy">
    <h1>{CFG.name}</h1>
    <p>{uiText("ابحث عن دوائك، أرسل وصفتك، أو تواصل مباشرة مع الصيدلية.")}</p>
    <div className="publicHeroActions"><a href="#products" className="publicPrimary"><Package size={20}/>{uiText(" تصفح المنتجات")}</a><button type="button" onClick={()=>setRxOpen(true)}><FileImage size={20}/>{uiText(" إرسال وصفة")}</button></div>
    <a href={CFG.maps} target="_blank" rel="noreferrer" className="publicHeroAddress"><MapPin size={18}/>{CFG.address}</a>
   </div>
   <div className="publicHeroVisual publicServiceDesk">
    <a href="#products"><Search size={23}/><span><b>{uiText("دليل المنتجات")}</b><small>{uiText("ابحث بالاسم أو المادة الفعالة")}</small></span><ChevronLeft size={18}/></a>
    <button type="button" onClick={()=>setTrackOpen(true)}><ClipboardList size={23}/><span><b>{uiText("تتبع الطلب")}</b><small>{uiText("راجع حالة طلبك برقم الطلب")}</small></span><ChevronLeft size={18}/></button>
    <button type="button" onClick={()=>setWaOpen(true)}><MessageCircle size={23}/><span><b>{uiText("تواصل مع الصيدلية")}</b><small>{uiText("واتساب أو اتصال مباشر")}</small></span><ChevronLeft size={18}/></button>
    <div className="publicHeroHours"><Clock size={20}/><span>{uiText("ساعات العمل")}</span><b>{CFG.hours}</b></div></div>
  </section>
  <main className="customerNew">
   {lastOrder&&<section className="lastOrderBar"><div className="lastOrderInfo"><div><b>{uiText("آخر طلب لك: ")}{lastOrder.code}</b><span>{uiText("الاسم: ")}{lastOrder.name||lastOrder.customer_name||'—'}{uiText(" • الهاتف: ")}{lastOrder.phone||lastOrder.customer_phone||'—'}</span><span>{uiText("العنوان: ")}{lastOrder.address||lastOrder.customer_address||'—'}</span><span>{uiText("الحالة: ")}<strong>{statusText[lastOrder.status]||lastOrder.status||'جديد'}</strong>{lastOrder.total!=null?` • الإجمالي: ${money(lastOrder.total)} ل.س`:''}{lastOrder.created_at?` • ${localDateTime(lastOrder.created_at)}`:''}</span></div><div className="lastOrderItems"><b>{uiText("محتويات الطلب:")}</b>{(lastOrder.items||[]).map((i,idx)=><span key={idx}>• {i.name||i.product_name||'دواء'} × {i.qty||i.quantity}</span>)}</div></div><div className="lastOrderActions"><button onClick={reorder}><RefreshCw/>{uiText(" إعادة الطلب")}</button><button className="ghostBtn" onClick={()=>{setTrack({code:lastOrder.code,phone:lastOrder.phone});setTrackOpen(true)}}>{uiText("متابعة الطلب")}</button></div></section>}
   {offers.length>0&&<section id="offers" className="offersCustomer"><div className="sectionTitle"><div><span>{uiText("عروض الصيدلية")}</span><h2>{uiText("عروض الأسبوع ")}<Sparkles/></h2></div></div><div className="offerGrid">{offers.map(o=><div className="offerCustomer" key={o.id}><span>{uiText("🔥 عرض خاص")}</span><b>{o.title}</b><p>{o.description||'استفد من العرض لفترة محدودة.'}</p></div>)}</div></section>}
   <section className="quickServices"><button type="button" onClick={()=>setQ('')}><span><Package/></span><b>{uiText("جميع الأقسام")}</b></button><button type="button" onClick={()=>setQ('')}><span><PillIcon/></span><b>{uiText("الأدوية")}</b></button><button type="button" onClick={()=>setQ('فيتامين')}><span>◉</span><b>{uiText("الفيتامينات")}</b></button><button type="button" onClick={()=>setWaOpen(true)}><span><MessageCircle/></span><b>{uiText("تواصل عبر واتساب")}</b></button><button type="button" onClick={()=>setMissingOpen(true)}><span>?</span><b>{uiText("لم تجد الدواء؟")}</b></button><button type="button" onClick={()=>setTrackOpen(true)}><span><ClipboardList/></span><b>{uiText("تتبع الطلب")}</b></button></section>
   <section className="contentLayout" id="products"><div className="productsArea"><header className="publicCatalogHeader">
    <div><h2>{uiText("دليل المنتجات")}</h2><p aria-live="polite">{shown.length}{uiText(" منتج ضمن النتائج")}</p></div>
    <label className="publicCatalogSearch"><Search size={19}/><input aria-label={uiText("ابحث في دليل المنتجات")} value={q} onChange={e=>setQ(e.target.value)} placeholder={uiText("اسم الدواء أو المادة الفعالة أو الباركود")}/>{q&&<button type="button" onClick={()=>setQ('')} aria-label={uiText("مسح البحث")}>×</button>}</label>
   </header><div className="grid newGrid">{shown.slice(0,catalogLimit).map(p=><article className="product newProduct" key={p.id}><button className={`heartBtn ${favorites.includes(p.id)?'liked':''}`} type="button" aria-label={`المفضلة: ${p.name}`} aria-pressed={favorites.includes(p.id)} onClick={()=>toggleFav(p.id)}><Heart fill={favorites.includes(p.id)?'currentColor':'none'}/></button><span className="publicProductType"><PillIcon/>{p.dosage_form||'دواء'}</span><h3>{p.name}</h3><p>{[p.strength,p.active_ingredient].filter(Boolean).join(' · ')||'منتج صيدلاني'}</p><small>{p.manufacturer||'—'}</small><div className="productBottom"><strong>{uiText("السعر عند الطلب")}</strong><button type="button" className="addOrderBtn green" onClick={()=>add(p)}><ShoppingCart/>{uiText(" إضافة للطلب")}</button></div></article>)}</div>{shown.length>catalogLimit&&<div className="publicCatalogMore"><button type="button" className="publicPrimary" onClick={()=>setCatalogLimit(n=>n+24)}>{uiText("عرض المزيد من المنتجات ")}<Plus size={17}/></button></div>}{!shown.length&&<div className="emptyProducts"><Package/><h3>{uiText("لم نجد المنتج المطلوب")}</h3><p>{uiText("جرّب اسم دواء أو مادة فعالة أخرى.")}</p><button className="primary" onClick={()=>setMissingOpen(true)}>{uiText("أرسل لنا اسم الدواء")}</button></div>}
   {favProducts.length>0&&<section className="favoritesSection" id="favorites"><div className="sectionTitle"><div><span>{uiText("محفوظة لك")}</span><h2>{uiText("منتجاتي المفضلة ")}<Heart/></h2></div></div><div className="favChips">{favProducts.map(p=><button key={p.id} onClick={()=>add(p)}><Heart fill="currentColor"/> {p.name}</button>)}</div></section>}</div>
    <aside className="servicesSide"><div className="serviceCard rxCard" id="rx"><div className="serviceIcon"><FileImage/></div><h3>{uiText("إرسال وصفة طبية")}</h3><p>{uiText("ارفع صورة أو PDF مباشرة إلى النظام، مع الاسم والهاتف والملاحظات.")}</p><button type="button" onClick={()=>setRxOpen(true)}>{uiText("إرسال الوصفة الآن ")}<Send/></button></div><div className="serviceCard"><div className="serviceIcon"><ClipboardList/></div><h3>{uiText("تتبع طلبك")}</h3><p>{uiText("أدخل رقم الطلب ورقم الهاتف لمعرفة حالته.")}</p><button onClick={()=>setTrackOpen(true)}>{uiText("متابعة الطلب ")}<ChevronLeft/></button></div><div className="serviceCard"><div className="serviceIcon"><MessageCircle/></div><h3>{uiText("تواصل عبر واتساب")}</h3><p>{uiText("اختر نوع الخدمة وسيتم فتح رسالة جاهزة.")}</p><button onClick={()=>setWaOpen(true)}>{uiText("فتح القائمة ")}<MessageCircle/></button></div><div className="serviceCard locationCard"><div className="serviceIcon"><MapPin/></div><h3>{uiText("موقعنا")}</h3><p>{CFG.address}</p><a href={CFG.maps} target="_blank" rel="noreferrer">{uiText("فتح الخريطة ")}<ChevronLeft/></a></div></aside>
   </section>
   <section className="promoRow"><div className="promo"><Truck/><div><b>{uiText("خدمة التوصيل")}</b><p>{uiText("نوصل طلبك إلى جميع مناطق الحاضر وما حولها")}</p></div><span>{uiText("قريباً")}</span></div><div className="promo doctor"><Users/><div><b>{uiText("استشارات صيدلانية")}</b><p>{uiText("استفسر عن دواء أو تداخل دوائي من فريقنا الصيدلاني")}</p></div><button onClick={()=>setWaOpen(true)}>{uiText("تواصل معنا")}</button></div><div className="promo trust"><ShieldCheck/><div><b>{uiText("لأن صحتك تهمنا")}</b><p>{uiText("نقدم لك أفضل الخدمات بأعلى معايير الجودة")}</p></div><Heart/></div></section>
  </main>
  {cartNotice&&<div className="cartNotice" role="status"><ShoppingCart/><span>{cartNotice}</span><button type="button" onClick={()=>setOpen(true)}>{uiText("عرض السلة")}</button></div>}
  <footer className="siteFooter" id="contact"><div><BrandLogo compact/></div><div className="footerContact"><a href={`tel:${CFG.phone}`}><Phone/> {CFG.phone}</a><a href={`mailto:${CFG.email}`}><Mail/> {CFG.email}</a><a href={CFG.maps} target="_blank" rel="noreferrer"><MapPin/> {CFG.address}</a></div><div className="footerHours"><Clock/> <span>{CFG.hours}</span></div><small>{uiText("© 2026 صيدلية عبدالهادي")}</small></footer>
  {open&&<div className="cartOverlay" dir="rtl" onMouseDown={e=>{if(e.target===e.currentTarget)setOpen(false)}}><aside className="cartDrawer" role="dialog" aria-modal="true" aria-label={uiText("سلة الطلب")}><div className="cartDrawerHead"><div><b>{uiText("سلة الطلب")}</b><small>{totalQty}{uiText(" قطعة")}</small></div><button type="button" className="cartClose" onClick={()=>setOpen(false)}>×</button></div><div className="cartItems">{cart.map(x=><div className="cartItem" key={x.id}><div className="cartInfo"><b>{x.name}</b><small>{[x.strength,x.active_ingredient].filter(Boolean).join(' · ')}</small></div><div className="qtyControl"><button type="button" onClick={()=>dec(x.id)}><Minus/></button><input type="number" min="1" value={x.qty} onChange={e=>setCart(c=>{const n=c.map(i=>i.id===x.id?{...i,qty:Math.max(1,Number(e.target.value)||1)}:i);writeCart(n);return n})}/><button type="button" onClick={()=>inc(x.id)}><Plus/></button></div><button type="button" className="removeCart" onClick={()=>remove(x.id)}><Trash2/></button></div>)}</div>{cart.length>0?<><div className="orderForm"><h3>{uiText("بيانات الطلب")}</h3><div className="formGrid"><label>{uiText("الاسم")}<input value={orderForm.name} onChange={e=>setOrderForm({...orderForm,name:e.target.value})}/></label><label>{uiText("الهاتف")}<input value={orderForm.phone} onChange={e=>setOrderForm({...orderForm,phone:e.target.value})}/></label><label>{uiText("العنوان")}<input value={orderForm.address} onChange={e=>setOrderForm({...orderForm,address:e.target.value})}/></label><label>{uiText("ملاحظات")}<textarea value={orderForm.notes} onChange={e=>setOrderForm({...orderForm,notes:e.target.value})}/></label></div><button type="button" className="primary full green" onClick={submitOrder}><Send/>{uiText(" إرسال الطلب")}</button><button type="button" className="clearCartBtn" onClick={clear}>{uiText("تفريغ السلة")}</button></div></>:<div className="emptyCart"><ShoppingCart/><p>{uiText("السلة فارغة")}</p><small>{uiText("أضف دواء من المنتجات ليظهر هنا.")}</small></div>}</aside></div>}
  {rxOpen&&<Modal onClose={()=>setRxOpen(false)} title={uiText("إرسال وصفة طبية")}><div className="rxUploadForm"><div className="rxBigIcon"><FileImage/></div><p>{uiText("الصورة أو PDF يذهب مباشرة إلى النظام الخاص بالصيدلية، ولن يكون الملف عاماً.")}</p><div className="formGrid"><label>{uiText("الاسم")}<input value={rxForm.name} onChange={e=>setRxForm({...rxForm,name:e.target.value})}/></label><label>{uiText("الهاتف")}<input value={rxForm.phone} onChange={e=>setRxForm({...rxForm,phone:e.target.value})}/></label><label>{uiText("ملاحظات")}<textarea value={rxForm.notes} onChange={e=>setRxForm({...rxForm,notes:e.target.value})}/></label><label>{uiText("الوصفة")}<input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={e=>setRxFile(e.target.files?.[0]||null)}/></label></div><button className="primary full green" onClick={submitRx} disabled={rxBusy}>{rxBusy?uiText("جارٍ الإرسال…"):uiText("إرسال الوصفة")}</button></div></Modal>}
  {missingOpen&&<Modal onClose={()=>setMissingOpen(false)} title={uiText("لم تجد الدواء؟")}><p>{uiText("أرسل لنا اسم الدواء وسنبحث عنه لك.")}</p><div className="formGrid"><label>{uiText("اسم الدواء")}<input value={missing.name} onChange={e=>setMissing({...missing,name:e.target.value})}/></label><label>{uiText("التركيز")}<input value={missing.strength} onChange={e=>setMissing({...missing,strength:e.target.value})}/></label><label>{uiText("الهاتف")}<input value={missing.phone} onChange={e=>setMissing({...missing,phone:e.target.value})}/></label></div><button className="primary full green" onClick={submitMissing}>{uiText("إرسال الطلب")}</button></Modal>}
  {trackOpen&&<Modal onClose={()=>setTrackOpen(false)} title={uiText("متابعة الطلب")}><div className="formGrid"><label>{uiText("رقم الطلب")}<input value={track.code} onChange={e=>setTrack({...track,code:e.target.value})} placeholder="ORD-1025"/></label><label>{uiText("رقم الهاتف")}<input value={track.phone} onChange={e=>setTrack({...track,phone:e.target.value})}/></label></div><button className="primary full green" onClick={doTrack} disabled={trackBusy}>{trackBusy?uiText("جارٍ التحديث…"):uiText("تحديث حالة الطلب")}</button>{trackResult&&<div className="trackResult"><b>{trackResult.public_code}</b><strong>{statusText[trackResult.status]||trackResult.status}</strong><small>{trackResult.customer_name||lastOrder?.name||'—'} • {trackResult.customer_phone||trackResult.phone||lastOrder?.phone||'—'}</small><small>{localDateTime(trackResult.updated_at||trackResult.created_at)}</small><div className="trackItems">{(trackResult.items||lastOrder?.items||[]).map((i,idx)=><div className="line" key={idx}><span>{i.product_name||i.name||'دواء'} × {i.quantity||i.qty}</span></div>)}</div></div>}{!trackResult&&track.code&&<div className="notice">{uiText("لم نجد طلباً مطابقاً للرقم والهاتف.")}</div>}</Modal>}
  {waOpen&&<Modal onClose={()=>setWaOpen(false)} title={uiText("تواصل عبر واتساب")}><div className="waGrid">{[['order','💊','طلب دواء'],['rx','📸','إرسال وصفة'],['question','❓','سؤال صيدلي'],['track','📦','متابعة طلب'],['call','📞','اتصال بالصيدلية']].map(([k,ic,label])=><button key={k} onClick={()=>{if(k==='call'){window.location.href=`tel:${CFG.phone}`;return}window.open(`https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(waMenu[k])}`,'_blank','noopener,noreferrer');setWaOpen(false)}}><span>{ic}</span><b>{label}</b></button>)}</div></Modal>}
 </div>
}
function Modal({onClose,title,children,className=""}){return <div className={`modal ${className}`.trim()} onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}><div className="modalBox wide"><button className="x" onClick={onClose}>×</button><h2>{title}</h2>{children}</div></div>}
function PortalModal({onClose,title,children,className=''}){
 const ref=useRef(null);
 useEffect(()=>{
  const node=ref.current;
  if(!node)return;
  if(!node.open){try{node.showModal()}catch{node.setAttribute('open','')}}
  const cancel=e=>{e.preventDefault();onClose?.()};
  node.addEventListener('cancel',cancel);
  return()=>node.removeEventListener('cancel',cancel);
 },[onClose]);
 useEffect(()=>{document.body.classList.add('native-modal-open');return()=>document.body.classList.remove('native-modal-open')},[]);
 if(typeof document==='undefined')return null;
 const close=()=>onClose?.();
 return createPortal(
  <dialog ref={ref} className={`nativeTopDialog ${className}`.trim()} onMouseDown={e=>{if(e.target===e.currentTarget)close()}} aria-modal="true">
   <div className="modalBox wide">
    <button type="button" className="x" onClick={close}>×</button>
    <h2>{title}</h2>
    {children}
   </div>
  </dialog>,
  document.body
 );
}
function PurchaseExpiryPickerPortal({year,years,months,currentMonth,onYearChange,onSelect,onClose}){
 const ref=useRef(null);
 useEffect(()=>{
  const node=ref.current;
  if(!node)return;
  if(!node.open){try{node.showModal()}catch{node.setAttribute('open','')}}
  const cancel=e=>{e.preventDefault();onClose?.()};
  node.addEventListener('cancel',cancel);
  return()=>node.removeEventListener('cancel',cancel);
 },[onClose]);
 if(typeof document==='undefined')return null;
 return createPortal(
  <dialog ref={ref} className="purchaseExpiryDialog" aria-modal="true" onMouseDown={e=>{if(e.target===e.currentTarget)onClose?.()}}>
   <div className="purchaseExpiryDialogBox" dir="rtl">
    <div className="expiryPickerHead"><div><b>{uiText("صلاحية الدواء")}</b><small>{uiText("اختر السنة ثم الشهر")}</small></div><button type="button" aria-label={uiText("إغلاق")} onClick={onClose}>×</button></div>
    <label className="expiryYearField">{uiText("السنة")}<select value={year} onChange={e=>onYearChange(Number(e.target.value))}>{years.map(y=><option key={y} value={y}>{y}</option>)}</select></label>
    <div className="expiryMonthsGrid">{months.map((name,mi)=>{const month=mi+1;const selected=currentMonth===month;return <button type="button" key={name} className={selected?'selected':''} onClick={()=>onSelect(month)}><span>{name}</span><small>{String(month).padStart(2,'0')}</small></button>})}</div>
   </div>
  </dialog>,
  document.body
 );
}
function RefreshButton({refresh,disabled=false,className='secondaryAction refreshBtn',label='تحديث'}){
 const [runRefresh,busy]=useSingleSubmission(async()=>{await refresh()});
 return <button type="button" className={className} onClick={runRefresh} title={label}
  aria-label={busy?uiText("جارٍ التحديث…"):label} aria-busy={busy} disabled={disabled||busy}>
  <RefreshCw size={16} className={busy?'spin':''}/>
 </button>;
}

function PageHead({title,sub,refresh,actions}){
 return <div className="pageHead">
  <div><h1>{title}</h1>{sub&&<p>{sub}</p>}</div>
  <div style={{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap'}}>
   {actions}
   {refresh&&<RefreshButton refresh={refresh}/>}
  </div>
 </div>
}
function PillIcon(){return <span className="pillIcon" aria-hidden="true"><i></i></span>}
function SystemClock(){const [now,setNow]=useState(new Date());useEffect(()=>{const id=setInterval(()=>setNow(new Date()),1000);return()=>clearInterval(id)},[]);return <div className="systemClock">{uiText("🕒 توقيت الجهاز:")}{localDateTime(now)}</div>}
function StaffBranches(){
 const [rows,setRows]=useState(null),[error,setError]=useState('');
 useEffect(()=>{let live=true;supabase.from('pharmacy_branches').select('name,location,status').order('name').then(r=>{if(live){if(r.error)setError(r.error.message);else setRows(r.data);}});return()=>{live=false;};},[]);
 return <section className="panel"><h3>{uiText('دليل الفروع')}</h3>{error?uiText(error):!rows?uiText('جارٍ التحميل…'):!rows.length?uiText('لا توجد فروع مسجّلة.'):rows.map((r,i)=><p key={i}>{r.name} · {r.location} · {uiText(r.status)}</p>)}</section>;
}
function Admin({onLogout,staff}){
 // The admin shell owns the sidebar and every top-level tab. Subscribe here so
 // language changes in nested settings also re-render this entire navigation tree.
 useSystemLanguage();
 const ids={products:'pharmacyProducts',financial:'profitCenterPreview',daily:'dailyActivity'};
 const allowed=staff?staff.sections.filter(id=>!['corrections','operations','financialValuation'].includes(id)).map(id=>ids[id]||id):null;
 const [chosen,setTab]=useState('dashboard'),[mobile,setMobile]=useState(false),[focus,setFocus]=useState(null),[quickSearch,setQuickSearch]=useState('');
 const [darkMode,setDarkMode]=useState(()=>{try{return localStorage.getItem('abdulhadi-theme')==='dark'}catch{return false}});
 const [sideCollapsed,setSideCollapsed]=useState(()=>{try{return localStorage.getItem('abdulhadi-sidebar')==='collapsed'}catch{return false}});
 useEffect(()=>{try{localStorage.setItem('abdulhadi-theme',darkMode?'dark':'light')}catch{}document.body.classList.toggle('abdulhadiNight',darkMode);return()=>document.body.classList.remove('abdulhadiNight')},[darkMode]);
 useEffect(()=>{try{localStorage.setItem('abdulhadi-sidebar',sideCollapsed?'collapsed':'expanded')}catch{}},[sideCollapsed]);
 const tab=allowed&&!allowed.includes(chosen)?allowed[0]:chosen;
 const go=(next,target=null)=>{if(allowed&&!allowed.includes(next))return;setFocus(target);setTab(next);setMobile(false);setQuickSearch('')};
 const navGroups=[
  {title:'اليوم',items:[['dashboard','لوحة التحكم',Home],['pos','نقطة البيع',ShoppingCart]]},
  {title:'المخزون والشراء',items:[['pharmacyProducts','منتجات الصيدلية',Package],['siteProducts','منتجات الموقع',ExternalLink],['inventory','المخزون',BarChart3],['smart','المخزون الذكي',Sparkles],['purchases','المشتريات',Receipt],['suppliers','الموردون',Truck],['supplierDebts','ديون الموردين',WalletCards]]},
  {title:'العملاء والخدمات',items:[['orders','الطلبات',ClipboardList],['prescriptions','الوصفات',Upload],['requests','طلبات الأدوية',SearchCheck],['customers','العملاء',Users],['debtors','المتدينين',Users],['offers','العروض',Tag]]},
  {title:'المال والتقارير',items:[['cashbox','الصندوق',Receipt],['returns','المرتجعات',Receipt],['reports','التقارير',TrendingUp],['profitCenterPreview','مركز الأرباح الذكي',BarChart3],['financialValuation','المركز المالي وتقييم الصيدلية',WalletCards],['dailyActivity','مركز الحركة اليومية',Activity]]},
  {title:'الحماية',items:[['managerAdministration','مركز إدارة النظام',ShieldCheck],['security','الأمان والتدقيق',ShieldCheck]]}
 ];
 if(staff)navGroups.push({title:'إدارة الحساب',items:[['branches','دليل الفروع',Home],['admin','إعدادات حساب العمل',Users]]});
 if(staff&&allowed.includes('diagnostics'))navGroups.push({title:'الدعم الفني',items:[['diagnostics','التشخيص التقني',Activity]]});
 for(const group of navGroups){if(allowed)group.items=group.items.filter(([id])=>allowed.includes(id));group.title=uiText(group.title);group.items=group.items.map(([id,title,Icon])=>[id,uiText(title),Icon]);}
 const nav=navGroups.flatMap(g=>g.items);
 const runQuickSearch=()=>{const q=quickSearch.trim().toLowerCase();if(!q)return;const hit=nav.find(x=>String(x[1]).toLowerCase().includes(q)||String(x[0]).toLowerCase().includes(q));if(hit)go(hit[0])};
 useEffect(()=>{const onKey=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();document.querySelector('.globalSearch input')?.focus()}};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[]);
 return <LocalizedTree><div className={`adminShell ${darkMode?'adminDark':''} ${sideCollapsed?'adminSideCollapsed':''}`} dir={getSystemDirection()}>
  <div className="pharmacyGlobalPrintHeader" aria-hidden="true"><div className="pharmacyGlobalPrintIdentity"><h1>{uiText("صيدلية عبدالهادي")}</h1><p>{uiText("تاريخ ووقت الطباعة: ")}{localDateTime(new Date())}</p><h2>{nav.find(x=>x[0]===tab)?.[1]||'تقرير الصيدلية'}</h2></div><img src="/logo.png" alt={uiText("شعار الصيدلية")}/></div>
  <aside className={mobile?'open':''}>
   <div className="sideBrand"><img className="sideLogo" src="/logo.png" alt={uiText("شعار صيدلية عبدالهادي")}/><div><b>{uiText("صيدلية عبدالهادي")}</b><span>{uiText("نظام إدارة الصيدلية • V6.3.6")}</span></div></div>
   <button type="button" className="sideCollapseControl" onClick={()=>setSideCollapsed(x=>!x)} title={sideCollapsed?uiText("توسيع قائمة الأقسام"):uiText("طي قائمة الأقسام")} aria-label={sideCollapsed?uiText("توسيع قائمة الأقسام"):uiText("طي قائمة الأقسام")}><Menu size={17}/><span>{sideCollapsed?uiText("توسيع القائمة"):uiText("طي القائمة")}</span></button>
   <div className="sideMiniProfile"><span className="onlineDot"></span><div><b>{staff?.name||uiText("الإدارة")}</b><small>{uiText("النظام يعمل بشكل طبيعي")}</small></div></div>
   {navGroups.filter(g=>g.items.length).map(group=><div className="navGroup" key={group.title}><div className="sideCaption">{group.title}</div>{group.items.map(([id,label,I])=><button className={tab===id?'active':''} onClick={()=>go(id)} key={id}><I/><span>{label}</span>{tab===id&&<i className="navActiveDot"/>}</button>)}</div>)}
   <div className="sideFooter"><div className="sideStatus"><i></i><span>{uiText("متصل بـ Supabase")}</span></div><button className="logout" onClick={onLogout}><LogOut/>{uiText("تسجيل الخروج")}</button></div>
  </aside>
  <main className="adminMain">
   <div className="adminTopbar"><div className="topbarTitle"><div className="topbarEyebrow">{uiText("إدارة صيدلية عبدالهادي")}</div><strong>{nav.find(x=>x[0]===tab)?.[1]}</strong></div><div className="globalSearch"><Search size={17}/><input value={quickSearch} onChange={e=>setQuickSearch(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')runQuickSearch()}} placeholder={uiText("ابحث في أقسام النظام…")} aria-label={uiText("بحث سريع داخل النظام")}/><kbd>Ctrl K</kbd></div><div className="topbarActions"><button type="button" className="topbarAction themeToggle" onClick={()=>setDarkMode(x=>!x)} title={darkMode?uiText("تفعيل الوضع النهاري"):uiText("تفعيل الوضع الليلي")} aria-label={darkMode?uiText("تفعيل الوضع النهاري"):uiText("تفعيل الوضع الليلي")}><span aria-hidden="true">{darkMode?'☀':'☾'}</span><span>{darkMode?uiText("نهاري"):uiText("ليلي")}</span></button><button type="button" className="topbarAction sidebarToggle" onClick={()=>setSideCollapsed(x=>!x)} title={sideCollapsed?uiText("توسيع القائمة"):uiText("طي القائمة")} aria-label={sideCollapsed?uiText("توسيع القائمة"):uiText("طي القائمة")}><Menu size={17}/></button><button type="button" className="topbarAction" onClick={()=>go('pos')} title={uiText("بيع جديد")}><ShoppingCart size={17}/><span>{uiText("بيع جديد")}</span></button><button type="button" className="topbarAction accent" onClick={()=>go('purchases')} title={uiText("فاتورة شراء جديدة")}><Plus size={17}/><span>{uiText("شراء جديد")}</span></button><div className="topbarClock"><Clock size={15}/><SystemClock/></div></div></div>
   <div className="mobileBar"><button type="button" className="mobileThemeToggle" onClick={()=>setDarkMode(x=>!x)} aria-label={darkMode?uiText("الوضع النهاري"):uiText("الوضع الليلي")}>{darkMode?'☀':'☾'}</button><button onClick={()=>setMobile(!mobile)} aria-label={uiText("فتح القائمة")}><Menu/></button><div><small>{uiText("صيدلية عبدالهادي")}</small><b>{nav.find(x=>x[0]===tab)?.[1]}</b></div></div>
   <React.Fragment key={tab}>
   {staff&&tab==='branches'&&<StaffBranches/>}
   {staff&&tab==='admin'&&<section className="panel"><h3>{uiText('إعدادات حساب العمل')}</h3><p>{staff.name}</p><h4>{uiText('الأقسام المسموحة')}</h4>{nav.map(([id,label])=><p key={id}>{label}</p>)}</section>}
   {staff&&!tab&&<p>{uiText('لم يمنح المدير صلاحيات أقسام لهذا الحساب.')}</p>}
   {staff&&tab==='diagnostics'&&<section className="panel"><h3>{uiText('التشخيص التقني')}</h3><p>{uiText('اتصال الحساب بالخادم نشط.')}</p></section>}
   {tab==='financialValuation'&&<PharmacyValuation supabase={supabase}/>}
    {tab==='managerAdministration' &&<ManagerAdministration openSection={go} openProduct={row=>go('pharmacyProducts',{catalogId:row.id})} client={supabase} darkMode={darkMode} setDarkMode={setDarkMode} openAudit={()=>go('security')}/>}
   {tab==='dashboard'&&<Dashboard go={go}/>} {tab==='pos'&&<POS/>}{tab==='pharmacyProducts'&&<ProductManager mode="pharmacy" catalogId={focus?.catalogId}/>}{tab==='siteProducts'&&<ProductManager mode="site"/>}{tab==='inventory'&&<Inventory focus={focus}/>}{tab==='smart'&&<SmartInventory/>}{tab==='orders'&&<Orders/>}{tab==='prescriptions'&&<Prescriptions/>}{tab==='requests'&&<Requests/>}{tab==='offers'&&<Offers/>}{tab==='dailyActivity'&&<DailyActivityCenter supabase={supabase} RefreshButton={RefreshButton}/>} {tab==='reports'&&<Reports/>}{tab==='profitCenterPreview'&&<ProfitCenterPreview/>}{tab==='cashbox'&&<Cashbox/>}{tab==='debtors'&&<Debtors/>}{tab==='purchases'&&<Purchases focus={focus} go={go}/>} {tab==='supplierDebts'&&<SupplierDebts go={go}/>}{tab==='suppliers'&&<Suppliers/>}{tab==='customers'&&<Customers/>}{tab==='returns'&&<Returns/>}{tab==='security'&&<Security/>}
   </React.Fragment>
  </main>
 </div></LocalizedTree>;
}
function Card({title,value,icon:I,meta,alert}){return <div className={`kpi ${alert?'alertKpi':''}`}><div><span>{title}</span><strong>{value}</strong>{meta&&<small>{meta}</small>}</div><I/></div>}
function DashboardDayDetails({day,dayErr,onClose}){
 const [section,setSection]=useState('sales');
 const cashboxTypeLabel={sale_cash:'بيع نقدي',debtor_payment:'تحصيل دين',expense:'مصروف',income:'دخل',purchase_payment:'دفع شراء',withdrawal:'سحب',deposit:'إيداع',adjustment:'تسوية',customer_return_refund:'استرداد مرتجع'};
 const sections=[['sales','المبيعات',day.sales||[]],['purchases','المشتريات',day.purchases||[]],['cashbox','الصندوق',day.cashbox||[]],['returns','المرتجعات',day.returns||[]],['debtor_payments','تحصيل الديون',day.debtor_payments||[]],['supplier_payments','دفعات الموردين',day.supplier_payments||[]],['orders','الطلبات',day.orders||[]],['prescriptions','الوصفات',day.prescriptions||[]]];
 const active=sections.find(x=>x[0]===section)||sections[0];
 return createPortal(<div className="dashboardDayOverlay dashboardDayCentered" role="dialog" aria-modal="true" aria-label={`${uiText('تفاصيل يوم')} ${day.dayKey}`}>
  <button className="dashboardDayBackdrop" aria-label={uiText("إغلاق تفاصيل اليوم")} onClick={onClose}/>
  <aside className="dashboardDayPanel">
   <header className="dashboardDayPanelHead"><div><span>{uiText("تفاصيل اليوم")}</span><h2>{day.dayKey}</h2><small>{uiText("البيانات مرتبطة مباشرة بالمبيعات والمحاسبة والصندوق والمشتريات والمرتجعات")}</small></div><button className="dashboardDayClose" onClick={onClose}>×</button></header>
   <div className="dashboardDaySummary">
    <div><span>{uiText("المبيعات")}</span><b>{money(day.summary?.sales||0)}{uiText(" ل.س")}</b></div><div><span>{uiText("صافي المبيعات")}</span><b>{money((day.summary?.net_sales ?? day.summary?.sales ?? 0))}{uiText(" ل.س")}</b></div><div><span>{uiText("الربح")}</span><b>{money(day.summary?.profit||0)}{uiText(" ل.س")}</b></div><div><span>{uiText("عدد الفواتير")}</span><b>{day.summary?.invoice_count||0}</b></div>
    <div><span>{uiText("المشتريات")}</span><b>{money(day.summary?.purchases||0)}{uiText(" ل.س")}</b></div><div><span>{uiText("مرتجعات العملاء")}</span><b>{money(day.summary?.customer_returns||0)}{uiText(" ل.س")}</b></div><div><span>{uiText("داخل الصندوق")}</span><b>{money(day.summary?.cash_in||0)}{uiText(" ل.س")}</b></div><div><span>{uiText("خارج الصندوق")}</span><b>{money(day.summary?.cash_out||0)}{uiText(" ل.س")}</b></div>
   </div>
   {dayErr&&<div className="error dashboardDayError">{uiText(dayErr)}</div>}
   <nav className="dashboardDayTabs">{sections.map(([id,label,rows])=><button key={id} className={section===id?'active':''} onClick={()=>setSection(id)}>{uiText(label)}<em>{rows.length}</em></button>)}</nav>
   <div className="dashboardDayContent">
    {section==='sales'&&<section className="dashboardDayList">{active[2].length?active[2].map(s=><article className="dashboardSaleDetail" key={s.id}><div className="dashboardSaleHead"><div><b>{new Date(s.created_at).toLocaleTimeString('ar-SY-u-nu-latn',{hour:'2-digit',minute:'2-digit',second:'2-digit'})}</b><small>{s.payment_method==='credit'?uiText('دين')+(s.debtor_name?' — '+s.debtor_name:''):uiText("نقدي")} • {s.invoice_number||String(s.id).slice(0,8)}</small></div><strong>{money(s.total)}{uiText(" ل.س")}</strong></div><div className="dashboardSaleMeta"><span>{uiText("المدفوع: ")}{money(s.paid_amount||0)}{uiText(" ل.س")}</span><span>{uiText("المتبقي: ")}{money(s.due_amount||0)}{uiText(" ل.س")}</span></div><div className="dashboardSaleItems">{(s.items||[]).map((it,i)=><div key={i}><span><b>{it.product_name}</b>{it.barcode?' • '+it.barcode:''}</span><span>{money(it.quantity)} × {money(it.unit_price)} = {money(it.line_total)}{uiText(" ل.س")}</span></div>)}</div></article>):<div className="emptyCart">{uiText("لا توجد مبيعات في هذا اليوم.")}</div>}</section>}
    {section==='purchases'&&<DayRows rows={active[2]} empty={uiText("لا توجد مشتريات في هذا اليوم.")} render={x=><><div><b>{x.invoice_number||String(x.id).slice(0,8)}</b><small>{x.supplier_name||uiText('بدون مورد')} • {x.item_count||0}{uiText(" صنف")}</small></div><strong>{money(x.total)}{uiText(" ل.س")}</strong><span>{x.payment_status==='paid'?uiText("مدفوعة"):x.payment_status==='partial'?uiText("جزئية"):uiText("آجلة")}</span></>}/>}
    {section==='cashbox'&&<DayRows rows={active[2]} empty={uiText("لا توجد حركات صندوق في هذا اليوم.")} render={x=><><div><b>{uiText(cashboxTypeLabel[x.type]||x.type)}</b><small>{x.description||'—'}</small></div><strong className={Number(x.amount)<0?'dangerText':''}>{money(x.amount)}{uiText(" ل.س")}</strong><span>{localDateTime(x.created_at)}</span></>}/>}
    {section==='returns'&&<DayRows rows={active[2]} empty={uiText("لا توجد مرتجعات في هذا اليوم.")} render={x=><><div><b>{x.type==='customer'?uiText("مرتجع من الزبون"):uiText("مرتجع إلى المورد")}</b><small>{x.product_name||'—'}{uiText(" • الكمية ")}{money(x.quantity)} • {x.reason||'—'}</small></div><strong>{money(x.amount)}{uiText(" ل.س")}</strong><span>{localDateTime(x.created_at)}</span></>}/>}
    {section==='debtor_payments'&&<DayRows rows={active[2]} empty={uiText("لا توجد تحصيلات ديون في هذا اليوم.")} render={x=><><div><b>{x.debtor_name||'—'}</b><small>{x.payment_method==='cash'?uiText("نقداً"):uiText("طريقة أخرى")} • {x.notes||uiText('بدون ملاحظات')}</small></div><strong>{money(x.amount)}{uiText(" ل.س")}</strong><span>{localDateTime(x.created_at)}</span></>}/>}
    {section==='supplier_payments'&&<DayRows rows={active[2]} empty={uiText("لا توجد دفعات موردين في هذا اليوم.")} render={x=><><div><b>{x.supplier_name||'—'}</b><small>{x.payment_method==='cash'?uiText("نقداً"):uiText("طريقة أخرى")} • {x.notes||uiText('بدون ملاحظات')}</small></div><strong>{money(x.tender_amount??x.original_amount??x.amount)} {(x.tender_currency||x.currency)==='USD'?'$':uiText("ل.س")}</strong><span>{localDateTime(x.created_at)}</span></>}/>}
    {section==='orders'&&<DayRows rows={active[2]} empty={uiText("لا توجد طلبات في هذا اليوم.")} render={x=><><div><b>{uiText("طلب ")}{x.public_code||String(x.id).slice(0,8)}</b><small>{x.customer_name||uiText('بدون اسم')} • {x.customer_phone||'—'} • {uiText(x.status||'جديد')}</small></div><strong>{money(x.total||0)}{uiText(" ل.س")}</strong><span>{localDateTime(x.created_at)}</span></>}/>}
    {section==='prescriptions'&&<DayRows rows={active[2]} empty={uiText("لا توجد وصفات في هذا اليوم.")} render={x=><><div><b>{uiText("وصفة طبية")}</b><small>{x.customer_name||uiText('بدون اسم')} • {x.customer_phone||'—'} • {uiText(x.status||'جديدة')} • {x.file_name||uiText('ملف')}</small></div><strong>—</strong><span>{localDateTime(x.created_at)}</span></>}/>}
   </div>
  </aside>
 </div>,document.body)
}
function DayRows({rows,empty,render}){return <section className="dashboardDayList">{rows.length?rows.map(x=><div className="dashboardActivityRow" key={x.id}>{render(x)}</div>):<div className="emptyCart">{empty}</div>}</section>}

function Dashboard({go}){
 const [d,load]=useDashboardData();
 const [visitorName,setVisitorName]=useState('نصر');
 const [clockNow,setClockNow]=useState(()=>new Date());
 useEffect(()=>{let active=true;supabase.auth.getUser().then(({data})=>{if(!active)return;const user=data?.user;const raw=user?.user_metadata?.full_name||user?.user_metadata?.name||user?.user_metadata?.display_name||'';if(String(raw).trim())setVisitorName(String(raw).trim().split(/\s+/)[0]);}).catch(()=>{});const timer=setInterval(()=>setClockNow(new Date()),60000);return()=>{active=false;clearInterval(timer)}},[]);

 const [day,setDay]=useState(null),[dayBusy,setDayBusy]=useState(false),[dayErr,setDayErr]=useState('');
 const max=Math.max(1,...d.chart.map(x=>Number(x.value)||0));
 const openDay=async(dayKey)=>{setDayBusy(true);setDayErr('');try{const [y,m,dd]=String(dayKey).split('-').map(Number);const start=new Date(y,m-1,dd,0,0,0,0),end=new Date(y,m-1,dd+1,0,0,0,0);const {data,error}=await supabase.rpc('admin_dashboard_day_details',{p_start:start.toISOString(),p_end:end.toISOString()});if(error)throw error;setDay({...data,dayKey})}catch(e){setDay(null);setDayErr(e?.message||'تعذر تحميل تفاصيل اليوم')}finally{setDayBusy(false)}};
 const points=d.chart.map(x=>{const val=Number(x.value)||0;return {...x,val,height:Math.max(4,(val/max)*100)}});
 const today=clockNow;
 const hour=today.getHours();
 const greeting=hour>=5&&hour<12?'صباح الخير':hour>=12&&hour<17?'نهارك سعيد':hour>=17&&hour<22?'مساء الخير':'مساء الهدوء';
 const dailyLine=hour>=5&&hour<12?'يوم جديد وفرص جديدة لتقديم خدمة أفضل.':hour>=12&&hour<17?'منتصف اليوم وقت ممتاز لمراجعة الأولويات.':hour>=17&&hour<22?'تابع حركة اليوم وراجع ما يحتاج انتباهك.':'راجع أهم المؤشرات قبل نهاية يومك.';
 const smartPriority=Number(d.expired)>0?{title:'ابدأ بمراجعة المنتجات منتهية الصلاحية',detail:d.expired+' صنف يحتاج مراجعة',tab:'inventory',icon:AlertTriangle}:Number(d.low)>0?{title:'هناك منتجات منخفضة الرصيد',detail:d.low+' صنف يحتاج مراجعة التوريد',tab:'inventory',icon:Package}:Number(d.expiring)>0?{title:'راجع الدفعات القريبة من انتهاء الصلاحية',detail:d.expiring+' دفعة أو صنف حسب مؤشر النظام',tab:'inventory',icon:CalendarClock}:{title:'ابدأ يومك من نقطة البيع',detail:'لا توجد أولويات حرجة في المؤشرات المتاحة',tab:'pos',icon:ShoppingCart};

 const attention=[{key:'low',title:'أصناف منخفضة الرصيد',count:d.low,detail:'افتح المخزون لمراجعة الكميات',tab:'inventory',icon:Package},{key:'expiring',title:'دفعات قريبة الصلاحية',count:d.expiring,detail:'راجع الدفعات خلال 30 يوماً',tab:'inventory',icon:CalendarClock},{key:'expired',title:'أصناف منتهية الصلاحية',count:d.expired,detail:'تحتاج مراجعة المخزون',tab:'inventory',icon:AlertTriangle},{key:'orders',title:'طلبات تحتاج متابعة',count:d.orders,detail:'انتقل إلى الطلبات',tab:'orders',icon:ClipboardList}].filter(x=>Number(x.count)>0);
 const [dashView,setDashView]=useState('overview'),[dashSearch,setDashSearch]=useState(''),[hideZero,setHideZero]=useState(false);
 const shortcuts=[['pos','بيع جديد',ShoppingCart],['purchases','شراء جديد',Receipt],['inventory','المخزون',Package],['profitCenterPreview','الأرباح',TrendingUp],['smart','الجرد الذكي',Sparkles],['reports','التقارير',BarChart3]];
 const kpis=[{label:'مبيعات اليوم',value:money(d.sales),unit:'ل.س',icon:ShoppingCart,tab:'reports',hint:'إجمالي المبيعات'},{label:'الربح المحسوب',value:money(d.profit),unit:'ل.س',icon:TrendingUp,tab:'profitCenterPreview',hint:'قبل المصاريف غير المسجلة'},{label:'صافي المبيعات',value:money(d.netSales),unit:'ل.س',icon:Activity,tab:'reports',hint:'حسب التقرير الحالي'},{label:'الطلبات',value:d.orders,unit:'طلب',icon:ClipboardList,tab:'orders',hint:'متابعة طلبات العملاء'}];
 const visibleAttention=hideZero?attention:attention;
 const searchMatches=shortcuts.filter(x=>x[1].includes(dashSearch.trim())).slice(0,6);
 return <LocalizedTree><div className="intelV2 intelNeo" dir="rtl">
  <div className="intelTop"><div className="intelIdentity"><div className="intelMark"><Sparkles size={20}/></div><div><span>ABDULHADI / INTELLIGENCE OS</span><h1>{uiText("مركز القيادة الرقمي")}</h1><p>{uiText("تحليلات مباشرة • تنبيهات عملية • تجربة صُممت للمستقبل")}</p></div></div><div className="intelTopActions"><span className="intelLive"><i/>{uiText("بيانات النظام")}</span><RefreshButton refresh={load} className="" label="تحديث المؤشرات"/><button className="intelNewSale" onClick={()=>go('pos')}><Plus size={17}/>{uiText(" عملية بيع")}</button></div></div>
  {d.error&&<div className="error dashboardLoadError">{uiText("تعذر تحميل بعض البيانات: ")}{d.error}</div>}
  <section className="intelWelcomeHero"><div className="intelHeroGlow"/><div className="intelNeoGrid" aria-hidden="true"/><div className="intelNeoOrbit" aria-hidden="true"><div className="intelNeoOrbitInner"><Sparkles size={32}/></div><i/><i/><i/></div><div className="intelHeroContent"><span className="intelHeroTag"><Sparkles size={15}/> PHARMACY INTELLIGENCE • LIVE WORKSPACE</span><h2>{greeting}{uiText("، د. نصر ")}<span aria-hidden="true">{hour>=5&&hour<17?'☀️':'🌙'}</span></h2><p>{dailyLine}</p><div className="intelHeroDate"><CalendarDays size={15}/>{today.toLocaleDateString(getSystemDateLocale(),{weekday:'long',day:'numeric',month:'long',year:'numeric'})}<span>•</span><Clock size={15}/>{today.toLocaleTimeString(getSystemDateLocale(),{hour:'2-digit',minute:'2-digit'})}</div><div className="intelHeroActions"><button onClick={()=>go('pos')}><ShoppingCart size={16}/>{uiText(" ابدأ البيع")}</button><button onClick={()=>go('reports')}><BarChart3 size={16}/>{uiText(" تقارير اليوم")}</button></div></div><div className="intelHeroAdvisor"><div className="intelAdvisorTop"><span><Sparkles size={17}/>{uiText(" إشارة النظام اليوم")}</span><span>{uiText("تحليل مؤشرات الصيدلية")}</span></div><div className="intelAdvisorIcon"><smartPriority.icon size={24}/></div><h3>{smartPriority.title}</h3><p>{smartPriority.detail}</p><button onClick={()=>go(smartPriority.tab)}>{uiText("مراجعة الآن ")}<ChevronLeft size={16}/></button></div></section>
  <div className="intelSearchPanel"><div className="intelSearchField"><Search size={21}/><input value={dashSearch} onChange={e=>setDashSearch(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&searchMatches.length)go(searchMatches[0][0])}} placeholder={uiText("إلى أين تريد الذهاب؟ ابحث عن البيع، المخزون، المشتريات، الأرباح...")} aria-label={uiText("البحث في إجراءات لوحة التحكم")}/><kbd>↵</kbd></div><div className="intelQuickLinks">{shortcuts.map(([id,label,I])=><button key={id} onClick={()=>go(id)}><I size={16}/>{label}</button>)}</div>{dashSearch.trim()&&<div className="intelSearchResults">{searchMatches.length?searchMatches.map(([id,label,I])=><button key={id} onClick={()=>go(id)}><I size={16}/>{label}<ChevronLeft size={14}/></button>):<span>{uiText("لا توجد وجهة مطابقة — البحث الحالي في أقسام اللوحة فقط")}</span>}</div>}</div>
  <div className="intelTabs"><div><button className={dashView==='overview'?'selected':''} onClick={()=>setDashView('overview')}>{uiText("نظرة عامة")}</button><button className={dashView==='inventory'?'selected':''} onClick={()=>setDashView('inventory')}>{uiText("صحة المخزون")}</button><button className={dashView==='sales'?'selected':''} onClick={()=>setDashView('sales')}>{uiText("تحليل المبيعات")}</button></div><span><CalendarDays size={14}/>{today.toLocaleDateString('ar-SY-u-nu-latn',{weekday:'long',month:'long',day:'numeric'})}</span></div>
  {dashView==='overview'&&<>
   <div className="intelKpiGrid">{kpis.map(({label,value,unit,icon:I,tab,hint},i)=><button className={'intelKpi intelKpi'+i} key={label} onClick={()=>go(tab)}><span className="intelKpiIcon"><I size={19}/></span><span className="intelKpiLabel">{label}</span><strong>{value} <small>{unit}</small></strong><span className="intelKpiHint">{hint}<ChevronLeft size={13}/></span></button>)}</div>
   <div className="intelContentGrid"><section className="intelPanel intelChartPanel"><div className="intelPanelTitle"><div><span className="intelSectionEyebrow">SALES PERFORMANCE</span><h2>{uiText("حركة المبيعات")}</h2><p>{uiText("آخر 7 أيام — اضغط على أي يوم لعرض تفاصيله")}</p></div><span className="intelPeriod">{uiText("7 أيام")}</span></div><div className="intelBars">{points.map(p=><button key={p.dateKey} disabled={dayBusy} onClick={()=>openDay(p.dateKey)} title={p.dateKey}><span className="intelBarNumber">{p.val?money(p.val):'0'}</span><span className="intelBarTrack"><span style={{height:p.height+'%'}}/></span><span className="intelBarLabel">{p.label}</span></button>)}</div></section><section className="intelPanel intelInsightPanel"><div className="intelPanelTitle"><div><span className="intelSectionEyebrow">ACTION CENTER</span><h2><Sparkles size={19}/>{uiText(" قرارات تحتاج انتباهك")}</h2><p>{uiText("تنبيهات حقيقية من بيانات النظام")}</p></div></div><div className="intelInsights">{visibleAttention.length?visibleAttention.map(({key,title,count,detail,tab,icon:I})=><button key={key} onClick={()=>go(tab)}><span className="intelInsightIcon"><I size={18}/></span><span><b>{title}</b><small>{detail}</small></span><strong>{count}</strong><ChevronLeft size={15}/></button>):<div className="intelEmpty"><ShieldCheck size={24}/>{uiText("لا توجد تنبيهات في المؤشرات المتاحة")}</div>}</div><button className="intelPanelFooter" onClick={()=>go('smart')}>{uiText("فتح المخزون الذكي ")}<ChevronLeft size={15}/></button></section></div>
   <div className="intelBottomGrid"><section className="intelPanel"><div className="intelPanelTitle"><div><span className="intelSectionEyebrow">INVENTORY PULSE</span><h2>{uiText("نبض المخزون")}</h2></div><button onClick={()=>go('inventory')}>{uiText("عرض المخزون ")}<ChevronLeft size={14}/></button></div><div className="intelStockGrid">{[['الأصناف المسجلة',d.products],['قريبة النفاد',d.low],['قريبة الصلاحية',d.expiring],['منتهية الصلاحية',d.expired],['مخزون راكد',d.dead],['الوصفات الجديدة',d.rx]].map(([label,value])=><div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div></section><section className="intelPanel"><div className="intelPanelTitle"><div><span className="intelSectionEyebrow">LATEST ALERTS</span><h2>{uiText("آخر التنبيهات")}</h2></div></div><div className="intelRecent">{d.notifications.length?d.notifications.slice(0,5).map((n,i)=><button key={i} onClick={()=>go(n.go,n.target)}><span className="intelAlertDot"/><span><b>{n.text}</b><small>{n.date}</small></span><ChevronLeft size={14}/></button>):<div className="intelEmpty">{uiText("لا توجد تنبيهات حديثة")}</div>}</div></section></div>
  </>}
  {dashView==='inventory'&&<div className="intelInventoryView"><div className="intelViewIntro"><Package size={25}/><div><h2>{uiText("صحة المخزون")}</h2><p>{uiText("نظرة مركزة على حالة المنتجات والصلاحيات")}</p></div></div><div className="intelStockGrid intelStockExpanded">{[['إجمالي الأصناف',d.products],['منخفضة الرصيد',d.low],['قريبة الصلاحية',d.expiring],['منتهية الصلاحية',d.expired],['راكدة',d.dead]].map(([label,value])=><button key={label} onClick={()=>go('inventory')}><span>{label}</span><strong>{value}</strong><ChevronLeft size={15}/></button>)}</div><button className="intelNewSale" onClick={()=>go('smart')}>{uiText("فتح الجرد الذكي ")}<ChevronLeft size={15}/></button></div>}
  {dashView==='sales'&&<div className="intelPanel intelSalesView"><div className="intelPanelTitle"><div><h2>{uiText("مبيعات الأيام السبعة الأخيرة")}</h2><p>{uiText("اضغط على الأعمدة لمراجعة الفواتير والتفاصيل")}</p></div></div><div className="intelBars">{points.map(p=><button key={p.dateKey} onClick={()=>openDay(p.dateKey)} disabled={dayBusy}><span className="intelBarNumber">{money(p.val)}</span><span className="intelBarTrack"><span style={{height:p.height+'%'}}/></span><span className="intelBarLabel">{p.label}</span></button>)}</div><div className="intelSalesTotals"><span>{uiText("مبيعات اليوم ")}<b>{money(d.sales)}{uiText(" ل.س")}</b></span><span>{uiText("صافي المبيعات ")}<b>{money(d.netSales)}{uiText(" ل.س")}</b></span><span>{uiText("الربح المحسوب ")}<b>{money(d.profit)}{uiText(" ل.س")}</b></span></div></div>}
  {day&&<DashboardDayDetails day={day} dayErr={dayErr} onClose={()=>setDay(null)}/>}
 </div></LocalizedTree>
}
function useDashboardData(){
 const [d,setD]=useState({sales:0,netSales:0,profit:0,dead:0,orders:0,rx:0,products:0,low:0,expired:0,expiring:0,chart:[],notifications:[],error:''});
 const load=async()=>{
  const now=new Date(), today=localDateKey(now), monthStart=new Date(now.getFullYear(),now.getMonth(),1);
  const soon=new Date(now); soon.setDate(soon.getDate()+30); const soonKey=localDateKey(soon);
  const dayStart=new Date(now.getFullYear(),now.getMonth(),now.getDate()).toISOString(),dayEnd=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1).toISOString();
  const errors=[];

  // Load each dashboard source independently. One broken auxiliary query must not blank the whole dashboard.
  const [p,b,o,r,s,smart,todayDetails,productCount]=await Promise.all([
   supabase.rpc('admin_get_products'),
   supabase.rpc('admin_get_inventory'),
   supabase.from('orders').select('id,status,created_at').gte('created_at',dayStart).lt('created_at',dayEnd),
   supabase.from('prescriptions').select('id,status,created_at').gte('created_at',dayStart).lt('created_at',dayEnd),
   supabase.rpc('admin_list_sales',{p_start:monthStart.toISOString()}),
   supabase.rpc('admin_smart_summary'),
   supabase.rpc('admin_dashboard_day_details',{p_start:dayStart,p_end:dayEnd}),
   supabase.rpc('admin_products_count')
  ]);

  const sevenDayRanges=Array.from({length:7},(_,i)=>{const st=new Date(now.getFullYear(),now.getMonth(),now.getDate()-6+i);const en=new Date(st.getFullYear(),st.getMonth(),st.getDate()+1);return {st,en}});
  const sevenDayResults=await Promise.all(sevenDayRanges.map(({st,en})=>supabase.rpc('admin_dashboard_sales_day',{p_start:st.toISOString(),p_end:en.toISOString()})));

  const check=(result,label)=>{if(result?.error){errors.push(`${label}: ${result.error.message||'خطأ غير معروف'}`);return null}return result?.data};
  const productsData=check(p,'المنتجات');
  const inventoryData=check(b,'المخزون');
  const ordersData=check(o,'الطلبات');
  const rxData=check(r,'الوصفات');
  const salesData=check(s,'المبيعات');
  const smartData=check(smart,'الملخص الذكي')||{};
  const todayData=check(todayDetails,'تفاصيل اليوم')||{};
  const exactProductCount=check(productCount,'عدد الأصناف');
  const sevenDayUsable=sevenDayResults.some(x=>!x.error);

  const products=Array.isArray(productsData)?productsData:(productsData?.rows||productsData?.items||[]);
  const batches=Array.isArray(inventoryData)?inventoryData:(inventoryData?.rows||inventoryData?.items||[]);
  const sales=Array.isArray(salesData)?salesData:(salesData?.rows||[]);
  const orders=Array.isArray(ordersData)?ordersData:[];
  const rx=Array.isArray(rxData)?rxData:[];
  const low=batches.filter(x=>Number(x.quantity)<=Number(x.reorder_level??x.products?.reorder_level??0)&&Number(x.quantity)>0);
  const expired=batches.filter(x=>x.expiry_date&&x.expiry_date<today);
  const expiring=batches.filter(x=>x.expiry_date&&x.expiry_date>=today&&x.expiry_date<=soonKey);
  const daily={};sales.forEach(x=>{const k=localDateKey(x.created_at);const v=Number(x.total);if(Number.isFinite(v))daily[k]=(daily[k]||0)+v});
  const chart=Array.from({length:7},(_,i)=>{const dt=new Date(now.getFullYear(),now.getMonth(),now.getDate()-6+i);const k=localDateKey(dt);const rpcValue=Number(sevenDayResults[i]?.data?.summary?.net_sales);const value=Number.isFinite(rpcValue)?rpcValue:(Number.isFinite(daily[k])?daily[k]:0);return {label:dt.toLocaleDateString(getSystemDateLocale(),{weekday:'short'}),dateKey:k,value}});
  const notes=[
   ...low.slice(0,7).map(x=>({type:'low',text:`${x.product_name||x.products?.name||'دواء'}: الكمية ${x.quantity} / حد إعادة الطلب ${x.reorder_level??x.products?.reorder_level??0}`,date:`تاريخ الفحص: ${localDateTime(now)}`,go:'inventory',target:{batchId:x.id,productId:x.product_id,kind:'low'}})),
   ...expired.slice(0,5).map(x=>({type:'expired',text:`${x.product_name||x.products?.name||'دواء'} — منتهية`,date:`انتهت في: ${x.expiry_date}`,go:'inventory',target:{batchId:x.id,productId:x.product_id,kind:'expired'}})),
   ...expiring.slice(0,5).map(x=>({type:'expiring',text:`${x.product_name||x.products?.name||'دواء'} — ستنتهي قريباً`,date:`تاريخ الانتهاء: ${x.expiry_date}`,go:'inventory',target:{batchId:x.id,productId:x.product_id,kind:'expiring'}})),
   ...orders.filter(x=>x.status==='new').slice(0,5).map(x=>({type:'order',text:`طلب جديد ${String(x.id).slice(0,8)}`,date:`وصل: ${localDateTime(x.created_at)}`,go:'orders',target:{orderId:x.id}})),
   ...rx.filter(x=>!['completed','rejected'].includes(x.status||'new')).slice(0,5).map(x=>({type:'rx',text:'وصفة جديدة بحاجة للمراجعة',date:`وصلت: ${localDateTime(x.created_at)}`,go:'prescriptions',target:{prescriptionId:x.id}}))
  ];
  const finite=v=>Number.isFinite(Number(v))?Number(v):0;
  const summary=todayData.summary||{};
  setD({
   sales:finite(summary.sales),netSales:finite(summary.net_sales),profit:finite(summary.profit),dead:finite(smartData.dead_stock),
   orders:orders.filter(x=>x.status==='new').length,rx:rx.filter(x=>!['completed','rejected'].includes(x.status||'new')).length,
   products:exactProductCount!=null?finite(exactProductCount):products.length,low:finite(smartData.low_stock||low.length),expired:finite(smartData.expired||expired.length),expiring:finite(smartData.expiring_30||expiring.length),chart,notifications:notes,error:errors.length?errors.join(' | '):''
  });
 };
 useEffect(()=>{load().catch(e=>setD(x=>({...x,error:e?.message||'تعذر تحميل لوحة التحكم'})))},[]);
 return[d,load]
}
// The product's accounting cost can be in SYP even when the purchase was in USD.
async function loadCatalogPurchasePrices(products){
 const latest = new Map();
 const pageSize = 500;
 const productIds = products.map(product=>product.id);
 for(let offset=0;;offset+=pageSize){
  const {data,error} = await supabase.from('batches')
   .select('product_id,purchase_id,purchase_item_id,purchase_currency,original_purchase_price,purchase_cost_usd,purchase_price')
   .in('product_id',productIds)
   .or('batch_number.is.null,batch_number.not.ilike.%bonus%')
   .order('created_at',{ascending:false,nullsFirst:false})
   .order('id',{ascending:false})
   .range(offset,offset+pageSize-1);
  if(error) throw error;
  for(const batch of data){
   if(!latest.has(batch.product_id)) latest.set(batch.product_id,batch);
  }
  if(data.length<pageSize || latest.size===products.length) break;
 }
 const invoiceIds = [...new Set([...latest.values()]
  .filter(batch=>batch.purchase_currency==='USD' && batch.purchase_id && batch.purchase_item_id)
  .map(batch=>batch.purchase_id))];
 const invoicePrices = new Map();
 for(let offset=0;offset<invoiceIds.length;offset+=8){
  await Promise.all(invoiceIds.slice(offset,offset+8).map(async invoiceId=>{
   const {data,error} = await supabase.rpc('admin_currency_purchase_detail_v1',{p_purchase_id:invoiceId});
   if(error) throw error;
   if(data?.currency==='USD'){
    for(const item of data.items||[]) invoicePrices.set(item.id,item.purchase_price);
   }
  }));
 }
 for(const batch of latest.values()){
  batch.invoice_purchase_price = invoicePrices.get(batch.purchase_item_id);
 }
 return latest;
}

const catalogUsdPrice = new Intl.NumberFormat('en-US',{maximumFractionDigits:6});

function formatCatalogPurchasePrice(product){
 const batch = product.catalogPurchaseBatch;
 return Number(batch?.purchase_cost_usd)>0 ? catalogUsdPrice.format(batch.purchase_cost_usd)+' $' : '⚠️ يحتاج تصحيح سعر الشراء بالدولار';
}

function ProductManager({mode='pharmacy',catalogId}){
 const empty={name:'',barcode:'',active_ingredient:'',strength:'',dosage_form:'',manufacturer:'',category:'',unit:'piece',reorder_level:1,purchase_price:0,sale_price:0,sale_currency:'SYP',parts_per_unit:1,customer_visible:true};
 const [rows,setRows]=useState([]),[allRows,setAllRows]=useState([]),[q,setQ]=useState(''),[aliasCodesForSave,setAliasCodesForSave]=useState([]),[show,setShow]=useState(false),[editId,setEditId]=useState(null),[form,setForm]=useState(empty),[busy,setBusy]=useState(false),[card,setCard]=useState(null),[cardBatches,setCardBatches]=useState([]),[scanOpen,setScanOpen]=useState(false),[loadErr,setLoadErr]=useState('');
 const [manufacturerFilter,setManufacturerFilter]=useState(''),[dosageFormFilter,setDosageFormFilter]=useState(''),[categoryFilter,setCategoryFilter]=useState(''),[sortBy,setSortBy]=useState('name'),[sortDir,setSortDir]=useState('asc');
 const [page,setPage]=useState(0),[pageSize]=useState(100),[totalCount,setTotalCount]=useState(0),[loadingProducts,setLoadingProducts]=useState(false);
 const catalogRequest=useRef(0);
 const normalizeValue=v=>String(v??'').trim().toLocaleLowerCase('ar');
 const uniqueOptions=key=>[...new Set(allRows.map(x=>String(x?.[key]||'').trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ar',{numeric:true,sensitivity:'base'}));
 const manufacturers=useMemo(()=>uniqueOptions('manufacturer'),[allRows]);
 const dosageForms=useMemo(()=>uniqueOptions('dosage_form'),[allRows]);
 const categories=useMemo(()=>uniqueOptions('category'),[allRows]);
 const load=async(nextPage=page)=>{const request=++catalogRequest.current;setLoadErr('');setLoadingProducts(true);try{let searchTerm=q.trim();if(mode==='pharmacy'&&searchTerm.length>=6&&/^[0-9A-Za-z_-]+$/.test(searchTerm)){const resolved=await supabase.rpc('admin_product_search_key_for_barcode',{p_barcode:searchTerm});if(!resolved.error&&resolved.data)searchTerm=resolved.data;}const {data,error}=await supabase.rpc('admin_product_catalog_currency',{p_query:searchTerm||null,p_manufacturer:manufacturerFilter||null,p_dosage_form:dosageFormFilter||null,p_category:categoryFilter||null,p_customer_visible:mode==='site'?true:null,p_limit:pageSize,p_offset:nextPage*pageSize,p_sort:sortBy,p_desc:sortDir==='desc'});if(error)throw error;let list=Array.isArray(data)?data:[];
  if(request!==catalogRequest.current)return;
  if(mode==='pharmacy'&&list.length){
   setRows(list.map(product=>({...product,catalogPurchasePending:true})));
   setTotalCount(Number(list[0]?.total_count||0));
   setPage(nextPage);
   try{
    const latest=await loadCatalogPurchasePrices(list);
    list=list.map(product=>({...product,catalogPurchaseBatch:latest.get(product.id)}));
   }catch(error){
    if(request!==catalogRequest.current) return;
    console.warn('Could not load catalog purchase currencies',error);
    setLoadErr('تعذر التحقق من عملة الشراء. أعد تحميل المنتجات.');
    list=list.map(product=>({...product,catalogPurchaseUnavailable:true}));
   }
  }
  if(request!==catalogRequest.current) return;
  setRows(list);setAllRows(list);setTotalCount(Number(list[0]?.total_count||0));setPage(nextPage)}catch(e){if(request!==catalogRequest.current) return;setRows([]);setAllRows([]);setTotalCount(0);setLoadErr(e?.message||'تعذر تحميل المنتجات')}finally{if(request===catalogRequest.current) setLoadingProducts(false)}};
 useEffect(()=>{const t=setTimeout(()=>load(0),180);return()=>clearTimeout(t)},[q,manufacturerFilter,dosageFormFilter,categoryFilter,sortBy,sortDir]);
 const clearProductFilters=()=>{setManufacturerFilter('');setDosageFormFilter('');setCategoryFilter('');setSortBy('name');setSortDir('asc');setQ('');setPage(0)};
 const onUsbSearch=useMemo(()=>code=>{setQ(String(code||'').trim())},[]); useUsbBarcodeCapture(mode==='pharmacy'&&!show,onUsbSearch);
 const save=async()=>{const name=String(form.name||'').trim();if(!name)return notify('أدخل اسم المنتج');if(form.sale_currency==='USD'&&Number(form.purchase_price)>100) return notify('سعر شراء هذا المنتج يبدو مسجلاً بالليرة القديمة. أدخل سعر الشراء الأصلي بالدولار قبل الحفظ.');const purchase=Math.max(0,Number(form.purchase_price)||0),sale=Math.max(0,Number(form.sale_price)||0),reorder=editId?Math.max(0,Number(form.reorder_level)||0):Math.max(1,Number(form.reorder_level)||1),parts=Math.max(1,Number(form.parts_per_unit)||1);setBusy(true);try{const payload={name,barcode:String(form.barcode||'').trim()||null,active_ingredient:String(form.active_ingredient||'').trim()||null,strength:String(form.strength||'').trim()||null,dosage_form:String(form.dosage_form||'').trim()||null,manufacturer:String(form.manufacturer||'').trim()||null,unit:String(form.unit||'piece').trim()||'piece',reorder_level:reorder,purchase_price:purchase,sale_price:sale,parts_per_unit:parts,customer_visible:!!form.customer_visible,sale_currency:form.sale_currency==='USD'?'USD':'SYP'};const {error}=await supabase.rpc('admin_save_product_with_barcodes',{p_product_id:editId||null,p_payload:payload,p_barcodes:aliasCodesForSave});if(error)throw error;setShow(false);setEditId(null);setForm(empty);setAliasCodesForSave([]);await load()}catch(e){notify(e.message||'تعذر الحفظ')}finally{setBusy(false)}};
 const toggleVisibility=async r=>{const {error}=await supabase.rpc('admin_set_product_visibility',{p_product_id:r.id,p_visible:!r.customer_visible});if(error)notify(error.message);else load()};
 const remove=async r=>{if(!confirm(`حذف المنتج «${r.name}»؟`))return;setBusy(true);try{const {data,error}=await supabase.rpc('admin_delete_pharmacy_product',{p_product_id:r.id});if(error)throw error;const result=Array.isArray(data)?data[0]:data;if(result?.message)notify(result.message);await load()}catch(e){notify(e.message||'تعذر حذف المنتج')}finally{setBusy(false)}};
 const [archivedRows,setArchivedRows]=useState([]),[showArchived,setShowArchived]=useState(false),[archivedQuery,setArchivedQuery]=useState('');
 const openArchived=async()=>{setBusy(true);try{const {data,error}=await supabase.from('products').select('id,name,barcode,active').eq('active',false).order('name').limit(500);if(error)throw error;setArchivedRows(data||[]);setShowArchived(true)}catch(e){notify(e.message||'تعذر تحميل الأرشيف')}finally{setBusy(false)}};
 const restoreArchived=async r=>{if(!confirm('استعادة المنتج «'+r.name+'» إلى منتجات الصيدلية مع الحفاظ على مخزونه وفواتيره؟'))return;setBusy(true);try{const {error}=await supabase.rpc('admin_restore_pharmacy_product',{p_product_id:r.id});if(error)throw error;setArchivedRows(rows=>rows.filter(x=>x.id!==r.id));await load(0);notify('تمت استعادة المنتج بنجاح')}catch(e){notify(e.message||'تعذر استعادة المنتج')}finally{setBusy(false)}};
 const [bulkOpen,setBulkOpen]=useState(false),[bulkCurrency,setBulkCurrency]=useState('SYP'),[bulkPercent,setBulkPercent]=useState(''),[bulkPreview,setBulkPreview]=useState(null),[bulkBusy,setBulkBusy]=useState(false);
 const previewBulk=async()=>{const pct=Number(bulkPercent);if(!bulkPercent.trim()||!Number.isFinite(pct)||pct<=-100||pct>100||pct===0)return notify('أدخل نسبة صحيحة بين -100 و100 (باستثناء الصفر)');setBulkBusy(true);setBulkPreview(null);try{const {data,error}=await supabase.rpc('admin_bulk_sale_price_change',{p_currency:bulkCurrency,p_percent:pct,p_apply:false});if(error)throw error;setBulkPreview(data)}catch(e){notify(e.message||'تعذرت المعاينة')}finally{setBulkBusy(false)}};
 const applyBulk=async()=>{if(!bulkPreview||bulkBusy)return;if(!confirm('تأكيد تعديل أسعار المبيع لعدد '+bulkPreview.count+' منتج بنسبة '+bulkPreview.percent+'%؟ لا تتأثر فواتير الشراء السابقة.'))return;setBulkBusy(true);try{const {data,error}=await supabase.rpc('admin_bulk_sale_price_change',{p_currency:bulkPreview.currency,p_percent:bulkPreview.percent,p_apply:true,p_expected_token:bulkPreview.token});if(error)throw error;setBulkPreview(null);setBulkOpen(false);await load(0);notify('تم تحديث أسعار المبيع لعدد '+data.updated+' منتج')}catch(e){setBulkPreview(null);notify((e.message||'تعذر التعديل')+' — أعد المعاينة قبل المحاولة مجدداً')}finally{setBulkBusy(false)}};
 const openCard=async r=>{setCard(r);const {data,error}=await supabase.rpc('admin_product_batch_trace',{p_product_id:r.id});if(!error)setCardBatches(data||[])};
 useEffect(()=>{
   if(!catalogId)return;
   let active=true;
   (async()=>{
     try{
       const [product,batches]=await Promise.all([supabase.from('products').select('*').eq('id',catalogId).single(),supabase.rpc('admin_product_batch_trace',{p_product_id:catalogId})]);
       if(product.error||batches.error)throw Error();
       if(active){setCard(product.data);setCardBatches(batches.data||[]);}
     }catch{if(active)setLoadErr('تعذر فتح بطاقة الصنف.');}
   })();
   return ()=>{active=false;};
 },[catalogId]);
 const cameraScan=async()=>{if(!('BarcodeDetector' in window))return notify('المتصفح لا يدعم تصوير الباركود بالكاميرا. استخدم قارئ USB.');setScanOpen(true)};
 useEffect(()=>{if(!scanOpen)return;let stream=null,id=null,stopped=false;const start=async()=>{try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}}});const video=document.getElementById('pharmacyProductsBarcodeVideo');if(!video)return;video.srcObject=stream;await video.play();const detector=new BarcodeDetector({formats:['ean_13','ean_8','code_128','upc_a','upc_e']});id=setInterval(async()=>{if(stopped)return;try{const codes=await detector.detect(video);const code=codes[0]?.rawValue?.trim();if(code){setQ(code);setScanOpen(false)}}catch{}},250)}catch{setScanOpen(false);notify('تعذر تشغيل الكاميرا. تحقق من صلاحية الكاميرا.')}};start();return()=>{stopped=true;if(id)clearInterval(id);if(stream)stream.getTracks().forEach(t=>t.stop())}},[scanOpen]);
 const title=mode==='pharmacy'?'منتجات الصيدلية':'منتجات الموقع';const sub=mode==='pharmacy'?'إضافة وإدارة كل المنتجات التي تصل إلى الصيدلية وأسعار النت والمبيع':'إدارة المنتجات الظاهرة للزبون على الموقع الخارجي';
 return <><PageHead title={title} sub={sub} refresh={load} actions={mode==='pharmacy'?<button className="primary" onClick={()=>{setEditId(null);setForm({...empty});setShow(true)}}><Plus/>{uiText(" منتج جديد")}</button>:null}/>
 {mode==='pharmacy'&&<div className="card" style={{padding:14,marginBottom:12}}><button type="button" className="secondaryAction" onClick={()=>setBulkOpen(v=>!v)}>{uiText("٪ تعديل أسعار المبيع الجماعي")}</button>{bulkOpen&&<div style={{marginTop:12,display:'grid',gap:10,maxWidth:650}}><strong>{uiText("رفع أو خفض الأسعار بالنسبة المئوية")}</strong><label>{uiText("عملة المنتجات")}<select value={bulkCurrency} onChange={e=>{setBulkCurrency(e.target.value);setBulkPreview(null)}}><option value="SYP">{uiText("الليرة السورية فقط")}</option><option value="USD">{uiText("الدولار فقط")}</option><option value="ALL">{uiText("كل العملات (كل منتج بعملته)")}</option></select></label><label>{uiText("نسبة التعديل %")}<input type="number" step="0.01" min="-99.99" max="100" value={bulkPercent} onChange={e=>{setBulkPercent(e.target.value);setBulkPreview(null)}} placeholder={uiText("مثلاً 10 للزيادة أو -5 للتخفيض")}/></label><small>{uiText("يشمل المنتجات النشطة ذات سعر المبيع الموجب فقط. لا يغيّر سعر الشراء أو الدفعات أو فواتير الشراء السابقة. الأسعار الجديدة تُقرّب إلى منزلتين عشريتين.")}</small><button type="button" disabled={bulkBusy} onClick={previewBulk}>{uiText("معاينة الأسعار قبل التطبيق")}</button>{bulkPreview&&<div style={{display:'grid',gap:8}}><b>{uiText("سيتم تعديل ")}{bulkPreview.count}{uiText(" منتج")}</b><div style={{overflowX:'auto'}}><table><thead><tr><th>{uiText("المنتج")}</th><th>{uiText("السعر السابق")}</th><th>{uiText("السعر الجديد")}</th><th>{uiText("العملة")}</th></tr></thead><tbody>{(bulkPreview.examples||[]).map((x,i)=><tr key={i}><td>{x.name}</td><td>{x.old_price}</td><td>{x.new_price}</td><td>{x.sale_currency}</td></tr>)}</tbody></table></div><button type="button" className="primary" disabled={bulkBusy||!bulkPreview.count} onClick={applyBulk}>{uiText("تأكيد وتنفيذ تعديل الأسعار")}</button></div>}</div>}</div>}
 {mode==='pharmacy'&&<div style={{marginBottom:12}}><button type="button" className="secondaryAction" disabled={busy} onClick={openArchived}>{uiText("↩ استعادة منتج مؤرشف")}</button>{showArchived&&<div className="card" style={{padding:14,marginTop:10}}><div style={{display:'flex',justifyContent:'space-between',gap:12}}><strong>{uiText("المنتجات المؤرشفة")}</strong><button type="button" onClick={()=>setShowArchived(false)}>{uiText("إغلاق")}</button></div><input value={archivedQuery} onChange={e=>setArchivedQuery(e.target.value)} placeholder={uiText("ابحث باسم المنتج أو الباركود")} style={{width:'100%',margin:'10px 0'}}/>{archivedRows.filter(r=>(r.name+' '+(r.barcode||'')).toLowerCase().includes(archivedQuery.trim().toLowerCase())).map(r=><div key={r.id} style={{display:'flex',justifyContent:'space-between',gap:12,marginBottom:8,alignItems:'center'}}><span>{r.name} — {r.barcode||'بدون باركود'}</span><button type="button" disabled={busy} onClick={()=>restoreArchived(r)}>{uiText("استعادة")}</button></div>)}{archivedRows.length===0&&<p>{uiText("لا توجد منتجات مؤرشفة.")}</p>}</div>}</div>}
 {loadErr&&<div className="error" style={{marginBottom:12}}>{loadErr}</div>}<div className="productModeBanner"><div><b>{mode==='pharmacy'?uiText("قاعدة منتجات الصيدلية"):uiText("كتالوج الموقع الخارجي")}</b><span>{mode==='pharmacy'?uiText("المنتج هنا هو الأصل الذي يرتبط به المخزون والدفعات."):uiText("هذه القائمة هي ما يراه الزبون عند فتح الموقع.")}</span></div><strong>{rows.length}{uiText(" منتج")}</strong></div>
 <div className="toolbar productFiltersToolbar"><div className="search productManagerSearch"><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder={uiText("بحث بالاسم أو الباركود أو المادة الفعالة أو الشركة…")}/><button className="productScanIcon" title={uiText("تصوير باركود")} aria-label={uiText("تصوير باركود")} onClick={cameraScan}><ScanLine/></button></div><div className="productFilterControls"><label><span>{uiText("الشركة")}</span><select value={manufacturerFilter} onChange={e=>setManufacturerFilter(e.target.value)}><option value="">{uiText("كل الشركات")}</option>{manufacturers.map(v=><option key={v} value={v}>{v}</option>)}</select></label><label><span>{uiText("الشكل الصيدلاني")}</span><select value={dosageFormFilter} onChange={e=>setDosageFormFilter(e.target.value)}><option value="">{uiText("كل الأشكال")}</option>{dosageForms.map(v=><option key={v} value={v}>{v}</option>)}</select></label><label><span>{uiText("التصنيف")}</span><select value={categoryFilter} onChange={e=>setCategoryFilter(e.target.value)}><option value="">{uiText("كل التصنيفات")}</option>{categories.map(v=><option key={v} value={v}>{v}</option>)}</select></label><label><span>{uiText("فرز حسب")}</span><select value={sortBy} onChange={e=>setSortBy(e.target.value)}><option value="name">{uiText("الاسم")}</option><option value="manufacturer">{uiText("الشركة")}</option><option value="dosage_form">{uiText("الشكل الصيدلاني")}</option><option value="active_ingredient">{uiText("المادة الفعالة")}</option><option value="category">{uiText("التصنيف")}</option><option value="sale_price">{uiText("سعر المبيع")}</option><option value="purchase_price">{uiText("سعر النت")}</option></select></label><button type="button" className="secondaryAction productSortDir" onClick={()=>setSortDir(v=>v==='asc'?'desc':'asc')} title={sortDir==='asc'?uiText("تصاعدي"):uiText("تنازلي")}>{sortDir==='asc'?uiText("أ–ي / تصاعدي"):uiText("ي–أ / تنازلي")}</button>{(q||manufacturerFilter||dosageFormFilter||categoryFilter||sortBy!=='name'||sortDir!=='asc')&&<button type="button" className="secondaryAction" onClick={clearProductFilters}>{uiText("مسح الفرز والفلاتر")}</button>}</div></div>
 <div className="productResultsMeta"><span>{uiText("عرض ")}<b>{rows.length}</b>{uiText(" من أصل ")}<b>{totalCount.toLocaleString('en-US')}</b>{uiText(" منتج")}</span>{loadingProducts&&<span className="activeFilterHint">{uiText("جارٍ التحميل…")}</span>}{(manufacturerFilter||dosageFormFilter||categoryFilter)&&<span className="activeFilterHint">{uiText("فلاتر مفعّلة")}</span>}</div>
 <div className="tableWrap"><table className="productsTable"><thead><tr><th>{uiText("الباركود")}</th><th>{uiText("اسم الدواء")}</th><th>{uiText("الاسم العلمي")}</th><th>{uiText("الشركة")}</th><th>{uiText("الشكل الصيدلاني")}</th><th>{uiText("سعر الشراء")}</th><th>{uiText("سعر المبيع")}</th><th>{uiText("الموقع")}</th><th>{uiText("بطاقة")}</th><th>{uiText("إجراء")}</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td>{r.barcode||'—'}</td><td><b>{r.name} {r.strength||''}</b></td><td>{r.active_ingredient||'—'}</td><td>{r.manufacturer||'—'}</td><td><span className="resultPill">{r.dosage_form||'—'}</span></td><td>{r.catalogPurchasePending||r.catalogPurchaseUnavailable ? '—' : formatCatalogPurchasePrice(r)}</td><td>{r.sale_currency==='USD'?<>{money(r.sale_price)} $</>:<>{money(r.sale_price)} ل.س</>}</td><td><span className={r.customer_visible?'activePill':'mutedPill'}>{r.customer_visible?uiText("ظاهر للزبون"):uiText("مخفي")}</span></td><td><button className="iconBtn" title={uiText("بطاقة المادة")} onClick={()=>openCard(r)}><FileText/></button></td><td className="actions"><button className="iconBtn" title={uiText("تعديل")} onClick={async()=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_get_product_barcodes',{p_product_id:r.id});if(error)throw error;setEditId(r.id);setForm({...empty,...r,reorder_level:Number(r.reorder_level??1)});setAliasCodesForSave((data||[]).map(x=>x.barcode));setShow(true)}catch(e){notify(e.message||'تعذر تحميل الباركودات')}finally{setBusy(false)}}}>✏️</button>{mode==='pharmacy'&&<button className="iconBtn" title={r.customer_visible?uiText("إخفاء من الموقع"):uiText("إظهار على الموقع")} onClick={()=>toggleVisibility(r)}>{r.customer_visible?'🙈':'👁️'}</button>}<button className="iconBtn danger" title={uiText("حذف المنتج")} onClick={()=>remove(r)} disabled={busy}><Trash2/></button></td></tr>)}</tbody></table>{!rows.length&&!loadingProducts&&<div className="emptyCart">{uiText("لا توجد منتجات مطابقة للفلاتر الحالية.")}</div>}</div><div className="productPagination"><button type="button" className="secondaryAction" disabled={page===0||loadingProducts} onClick={()=>load(page-1)}>{uiText("السابق")}</button><span>{uiText("صفحة ")}<b>{page+1}</b>{uiText(" من ")}<b>{Math.max(1,Math.ceil(totalCount/pageSize))}</b></span><button type="button" className="secondaryAction" disabled={loadingProducts||((page+1)*pageSize>=totalCount)} onClick={()=>load(page+1)}>{uiText("التالي")}</button></div>
 {show&&<ProductForm form={form} setForm={setForm} save={save} close={()=>setShow(false)} edit={!!editId} busy={busy} aliasCodes={aliasCodesForSave} setAliasCodes={setAliasCodesForSave} suggestions={allRows} onUsbBarcode={code=>setForm(f=>({...f,barcode:code}))}/>} {card&&<ProductCard product={card} batches={cardBatches} close={()=>setCard(null)} refresh={load}/>} {scanOpen&&<div className="modal"><div className="modalBox"><button className="x" onClick={()=>setScanOpen(false)}>×</button><h2>{uiText("📷 تصوير باركود المنتج")}</h2><video id="pharmacyProductsBarcodeVideo" className="barcodeVideo" playsInline/><p className="muted">{uiText("وجّه الكاميرا نحو باركود المنتج؛ سيتم البحث عنه تلقائياً.")}</p></div></div>}</>
}
function ProductForm({form,setForm,save,close,edit,busy,aliasCodes,setAliasCodes,suggestions=[],onUsbBarcode,asPortal=false,inlineError=''}){
 const [aiOpen,setAiOpen]=useState(false);
 const [aliasInput,setAliasInput]=useState(''),[aliasError,setAliasError]=useState('');
 useEffect(()=>{let active=true;setAliasError('');if(!edit||!form.id)return;supabase.rpc('admin_get_product_barcodes',{p_product_id:form.id}).then(({data,error})=>{if(!active)return;if(error)setAliasError('تعذر قراءة الباركودات الإضافية؛ لن يتم الحفظ حتى تُحل المشكلة.');else setAliasCodes((data||[]).map(x=>x.barcode))});return()=>{active=false}},[edit,form.id]);
 const addAlias=()=>{const code=aliasInput.trim();if(!code)return;if(code===String(form.barcode||'').trim()||aliasCodes.includes(code)){setAliasError('هذا الباركود مكرر.');return}setAliasCodes(x=>[...x,code]);setAliasInput('');setAliasError('')};
 const aiValue=String(form.active_ingredient||'');
 const aiSuggestions=useMemo(()=>{const t=aiValue.trim().toLowerCase();if(t.length<2)return [];const seen=new Set();return suggestions.map(x=>String(x.active_ingredient||'').trim()).filter(x=>x&&x.toLowerCase().includes(t)&&!seen.has(x.toLowerCase())&&seen.add(x.toLowerCase())).slice(0,10)},[suggestions,aiValue]);
 const setNum=(k,v)=>setForm({...form,[k]:v===''?'':Math.max(0,Number(v)||0)});
 const handleUsb=useMemo(()=>code=>{const value=String(code||'').trim();if(document.activeElement?.getAttribute('data-alias-barcode-input')==='true'){setAliasInput(value)}else onUsbBarcode?.(value)},[onUsbBarcode]); useUsbBarcodeCapture(true,handleUsb);
 useEffect(()=>{if(aiSuggestions.length&&aiValue.trim().length>=2)setAiOpen(true);else setAiOpen(false)},[aiSuggestions.length,aiValue]);
 const content=<>{!asPortal&&<><button className="x" onClick={close}>×</button><h2>{edit?uiText("تعديل المنتج"):uiText("إضافة منتج للصيدلية")}</h2></>}<p className="muted">{uiText("قارئ الباركود USB يعمل تلقائياً دون زر. ضع الدواء على القارئ وسيظهر الرقم في حقل الباركود.")}</p><div className="formGrid">
 <label>{uiText("اسم المنتج")}<input value={form.name??''} onChange={e=>setForm({...form,name:e.target.value})}/></label>
 <label>{uiText("الباركود")}<input data-barcode-input="true" autoFocus={!edit} inputMode="numeric" value={form.barcode??''} onChange={e=>setForm({...form,barcode:e.target.value.replace(/\s/g,'')})}/></label>
 <div style={{gridColumn:'1 / -1',padding:12,border:'1px solid #cbd5e1',borderRadius:10}}><strong>{uiText("باركودات إضافية لنفس المنتج")}</strong><p className="muted">{uiText("أضف جميع الباركودات هنا، ثم اضغط حفظ المنتج مرة واحدة. جميعها ترتبط بنفس المنتج والمخزون.")}</p><div style={{display:'flex',gap:8}}><input data-barcode-input="true" data-alias-barcode-input="true" placeholder={uiText("امسح أو أدخل باركوداً إضافياً")} value={aliasInput} onChange={e=>setAliasInput(e.target.value.replace(/\s/g,''))}/><button type="button" className="secondaryAction" onClick={addAlias}>{uiText("إضافة")}</button></div>{aliasCodes.map(code=><div key={code} style={{display:'flex',gap:8,marginTop:6,alignItems:'center'}}><code>{code}</code><button type="button" onClick={()=>setAliasCodes(x=>x.filter(v=>v!==code))}>{uiText("إزالة")}</button></div>)}{aliasError&&<p className="muted">{aliasError}</p>}</div>
 <div className="suggestField"><label>{uiText("الاسم العلمي / المادة الفعالة")}<input value={form.active_ingredient??''} onFocus={()=>setAiOpen(aiSuggestions.length>0)} onChange={e=>setForm({...form,active_ingredient:e.target.value})}/></label>{aiOpen&&<div className="ingredientSuggestions">{aiSuggestions.map((x,i)=><button type="button" key={i} onMouseDown={e=>e.preventDefault()} onClick={()=>{setForm({...form,active_ingredient:x});setAiOpen(false)}}><span>💊</span><b>{x}</b></button>)}</div>}</div>
 <label>{uiText("العيار")}<input value={form.strength??''} onChange={e=>setForm({...form,strength:e.target.value})}/></label>
 <label>{uiText("الشكل الصيدلاني")}<input value={form.dosage_form??''} onChange={e=>setForm({...form,dosage_form:e.target.value})}/></label>
 <label>{uiText("الشركة")}<input value={form.manufacturer??''} onChange={e=>setForm({...form,manufacturer:e.target.value})}/></label>
 <label>{uiText("الوحدة")}<input value={form.unit??'piece'} onChange={e=>setForm({...form,unit:e.target.value})}/></label>
 <label>{uiText("حد إعادة الطلب")}<input type="number" min="0" step="1" value={form.reorder_level??1} onChange={e=>setNum('reorder_level',e.target.value)}/></label>
 <label>{uiText("سعر النت (سعر الشراء — ")}{form.sale_currency==='USD'?uiText("دولار"):uiText("ليرة سورية جديدة")})<input type="number" min="0" step="0.01" value={form.purchase_price??0} onChange={e=>setNum('purchase_price',e.target.value)}/></label>
 <label>{uiText("عملة الشراء والمبيع")}<select value={form.sale_currency||'SYP'} onChange={e=>setForm({...form,sale_currency:e.target.value})}><option value="SYP">{uiText("ليرة سورية")}</option><option value="USD">{uiText("دولار أمريكي")}</option></select></label>
 <label>{uiText("سعر المبيع (الصافي — ")}{form.sale_currency==='USD'?uiText("دولار"):uiText("ليرة سورية جديدة")})<input type="number" min="0" step="0.01" value={form.sale_price??0} onChange={e=>setNum('sale_price',e.target.value)}/>{form.sale_currency==='USD'&&<small className="muted">{uiText("السعر محفوظ بالدولار؛ التحويل إلى الليرة يتم حسب سعر الصرف الحالي.")}</small>}</label>
 <label>{uiText("عدد الأجزاء في العلبة")}<input type="number" min="1" step="1" value={form.parts_per_unit??1} onChange={e=>setForm({...form,parts_per_unit:Math.max(1,Number(e.target.value)||1)})}/></label>
 <label className="check"><input type="checkbox" checked={!!form.customer_visible} onChange={e=>setForm({...form,customer_visible:e.target.checked})}/>{uiText(" إظهار المنتج للزبائن على الموقع")}</label>
 </div>{inlineError&&<div role="alert" className="purchaseProductSaveError" style={{color:"#a61b29",background:"#fff1f2",border:"1px solid #f4b4bd",padding:12,borderRadius:10,margin:"12px 0",fontWeight:700,whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}>{inlineError}</div>}<button className="primary full" onClick={save} disabled={busy}>{busy?uiText("جارٍ الحفظ…"):uiText("حفظ المنتج")}</button></>;
 return asPortal?<PortalModal onClose={close} title={edit?uiText("تعديل المنتج"):uiText("إضافة منتج للصيدلية")} className="purchaseNewProductModal">{content}</PortalModal>:<div className="modal"><div className="modalBox wide">{content}</div></div>
}
function ProductCard({product,batches,close,refresh}){const [localBatches,setLocalBatches]=useState(batches||[]);useEffect(()=>setLocalBatches(batches||[]),[batches]);const updateQty=async(b,value)=>{const next=Math.max(0,Number(value)||0);const delta=next-Number(b.quantity||0);if(!delta)return;const r=await supabase.rpc('adjust_stock',{p_batch_id:b.id,p_delta:delta,p_note:'تعديل كمية من بطاقة المادة'});if(r.error)notify(r.error.message);else{setLocalBatches(bs=>bs.map(x=>x.id===b.id?{...x,quantity:next}:x));refresh()}};const del=async b=>{if(!confirm(`حذف دفعة ${product?.name||'المنتج'}؟`))return;const r=await supabase.rpc('admin_delete_batch',{p_batch_id:b.id});if(r.error)notify(r.error.message);else{setLocalBatches(bs=>bs.filter(x=>x.id!==b.id));refresh()}};return <div className="modal" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div className="modalBox wide productCardModal"><button className="x" onClick={close}>×</button><div className="productCardHead"><div className="productCardIcon">💊</div><div><span>{uiText("بطاقة المادة")}</span><h2>{product?.name||'—'}</h2><p>{[product?.strength,product?.dosage_form,product?.active_ingredient].filter(Boolean).join(' • ')||'—'}</p></div></div><div className="detailGrid"><div><b>{uiText("الباركود")}</b><span>{product?.barcode||'—'}</span></div><div><b>{uiText("رأس المال / سعر الشراء USD")}</b><span>{Number(product?.purchase_cost_usd)>0?`${money(product.purchase_cost_usd)} $`:uiText("يحتاج تصحيح")}</span></div><div><b>{uiText("سعر المبيع")}</b><span>{product?.sale_currency==='USD'?`${money(product?.sale_price)} $`:`${money(product?.sale_price)} ل.س`}</span></div><div><b>{uiText("الأجزاء في العلبة")}</b><span>{product?.parts_per_unit||1}</span></div><div><b>{uiText("الشركة")}</b><span>{product?.manufacturer||'—'}</span></div><div><b>{uiText("التصنيف")}</b><span>{product?.category||'—'}</span></div></div><h3>{uiText("دفعات المادة — العرض والتتبع")}</h3><div className="tableWrap"><table><thead><tr><th>{uiText("المورد")}</th><th>{uiText("الفاتورة")}</th><th>{uiText("الصلاحية")}</th><th>{uiText("الكمية")}</th><th>{uiText("حذف")}</th></tr></thead><tbody>{localBatches.map(b=><tr key={b.id}><td>{b.supplier_name||'—'}</td><td>{b.invoice_number||'—'}</td><td>{b.expiry_date||'—'}</td><td><b>{money(b.quantity)}</b></td><td>{money(b.purchase_price)}{uiText(" ل.س")}</td><td><button className="iconBtn danger" title={uiText("حذف الدفعة")} onClick={()=>del(b)}><Trash2/></button></td></tr>)}</tbody></table>{!localBatches.length&&<div className="emptyCart">{uiText("لا توجد دفعات لهذه المادة.")}</div>}</div><div className="posCardActions"><button className="secondaryAction" onClick={close}>{uiText("إغلاق")}</button></div></div></div>}
function Inventory({focus}){
 const empty={product_id:'',barcode:'',expiry_date:'',quantity:'',purchase_price:'',purchase_currency:'SYP',sale_price:'',received_date:localDateKey(new Date())};const [inventoryFx,setInventoryFx]=useState(null);const [rows,setRows]=useState([]),[allRows,setAllRows]=useState([]),[products,setProducts]=useState([]),[show,setShow]=useState(false),[edit,setEdit]=useState(null),[adjust,setAdjust]=useState(null),[form,setForm]=useState(empty),[busy,setBusy]=useState(false),[q,setQ]=useState(''),[scanOpen,setScanOpen]=useState(false),[card,setCard]=useState(null),[cardBatches,setCardBatches]=useState([]),[cardBusy,setCardBusy]=useState(false),[costCorrection,setCostCorrection]=useState(null),[costCorrectionBusy,setCostCorrectionBusy]=useState(false);
 const [inventoryPage,setInventoryPage]=useState(0);const inventoryPageSize=100;const inventoryPages=Math.max(1,Math.ceil(rows.length/inventoryPageSize));const visibleInventoryRows=rows.slice(inventoryPage*inventoryPageSize,(inventoryPage+1)*inventoryPageSize);useEffect(()=>{setInventoryPage(0)},[q]);useEffect(()=>{setInventoryPage(p=>Math.min(p,Math.max(0,Math.ceil(rows.length/inventoryPageSize)-1)))},[rows.length]);
 const [inventorySearchProductIds,setInventorySearchProductIds]=useState(null);
 const [inventorySearchProducts,setInventorySearchProducts]=useState([]);
 const filterRows=(list,term,matchingIds=null)=>{const t=String(term||'').trim().toLowerCase();if(!t)return list;return list.filter(r=>(matchingIds?.has(r.product_id))||[r.products?.name,r.products?.barcode,r.products?.active_ingredient,r.products?.strength,r.products?.dosage_form].filter(Boolean).some(v=>String(v).toLowerCase().includes(t)))};
 const inventoryRequest=useRef(0);
 const productLoad=useRef(null);
 const [loadingInventory,setLoadingInventory]=useState(true);
 const [loadingChooser,setLoadingChooser]=useState(false);
 const load=async()=>{
  const request=++inventoryRequest.current;
  setLoadingInventory(true);
  try{
   const collected=[];
   const pageSize=200;
   for(let offset=0;;offset+=pageSize){
    const {data,error}=await supabase.rpc('admin_get_inventory')
     .order('expiry_date',{ascending:true,nullsFirst:false}).order('name').order('batch_id')
     .range(offset,offset+pageSize-1);
    if(error)throw error;
    if(request!==inventoryRequest.current)return;
    const page=data||[];
    const ids=page.map(row=>row.batch_id);
    const metadata=new Map();
    if(ids.length){
     const {data:details,error:detailError}=await supabase.from('batches')
      .select('id,purchase_currency,original_purchase_price,purchase_cost_usd,batch_number').in('id',ids);
     if(detailError)console.warn('Inventory batch currency details unavailable',detailError);
     for(const item of details||[])metadata.set(item.id,item);
    }
    if(request!==inventoryRequest.current)return;
    collected.push(...page.map(x=>({
     id:x.batch_id,product_id:x.product_id,expiry_date:x.expiry_date,quantity:x.quantity,
     purchase_price:x.purchase_price,received_date:x.received_date,
     purchase_currency:metadata.get(x.batch_id)?.purchase_currency,
     original_purchase_price:metadata.get(x.batch_id)?.original_purchase_price,
      purchase_cost_usd:metadata.get(x.batch_id)?.purchase_cost_usd,
      batch_number:metadata.get(x.batch_id)?.batch_number,
     products:{name:x.name,barcode:x.barcode,active_ingredient:x.active_ingredient,reorder_level:x.reorder_level,
      sale_price:x.sale_price,purchase_price:x.product_purchase_price,manufacturer:x.manufacturer,
      strength:x.strength,dosage_form:x.dosage_form,parts_per_unit:x.parts_per_unit}
    })));
    setAllRows([...collected]);
    if(page.length<pageSize)return;
   }
  }finally{
   if(request===inventoryRequest.current)setLoadingInventory(false);
  }
 };
 const loadProducts=()=>{
  if(!productLoad.current){
   setLoadingChooser(true);
   productLoad.current=fetchAllAdminProducts().then(data=>{setProducts(data);return data}).catch(error=>{
    productLoad.current=null;
    throw error;
   }).finally(()=>setLoadingChooser(false));
  }
  return productLoad.current;
 };
 useEffect(()=>{if(show)loadProducts().catch(error=>notify(error.message||'تعذر تحميل دليل المنتجات'))},[show]);
 useEffect(()=>{
  load().catch(error=>notify(error.message||'تعذر تحميل المخزون'));
  supabase.rpc('admin_get_currency_settings').then(({data,error})=>{
   const rate=Number(data?.usd_to_syp);
   if(!error&&Number.isFinite(rate)&&rate>0)setInventoryFx(rate);
  });
  return()=>{inventoryRequest.current++};
 },[]);
 useEffect(()=>{let active=true;const term=q.trim();if(!term){setInventorySearchProductIds(null);setInventorySearchProducts([]);return}const timer=setTimeout(async()=>{const {data,error}=await supabase.rpc('admin_search_inventory_products',{p_query:term});if(!active)return;if(error){console.warn('Inventory search failed',error);setInventorySearchProductIds(null);return}setInventorySearchProducts(data||[]);setInventorySearchProductIds(new Set((data||[]).map(x=>x.id)))},180);return()=>{active=false;clearTimeout(timer)}},[q]);
 useEffect(()=>{setRows(filterRows(allRows,q,inventorySearchProductIds))},[q,allRows,inventorySearchProductIds]);
 useEffect(()=>{if(!focus?.batchId)return;const t=setTimeout(()=>{const el=document.querySelector(`[data-batch-id="${focus.batchId}"]`);if(el){el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.add('alertFocus');setTimeout(()=>el.classList.remove('alertFocus'),5000)}},180);return()=>clearTimeout(t)},[focus,rows.length]);
 const refresh=()=>{productLoad.current=null;return load()};
 const save=async()=>{const qty=Number(form.quantity),purchase=Number(form.purchase_price),sale=Number(form.sale_price),currency=form.purchase_currency==='USD'?'USD':'SYP',fx=currency==='USD'?Number(inventoryFx):1,purchaseSyp=Math.round(purchase*fx*10000)/10000;if(!form.product_id||!form.expiry_date||!Number.isFinite(qty)||qty<=0||!Number.isFinite(purchase)||purchase<0||!Number.isFinite(sale)||sale<0||!Number.isFinite(fx)||fx<=0)return notify('أكمل جميع بيانات الدفعة، ويجب أن تكون الكمية أكبر من صفر والأسعار غير سالبة.');setBusy(true);try{const currentProduct=(await loadProducts()).find(product=>product.id===form.product_id);if(!currentProduct)throw new Error('تعذر التحقق من عملة مبيع المنتج');if(currentProduct?.sale_currency==='USD')throw new Error('هذا المنتج مسعّر بالدولار. حفاظاً على سعر بيعه، عدّل عملة وسعر المبيع من قسم المنتجات أولاً؛ إضافة الدفعة هنا لا تغيّر عملة البيع.');const productUpdate=await supabase.rpc('admin_update_product_prices',{p_product_id:form.product_id,p_purchase_price:purchaseSyp,p_sale_price:sale});if(productUpdate.error)throw productUpdate.error;if(edit){const e=await supabase.from('batches').update({expiry_date:form.expiry_date,purchase_price:purchaseSyp,purchase_currency:currency,purchase_fx_rate:fx,original_purchase_price:purchase,purchase_cost_usd:currency==='USD'?purchase:null}).eq('id',edit.id);if(e.error)throw e.error;if(qty!==Number(edit.quantity)){const r=await supabase.rpc('adjust_stock',{p_batch_id:edit.id,p_delta:qty-Number(edit.quantity),p_note:'تعديل كمية الدفعة'});if(r.error)throw r.error}}else{const r=await supabase.from('batches').insert({product_id:form.product_id,expiry_date:form.expiry_date,quantity:qty,purchase_price:purchaseSyp,purchase_currency:currency,purchase_fx_rate:fx,original_purchase_price:purchase,purchase_cost_usd:currency==='USD'?purchase:null,received_date:form.received_date||localDateKey(new Date())});if(r.error)throw r.error}setShow(false);await refresh()}catch(e){notify(e.message||'تعذر الحفظ')}finally{setBusy(false)}};
 const saveUsdCostCorrection=async()=>{const value=Number(costCorrection?.value);if(!costCorrection?.row?.id||!Number.isFinite(value)||value<=0)return notify('أدخل تكلفة شراء صحيحة بالدولار أكبر من صفر');setCostCorrectionBusy(true);try{const {error}=await supabase.rpc('admin_set_batch_purchase_cost_usd_v1',{p_batch_id:costCorrection.row.id,p_cost_usd:value});if(error)throw error;setCostCorrection(null);await refresh();notify('تم حفظ تكلفة الشراء الأصلية بالدولار دون تغيير الكمية أو سعر المبيع أو الفاتورة')}catch(e){notify(e.message||'تعذر حفظ تكلفة الشراء بالدولار')}finally{setCostCorrectionBusy(false)}};
 const adjustSave=async()=>{const d=Number(adjust?.delta);if(!d)return;setBusy(true);const r=await supabase.rpc('adjust_stock',{p_batch_id:adjust.id,p_delta:d,p_note:adjust.note||'تسوية مخزون'});setBusy(false);if(r.error)notify(r.error.message);else{setAdjust(null);load()}};
 const removeBatch=async(r)=>{if(!confirm(`حذف دفعة ${r.products?.name||'المنتج'} نهائياً؟`))return;setBusy(true);try{const {data,error}=await supabase.rpc('admin_delete_batch',{p_batch_id:r.id});if(error)throw error;if(!data)throw new Error('لم يتم العثور على الدفعة');await refresh()}catch(e){notify(e?.message||'تعذر حذف الدفعة')}finally{setBusy(false)}};
 const openCard=async(r)=>{const p=r.products;setCard(p);setCardBatches([]);setCardBusy(true);try{const {data,error}=await supabase.rpc('admin_product_batch_trace',{p_product_id:r.product_id});if(error)throw error;setCardBatches(data||[])}catch(e){notify(e.message||'تعذر تحميل بيانات المورد والفاتورة')}finally{setCardBusy(false)}};
 const scan=async()=>{if(!('BarcodeDetector' in window))return notify('هذا المتصفح لا يدعم قراءة الباركود بالكاميرا. استخدم قارئ باركود USB أو اكتب الرقم.');setScanOpen(true)};
 useEffect(()=>{if(!scanOpen)return;let stream=null,id=null,stopped=false;const start=async()=>{try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});const video=document.getElementById('inventoryBarcodeVideo');if(!video)return;video.srcObject=stream;await video.play();const detector=new BarcodeDetector({formats:['ean_13','ean_8','code_128','upc_a','upc_e']});id=setInterval(async()=>{if(stopped)return;try{const codes=await detector.detect(video);if(codes[0]?.rawValue){setQ(codes[0].rawValue);setScanOpen(false)}}catch{}},500)}catch{setScanOpen(false);notify('تعذر تشغيل الكاميرا. تحقق من صلاحيتها.')}};start();return()=>{stopped=true;if(id)clearInterval(id);if(stream)stream.getTracks().forEach(t=>t.stop())}},[scanOpen]);
 useEffect(()=>{
  let buffer='',last=0,timer=null;
  const onKey=e=>{
   const tag=(e.target?.tagName||'').toLowerCase();
   const now=Date.now();
   if(e.key==='Enter'){
    if(buffer.length>=4){e.preventDefault();setQ(buffer);buffer='';last=0;clearTimeout(timer);return;}
    return;
   }
   if(tag==='input'||tag==='textarea'||tag==='select')return;
   if(typeof e.key!=='string'||e.key.length!==1)return;
   if(now-last>80)buffer=e.key; else buffer+=e.key;
   last=now; clearTimeout(timer); timer=setTimeout(()=>{buffer='';last=0},180);
  };
  document.addEventListener('keydown',onKey);
  return()=>{document.removeEventListener('keydown',onKey);clearTimeout(timer)};
 },[]);
 return <><PageHead title={uiText("المخزون")} sub={uiText("الدفعات والكميات والأسعار والصلاحيات")} refresh={refresh} actions={<><button className="secondaryAction" onClick={scan}><ScanLine/>{uiText(" تصوير باركود")}</button><button className="primary" onClick={()=>{setEdit(null);setForm(empty);setShow(true)}}><Plus/>{uiText(" إضافة دفعة")}</button></>}/><div className="toolbar inventoryToolbar"><div className="search"><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder={uiText("ابحث بالباركود أو اسم الدواء أو الاسم العلمي…")}/></div>{q&&<button className="secondaryAction" onClick={()=>setQ('')}>{uiText("مسح البحث")}</button>}</div>
 <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:10,flexWrap:'wrap',marginBottom:10}}><span>{loadingInventory&&<small role="status">{uiText("جارٍ تحميل الدفعات… ")}</small>}{uiText("عدد الدفعات المطابقة: ")}{rows.length}{uiText(" — عرض ")}{rows.length?inventoryPage*inventoryPageSize+1:0}{uiText(" إلى ")}{Math.min(rows.length,(inventoryPage+1)*inventoryPageSize)}</span><div style={{display:'flex',alignItems:'center',gap:8}}><button type="button" className="secondaryAction" disabled={inventoryPage===0} onClick={()=>setInventoryPage(p=>Math.max(0,p-1))}>{uiText("السابق")}</button><span>{uiText("صفحة ")}{inventoryPage+1}{uiText(" من ")}{inventoryPages}</span><button type="button" className="secondaryAction" disabled={inventoryPage+1>=inventoryPages} onClick={()=>setInventoryPage(p=>p+1)}>{uiText("التالي")}</button></div></div>
 <div className="tableWrap"><table className="inventoryTable"><thead><tr><th>{uiText("الباركود")}</th><th>{uiText("اسم الدواء")}</th><th>{uiText("الاسم العلمي")}</th><th>{uiText("الصلاحية")}</th><th>{uiText("الكمية")}</th><th>{uiText("رأس المال / سعر الشراء USD")}</th><th>{uiText("سعر المبيع (الصافي)")}</th><th>{uiText("بطاقة المادة")}</th><th>{uiText("حذف")}</th></tr></thead><tbody>{visibleInventoryRows.map(r=><tr key={r.id} data-batch-id={r.id} className={r.expiry_date&&r.expiry_date<localDateKey(new Date())?'dangerRow':''}><td>{r.products?.barcode||'—'}</td><td><button className="linkButton" onClick={()=>openCard(r)}>{r.products?.name||'—'}</button><small>{r.products?.strength||''} {r.products?.dosage_form||''}</small></td><td>{r.products?.active_ingredient||'—'}</td><td>{r.expiry_date||'—'}</td><td><span className="inventoryQtyReadOnly">{money(r.quantity)}</span></td><td>{String(r.batch_number||'').toLowerCase().includes('bonus')?uiText("بونص مجاني"):Number(r.purchase_cost_usd)>0?<b>{money(r.purchase_cost_usd)} $</b>:<><span className="warnPill">{uiText("يحتاج تصحيح")}</span> <button type="button" className="secondaryAction miniBtn" onClick={()=>setCostCorrection({row:r,value:''})}>{uiText("إدخال USD")}</button></>}</td><td>{money(products.find(p=>p.id===r.product_id)?.sale_price??r.products?.sale_price)} {products.find(p=>p.id===r.product_id)?.sale_currency==='USD'?String.fromCharCode(36):uiText("ل.س")}</td><td><button className="iconBtn" title={uiText("بطاقة المادة")} onClick={()=>openCard(r)}><FileText/></button></td><td><button className="iconBtn danger" title={uiText("حذف الدفعة")} onClick={()=>removeBatch(r)} disabled={busy}><Trash2/></button></td></tr>)}</tbody></table>{!rows.length&&<div className="emptyCart">{uiText("لا توجد دفعات مطابقة للبحث.")}{inventorySearchProducts.length?uiText(" المنتج موجود في دليل الصيدلية، لكن لا توجد له دفعة ظاهرة في جدول المخزون."):''}</div>}</div>
 {q.trim()&&inventorySearchProducts.filter(p=>!rows.some(r=>r.product_id===p.id)).length>0&&<div className="tableWrap" style={{marginTop:12}}><h3>{uiText("منتجات مطابقة غير ظاهرة ضمن الدفعات")}</h3><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الباركود الأساسي")}</th><th>{uiText("الرصيد المسجل")}</th><th>{uiText("الإجراء")}</th></tr></thead><tbody>{inventorySearchProducts.filter(p=>!rows.some(r=>r.product_id===p.id)).map(p=><tr key={p.id}><td>{p.name}</td><td>{p.barcode||'—'}</td><td>{money(p.stock||0)}</td><td><button className="secondaryAction" onClick={()=>{setEdit(null);setForm({...empty,product_id:p.id,barcode:p.barcode||''});setShow(true)}}>{uiText("إضافة دفعة")}</button></td></tr>)}</tbody></table></div>}
 {show&&<BatchForm form={form} setForm={setForm} products={products} chooserLoading={loadingChooser} save={save} close={()=>setShow(false)} edit={!!edit} busy={busy} fxRate={inventoryFx}/>} {adjust&&<div className="modal"><div className="modalBox"><button className="x" onClick={()=>setAdjust(null)}>×</button><h2>{uiText("تعديل كمية المخزون")}</h2><label>{uiText("الفرق (+ أو -)")}<input type="number" value={adjust.delta} onChange={e=>setAdjust({...adjust,delta:e.target.value})}/></label><label>{uiText("ملاحظة")}<input value={adjust.note} onChange={e=>setAdjust({...adjust,note:e.target.value})}/></label><button className="primary full" onClick={adjustSave} disabled={busy}>{uiText("حفظ الحركة")}</button></div></div>}
 {costCorrection&&<Modal onClose={()=>!costCorrectionBusy&&setCostCorrection(null)} title={uiText("تصحيح رأس مال المنتج بالدولار")}><p>{costCorrection.row.products?.name||'—'} — {uiText("الكمية والصلاحية والفاتورة لن تتغير")}</p><label>{uiText("تكلفة الشراء الأصلية بالدولار USD")}<input type="number" min="0.000001" step="0.000001" value={costCorrection.value} onChange={e=>setCostCorrection(v=>({...v,value:e.target.value}))} autoFocus/></label><div className="posBottomActions"><button type="button" className="secondaryAction" disabled={costCorrectionBusy} onClick={()=>setCostCorrection(null)}>{uiText("إلغاء")}</button><button type="button" className="primary" disabled={costCorrectionBusy} onClick={saveUsdCostCorrection}>{costCorrectionBusy?uiText("جارٍ الحفظ…"):uiText("حفظ تكلفة الدولار")}</button></div></Modal>}{card&&<InventoryCard product={card} batches={cardBatches} setBatches={setCardBatches} close={()=>setCard(null)} refresh={refresh} busy={cardBusy}/>} {scanOpen&&<div className="modal"><div className="modalBox"><button className="x" onClick={()=>setScanOpen(false)}>×</button><h2>{uiText("📷 تصوير باركود")}</h2><video id="inventoryBarcodeVideo" className="barcodeVideo" playsInline/><p className="muted">{uiText("وجّه الكاميرا نحو باركود الدواء.")}</p></div></div>}</>}
function BatchForm({form,setForm,products,chooserLoading,save,close,edit,busy,fxRate}){
 const [barcodeBusy,setBarcodeBusy]=useState(false);
 const resolveBatchBarcode=async(raw)=>{const code=String(raw||'').trim();if(!code)return;setBarcodeBusy(true);try{const {data:productId,error}=await supabase.rpc('admin_resolve_product_barcode',{p_barcode:code});if(error)throw error;if(!productId)throw new Error('الباركود غير موجود ضمن منتجات الصيدلية.');let match=products.find(p=>p.id===productId);if(!match){const {data,error:searchError}=await supabase.rpc('admin_search_purchase_products_cost_v1',{p_query:code,p_limit:20});if(searchError)throw searchError;match=(data||[]).find(p=>p.id===productId)}if(!match)throw new Error('تم العثور على الباركود لكن تعذر تحميل المنتج.');setForm(f=>({...f,product_id:match.id,barcode:code,purchase_price:match.purchase_price??f.purchase_price,sale_price:match.sale_price??f.sale_price}))}catch(e){notify(e.message||'تعذر البحث عن الباركود')}finally{setBarcodeBusy(false)}};

 const selected=products.find(p=>p.id===form.product_id);
 const set=(k,v)=>setForm(f=>({...f,[k]:v}));
 return <div className="modal"><div className="modalBox wide"><button className="x" onClick={close}>×</button><h2>{edit?uiText("تعديل الدفعة"):uiText("إضافة دفعة جديدة")}</h2><p className="muted">{uiText("يجب إدخال جميع البيانات، والكمية يجب أن تكون أكبر من صفر.")}</p><div className="formGrid">
  <label>{uiText("الدواء")}<select value={form.product_id||''} onChange={e=>{const p=products.find(x=>x.id===e.target.value);setForm(f=>({...f,product_id:e.target.value,barcode:p?.barcode||'',purchase_price:p?.purchase_price??f.purchase_price,sale_price:p?.sale_price??f.sale_price}));}} required><option value="">{chooserLoading?uiText("جارٍ تحميل الأدوية…"):uiText("اختر الدواء")}</option>{products.filter(p=>p.active!==false).sort((a,b)=>String(a.name).localeCompare(String(b.name))).map(p=><option key={p.id} value={p.id}>{p.name}{p.strength?` — ${p.strength}`:''}{p.dosage_form?` — ${p.dosage_form}`:''}</option>)}</select></label>
  <label>{uiText("الباركود")}<input value={form.barcode??selected?.barcode??''} disabled={barcodeBusy} onChange={e=>{const code=e.target.value;const match=products.find(p=>String(p.barcode||'').trim()===code.trim());setForm(f=>({...f,barcode:code,...(match?{product_id:match.id,purchase_price:match.purchase_price??f.purchase_price,sale_price:match.sale_price??f.sale_price}:{})}));}} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();resolveBatchBarcode(e.currentTarget.value)}}} onBlur={e=>{const code=String(e.currentTarget.value||'').trim();if(code)resolveBatchBarcode(code)}} placeholder={uiText("اكتب أو امسح باركود الدواء")}/>{barcodeBusy&&<small>{uiText("جارٍ البحث عن الباركود…")}</small>}</label>
  <label>{uiText("تاريخ الصلاحية")}<input type="date" value={form.expiry_date||''} onChange={e=>set('expiry_date',e.target.value)} required/></label>
  <label>{uiText("الكمية")}<input type="number" min="0.01" step="0.01" value={form.quantity??''} onChange={e=>set('quantity',e.target.value)} required/></label>
  <label>{uiText("عملة الشراء")}<select value={form.purchase_currency||'SYP'} onChange={e=>{const currency=e.target.value;setForm(v=>({...v,purchase_currency:currency,purchase_price:currency==='USD'?(selected?.purchase_cost_usd??''):(selected?.purchase_price??'')}))}}><option value="SYP">{uiText("ليرة سورية جديدة (SYP)")}</option><option value="USD">{uiText("دولار أمريكي (USD)")}</option></select></label>
  <label>{uiText("سعر النت (")}{form.purchase_currency==='USD'?uiText("دولار"):uiText("ليرة سورية جديدة")})<input type="number" min="0" step="0.01" value={form.purchase_price??''} onChange={e=>set('purchase_price',e.target.value)} required/></label>
  {form.purchase_currency==='USD'&&<p className="muted">{uiText("تُحفظ تكلفة الشراء الأصلية بالدولار كما أدخلتها. لا يتغير سعر المبيع أو عملة فاتورة المورد.")}</p>}
  <label>{uiText("سعر المبيع (ليرة سورية جديدة)")}<input type="number" min="0" step="0.01" value={form.sale_price??''} onChange={e=>set('sale_price',e.target.value)} required/></label>
  <label>{uiText("تاريخ الاستلام")}<input type="date" value={form.received_date||localDateKey(new Date())} onChange={e=>set('received_date',e.target.value)} required/></label>
 </div><div className="posBottomActions"><button className="secondaryAction" onClick={close} disabled={busy}>{uiText("إلغاء")}</button><button className="primary" onClick={save} disabled={busy||(form.purchase_currency==='USD'&&!(fxRate>0))}>{busy?uiText("جارٍ الحفظ…"):uiText("حفظ الدفعة")}</button></div></div></div>
}
function InventoryCard({product,batches,setBatches,close,refresh,busy}){
 const [editing,setEditing]=useState(null),[saving,setSaving]=useState(false);
 const beginEdit=b=>setEditing({id:b.id,quantity:String(b.quantity??0),expiry_date:b.expiry_date||'',purchase_price:String(b.purchase_price??0),sale_price:String(product?.sale_price??0)});
 const saveEdit=async()=>{
  if(!editing)return;
  const qty=Number(editing.quantity), purchase=Number(editing.purchase_price), sale=Number(editing.sale_price);
  if(!Number.isFinite(qty)||qty<0)return notify('الكمية يجب أن تكون رقماً صفراً أو أكبر.');
  if(!editing.expiry_date)return notify('أدخل تاريخ الصلاحية.');
  if(!Number.isFinite(purchase)||purchase<0||!Number.isFinite(sale)||sale<0)return notify('الأسعار يجب أن تكون أرقاماً موجبة أو صفراً.');
  const old=batches.find(x=>x.id===editing.id); if(!old)return;
  setSaving(true);
  try{
   const r=await supabase.rpc('admin_update_batch_details',{p_batch_id:editing.id,p_quantity:qty,p_expiry_date:editing.expiry_date,p_purchase_price:purchase,p_sale_price:sale});
   if(r.error)throw r.error;
   setBatches(bs=>bs.map(x=>x.id===editing.id?{...x,quantity:qty,expiry_date:editing.expiry_date,purchase_price:purchase}:x));
   setEditing(null); await refresh();
  }catch(e){notify(e?.message||'تعذر حفظ تعديلات الدفعة')}finally{setSaving(false)}
 };
 const del=async b=>{if(!confirm(`حذف دفعة ${product?.name||'المنتج'}؟`))return;const r=await supabase.rpc('admin_delete_batch',{p_batch_id:b.id});if(r.error)notify(r.error.message);else{setBatches(bs=>bs.filter(x=>x.id!==b.id));refresh()}};
 return <div className="modal" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div className="modalBox wide productCardModal"><button className="x" onClick={close}>×</button><div className="productCardHead"><div className="productCardIcon">💊</div><div><span>{uiText("بطاقة المادة")}</span><h2>{product?.name||'—'}</h2><p>{[product?.strength,product?.dosage_form,product?.active_ingredient].filter(Boolean).join(' • ')||'—'}</p></div></div><div className="detailGrid"><div><b>{uiText("الباركود")}</b><span>{product?.barcode||'—'}</span></div><div><b>{uiText("سعر النت")}</b><span>{money(product?.purchase_price)}{uiText(" ل.س")}</span></div><div><b>{uiText("سعر المبيع")}</b><span>{product?.sale_currency==='USD'?`${money(product?.sale_price)} $`:`${money(product?.sale_price)} ل.س`}</span></div><div><b>{uiText("الأجزاء في العلبة")}</b><span>{product?.parts_per_unit||1}</span></div><div><b>{uiText("الشركة")}</b><span>{product?.manufacturer||'—'}</span></div><div><b>{uiText("التصنيف")}</b><span>{product?.category||'—'}</span></div></div><h3>{uiText("الدفعات — التعديل والتتبع")}</h3>{busy?<div className="muted">{uiText("جارٍ تحميل الدفعات…")}</div>:<div className="tableWrap"><table><thead><tr><th>{uiText("المورد")}</th><th>{uiText("الفاتورة")}</th><th>{uiText("الصلاحية")}</th><th>{uiText("الكمية")}</th><th>{uiText("سعر المبيع")}</th><th>{uiText("تعديل")}</th><th>{uiText("حذف")}</th></tr></thead><tbody>{batches.map(b=>editing?.id===b.id?<tr key={b.id}><td>{b.supplier_name||'—'}</td><td>{b.invoice_number||'—'}</td><td><input type="date" value={editing.expiry_date} onChange={e=>setEditing({...editing,expiry_date:e.target.value})}/></td><td><input className="qtyInput" type="number" min="0" value={editing.quantity} onChange={e=>setEditing({...editing,quantity:e.target.value})}/></td><td><input className="qtyInput" type="number" min="0" value={editing.purchase_price} onChange={e=>setEditing({...editing,purchase_price:e.target.value})}/></td><td><input className="qtyInput" type="number" min="0" step="0.01" value={editing.sale_price} onChange={e=>setEditing({...editing,sale_price:e.target.value})}/></td><td><button className="primary miniBtn" onClick={saveEdit} disabled={saving}>{uiText("حفظ")}</button><button className="secondaryAction miniBtn" onClick={()=>setEditing(null)} disabled={saving}>{uiText("إلغاء")}</button></td><td>—</td></tr>:<tr key={b.id}><td>{b.supplier_name||'—'}</td><td>{b.invoice_number||'—'}</td><td>{b.expiry_date||'—'}</td><td><b>{money(b.quantity)}</b></td><td>{money(b.purchase_price)}{uiText(" ل.س")}</td><td>{money(product?.sale_price)}{uiText(" ل.س")}</td><td><button className="iconBtn" title={uiText("تعديل الدفعة")} onClick={()=>beginEdit(b)}><Pencil/></button></td><td><button className="iconBtn danger" onClick={()=>del(b)}><Trash2/></button></td></tr>)}</tbody></table></div>}<div className="posBottomActions"><button className="secondaryAction" onClick={close}>{uiText("إغلاق")}</button></div></div></div>
}

function POS(){
 const [lastReceipt,setLastReceipt]=useState(null);
 const [alternativesProduct,setAlternativesProduct]=useState(null);
 const [debtorPickerOpen,setDebtorPickerOpen]=useState(false);
 const debtorPickerButton=useRef(null);
 const closeDebtorPicker=()=>{setDebtorPickerOpen(false);debtorPickerButton.current?.focus()};
 const draft=useMemo(()=>readPosDraft(),[]);
 const [lastSaleNumber,setLastSaleNumber]=useState(null);
 const searchInputRef=useRef(null), scanBusyRef=useRef(false), searchRequestRef=useRef(0);
 const [q,setQ]=useState(''),[products,setProducts]=useState([]),[cart,setCart]=useState(()=>draft?.cart||[]),[scanOpen,setScanOpen]=useState(false),[loading,setLoading]=useState(false),[err,setErr]=useState('');
 const [settingsOpen,setSettingsOpen]=useState(false),[cardProduct,setCardProduct]=useState(null),[cardBatches,setCardBatches]=useState([]),[cardLoading,setCardLoading]=useState(false);
 const [cardPurchases,setCardPurchases]=useState([]),[cardError,setCardError]=useState(''),[posEditForm,setPosEditForm]=useState(null),[posEditAliases,setPosEditAliases]=useState([]),[posEditBusy,setPosEditBusy]=useState(false);
 const openPosEdit=async()=>{if(!cardProduct)return;setCardLoading(true);setCardError('');try{const {data,error}=await supabase.rpc('admin_product_catalog_currency',{p_query:cardProduct.barcode||cardProduct.name,p_limit:100,p_offset:0});if(error)throw error;const product=(data||[]).find(x=>x.id===cardProduct.id);if(!product)throw new Error('تعذر العثور على بطاقة هذا المنتج عبر صلاحيات المدير؛ لم يتم إجراء أي تعديل');setPosEditAliases([]);setPosEditForm(product)}catch(e){setCardError(e.message||'تعذر تحميل بطاقة المنتج')}finally{setCardLoading(false)}};
 const savePosEdit=async()=>{if(!posEditForm)return;const f=posEditForm,name=String(f.name||'').trim();if(!name)return notify('أدخل اسم المنتج');if(f.sale_currency==='USD'&&Number(f.purchase_price)>100)return notify('تحقق من سعر الشراء بالدولار قبل الحفظ');const payload={name,barcode:String(f.barcode||'').trim()||null,active_ingredient:String(f.active_ingredient||'').trim()||null,strength:String(f.strength||'').trim()||null,dosage_form:String(f.dosage_form||'').trim()||null,manufacturer:String(f.manufacturer||'').trim()||null,unit:String(f.unit||'piece').trim()||'piece',reorder_level:Math.max(0,Number(f.reorder_level)||0),purchase_price:Math.max(0,Number(f.purchase_price)||0),sale_price:Math.max(0,Number(f.sale_price)||0),parts_per_unit:Math.max(1,Number(f.parts_per_unit)||1),customer_visible:!!f.customer_visible,sale_currency:f.sale_currency==='USD'?'USD':'SYP'};setPosEditBusy(true);try{const {error}=await supabase.rpc('admin_save_product_with_barcodes',{p_product_id:f.id,p_payload:payload,p_barcodes:posEditAliases});if(error)throw error;const {data:latest,error:refreshError}=await supabase.rpc('admin_search_pos_products_cost_v1',{p_query:payload.barcode||name,p_limit:100});
 const updated=!refreshError?(latest||[]).find(x=>x.id===f.id):null;
 if(updated){const basePrice=Number(updated.sale_price||0),operationalPrice=Number(updated.sale_price_syp??(updated.sale_currency==='USD'?basePrice*Number(updated.current_fx_rate||usdRate):basePrice));setCart(items=>items.map(x=>x.id===f.id?{...x,...updated,qty:x.qty,part:x.part,sale_price:operationalPrice,base_sale_price:basePrice}:x));}
 else{setCart(items=>items.map(x=>x.id===f.id?{...x,name:payload.name,barcode:payload.barcode,parts_per_unit:payload.parts_per_unit}:x));}
 setPosEditForm(null);setCardProduct(null);
 notify(updated?'تم حفظ المنتج وتحديث بياناته في فاتورة البيع الحالية دون حذف أي صنف أو كمية.':'تم حفظ المنتج مع إبقاء فاتورة البيع كاملة؛ تعذر تحديث السعر والرصيد تلقائياً، تحقق منهما قبل إتمام البيع.');}catch(e){notify(e.message||'تعذر حفظ المنتج')}finally{setPosEditBusy(false)}};
 const [usdRate,setUsdRate]=useState(1),[usdRateDraft,setUsdRateDraft]=useState('1'),[usdRateBusy,setUsdRateBusy]=useState(false); useEffect(()=>{supabase.rpc('admin_get_currency_settings').then(r=>{if(!r.error){const v=Number(r.data?.usd_to_syp||1);setUsdRate(v);setUsdRateDraft(String(v))}})},[]); const saveUsdRate=async()=>{const v=Number(usdRateDraft);if(!Number.isFinite(v)||v<=0)return notify('سعر الصرف يجب أن يكون أكبر من صفر');setUsdRateBusy(true);try{const {data,error}=await supabase.rpc('admin_set_usd_to_syp_rate',{p_rate:v,p_note:'تعديل من إعدادات نقطة البيع'});if(error)throw error;setUsdRate(Number(data?.usd_to_syp||v));notify('تم تحديث سعر الصرف. أسعار المنتجات المحفوظة بالدولار ستتحدث تلقائياً دون تعديل قيمتها الأصلية.')}catch(e){notify(e?.message||'تعذر تحديث سعر الصرف')}finally{setUsdRateBusy(false)}};
 const [discountType,setDiscountType]=useState(()=>draft?.discountType||'amount'),[discountInput,setDiscountInput]=useState(()=>draft?.discountInput||'0');
 const [paymentMethod,setPaymentMethod]=useState(()=>draft?.paymentMethod||'cash'),[debtorQ,setDebtorQ]=useState(''),[debtors,setDebtors]=useState([]),[selectedDebtor,setSelectedDebtor]=useState(()=>draft?.selectedDebtor||null),[newDebtor,setNewDebtor]=useState({name:'',phone:'',address:'',notes:''}),[newDebtorOpen,setNewDebtorOpen]=useState(false);
 const [posSettings,setPosSettings]=useState(()=>{try{return {defaultQty:Math.max(0,Number(localStorage.getItem('pos_default_qty')??1)),defaultPart:Math.max(0,Number(localStorage.getItem('pos_default_part')??0))}}catch{return {defaultQty:1,defaultPart:0}}});
 const readLocalQuickItems=()=>{try{const v=JSON.parse(localStorage.getItem('pos_quick_items_v1')||'[]');return Array.isArray(v)?v.filter(x=>x&&x.id&&x.name).map(x=>({...x,section:[1,2,3].includes(Number(x.section))?Number(x.section):1})).slice(0,30):[]}catch{return []}};
 const [quickItems,setQuickItems]=useState(readLocalQuickItems);
 const [quickTab,setQuickTab]=useState(1);
 const [quickManageOpen,setQuickManageOpen]=useState(false),[quickSearch,setQuickSearch]=useState(''),[quickResults,setQuickResults]=useState([]),[quickBusy,setQuickBusy]=useState(false),[quickError,setQuickError]=useState('');
 const [quickSyncReady,setQuickSyncReady]=useState(false),[quickSyncError,setQuickSyncError]=useState('');
 const quickUserRef=useRef(null),quickSavedRef=useRef('');
 useEffect(()=>{
  let cancelled=false;
  (async()=>{try{
   const {data:authData,error:authError}=await supabase.auth.getUser();if(authError)throw authError;
   const uid=authData?.user?.id;if(!uid)throw new Error('لا توجد جلسة مستخدم');
   const {data,error}=await supabase.from('pos_shortcut_preferences').select('items').eq('user_id',uid).maybeSingle();
   if(error)throw error;
   if(cancelled)return;
   quickUserRef.current=uid;
   const local=readLocalQuickItems();
   if(data){const server=Array.isArray(data.items)?data.items.filter(x=>x&&x.id&&x.name).slice(0,30):[];quickSavedRef.current=JSON.stringify(server);setQuickItems(server)}
   else if(local.length){const {error:saveError}=await supabase.from('pos_shortcut_preferences').upsert({user_id:uid,items:local,updated_at:new Date().toISOString()},{onConflict:'user_id'});if(saveError)throw saveError;if(cancelled)return;quickSavedRef.current=JSON.stringify(local);setQuickItems(local)}
   else{quickSavedRef.current='[]';setQuickItems([])}
   setQuickSyncReady(true);setQuickSyncError('');
  }catch(e){if(!cancelled){setQuickSyncError('تعذّر مزامنة الاختصارات مع قاعدة البيانات. لم تُحذف الاختصارات المحلية.');console.warn('POS shortcut sync load',e)}}})();
  return()=>{cancelled=true};
 },[]);
 useEffect(()=>{
  try{localStorage.setItem('pos_quick_items_v1',JSON.stringify(quickItems))}catch(e){console.warn('quick POS items storage',e)}
  if(!quickSyncReady||!quickUserRef.current)return;
  const snapshot=JSON.stringify(quickItems);if(snapshot===quickSavedRef.current)return;
  let cancelled=false;
  const timer=setTimeout(async()=>{const {error}=await supabase.from('pos_shortcut_preferences').upsert({user_id:quickUserRef.current,items:quickItems,updated_at:new Date().toISOString()},{onConflict:'user_id'});if(cancelled)return;if(error){setQuickSyncError('تعذّر حفظ الاختصارات على الخادم؛ النسخة المحلية محفوظة.');console.warn('POS shortcut sync save',error)}else{quickSavedRef.current=snapshot;setQuickSyncError('')}},450);
  return()=>{cancelled=true;clearTimeout(timer)};
 },[quickItems,quickSyncReady]);
 const searchQuickItems=async(term)=>{const t=String(term||'').trim();setQuickSearch(term);setQuickError('');if(!t){setQuickResults([]);return}setQuickBusy(true);try{const {data,error}=await supabase.rpc('admin_search_pos_products_cost_v1',{p_query:t,p_limit:30});if(error)throw error;setQuickResults(data||[])}catch(e){setQuickResults([]);setQuickError(e?.message||'تعذر البحث عن الصنف')}finally{setQuickBusy(false)}};
 const assignQuickItem=(p,section)=>{setQuickItems(old=>{const target=Number(section);if(![1,2,3].includes(target))return old;const existing=old.find(x=>x.id===p.id);if(existing&&Number(existing.section||1)===target)return old.filter(x=>x.id!==p.id);if(old.filter(x=>x.id!==p.id&&Number(x.section||1)===target).length>=10){notify('اللائحة '+target+' ممتلئة (10 خانات)');return old}if(existing)return old.map(x=>x.id===p.id?{...x,section:target}:x);return [...old,{id:p.id,name:p.name,barcode:p.barcode||'',strength:p.strength||'',dosage_form:p.dosage_form||'',sale_price:Number(p.sale_price_syp??p.sale_price??0),section:target}]})};
 const toggleQuickItem=(p)=>assignQuickItem(p,quickTab);
 const addQuickItem=async(f)=>{setQuickBusy(true);try{const term=f.barcode||f.name;const {data,error}=await supabase.rpc('admin_search_pos_products_cost_v1',{p_query:term,p_limit:30});if(error)throw error;const p=(data||[]).find(x=>x.id===f.id);if(!p)throw new Error('لم يعد الصنف متاحاً في البحث. افتح إعدادات القائمة واحذفه أو أعد إضافته.');add(p)}catch(e){notify(e?.message||'تعذر إضافة الصنف')}finally{setQuickBusy(false)}};
 const focusSearch=()=>{window.setTimeout(()=>searchInputRef.current?.focus(),40)};
 const search=async(term='')=>{const t=String(term||'').trim();const requestId=++searchRequestRef.current;if(!t){setProducts([]);setErr('');setLoading(false);return}setLoading(true);setErr('');try{const {data,error}=await supabase.rpc('admin_search_pos_products_cost_v1',{p_query:t,p_limit:30});if(error)throw error;if(requestId!==searchRequestRef.current)return;if(String(q||'').trim()!==t)return;setProducts(data||[])}catch(e){if(requestId!==searchRequestRef.current)return;setProducts([]);setErr(e?.message||'تعذر البحث عن المنتج')}finally{if(requestId===searchRequestRef.current)setLoading(false)}};
 const clearIfEmpty=e=>{const v=e.target.value;searchRequestRef.current++;setQ(v);setProducts([]);setErr('')};
 useEffect(()=>{const t=setTimeout(()=>search(q),70);return()=>clearTimeout(t)},[q]);
 useEffect(()=>{if(paymentMethod==='credit'){supabase.rpc('admin_search_debtors',{p_query:debtorQ}).then(r=>{if(!r.error)setDebtors(r.data||[])})}},[debtorQ,paymentMethod]);
 useEffect(()=>{if(!cart.length){clearPosDraft();return}writePosDraft({version:1,cart,paymentMethod,selectedDebtor:paymentMethod==='credit'?selectedDebtor:null,discountType,discountInput,savedAt:new Date().toISOString()})},[cart,paymentMethod,selectedDebtor,discountType,discountInput]);
 // Keep the POS input ready for rapid repeated USB-scanner scans. No barcode is suppressed/deduplicated.
 useEffect(()=>{if(!cart.length)return;focusSearch()},[cart.length]);
 useEffect(()=>{
  let buffer=''; let lastAt=0;
  const onGlobalScannerKey=e=>{
   if(scanOpen)return;
   const target=e.target;
   const typingTarget=target && (target.tagName==='INPUT'||target.tagName==='TEXTAREA'||target.isContentEditable);
   if(typingTarget)return;
   const now=Date.now();
   if(e.key==='Enter'){
    const code=buffer.trim(); buffer=''; lastAt=0;
    if(code.length>=4){e.preventDefault();addScannedBarcode(code)}
    return;
   }
   if(e.ctrlKey||e.altKey||e.metaKey||e.key.length!==1)return;
   if(now-lastAt>180)buffer='';
   if(/[0-9A-Za-z]/.test(e.key))buffer+=e.key;
   lastAt=now;
  };
  window.addEventListener('keydown',onGlobalScannerKey);
  return()=>window.removeEventListener('keydown',onGlobalScannerKey);
 },[scanOpen]);
 const add=p=>{const basePrice=Number(p.sale_price||0);const operationalPrice=Number(p.sale_price_syp??(p.sale_currency==='USD'?basePrice*Number(p.current_fx_rate||1):basePrice));p={...p,sale_price:operationalPrice,base_sale_price:basePrice,sale_currency:p.sale_currency||'SYP'};const stock=Math.max(0,Number(p.stock)||0);if(stock<=0){supabase.rpc('admin_pos_stock_unavailable_reason',{p_product_id:p.id}).then(({data,error})=>{notify(!error&&data?data:'هذا المنتج لا يملك رصيداً متاحاً للبيع. تحقق من الكمية وتاريخ صلاحية الدفعات في المخزون.')});return}let defaultQty=Math.max(0,Number(posSettings.defaultQty)||0),defaultPart=Math.max(0,Number(posSettings.defaultPart)||0);const ppu=Math.max(1,Math.floor(Number(p.parts_per_unit)||1));if(defaultQty+(defaultPart/ppu)>stock+0.000001){const alreadyInCart=cart.find(i=>i.id===p.id);const reserved=alreadyInCart?(Math.max(0,Number(alreadyInCart.qty)||0)+Math.max(0,Number(alreadyInCart.part)||0)/ppu):0;const remaining=Math.max(0,stock-reserved);const availableParts=Math.floor((remaining+0.000001)*ppu);if(ppu>1&&availableParts>0){defaultQty=Math.floor(availableParts/ppu);defaultPart=availableParts%ppu}else return notify(`لا يمكن إضافة الكمية المطلوبة من «${p.name}». الرصيد المتاح: ${stock}${ppu===1?'؛ تأكد من إعداد عدد الأجزاء في بطاقة المنتج.':''}`)}searchRequestRef.current++;setProducts([]);setQ('');setCart(c=>{const x=c.find(i=>i.id===p.id);if(!x)return [...c,{...p,base_sale_price:Number(p.sale_price||0),part:defaultPart,qty:defaultQty}];const nextQty=Number(x.qty||0)+defaultQty;const nextPart=Number(x.part||0)+defaultPart;const totalRequested=nextQty+(nextPart/ppu);if(totalRequested>stock+0.000001){notify(`لا يمكن تجاوز رصيد «${p.name}». المتاح: ${stock}`);return c}return c.map(i=>i.id===p.id?{...i,qty:nextQty,part:nextPart}:i)});focusSearch()};
 const addFirstResult=async()=>{const t=q.trim();if(!t)return;if(scanBusyRef.current)return;scanBusyRef.current=true;try{if(products.length){add(products[0]);return}setLoading(true);const {data,error}=await supabase.rpc('admin_search_pos_products_cost_v1',{p_query:t,p_limit:30});if(error)throw error;const list=data||[];if(list[0])add(list[0]);else setErr('لا توجد مادة مطابقة للبحث')}catch(e){setErr(e?.message||'تعذر البحث عن المنتج')}finally{setLoading(false);scanBusyRef.current=false;focusSearch()}};
 const addScannedBarcode=async code=>{
  const term=String(code||'').trim();
  if(!term||scanBusyRef.current)return;
  searchRequestRef.current++;
  setQ('');setProducts([]);setErr('');
  scanBusyRef.current=true;
  setLoading(true);
  const resolved=supabase.rpc('admin_resolve_product_barcode',{p_barcode:term})
   .then(result=>result,error=>({error}));
  try{
   const {data,error}=await supabase.rpc('admin_search_pos_products_cost_v1',{p_query:term,p_limit:30});
   if(error)throw error;
   const rows=data||[];
   let exact=rows.find(product=>product.barcode===term);
   if(!exact){
    const {data:id,error:resolveError}=await resolved;
    if(resolveError)throw resolveError;
    exact=rows.find(product=>product.id===id);
   }
   if(!exact)throw new Error(`لم يتم العثور على منتج بالباركود: ${term}`);
   add(exact);
  }catch(error){
   setErr(error?.message||'تعذر قراءة الباركود');
  }finally{
   setLoading(false);scanBusyRef.current=false;focusSearch();
  }
 };
 const savePosSettings=()=>{const next={defaultQty:Math.max(0,Number(posSettings.defaultQty)||0),defaultPart:Math.max(0,Number(posSettings.defaultPart)||0)};setPosSettings(next);try{localStorage.setItem('pos_default_qty',String(next.defaultQty));localStorage.setItem('pos_default_part',String(next.defaultPart))}catch{}setSettingsOpen(false)};
 const openCard=async(p)=>{setCardProduct(p);setCardLoading(true);setCardError('');setCardBatches([]);setCardPurchases([]);try{const {data,error}=await supabase.rpc('admin_product_batch_trace',{p_product_id:p.id});if(error)throw error;const rows=data||[];setCardBatches(rows);setCardPurchases(rows.map(b=>({id:b.id,invoice_number:b.invoice_number,supplier_name:b.supplier_name,expiry_date:b.expiry_date,quantity:b.quantity,received_date:b.received_date,purchase_price:b.purchase_price})));}catch(e){setCardError(e.message||'تعذر قراءة فواتير الشراء المرتبطة')}finally{setCardLoading(false)}};
 const updatePartDraft=(id,value)=>setCart(c=>c.map(i=>i.id===id?{...i,part:value}:i));
 const commitPart=(id)=>setCart(c=>c.map(i=>{if(i.id!==id)return i;const stock=Math.max(0,Number(i.stock)||0),ppu=Math.max(1,Math.floor(Number(i.parts_per_unit)||1)),qty=Math.max(0,Number(i.qty)||0);let part=Math.max(0,Math.floor(Number(i.part)||0));const maxPart=Math.max(0,ppu-1);if(part>maxPart){part=maxPart;notify(`عدد الأجزاء يجب أن يكون من 0 إلى ${maxPart} لأن العلبة تحتوي ${ppu} جزءاً`)}if(qty+(part/ppu)>stock+0.000001){part=Math.max(0,Math.floor((stock-qty)*ppu));notify(`لا يمكن تجاوز رصيد «${i.name}». الرصيد المتاح: ${stock}`)}return {...i,part}}));
 const updateRow=(id,key,value)=>setCart(c=>c.map(i=>{if(i.id!==id)return i;if(key==='sale_price')return {...i,sale_price:Math.max(0,Number(value)||0)};const stock=Math.max(0,Number(i.stock)||0),ppu=Math.max(1,Math.floor(Number(i.parts_per_unit)||1));let qty=Math.max(0,Number(i.qty)||0),part=Math.max(0,Math.floor(Number(i.part)||0));const requested=Math.max(0,Number(value)||0);if(key==='qty')qty=requested;const totalQty=qty+(part/ppu);if(totalQty>stock+0.000001){qty=Math.max(0,stock-(part/ppu));notify(`لا يمكن تجاوز رصيد «${i.name}». الرصيد المتاح: ${stock}`)}return {...i,qty,part}}));
 const remove=id=>{setCart(c=>c.filter(i=>i.id!==id));focusSearch()};
 const cancelInvoice=()=>{if(!cart.length)return;if(!confirm('إلغاء الفاتورة الحالية وحذف جميع أصنافها؟'))return;setCart([]);setPaymentMethod('cash');setSelectedDebtor(null);setDebtorQ('');setDiscountInput('0');setDiscountType('amount');clearPosDraft();focusSearch()};
 const totalFor=x=>Number(x.sale_price||0)*(Number(x.qty||0)+(Number(x.part||0)/Math.max(1,Number(x.parts_per_unit||1))));
 const total=cart.reduce((a,x)=>a+totalFor(x),0);
 const discountValue=Number(discountInput);
 const discountAmount=discountType==='percent'?total*discountValue/100:discountValue;
 const validDiscount=discountInput.trim()!==''&&Number.isFinite(discountValue)&&discountValue>=0&&(discountType!=='percent'||discountValue<=100)&&discountAmount<=total+0.000001;
 const netTotal=Math.max(0,total-(validDiscount?discountAmount:0));
 const [createDebtor,creatingDebtor]=useSingleSubmission(async()=>{if(!newDebtor.name.trim())return notify('أدخل اسم المتدين');const {data,error}=await supabase.rpc('admin_create_debtor',{p_name:newDebtor.name.trim(),p_phone:newDebtor.phone.trim()||null,p_address:newDebtor.address.trim()||null,p_notes:newDebtor.notes.trim()||null});if(error)return notify(error.message);setNewDebtorOpen(false);setNewDebtor({name:'',phone:'',address:'',notes:''});const r=await supabase.rpc('admin_search_debtors',{p_query:newDebtor.name.trim()});const found=(r.data||[])[0];if(found)setSelectedDebtor(found);focusSearch()});
 const [complete,completingSale]=useSingleSubmission(async()=>{if(!cart.length)return notify('الفاتورة فارغة');if(!validDiscount)return notify('الخصم غير صالح أو يتجاوز إجمالي الفاتورة');if(paymentMethod==='credit'&&!selectedDebtor)return notify('اختر المتدين أو أنشئ ملفاً جديداً');const items=cart.map(x=>({product_id:x.id,quantity:Number(x.qty||0)+(Number(x.part||0)/Math.max(1,Number(x.parts_per_unit||1))),unit_price:Number(x.sale_price||0),base_unit_price:Number(x.base_sale_price??x.sale_price??0)})).filter(x=>x.quantity>0);for(const it of items){const row=cart.find(x=>x.id===it.product_id);if(row&&it.quantity>Number(row.stock)+0.000001)return notify(`الكمية المطلوبة من «${row.name}» أكبر من الرصيد المتاح (${row.stock})`)}const {data,error}=await supabase.rpc('complete_sale_accounting_currency',{p_currency:'SYP',p_debtor_id:paymentMethod==='credit'?selectedDebtor.id:null,p_discount:Number(discountAmount.toFixed(2)),p_fx_rate:null,p_items:items,p_notes:null,p_payment_method:paymentMethod});if(error)return notify(error.message);
 let saleNumber=null;
 if(data?.sale_id){
  try{
   const nr=await supabase.rpc('admin_get_sale_invoice_number_v1',{p_sale_id:data.sale_id});
   if(!nr.error&&nr.data)saleNumber=nr.data;
  }catch(error){
   console.warn('Could not load completed sale invoice number',error);
  }
 }
 setLastSaleNumber(saleNumber||'غير متاح');
 setLastReceipt({
   title:uiText('إيصال البيع')+(saleNumber?' · '+String(saleNumber).padStart(2,'0'):''),
   columns:['الصنف','الكمية','الأجزاء','سعر المبيع','الإجمالي'].map(uiText),
   rows:cart.filter(row=>Number(row.qty)||Number(row.part)).map(row=>[row.name,row.qty||0,row.part||0,money(row.sale_price),money(totalFor(row))]),
   total:uiText('خصم الفاتورة')+' '+money(discountAmount)+' SYP · '+uiText('الصافي')+' '+money(data?.total??netTotal)+' SYP'
 });
 const paymentMessage=paymentMethod==='cash'?`نقداً — ${money(data?.total??netTotal)} ل.س إلى الصندوق`:`بالدين — ${money(total)} ل.س إلى حساب ${selectedDebtor.name}`;
 notify(`تم البيع بنجاح | ${saleNumber?'فاتورة رقم '+String(saleNumber).padStart(2,'0'):'تعذر جلب رقم الفاتورة'} | ${paymentMessage}`);setCart([]);setSelectedDebtor(null);setDebtorQ('');setDiscountInput('0');setDiscountType('amount');clearPosDraft();search(q);focusSearch()});
 const startScan=async()=>{if(!('BarcodeDetector' in window))return notify('هذا المتصفح لا يدعم تصوير الباركود. استخدم قارئ باركود USB أو أدخل الرقم يدوياً.');setScanOpen(true);try{const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});const video=document.getElementById('barcodeVideo');video.srcObject=stream;await video.play();const detector=new BarcodeDetector({formats:['ean_13','ean_8','code_128','upc_a','upc_e']});const loop=async()=>{if(!document.getElementById('barcodeVideo')){stream.getTracks().forEach(t=>t.stop());return}try{const codes=await detector.detect(video);if(codes[0]?.rawValue){clearInterval(id);setScanOpen(false);stream.getTracks().forEach(t=>t.stop());await addScannedBarcode(codes[0].rawValue)}}catch{}};let id=setInterval(loop,300);setTimeout(()=>clearInterval(id),20000)}catch(e){setScanOpen(false);notify('تعذر تشغيل الكاميرا. تحقق من صلاحية الكاميرا.')}};
 const onSearchKey=async e=>{if(e.key!=='Enter')return;e.preventDefault();const t=String(q||'').trim();if(!t)return;if(/^\d{4,}$/.test(t)){await addScannedBarcode(t);return}await addFirstResult()};
 const refreshPos=async()=>{
  const stockById=new Map();
  const refreshStock=async item=>{
   const {data,error}=await supabase.rpc('admin_search_pos_products_cost_v1',{
    p_query:item.barcode||item.name,p_limit:30
   });
   if(error)throw error;
   const match=(data||[]).find(product=>product.id===item.id);
   if(match)stockById.set(item.id,Number(match.stock));
  };
  const refreshCurrency=async()=>{
   const {data,error}=await supabase.rpc('admin_get_currency_settings');
   if(error)throw error;
   const rate=Number(data?.usd_to_syp);
   if(Number.isFinite(rate)&&rate>0)setUsdRate(rate);
  };
  const refreshCartStock=async()=>{
   for(let i=0;i<cart.length;i+=8)await Promise.all(cart.slice(i,i+8).map(refreshStock));
   if(stockById.size)setCart(items=>items.map(item=>stockById.has(item.id)
    ? {...item,stock:stockById.get(item.id)} : item));
  };
  const refreshDebtors=async()=>{
   if(paymentMethod!=='credit')return;
   const {data,error}=await supabase.rpc('admin_search_debtors',{p_query:debtorQ});
   if(error)throw error;
   setDebtors(data||[]);
  };
  const results=await Promise.allSettled([refreshCurrency(),refreshCartStock(),refreshDebtors(),search(q)]);
  const failure=results.find(result=>result.status==='rejected');
  if(failure)throw failure.reason;
 };
 return <>
 <div className="posV440 posClassic posCompactStation">
  <div className="posWorkspace posWorkspaceWithShortcuts">
  <aside className="posShortcutSidebar" aria-label={uiText("اختصارات الأدوية السريعة")}>
   <div className="posShortcutHead"><b>{uiText("اختصارات الأدوية")}</b><button type="button" className="secondaryAction miniBtn" onClick={()=>{setQuickTab(quickTab);setQuickManageOpen(true)}}>{uiText("⚙ إدارة")}</button></div>
   {quickSyncError&&<div role="status" className="error" style={{fontSize:11,padding:6}}>{quickSyncError}</div>}
   <div className="posShortcutTabs" role="tablist" aria-label={uiText("لوائح الاختصارات")}>{[1,2,3].map(t=><button key={t} type="button" role="tab" aria-selected={quickTab===t} className={quickTab===t?'active':''} onClick={()=>setQuickTab(t)}>{uiText("لائحة ")}{t}</button>)}</div>
   <div className="posShortcutSlots">{Array.from({length:10},(_,i)=>{const item=quickItems.filter(x=>Number(x.section||1)===quickTab)[i];return item?<button key={quickTab+'-'+i} type="button" className="posShortcutSlot populated" disabled={quickBusy} title={item.name} onClick={()=>addQuickItem(item)}><span className="posShortcutIndex">{i+1}</span><span className="posShortcutName">{item.name}</span><small>{[item.strength,item.dosage_form].filter(Boolean).join(' · ')}</small></button>:<button key={quickTab+'-'+i} type="button" className="posShortcutSlot empty" onClick={()=>{setQuickManageOpen(true);setQuickSearch('');setQuickResults([])}}><span className="posShortcutIndex">{i+1}</span><span>{uiText("+ إضافة دواء")}</span></button>})}</div>
   <small className="posShortcutHelp">{uiText("الضغط على الدواء يضيفه مباشرة إلى فاتورة البيع، مع التحقق من السعر والمخزون.")}</small>
  </aside>
  <div className="posInvoiceColumn" style={{direction:"rtl",minWidth:0,width:"100%",maxWidth:"100%",boxSizing:"border-box"}}><div className="card posInvoice"><div className="cardHead posStationHeader"><div className="posStationTitle"><span className="posStationIcon"><Receipt size={21}/></span><div><h2>{uiText("فاتورة البيع")}</h2><p>{cart.length?`${cart.length} صنف`:uiText("الفاتورة فارغة")}</p></div></div><div className="posInvoiceHeadActions"><RefreshButton refresh={refreshPos}/>{lastReceipt&&<button type="button" onClick={()=>printAdminDocument('receipt',lastReceipt)}>{uiText('طباعة آخر إيصال')}</button>}{cart.length>0&&<button className="secondaryAction dangerAction" onClick={cancelInvoice}><Trash2/>{uiText(" إلغاء الفاتورة")}</button>}</div></div><section className="posStationSearch" aria-label={uiText("البحث وإضافة الأصناف")}><div className="posTopBar"><div className="posSearchBar"><div className="search posSearchInput"><Search/><input ref={searchInputRef} autoFocus value={q} onChange={clearIfEmpty} onKeyDown={onSearchKey} placeholder={uiText("الباركود أو اسم المادة أو المادة الفعالة…")}/><button className="scanBtn" onClick={startScan}><ScanLine/>{uiText(" تصوير باركود")}</button></div>{q&&<button className="secondaryAction" onClick={()=>{setQ('');setProducts([]);focusSearch()}}>{uiText("مسح البحث")}</button>}</div><button className="posSettingsBtn" onClick={()=>setSettingsOpen(true)}>{uiText("⚙️ إعدادات نقطة البيع")}</button></div>
  <div className="posDefaultsHint">{uiText("سعر الصرف الحالي: ")}<b>{money(usdRate)}</b>{uiText(" ل.س / $   •   الافتراضي: ")}<b>{posSettings.defaultQty}</b>{uiText(" علبة + ")}<b>{posSettings.defaultPart}</b>{uiText(" جزء")}</div>{loading&&<div className="muted posHint">{uiText("جارٍ البحث…")}</div>}{err&&<div className="errorBox posHint">{err}</div>}
  {q&&<div className="posSearchPopup posStationResults"><div className="posPopupHead"><div><b>{uiText("🔎 نتائج البحث")}</b><span>{uiText("البحث بالباركود أو الاسم أو المادة الفعالة • Enter يضيف أول نتيجة")}</span></div><Search size={18}/></div>{!loading&&!err&&!products.length?<div className="posPopupEmpty">{uiText("لا توجد مادة مطابقة للبحث.")}</div>:<div className="posResultScroll" role="region" aria-label={uiText("قائمة الأدوية المطابقة")} tabIndex={0}>{products.map((p,i)=><div role="button" tabIndex={0} className="posPopupItem" key={p.id} onClick={()=>add(p)} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();add(p)}}}><span className="posPopupIndex">{i+1}</span><span className="posPopupMain"><b>{p.name||'—'} <em>{[p.strength,p.dosage_form].filter(Boolean).join(' • ')||''}</em></b><small>{uiText("المادة الفعالة: ")}{p.active_ingredient||'—'}</small></span><span className="posPopupMeta"><small>{uiText("باركود: ")}{p.barcode||'—'}</small><small>{uiText("الرصيد: ")}<b>{money(p.stock)}</b></small><small>{uiText("الصلاحية: ")}<b>{p.expiry_date||'—'}</b></small></span><span className="posPopupPrice">{money(p.sale_price_syp??p.sale_price)}<small>{uiText("ل.س")}</small>{p.sale_currency==='USD'&&<small className="posUsdHint">{money(p.sale_price)} $</small>}</span><span className="posPopupActions"><button type="button" className="secondaryAction miniBtn" onClick={e=>{e.stopPropagation();openCard(p)}}>{uiText("بطاقة")}</button><button type="button" className="secondaryAction miniBtn" onKeyDown={e=>e.stopPropagation()} onClick={e=>{e.stopPropagation();setAlternativesProduct(p)}}>{uiText("البدائل")}</button><span className="primary miniBtn">{uiText("إضافة")}</span></span></div>)}</div>}</div>}</section><div className="tableWrap posCompactTable" tabIndex={0} aria-label={uiText("أصناف فاتورة البيع")}><table className="posTable invoiceTable"><thead><tr><th>{uiText("م")}</th><th>{uiText("الباركود")}</th><th>{uiText("اسم المادة")}</th><th>{uiText("الرصيد")}</th><th>{uiText("جزء")}</th><th>{uiText("الكمية")}</th><th>{uiText("الصافي / قطعة")}</th><th>{uiText("الإجمالي")}</th><th>{uiText("رأس المال / سعر الشراء (USD)")}</th><th>{uiText("الصلاحية")}</th><th></th></tr></thead><tbody>{cart.map((x,i)=><tr key={x.id}><td>{i+1}</td><td>{x.barcode||'—'}</td><td><button className="posProductName" onClick={()=>openCard(x)}>{x.name} <span>{[x.strength,x.dosage_form].filter(Boolean).join(' • ')}</span></button><small>{uiText("المادة الفعالة: ")}{x.active_ingredient||'—'}</small></td><td>{money(x.stock)}</td><td><div className="posPartEditor"><input className="qtyInput partInput" type="number" min="0" max={Math.max(0,Math.floor(Number(x.parts_per_unit||1))-1)} step="1" inputMode="numeric" value={x.part??0} disabled={Number(x.parts_per_unit||1)<=1} title={Number(x.parts_per_unit||1)<=1?uiText("فعّل تجزئة العبوة من بطاقة المنتج وحدد عدد الأجزاء أولاً"):`عدد الأجزاء بالعبوة: ${Math.floor(Number(x.parts_per_unit||1))}`} onChange={e=>updatePartDraft(x.id,e.target.value)} onBlur={()=>commitPart(x.id)} onKeyDown={e=>{if(e.key==='Enter')e.currentTarget.blur()}} aria-label={`عدد الأجزاء من ${x.name}`}/><small>{Number(x.parts_per_unit||1)>1?`من ${Math.floor(Number(x.parts_per_unit||1))-1}`:uiText("حدّد أجزاء العبوة")}</small></div></td><td><input className="qtyInput" type="number" min="0" value={x.qty} onChange={e=>updateRow(x.id,'qty',e.target.value)}/></td><td><div className="posNetPriceEdit"><input className="qtyInput posPriceInput" type="number" min="0" step="0.01" value={x.sale_price??0} onChange={e=>updateRow(x.id,'sale_price',e.target.value)} title={uiText("تعديل سعر هذه البيعة فقط")}/><small>{Number(x.sale_price||0)!==Number(x.base_sale_price??x.sale_price??0)?`الأصلي ${money(x.base_sale_price??x.sale_price??0)}`:uiText("السعر الأساسي")}</small></div></td><td><b>{money(totalFor(x))}</b></td><td>{Number(x.purchase_cost_usd)>0?money(Number(x.purchase_cost_usd))+' $':<span className="warnPill">{uiText("يحتاج تصحيح سعر الشراء")}</span>}</td><td>{x.expiry_date||'—'}</td><td><button className="iconBtn danger" onClick={()=>remove(x.id)}><Trash2/></button></td></tr>)}</tbody></table>{!cart.length&&<div className="emptyCart posEmpty"><ShoppingCart size={24} aria-hidden="true"/><b>{uiText("الفاتورة فارغة")}</b><span>{uiText("ابحث عن دواء أو امسح الباركود لإضافته.")}</span></div>}</div>
  {cart.length>0&&<section className="posCompactCheckout" aria-label={uiText("ملخص الفاتورة والدفع")}>
   <div className="posCheckoutSummary">
    <div className="posCheckoutMetric"><span>{uiText("الأصناف")}</span><b>{cart.length}</b></div>
    <div className="posCheckoutMetric"><span>{uiText("قبل الخصم")}</span><b>{money(total)}{uiText(" ل.س")}</b></div>
    <div className="posInvoiceDiscount"><label htmlFor="pos-discount-type">{uiText("خصم الفاتورة")}</label><select id="pos-discount-type" value={discountType} onChange={e=>setDiscountType(e.target.value)}><option value="amount">{uiText("مبلغ ثابت (ل.س)")}</option><option value="percent">{uiText("نسبة مئوية (%)")}</option></select><input aria-label={uiText("قيمة خصم الفاتورة")} type="number" inputMode="decimal" min="0" max={discountType==='percent'?100:Math.max(0,total)} step="0.01" value={discountInput} onChange={e=>setDiscountInput(e.target.value)}/>{!validDiscount&&<small role="alert" className="danger">{uiText("الخصم يجب أن يكون بين صفر وإجمالي الفاتورة (أو 100%).")}</small>}</div>
    <div className="posCheckoutMetric posCheckoutNet"><span>{uiText("الصافي")}</span><strong>{money(netTotal)}{uiText(" ل.س")}</strong></div>
   </div>
   <div className="posCheckoutActions">
    <div className="paymentModes" aria-label={uiText("طريقة الدفع")}>
     <button type="button" aria-pressed={paymentMethod==='cash'} className={paymentMethod==='cash'?'active':''} onClick={()=>setPaymentMethod('cash')}>{uiText("نقداً")}</button>
     <button type="button" aria-pressed={paymentMethod==='credit'} className={paymentMethod==='credit'?'active':''} onClick={()=>{setPaymentMethod('credit');if(!selectedDebtor)setDebtorPickerOpen(true)}}>{uiText("بالدين")}</button>
    </div>
    <button type="button" ref={debtorPickerButton} className="secondaryAction posCheckoutDebtor" disabled={paymentMethod!=='credit'} onClick={()=>setDebtorPickerOpen(true)} title={paymentMethod==='credit'?selectedDebtor?.name:undefined}>
     {paymentMethod==='credit'?(selectedDebtor?.name||'اختر المتدين'):uiText("دفع نقدي")}
    </button>
    <button type="button" className="primary posComplete" disabled={completingSale||!validDiscount||(paymentMethod==='credit'&&!selectedDebtor)} onClick={complete}>{completingSale?uiText("جارٍ إتمام البيع…"):uiText("إتمام البيع")}</button>
   </div>
  </section>}
 </div></div></div></div>
 {settingsOpen&&<Modal onClose={()=>setSettingsOpen(false)} title={uiText("إعدادات نقطة البيع والتسعير")}><label>{uiText("سعر الدولار مقابل الليرة السورية")}<input type="number" min="0.01" step="0.01" value={usdRateDraft} onChange={e=>setUsdRateDraft(e.target.value)}/><small className="muted">{uiText("يؤثر فقط على المنتجات التي عملتها USD. لا يتم تعديل سعرها المخزن.")}</small></label><button className="secondaryAction full" onClick={saveUsdRate} disabled={usdRateBusy}>{usdRateBusy?uiText("جارٍ الحفظ…"):uiText("حفظ سعر الصرف")}</button><label>{uiText("الكمية الافتراضية")}<input type="number" min="0" value={posSettings.defaultQty} onChange={e=>setPosSettings({...posSettings,defaultQty:e.target.value})}/></label><label>{uiText("الأجزاء الافتراضية")}<input type="number" min="0" value={posSettings.defaultPart} onChange={e=>setPosSettings({...posSettings,defaultPart:e.target.value})}/></label><button className="primary full" onClick={savePosSettings}>{uiText("حفظ")}</button></Modal>}
 {debtorPickerOpen&&createPortal(<Modal className="posDebtorPicker" title={uiText("اختيار المتدين")} onClose={closeDebtorPicker}>
  <div className="search"><Search/><input autoFocus aria-label={uiText("ابحث باسم المتدين")} value={debtorQ} onChange={e=>setDebtorQ(e.target.value)} placeholder={uiText("ابحث باسم المتدين…")}/></div>
  <div className="debtorResults">{debtors.map(d=><button type="button" key={d.id} onClick={()=>{setSelectedDebtor(d);setDebtorQ('');closeDebtorPicker()}}><b>{d.name}</b><span>{money(d.balance)}{uiText(" ل.س")}</span></button>)}</div>
  <button type="button" className="secondaryAction" onClick={()=>{setDebtorPickerOpen(false);setNewDebtorOpen(true)}}>{uiText("+ إضافة ملف متدين جديد")}</button>
 </Modal>,document.body)}
 {newDebtorOpen&&<Modal onClose={()=>setNewDebtorOpen(false)} title={uiText("إضافة ملف متدين")}><label>{uiText("الاسم *")}<input value={newDebtor.name} onChange={e=>setNewDebtor({...newDebtor,name:e.target.value})}/></label><label>{uiText("الهاتف")}<input value={newDebtor.phone} onChange={e=>setNewDebtor({...newDebtor,phone:e.target.value})}/></label><label>{uiText("العنوان")}<input value={newDebtor.address} onChange={e=>setNewDebtor({...newDebtor,address:e.target.value})}/></label><label>{uiText("ملاحظات")}<textarea value={newDebtor.notes} onChange={e=>setNewDebtor({...newDebtor,notes:e.target.value})}/></label><button className="primary full" onClick={createDebtor} disabled={creatingDebtor}>{creatingDebtor?uiText("جارٍ الحفظ…"):uiText("حفظ الملف")}</button></Modal>}
 {alternativesProduct&&<Modal onClose={()=>setAlternativesProduct(null)} title={`بدائل الدليل: ${alternativesProduct.name}`}><PosCatalogMatches key={alternativesProduct.id} product={alternativesProduct} supabase={supabase} money={money} autoLoad/></Modal>}
 {cardProduct&&<Modal onClose={()=>{setCardProduct(null);setPosEditForm(null)}} title={`تتبع المنتج: ${cardProduct.name}`}><div className="detailGrid"><div><b>{uiText("الباركود")}</b><span>{cardProduct.barcode||'—'}</span></div><div><b>{uiText("الرصيد عند الإضافة")}</b><span>{money(cardProduct.stock)}</span></div></div><button type="button" className="secondaryAction" disabled={cardLoading} onClick={openPosEdit}>{uiText("بطاقة المنتج — عرض وتعديل المعلومات")}</button><PosCatalogMatches key={cardProduct.id} product={cardProduct} supabase={supabase} money={money}/><p className="muted">{uiText("سجل الدفعات ومصدر الشراء من الدالة الإدارية المخصصة؛ قد توجد عدة دفعات لنفس الفاتورة. لا تُعدّل الكميات من هنا.")}</p>{cardLoading&&<p>{uiText("جارٍ تحميل معلومات الشراء…")}</p>}{cardError&&<div className="errorBox">{cardError}</div>}{!cardLoading&&<div className="tableWrap"><table><thead><tr><th>{uiText("فاتورة الشراء")}</th><th>{uiText("المورد")}</th><th>{uiText("تاريخ الاستلام")}</th><th>{uiText("صلاحية الدفعة")}</th><th>{uiText("الرصيد الحالي")}</th><th>{uiText("سعر شراء الدفعة")}</th></tr></thead><tbody>{cardPurchases.map(p=><tr key={p.id}><td>{p.invoice_number||'غير مرتبطة'}</td><td>{p.supplier_name||'—'}</td><td>{p.received_date||'—'}</td><td>{p.expiry_date||'—'}</td><td>{p.quantity??'—'}</td><td>{p.purchase_price??'—'}</td></tr>)}{!cardPurchases.length&&<tr><td colSpan="6">{uiText("لا توجد دفعات شراء مسجلة لهذا المنتج.")}</td></tr>}</tbody></table></div>}</Modal>}
 {posEditForm&&<ProductForm form={posEditForm} setForm={setPosEditForm} save={savePosEdit} close={()=>setPosEditForm(null)} edit={true} busy={posEditBusy} aliasCodes={posEditAliases} setAliasCodes={setPosEditAliases} suggestions={[]} asPortal={true} />}
 {quickManageOpen&&<Modal onClose={()=>setQuickManageOpen(false)} title={uiText("إعداد قائمة البيع السريع")}><p className="muted">{uiText("اختر صنفاً موجوداً في كتالوج الصيدلية. القائمة لا تنشئ صنفاً جديداً ولا تتجاوز المخزون؛ عند الضغط على الصنف تُجلب بياناته الحالية قبل إضافته للفاتورة.")}</p><div className="quickAssignIntro">{uiText("اختر رقم اللائحة بجانب أي دواء لإضافته فوراً. الضغط على نفس الرقم مرة ثانية يزيل الدواء، واختيار رقم آخر ينقله مباشرة.")}</div><label>{uiText("ابحث عن صنف لإضافته")}<input value={quickSearch} onChange={e=>searchQuickItems(e.target.value)} placeholder={uiText("اسم الصنف أو المادة الفعالة أو الباركود…")} autoFocus/></label>{quickBusy&&<p className="muted">{uiText("جارٍ البحث…")}</p>}{quickError&&<div className="errorBox">{quickError}</div>}<div className="quickManageResults">{quickResults.map(p=><div className="quickManageRow" key={p.id}><div><b>{p.name}</b><small>{[p.strength,p.dosage_form,p.active_ingredient].filter(Boolean).join(' • ')||'—'}{uiText(" · المتوفر ")}{money(p.stock)}</small></div><div className="quickAssignActions"><span className="quickAssignLabel">{quickItems.some(x=>x.id===p.id)?'مضاف للائحة '+Number(quickItems.find(x=>x.id===p.id)?.section||1):uiText("إضافة مباشرة إلى:")}</span><div className="quickAssignButtons">{[1,2,3].map(section=><button key={section} type="button" className={Number(quickItems.find(x=>x.id===p.id)?.section||0)===section?'quickAssignBtn selected':'quickAssignBtn'} aria-label={'إضافة '+p.name+' إلى اللائحة '+section} title={Number(quickItems.find(x=>x.id===p.id)?.section||0)===section?'إزالة من اللائحة '+section:'إضافة إلى اللائحة '+section} onClick={()=>assignQuickItem(p,section)}>{section}</button>)}</div></div></div>)}</div><h3>{uiText("الأصناف المثبتة (")}{quickItems.length}/30)</h3><div className="quickManageResults">{quickItems.map((f,i)=><div className="quickManageRow" key={f.id}><div><b>{i+1}. {f.name}</b><small>{f.barcode||'بدون باركود'}</small><label className="quickSectionSelect">{uiText("القسم ")}<select value={Number(f.section||1)} onChange={e=>setQuickItems(a=>{const section=Number(e.target.value);if(a.filter(x=>x.id!==f.id&&Number(x.section||1)===section).length>=10){notify('هذه اللائحة ممتلئة (10 خانات)');return a}return a.map(x=>x.id===f.id?{...x,section}:x)})}><option value={1}>{uiText("الأول")}</option><option value={2}>{uiText("الثاني")}</option><option value={3}>{uiText("الثالث")}</option></select></label></div><div className="quickManageActions"><button type="button" className="iconBtn" disabled={i===0} onClick={()=>setQuickItems(a=>{const b=[...a];[b[i-1],b[i]]=[b[i],b[i-1]];return b})} title={uiText("للأعلى")}>↑</button><button type="button" className="iconBtn" disabled={i===quickItems.length-1} onClick={()=>setQuickItems(a=>{const b=[...a];[b[i+1],b[i]]=[b[i],b[i+1]];return b})} title={uiText("للأسفل")}>↓</button><button type="button" className="iconBtn danger" onClick={()=>setQuickItems(a=>a.filter(x=>x.id!==f.id))} title={uiText("حذف")}>×</button></div></div>)}</div><button type="button" className="primary full" onClick={()=>setQuickManageOpen(false)}>{uiText("تم")}</button></Modal>}{scanOpen&&<div className="modal"><div className="modalBox"><button className="x" onClick={()=>{setScanOpen(false);focusSearch()}}>×</button><h2>{uiText("تصوير الباركود")}</h2><video id="barcodeVideo" className="barcodeVideo" playsInline/><p className="muted">{uiText("وجّه الكاميرا نحو الباركود. يمكنك مسح نفس الدواء عدة مرات متتالية.")}</p></div></div>}</>}

function Orders(){
 const [rows,setRows]=useState([]),[detail,setDetail]=useState(null),[busy,setBusy]=useState(false),[err,setErr]=useState('');
 const load=async()=>{setBusy(true);setErr('');try{const {data,error}=await supabase.rpc('get_admin_orders');if(error)throw error;setRows(Array.isArray(data)?data:[])}catch(e){setErr(e?.message||'تعذر تحميل الطلبات')}finally{setBusy(false)}};
 useEffect(()=>{load()},[]); const status=async(id,s)=>{setBusy(true);const {data,error}=await supabase.rpc('admin_update_order_status',{p_order_id:id,p_status:s});if(error){setBusy(false);notify(`تعذر تغيير حالة الطلب: ${error.message}`);return}setRows(current=>current.map(r=>r.id===id?{...r,status:data?.[0]?.status||s,updated_at:data?.[0]?.updated_at||new Date().toISOString()}:r));setDetail(current=>current&&current.id===id?{...current,status:data?.[0]?.status||s,updated_at:data?.[0]?.updated_at||new Date().toISOString()}:current);setBusy(false)}; const removeOrder=async(r)=>{if(!confirm(`حذف الطلب ${r.public_code||r.id} نهائياً؟\n\nسيتم حذف أصناف الطلب أيضاً، ولن يؤثر ذلك على سجل المبيعات.`))return;setBusy(true);try{const {data,error}=await supabase.rpc('admin_delete_order',{p_order_id:r.id});if(error)throw error;if(!data)throw new Error('لم يتم العثور على الطلب');setDetail(null);await load()}catch(e){notify(e?.message||'تعذر حذف الطلب')}finally{setBusy(false)}};
 const labels={new:'جديد',confirmed:'مقبول',preparing:'قيد التجهيز',ready:'جاهز',completed:'تم التسليم',cancelled:'ملغى'};
 return <><PageHead title={uiText("الطلبات")} sub={uiText("نظام طلبات حقيقي مع رقم طلب وحالات متابعة")} refresh={load}/>{err&&<div className="error" style={{marginBottom:15}}>{err}</div>}{busy&&<div className="notice">{uiText("جاري تحميل الطلبات…")}</div>}<div className="tableWrap"><table><thead><tr><th>{uiText("رقم الطلب")}</th><th>{uiText("العميل")}</th><th>{uiText("الهاتف")}</th><th>{uiText("الإجمالي")}</th><th>{uiText("الحالة")}</th><th>{uiText("التاريخ")}</th><th>{uiText("إجراء")}</th></tr></thead><tbody>{rows.map(r=><tr key={r.id} onClick={()=>setDetail(r)} className="clickRow"><td><b>{r.public_code||'—'}</b></td><td>{r.customer_name||'—'}</td><td>{r.customer_phone||'—'}</td><td>{money(r.total)}{uiText(" ل.س")}</td><td><select value={r.status} onClick={e=>e.stopPropagation()} onChange={e=>status(r.id,e.target.value)}>{Object.entries(labels).map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></td><td>{localDateTime(r.created_at)}</td><td><button className="iconBtn danger" title={uiText("حذف الطلب")} onClick={e=>{e.stopPropagation();removeOrder(r)}} disabled={busy}><Trash2/></button></td></tr>)}</tbody></table>{!busy&&!rows.length&&!err&&<div className="emptyCart">{uiText("لا توجد طلبات حالياً.")}</div>}</div>{detail&&<Modal onClose={()=>setDetail(null)} title={`الطلب ${detail.public_code||''}`}><div className="detailGrid"><div><b>{uiText("العميل")}</b><span>{detail.customer_name||'—'}</span></div><div><b>{uiText("الهاتف")}</b><span>{detail.customer_phone||'—'}</span></div><div><b>{uiText("العنوان")}</b><span>{detail.customer_address||'—'}</span></div></div><h3>{uiText("الأصناف")}</h3>{(detail.items||[]).map((i,idx)=><div className="line" key={idx}><span>{i.product_name||'—'} × {i.quantity}</span><b>{money(Number(i.unit_price||0)*Number(i.quantity||0))}</b></div>)}</Modal>}</>}
function Prescriptions(){const [rows,setRows]=useState([]),[file,setFile]=useState(null),[busy,setBusy]=useState(false),[detail,setDetail]=useState(null);const load=async()=>{const {data,error}=await supabase.from('prescriptions').select('*').order('created_at',{ascending:false}).limit(150);if(error)throw error;setRows(data||[])};useEffect(()=>{load().catch(console.warn)},[]);const upload=async()=>{if(!file)return notify('اختر ملفاً');setBusy(true);try{const {data:{user}}=await supabase.auth.getUser();const safe=file.name.replace(/[^a-zA-Z0-9._-]/g,'_');const path=`${workspace==='staff'?'staff/'+user.id:'admin'}/${crypto.randomUUID()}-${safe}`;let r=await supabase.storage.from('prescriptions').upload(path,file,{contentType:file.type});if(r.error)throw r.error;r=await supabase.from('prescriptions').insert({file_path:path,file_name:file.name,mime_type:file.type,file_size:file.size,created_by:user.id,status:'new'});if(r.error)throw r.error;setFile(null);await load();notify('تم رفع الوصفة')}catch(e){notify(e.message)}finally{setBusy(false)}};const view=async p=>{const {data,error}=await supabase.storage.from('prescriptions').createSignedUrl(p,300);if(error)notify(error.message);else window.open(data.signedUrl,'_blank','noopener,noreferrer')};const status=async(id,s)=>{const {error}=await supabase.from('prescriptions').update({status:s}).eq('id',id);if(error)notify(error.message);else load()};const labels={new:'جديدة',reviewing:'قيد المراجعة',ready:'تم تجهيزها',completed:'تم التسليم',rejected:'مرفوضة'};return <><PageHead title={uiText("الوصفات الطبية")} sub={uiText("وصفات العملاء مع دورة مراجعة واضحة")} refresh={load}/><div className="upload card"><input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={e=>setFile(e.target.files?.[0]||null)}/><button className="primary" onClick={upload} disabled={!file||busy}><Upload/>{uiText(" رفع وصفة إدارية")}</button></div><div className="tableWrap"><table><thead><tr><th>{uiText("العميل")}</th><th>{uiText("الهاتف")}</th><th>{uiText("الملف")}</th><th>{uiText("الحالة")}</th><th>{uiText("التاريخ")}</th><th></th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td>{r.customer_name||'—'}</td><td>{r.customer_phone||'—'}</td><td>{r.file_name||'—'}</td><td><select value={r.status||'new'} onChange={e=>status(r.id,e.target.value)}>{Object.entries(labels).map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></td><td>{localDateTime(r.created_at)}</td><td><button className="iconBtn" onClick={()=>view(r.file_path)}><Eye/></button></td></tr>)}</tbody></table></div></>}
function Requests(){const [rows,setRows]=useState([]);const load=async()=>{const {data,error}=await supabase.from('medicine_requests').select('*').order('created_at',{ascending:false});if(error)throw error;setRows(data||[])};useEffect(()=>{load().catch(console.warn)},[]);const done=async id=>{const {error}=await supabase.from('medicine_requests').update({status:'contacted'}).eq('id',id);if(error)notify(error.message);else load()};return <><PageHead title={uiText("طلبات البحث عن دواء")} sub={uiText("كل ما لم يجده الزبون في الكتالوج")} refresh={load}/><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("التركيز")}</th><th>{uiText("الهاتف")}</th><th>{uiText("الحالة")}</th><th>{uiText("التاريخ")}</th><th></th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td><b>{r.name}</b></td><td>{r.strength||'—'}</td><td>{r.phone}</td><td>{r.status}</td><td>{localDateTime(r.created_at)}</td><td><button className="primary miniBtn" onClick={()=>done(r.id)}>{uiText("تم التواصل")}</button></td></tr>)}</tbody></table></div></>}
function Offers(){const empty={title:'',description:'',active:true};const [rows,setRows]=useState([]),[form,setForm]=useState(empty),[show,setShow]=useState(false);const load=async()=>{const {data,error}=await supabase.from('offers').select('*').order('created_at',{ascending:false});if(error)throw error;setRows(data||[])};useEffect(()=>{load().catch(console.warn)},[]);const save=async()=>{if(!form.title.trim())return;const {error}=await supabase.from('offers').insert({title:form.title.trim(),description:form.description.trim()||null,active:form.active});if(error)notify(error.message);else{setShow(false);setForm(empty);load()}};const toggle=async r=>{await supabase.from('offers').update({active:!r.active}).eq('id',r.id);load()};const del=async r=>{if(confirm('حذف العرض؟')){await supabase.from('offers').delete().eq('id',r.id);load()}};return <><PageHead title={uiText("العروض")} sub={uiText("تحكم بالعروض التي تظهر تلقائياً في الموقع")} refresh={load} actions={<button className="primary" onClick={()=>setShow(true)}><Plus/>{uiText(" عرض جديد")}</button>}/><div className="offerAdminGrid">{rows.map(r=><div className="offerAdmin" key={r.id}><Tag/><b>{r.title}</b><p>{r.description||'—'}</p><span className={r.active?'activePill':'mutedPill'}>{r.active?uiText("ظاهر على الموقع"):uiText("متوقف")}</span><div><button onClick={()=>toggle(r)}>{r.active?uiText("إيقاف"):uiText("تفعيل")}</button><button onClick={()=>del(r)}><Trash2/></button></div></div>)}</div>{show&&<Modal onClose={()=>setShow(false)} title={uiText("إضافة عرض")}><label>{uiText("عنوان العرض")}<input value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/></label><label>{uiText("الوصف")}<textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label><label className="check"><input type="checkbox" checked={form.active} onChange={e=>setForm({...form,active:e.target.checked})}/>{uiText(" إظهار فوراً")}</label><button className="primary full" onClick={save}>{uiText("حفظ العرض")}</button></Modal>}</>}
function ReportList({title,rows}){return <div className="card reportList"><div className="cardHead"><h2>{title}</h2><Activity/></div>{rows?.length?<div className="reportItems">{rows.map(([name,qty],i)=><div className="reportItem" key={`${name}-${i}`}><span><b>{i+1}.</b> {name}</span><strong>{money(qty)}</strong></div>)}</div>:<div className="emptyCart">{uiText("لا توجد مبيعات ضمن الفترة.")}</div>}</div>}
function ReportVisuals({data,sm}){
 const salesRows=data?.sales_rows||[];
 const [selectedDay,setSelectedDay]=useState(null);
 const dayMap={}; salesRows.forEach(r=>{const k=localDateKey(r.created_at);dayMap[k]=(dayMap[k]||0)+Number(r.total||0)}); const returnMap={}; (data?.return_rows||[]).filter(r=>r.type==='customer').forEach(r=>{const k=localDateKey(r.created_at);returnMap[k]=(returnMap[k]||0)+Number(r.amount||0)}); Object.keys(returnMap).forEach(k=>{dayMap[k]=Math.max(0,(dayMap[k]||0)-returnMap[k])});
 const days=Object.entries(dayMap).sort((a,b)=>a[0].localeCompare(b[0])).slice(-14);
 const values=days.map(x=>x[1]); const max=Math.max(1,...values); const width=760,height=230,padX=34,padY=24;
 const points=days.map(([k,v],i)=>{const x=padX+(days.length===1?0:i*(width-padX*2)/(days.length-1));const y=height-padY-(v/max)*(height-padY*2);return {k,v,x,y}});
 const cash=Number(sm.cash_sales||0),credit=Number(sm.credit_sales||0),split=cash+credit?cash/(cash+credit):1;
 const top=(data?.items||[]).slice(0,6); const topMax=Math.max(1,...top.map(x=>Number(x.net_sales||0)));
 const avg=Number(sm.sales_count||0)?Number(sm.sales||0)/Number(sm.sales_count):0;
 const margin=Number(sm.margin||0); const best=top[0]?.product_name||'لا يوجد صنف مسجل';
 const narrative=`خلال الفترة بلغت المبيعات ${money(sm.sales)} ل.س عبر ${money(sm.sales_count)} فاتورة، بمتوسط ${money(avg)} ل.س للفواتير. المبيعات النقدية تمثل ${money(split*100)}% من إجمالي المبيعات، بينما هامش الربح المسجل ${money(margin)}%. أكثر صنف حسب قيمة المبيعات هو ${best}.`;
 return <div className="reportVisuals">
  <div className="reportNarrative"><div className="narrativeIcon"><Activity/></div><div><span>{uiText("قراءة التقرير")}</span><h3>{uiText("ماذا تقول الأرقام؟")}</h3><p>{narrative}</p></div><div className="narrativeFacts"><div><b>{money(avg)}</b><small>{uiText("متوسط الفاتورة")}</small></div><div><b>{money(split*100)}%</b><small>{uiText("نقدي")}</small></div><div><b>{money(margin)}%</b><small>{uiText("هامش الربح")}</small></div></div></div>
  <div className="reportVisualGrid">
   <div className="reportChartCard"><div className="reportChartHead"><div><span>{uiText("الاتجاه")}</span><h3>{uiText("تطور المبيعات")}</h3><small>{uiText("آخر ")}{days.length}{uiText(" يومًا من الفترة المحددة")}</small></div><TrendingUp/></div><div className="lineChartWrap"><svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={uiText("مخطط تطور المبيعات")}><defs><linearGradient id="salesAreaGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0b8f55" stopOpacity=".22"/><stop offset="100%" stopColor="#0b8f55" stopOpacity="0"/></linearGradient></defs>{points.length>1&&<polygon points={`${points[0].x},${height-padY} ${points.map(p=>`${p.x},${p.y}`).join(' ')} ${points.at(-1).x},${height-padY}`} fill="url(#salesAreaGradient)"/>}<polyline points={points.map(p=>`${p.x},${p.y}`).join(' ')} fill="none" stroke="#087443" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>{points.map(p=><g key={p.k} onClick={()=>setSelectedDay(p.k)} className="chartPoint"><circle cx={p.x} cy={p.y} r={selectedDay===p.k?8:5} fill="#fff" stroke="#087443" strokeWidth="3"/><title>{p.k} — {money(p.v)}{uiText(" ل.س")}</title></g>)}</svg><div className="chartLabels">{points.map(p=><button key={p.k} onClick={()=>setSelectedDay(p.k)} className={selectedDay===p.k?'active':''}>{p.k.slice(5)}</button>)}</div></div>{selectedDay&&<div className="chartSelected"><b>{selectedDay}</b><span>{uiText("مبيعات: ")}{money(dayMap[selectedDay])}{uiText(" ل.س")}</span><button onClick={()=>setSelectedDay(null)}>{uiText("إلغاء")}</button></div>}</div>
   <div className="reportChartCard"><div className="reportChartHead"><div><span>{uiText("طريقة التحصيل")}</span><h3>{uiText("نقدي مقابل دين")}</h3><small>{uiText("توزيع قيمة المبيعات")}</small></div><WalletCards/></div><div className="splitChart"><div className="donut" style={{'--cash':`${split*360}deg`}}><div><b>{money(split*100)}%</b><small>{uiText("نقدي")}</small></div></div><div className="splitLegend"><div><i className="cashDot"></i><span>{uiText("نقدي")}</span><b>{money(cash)}{uiText(" ل.س")}</b></div><div><i className="creditDot"></i><span>{uiText("دين")}</span><b>{money(credit)}{uiText(" ل.س")}</b></div><div className="splitNote">{credit>cash?uiText("جزء معتبر من المبيعات بالدين — راقب التحصيلات."):uiText("معظم المبيعات نقدية ضمن الفترة.")}</div></div></div></div>
  </div>
  <div className="reportChartCard topProductsChart"><div className="reportChartHead"><div><span>{uiText("الأداء حسب الصنف")}</span><h3>{uiText("الأكثر مبيعًا")}</h3><small>{uiText("حسب صافي قيمة المبيعات")}</small></div><Package/></div><div className="horizontalBars">{top.map((x,i)=><button key={i} onClick={()=>document.querySelector('.reportItemsPanel')?.scrollIntoView({behavior:'smooth',block:'center'})}><span><b>#{i+1}</b>{x.product_name}</span><div><i style={{width:`${Math.max(7,Number(x.net_sales||0)/topMax*100)}%`}}></i></div><strong>{money(x.net_sales)}{uiText(" ل.س")}</strong></button>)}{!top.length&&<div className="emptyCart">{uiText("لا توجد مبيعات ضمن الفترة.")}</div>}</div></div>
 </div>
}

function ProfitCenterPreview(){
 const now=new Date(),[start,setStart]=useState(localDateKey(new Date(now.getFullYear(),now.getMonth(),1))),[end,setEnd]=useState(localDateKey(now));
 const [data,setData]=useState(null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[query,setQuery]=useState(''),[filter,setFilter]=useState('all'),[sort,setSort]=useState('profit');
 const [audit,setAudit]=useState(null),[auditBusy,setAuditBusy]=useState(false),[auditError,setAuditError]=useState('');
 const [loadedPeriod,setLoadedPeriod]=useState('');
 const [expenseRows,setExpenseRows]=useState([]),[expenseName,setExpenseName]=useState(''),[expenseAmount,setExpenseAmount]=useState(''),[expenseCurrency,setExpenseCurrency]=useState('SYP'),[scenarioFx,setScenarioFx]=useState('140');
 const load=async()=>{if(!start||!end||start>end){setError('اختر فترة صحيحة');return}setBusy(true);setError('');try{
 const a=new Date(start+'T00:00:00'),b=new Date(end+'T00:00:00');b.setDate(b.getDate()+1);
 const duration=Math.round((b-a)/86400000),c=new Date(a);c.setDate(c.getDate()-duration);
 const {data:report,error:e}=await supabase.rpc('admin_accounting_report',{p_start:a.toISOString(),p_end:b.toISOString(),p_compare_start:c.toISOString(),p_compare_end:a.toISOString()});
 if(e)throw e;if(!report||typeof report!=='object')throw Error('التقرير غير متاح');setData(report);setLoadedPeriod(start+'|'+end);setAudit(null)
 }catch(e){setError(e.message||'تعذر تحميل التقرير');setData(null);setLoadedPeriod('');setAudit(null)}finally{setBusy(false)}};
 useEffect(()=>{load()},[]);
 const sm=data?.summary||{},cmp=data?.comparison||{},items=Array.isArray(data?.items)?data.items:[];
 const num=v=>Number(v)||0,profit=x=>num(x.net_profit),sales=x=>num(x.net_sales),margin=x=>sales(x)?profit(x)/sales(x)*100:null;
 const visible=items.filter(x=>(x.product_name||'').toLowerCase().includes(query.trim().toLowerCase())).filter(x=>filter==='loss'?profit(x)<0:filter==='low'?margin(x)!==null&&margin(x)>=0&&margin(x)<10:filter==='positive'?profit(x)>0:true).slice().sort((a,b)=>sort==='sales'?sales(b)-sales(a):sort==='quantity'?num(b.quantity)-num(a.quantity):sort==='margin'?(margin(b)??-999)-(margin(a)??-999):profit(b)-profit(a));
 const loss=items.filter(x=>profit(x)<0),low=items.filter(x=>margin(x)!==null&&margin(x)>=0&&margin(x)<10);
 const expenseTotal=expenseRows.reduce((sum,x)=>sum+x.amount*(x.currency==='USD'?Number(scenarioFx)||0:1),0);
 const scenarioProfit=sm.profit==null?null:num(sm.profit)-expenseTotal;
 const addExpense=()=>{const amount=Number(expenseAmount),fx=Number(scenarioFx);if(!expenseName.trim()||!Number.isFinite(amount)||amount<=0){notify('أدخل وصف المصروف ومبلغاً صحيحاً');return}if(expenseCurrency==='USD'&&(!Number.isFinite(fx)||fx<=0)){notify('أدخل سعر صرف تجريبي صحيحاً');return}setExpenseRows(rows=>[...rows,{id:Date.now()+Math.random(),name:expenseName.trim(),amount,currency:expenseCurrency}]);setExpenseName('');setExpenseAmount('')};
 const chartSeries=[{label:'صافي المبيعات',current:num(sm.net_sales),previous:cmp.net_sales==null?null:num(cmp.net_sales)},{label:'الربح المحسوب',current:num(sm.profit),previous:cmp.profit==null?null:num(cmp.profit)},{label:'المشتريات',current:num(sm.purchases),previous:cmp.purchases==null?null:num(cmp.purchases)}];
 const chartMax=Math.max(1,...chartSeries.flatMap(x=>[Math.abs(x.current),Math.abs(x.previous||0)]));
 const cashMetrics=[['المبيعات النقدية',sm.cash_sales],['تحصيل ديون العملاء',sm.debt_collections],['صافي حركة الصندوق',sm.cash_net],['الرصيد الحالي للصندوق',sm.cash_balance],['المبيعات بالدين (ليست نقداً مقبوضاً)',sm.credit_sales]];
 const companyRows=items.filter(x=>typeof x.company==='string'&&x.company.trim()).reduce((acc,x)=>{const name=x.company.trim();const row=acc.find(y=>y.name===name);if(row){row.sales+=sales(x);row.profit+=profit(x);row.count+=1}else acc.push({name,sales:sales(x),profit:profit(x),count:1});return acc},[]).sort((a,b)=>b.profit-a.profit);
 const supplierRows=items.filter(x=>typeof x.supplier_name==='string'&&x.supplier_name.trim()).reduce((acc,x)=>{const name=x.supplier_name.trim();const row=acc.find(y=>y.name===name);if(row){row.sales+=sales(x);row.profit+=profit(x);row.count+=1}else acc.push({name,sales:sales(x),profit:profit(x),count:1});return acc},[]).sort((a,b)=>b.profit-a.profit);
 const alerts=[...(loss.length?[{label:'أصناف بخسارة',detail:loss.length+' صنفاً بربح سالب ضمن الفترة',level:'high'}]:[]),...(low.length?[{label:'هامش ربح منخفض',detail:low.length+' صنفاً بهامش من 0% إلى أقل من 10%',level:'medium'}]:[]),...(num(sm.profit)<0?[{label:'ربح الفترة سالب',detail:'راجع التكلفة والمرتجعات والخصومات قبل اتخاذ قرار',level:'high'}]:[]),...(cmp.profit!=null&&num(sm.profit)<num(cmp.profit)?[{label:'انخفاض الربح مقارنة بالفترة السابقة',detail:'الربح المحسوب أقل من الفترة السابقة المساوية',level:'medium'}]:[])];
 const dateStart=new Date(start+'T00:00:00'),dateEnd=new Date(end+'T00:00:00'),today=new Date();
 const inclusiveDays=Number.isFinite(dateStart.getTime())&&Number.isFinite(dateEnd.getTime())?Math.round((dateEnd-dateStart)/86400000)+1:0;
 const isCurrentMonth=start===localDateKey(new Date(today.getFullYear(),today.getMonth(),1))&&end===localDateKey(today);
 const daysInMonth=new Date(today.getFullYear(),today.getMonth()+1,0).getDate();
 const observedDays=today.getDate();
 const forecastReady=isCurrentMonth&&observedDays>=7&&sm.profit!=null&&Number.isFinite(Number(sm.profit));
 const dailyProfit=forecastReady?Number(sm.profit)/observedDays:0;
 const forecastCases=[['متحفظ',0.8],['أساسي',1],['متفائل',1.2]].map(([label,factor])=>({label,value:forecastReady?num(sm.profit)+dailyProfit*factor*(daysInMonth-observedDays):null}));
 const exportFinancial=()=>{if(!data)return;const rows=[['مركز الأرباح الذكي','من',start,'إلى',end],['المؤشر','القيمة بالليرة السورية'],...cards.map(([label,value,suffix])=>[label,value==null?'غير متاح':String(value)+(suffix||'')]),['المصاريف التجريبية',expenseTotal],['الربح بعد مصاريف المحاكاة',scenarioProfit??'غير متاح'],['تنبيه','الأرقام تعتمد على التقرير الحالي؛ المصاريف غير محفوظة؛ التوقعات تقديرية']];const csv='\ufeff'+rows.map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\r\n');const blob=new Blob([csv],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='financial-summary-'+start+'-'+end+'.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
 const checks=data?.checks||{};
 const sumItemProfit=items.reduce((sum,x)=>sum+profit(x),0),sumItemSales=items.reduce((sum,x)=>sum+sales(x),0);
 const hasItemCoverage=items.length>0;
 const reconciliation=[{name:'مطابقة الربح الإجمالي مع مجموع أرباح الأصناف',difference:hasItemCoverage&&sm.profit!=null?num(sm.profit)-sumItemProfit:null,note:'قد تظهر فروقات بسبب الخصومات أو اختلاف توقيت المرتجعات أو طريقة التكلفة'},{name:'مطابقة صافي المبيعات مع مجموع صافي مبيعات الأصناف',difference:hasItemCoverage&&sm.net_sales!=null?num(sm.net_sales)-sumItemSales:null,note:'قد تظهر فروقات بسبب الخصومات أو طريقة تسجيل المرتجعات'},{name:'فرق توزيع المبيعات النقدية والآجلة',difference:checks.sales_split_delta==null?null:num(checks.sales_split_delta),note:'فرق المبيعات حسب طرق الدفع'},{name:'عدد فواتير البيع غير المتطابقة مع تفاصيلها',count:checks.sales_item_mismatch_count==null?null:num(checks.sales_item_mismatch_count),note:'فواتير تتطلب مراجعة قيم البنود والخصومات'},{name:'عدد مرتجعات العملاء التي تتجاوز الكمية المباعة',count:checks.customer_return_mismatch_count==null?null:num(checks.customer_return_mismatch_count),note:'فحص الكميات المرتجعة'},{name:'عدد مرتجعات الموردين التي تتجاوز الكمية المشتراة',count:checks.supplier_return_mismatch_count==null?null:num(checks.supplier_return_mismatch_count),note:'فحص الكميات المرتجعة'}];
 const reconciliationProblems=reconciliation.filter(x=>x.difference!=null?Math.abs(x.difference)>0.01:x.count!=null&&x.count>0);
 const runBatchAudit=async()=>{if(!start||!end||start>end){setAuditError('اختر فترة صحيحة');return}setAuditBusy(true);setAuditError('');setAudit(null);try{
 const from=new Date(start+'T00:00:00').toISOString(),to=new Date(new Date(end+'T00:00:00').getTime()+86400000).toISOString();
 const {data:rows,error:e}=await supabase.from('sale_items').select('id,batch_id,unit_cost,unit_price,quantity,price_currency,price_fx_rate,sales!inner(created_at,currency,fx_rate)').gte('sales.created_at',from).lt('sales.created_at',to).limit(1001);
 if(e)throw e;const sample=rows||[];const checked=sample.slice(0,1000);
 setAudit({period:start+'|'+end,checked:checked.length,truncated:sample.length>1000,missingBatch:checked.filter(x=>!x.batch_id).length,missingCost:checked.filter(x=>x.unit_cost==null||!Number.isFinite(Number(x.unit_cost))).length,invalidPrice:checked.filter(x=>x.unit_price==null||!Number.isFinite(Number(x.unit_price))).length,invalidFx:checked.filter(x=>(x.price_currency==='USD'&&!(Number(x.price_fx_rate)>0))||(x.sales?.currency==='USD'&&!(Number(x.sales?.fx_rate)>0))).length});
 }catch(e){setAuditError(e.message||'تعذر فحص البنود. قد تحتاج سياسة الوصول إلى مراجعة.')}finally{setAuditBusy(false)}};
 const activeAudit=audit?.period===start+'|'+end?audit:null;
 const reportCurrent=loadedPeriod===start+'|'+end;
 const auditChecks=[{name:'تحميل التقرير المحاسبي',status:reportCurrent?'ok':'pending',detail:reportCurrent?'تم تحميل تقرير الفترة المختارة':'يلزم تحديث التقرير للفترة المختارة'},{name:'مطابقة إجماليات التقرير',status:!reportCurrent?'pending':reconciliation.some(x=>x.difference==null&&x.count==null)?'pending':reconciliationProblems.length?'warn':'ok',detail:!reportCurrent?'حدّث التقرير أولاً':reconciliationProblems.length?'توجد فروقات تحتاج مراجعة':'لم تُرصد فروقات في الفحوصات المتاحة'},{name:'ربط بنود البيع بالدفعات',status:!activeAudit?'pending':activeAudit.truncated?'pending':activeAudit.missingBatch?'warn':'ok',detail:!activeAudit?'لم يتم تشغيل فحص الدفعات للفترة الحالية':activeAudit.truncated?'العينة غير شاملة':activeAudit.missingBatch+' بنود دون دفعة'},{name:'توفر تكلفة وسعر بيع',status:!activeAudit?'pending':activeAudit.truncated?'pending':activeAudit.missingCost||activeAudit.invalidPrice?'warn':'ok',detail:!activeAudit?'لم يتم تشغيل فحص الدفعات للفترة الحالية':activeAudit.truncated?'العينة غير شاملة':activeAudit.missingCost+' تكاليف مفقودة، '+activeAudit.invalidPrice+' أسعار بيع مفقودة'},{name:'صلاحية سعر صرف الدولار المسجل',status:!activeAudit?'pending':activeAudit.truncated?'pending':activeAudit.invalidFx?'warn':'ok',detail:!activeAudit?'لم يتم تشغيل فحص العملات للفترة الحالية':activeAudit.truncated?'العينة غير شاملة':activeAudit.invalidFx+' بنود بسعر صرف غير صالح'},{name:'مطابقة التكلفة مع سعر الدفعة التاريخي',status:'pending',detail:'يلزم فحص مستقل لقيم تكلفة الدفعة وقت البيع'},{name:'المصاريف التشغيلية المحفوظة',status:'pending',detail:'المصاريف الحالية محاكاة ولا تُحفظ في قاعدة البيانات'},{name:'ربحية الشركات والموردين',status:companyRows.length||supplierRows.length?'pending':'pending',detail:'يتطلب توثيق ربط الدفعات بالموردين والشركات'},{name:'اختبار وظيفي فعلي داخل المتصفح',status:'pending',detail:'نجاح البناء لا يثبت صحة العمليات أو واجهة المستخدم'}];
 const readyCount=auditChecks.filter(x=>x.status==='ok').length,warningCount=auditChecks.filter(x=>x.status==='warn').length;
 const finalApprovalBlocked=auditChecks.some(x=>x.status!=='ok');
 const exportApproval=()=>{const rows=[['تقرير جاهزية مركز الأرباح','من',start,'إلى',end],['القرار',finalApprovalBlocked?'غير جاهز للدمج':'الفحوصات الآلية ناجحة - يلزم اعتماد يدوي'],['المعيار','الحالة','التفاصيل'],...auditChecks.map(x=>[x.name,x.status==='ok'?'ناجح':x.status==='warn'?'ملاحظة':'معلق',x.detail]),['تحذير','لا يشمل فحص تكلفة الدفعات التاريخية أو اختبارات المتصفح أو مصاريف تشغيلية فعلية']];const csv='\ufeff'+rows.map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\r\n');const blob=new Blob([csv],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='profit-center-approval-'+start+'-'+end+'.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
 const cards=[['إجمالي المبيعات',sm.sales],['صافي المبيعات',sm.net_sales],['الربح حسب التقرير الحالي',sm.profit],['هامش الربح حسب التقرير',sm.margin,'%'],['المبيعات النقدية',sm.cash_sales],['المبيعات بالدين',sm.credit_sales],['رصيد الصندوق',sm.cash_balance],['ديون العملاء الحالية',sm.outstanding_debt]];
 const csv=()=>{const rows=[['الصنف','الكمية','صافي المبيعات SYP','الربح المحسوب SYP','الهامش %','المرتجعات SYP'],...visible.map(x=>[x.product_name||'',x.quantity,x.net_sales,x.net_profit,margin(x)?.toFixed(2)??'',x.return_amount])];const output='\ufeff'+rows.map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\r\n');const blob=new Blob([output],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='profit-center-'+start+'-'+end+'.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
 const printProfit=()=>{
 if(!data||busy)return;
 const original=document.querySelector('.profitPrintRoot');if(!original)return;
 const clone=original.cloneNode(true);
 clone.querySelectorAll('button,input,select,.profitPrintControls').forEach(el=>el.remove());
 const frame=document.createElement('iframe');frame.style.cssText='position:fixed;bottom:0;right:0;width:0;height:0;border:0;opacity:0;pointer-events:none';document.body.appendChild(frame);
 const doc=frame.contentDocument,styles=Array.from(document.querySelectorAll('style,link[rel="stylesheet"]')).map(x=>x.outerHTML).join('');
 const css=`@page{size:A4 portrait;margin:14mm 12mm}html,body{direction:rtl!important;background:white!important;color:#17352a!important;font-family:Tahoma,Arial,sans-serif!important;font-size:11px!important;margin:0!important}.profitPrintRoot{width:100%!important;padding:0!important;margin:0!important}.profitPrintRoot .card{height:auto!important;max-height:none!important;overflow:visible!important;break-inside:auto!important;box-shadow:none!important;border:1px solid #dce8e1!important;padding:10px!important;margin:0 0 12px!important}.profitPrintRoot .kpis{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}.profitPrintRoot .kpis>.card{break-inside:avoid!important}.profitPrintRoot svg,.profitPrintRoot .lucide{display:none!important}.profitPrintRoot .tableWrap{height:auto!important;max-height:none!important;overflow:visible!important;width:100%!important}.profitPrintRoot table{width:100%!important;min-width:0!important;table-layout:auto!important;border-collapse:collapse!important;font-size:9px!important}.profitPrintRoot thead{display:table-header-group!important}.profitPrintRoot tr{break-inside:avoid!important}.profitPrintRoot th,.profitPrintRoot td{white-space:normal!important;overflow-wrap:anywhere!important;padding:4px!important}.profitPrintRoot .profitPrintExtra{display:table-row!important}.profitPrintRoot h2,.profitPrintRoot h3{break-after:avoid!important;color:#087f5b!important}.profitHeader{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #087f5b;padding-bottom:10px;margin-bottom:15px;break-after:avoid}.profitHeader h1{font-size:21px;color:#087f5b;margin:0}.profitHeader p{margin:3px 0}.profitHeader img{width:70px;height:70px;object-fit:contain}`;
 const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  doc.open();doc.write('<!doctype html><html lang="'+document.documentElement.lang+'" dir="'+getSystemDirection()+'"><head><meta charset="utf-8"><title>'+esc(uiText('مركز الأرباح الذكي'))+'</title>'+styles+'<style>'+css+'</style></head><body><header class="profitHeader"><div><h1>'+esc(uiText('صيدلية عبدالهادي'))+'</h1><p>'+esc(uiText('تاريخ ووقت الطباعة: '))+esc(new Date().toLocaleString('en-GB'))+'</p><p>'+esc(uiText('الفترة: '))+esc(start)+' — '+esc(end)+'</p><h2>'+esc(uiText('مركز الأرباح الذكي — التقرير الكامل'))+'</h2></div><img src="'+location.origin+'/logo.png" alt="'+esc(uiText('شعار الصيدلية'))+'"></header><main class="profitPrintRoot">'+clone.innerHTML+'</main></body></html>');doc.close();
 const run=()=>{try{frame.contentWindow.focus();frame.contentWindow.print()}finally{setTimeout(()=>frame.remove(),60000)}};if(doc.fonts?.ready)doc.fonts.ready.then(()=>setTimeout(run,400));else setTimeout(run,700);
 };
 return <><style>{`.profitPrintRoot .profitPrintExtra{display:none!important}@media print{.profitPrintRoot .profitPrintExtra{display:table-row!important}}`}</style><PageHead title={uiText("مركز الأرباح الذكي")} sub={uiText("تحليل المبيعات والأرباح والمصاريف والتنبيهات")} refresh={load}/><div className="profitPrintControls" style={{display:'flex',gap:10,justifyContent:'flex-end',marginBottom:12,flexWrap:'wrap'}}><button className="primary" onClick={printProfit} disabled={!data||busy}><FileDown/>{uiText(" طباعة التقرير الكامل")}</button><button className="secondaryAction" onClick={csv} disabled={!data||busy}><Download/>{uiText("تصدير جميع الأصناف CSV")}</button></div><div className="profitPrintRoot">
 <div className="card" style={{padding:16,marginBottom:16}}><div style={{display:'flex',gap:12,flexWrap:'wrap',alignItems:'end'}}><label>{uiText("من تاريخ")}<input type="date" value={start} onChange={e=>setStart(e.target.value)}/></label><label>{uiText("إلى تاريخ")}<input type="date" value={end} onChange={e=>setEnd(e.target.value)}/></label><button className="primary" disabled={busy} onClick={load}>{busy?uiText("جارٍ التحميل…"):uiText("تحليل الفترة")}</button></div><p style={{marginTop:12}}>{uiText("المؤشرات من التقرير المحاسبي، والربح قبل المصاريف التشغيلية.")}</p></div>
 {error&&<div className="error">{error}</div>}
 {data&&<><SupplierAdvanceTotals totals={data.supplier_advances}/><div className="kpis" style={{marginBottom:16}}>{cards.map(([label,value,suffix],i)=><Card key={i} title={label} value={value==null?'غير متاح':money(value)+(suffix||' ل.س')} icon={i===2?TrendingUp:Receipt}/>)}</div>
 <div className="card" style={{padding:16,marginBottom:16}}><h2>{uiText("الرسوم البيانية المالية")}</h2><p>{uiText("مقارنة مبنية على إجماليات التقرير للفترة المختارة والفترة السابقة المساوية؛ ليست سلسلة يومية، والقيم السالبة تُعرض بإشارة مستقلة.")}</p><div style={{display:'grid',gap:16,marginTop:14}}>{chartSeries.map(x=><div key={x.label}><strong>{x.label}</strong><div style={{display:'grid',gridTemplateColumns:'100px minmax(0,1fr) 120px',alignItems:'center',gap:8,marginTop:6}}><small>{uiText("الفترة الحالية")}</small><div style={{height:14,background:'rgba(148,163,184,.16)',borderRadius:8,overflow:'hidden'}}><div style={{width:(Math.abs(x.current)/chartMax*100)+'%',height:'100%',background:x.current<0?'#dc2626':'#16a34a',borderRadius:8}}/></div><b style={{textAlign:'left'}}>{money(x.current)}</b>{x.previous!=null&&<><small>{uiText("الفترة السابقة")}</small><div style={{height:14,background:'rgba(148,163,184,.16)',borderRadius:8,overflow:'hidden'}}><div style={{width:(Math.abs(x.previous)/chartMax*100)+'%',height:'100%',background:'#64748b',borderRadius:8}}/></div><span style={{textAlign:'left'}}>{money(x.previous)}</span></>}</div></div>)}</div><p style={{marginTop:12}}>{uiText("الأخضر: الفترة الحالية الموجبة؛ الأحمر: قيمة سالبة؛ الرمادي: الفترة السابقة. جميع المبالغ بالليرة السورية.")}</p></div>
 <div className="card" style={{padding:16,marginBottom:16}}><h2>{uiText("مؤشرات التدفق النقدي والديون")}</h2><p>{uiText("مؤشرات قراءة فقط من التقرير المحاسبي. حركة الصندوق لا تساوي الربح، والمبيعات بالدين لا تعني نقداً محصلاً.")}</p><div className="kpis">{cashMetrics.map(([label,value],i)=><Card key={label} title={label} value={value==null?'غير متاح':money(value)+' ل.س'} icon={i===4?Users:Receipt}/>)}</div><p>{uiText("صافي حركة الصندوق يعكس العمليات التي يحسبها التقرير الحالي. لا تُستنتج منه تلقائياً مصاريف تشغيلية غير مسجلة أو التدفقات المستقبلية.")}</p></div>
 <div className="card" style={{padding:16,marginBottom:16}}><h2>{uiText("محاكاة المصاريف التشغيلية وصافي الربح")}</h2><p>{uiText("المصاريف هنا للمحاكاة فقط ولا تُحفظ.")}</p><div style={{display:'flex',gap:10,flexWrap:'wrap',alignItems:'end'}}><label>{uiText("نوع المصروف")}<input value={expenseName} onChange={e=>setExpenseName(e.target.value)} placeholder={uiText("إيجار، كهرباء، رواتب…")}/></label><label>{uiText("المبلغ")}<input type="number" min="0" step="any" value={expenseAmount} onChange={e=>setExpenseAmount(e.target.value)}/></label><label>{uiText("العملة")}<select value={expenseCurrency} onChange={e=>setExpenseCurrency(e.target.value)}><option value="SYP">{uiText("ليرة سورية")}</option><option value="USD">{uiText("دولار")}</option></select></label><label>{uiText("سعر صرف المحاكاة (ل.س لكل دولار)")}<input type="number" min="0.01" step="any" value={scenarioFx} onChange={e=>setScenarioFx(e.target.value)}/></label><button className="primary" onClick={addExpense}>{uiText("إضافة مصروف تجريبي")}</button></div><div className="kpis" style={{marginTop:16}}><Card title={uiText("مجموع المصاريف التجريبية")} value={money(expenseTotal)+' ل.س'} icon={Receipt}/><Card title={uiText("الربح بعد خصم المصاريف التجريبية")} value={scenarioProfit===null?'غير متاح':money(scenarioProfit)+' ل.س'} icon={TrendingUp}/></div><div className="tableWrap"><table><thead><tr><th>{uiText("المصروف")}</th><th>{uiText("المبلغ")}</th><th>{uiText("العملة")}</th><th>{uiText("القيمة المحولة (ل.س)")}</th><th>{uiText("إجراء")}</th></tr></thead><tbody>{expenseRows.map(x=><tr key={x.id}><td>{x.name}</td><td>{money(x.amount)}</td><td>{x.currency}</td><td>{money(x.amount*(x.currency==='USD'?Number(scenarioFx)||0:1))}</td><td><button className="secondaryAction" onClick={()=>setExpenseRows(rows=>rows.filter(r=>r.id!==x.id))}>{uiText("حذف")}</button></td></tr>)}</tbody></table></div><p>{uiText("يستخدم الدولار سعر صرف المحاكاة المحدد أعلاه، وليس سعر الصرف التاريخي. يجب التأكد من عدم احتساب أي مصروف سبق إدراجه ضمن الربح المحاسبي الحالي مرتين.")}</p></div>
 <div className="card" style={{padding:16,marginBottom:16}}><h2>{uiText("مقارنة الفترة السابقة")}</h2><div className="tableWrap"><table><thead><tr><th>{uiText("المؤشر")}</th><th>{uiText("الفترة الحالية")}</th><th>{uiText("الفترة السابقة")}</th><th>{uiText("الفرق")}</th></tr></thead><tbody>{[['المبيعات','sales'],['صافي المبيعات','net_sales'],['الربح المحسوب','profit'],['المشتريات','purchases']].map(([label,key])=><tr key={key}><td>{label}</td><td>{money(sm[key])}</td><td>{cmp[key]==null?uiText("غير متاح"):money(cmp[key])}</td><td>{cmp[key]==null?'—':money(num(sm[key])-num(cmp[key]))}</td></tr>)}</tbody></table></div></div>
 <div className="card" style={{padding:16,marginBottom:16}}><h2>{uiText("جاهزية الاعتماد والدمج")}</h2><p><strong>{uiText("حالة فحوصات الحسابات")}</strong>{uiText(" نتائج الفحوصات للفترة الحالية.")}</p><div className="kpis"><Card title={uiText("فحوصات ناجحة")} value={String(readyCount)} icon={Receipt}/><Card title={uiText("فحوصات فيها ملاحظات")} value={String(warningCount)} icon={AlertCircle}/><Card title={uiText("فحوصات معلّقة")} value={String(auditChecks.length-readyCount-warningCount)} icon={Activity}/></div><div className="tableWrap"><table><thead><tr><th>{uiText("معيار الجاهزية")}</th><th>{uiText("الحالة")}</th><th>{uiText("التفاصيل")}</th></tr></thead><tbody>{auditChecks.map(x=><tr key={x.name}><td>{x.name}</td><td style={{color:x.status==='warn'?'#dc2626':x.status==='ok'?'#16a34a':undefined}}>{x.status==='ok'?uiText("ناجح"):x.status==='warn'?uiText("يحتاج مراجعة"):uiText("لم يُعتمد بعد")}</td><td>{x.detail}</td></tr>)}</tbody></table></div><p><strong>{uiText("نتيجة التدقيق: ")}{finalApprovalBlocked?uiText("توجد فحوصات معلّقة"):uiText("الفحوصات المتاحة ناجحة")}</strong></p><button className="secondaryAction" onClick={exportApproval}>{uiText("تصدير محضر الجاهزية CSV")}</button><p>{uiText("هذا المحضر يوثق حالة الفحوصات للفترة المختارة فقط، ولا يُنشئ موافقة أو يغيّر صلاحيات أو بيانات النظام.")}</p><p>{uiText("حتى لو نجحت الفحوصات الآلية، يلزم تدقيق الربح بالدفعات التاريخية، واختبار الصلاحيات والعملات والمرتجعات ومقارنة النتائج مع التقارير المحاسبية قبل الدمج.")}</p></div>
 <div className="card" style={{padding:16,marginBottom:16}}><h2>{uiText("فحص تكلفة الدفعات وسعر الصرف")}</h2><p>{uiText("فحص تشخيصي للقراءة فقط لبنود المبيعات ضمن الفترة. يتم فحص أول 1000 بند كحد أقصى، ولا تُعد النتائج شاملة عند تجاوز الحد. لا يعيد هذا الفحص احتساب الربح أو تعديل تكلفة أي دفعة.")}</p><button className="primary" disabled={auditBusy} onClick={runBatchAudit}>{auditBusy?uiText("جارٍ فحص البنود…"):uiText("تشغيل فحص الدفعات والعملات")}</button>{auditError&&<div className="error">{auditError}</div>}{activeAudit&&<><div className="kpis" style={{marginTop:14}}><Card title={uiText("بنود تم فحصها")} value={String(audit.checked)} icon={Receipt}/><Card title={uiText("بنود دون ربط بدفعة")} value={String(audit.missingBatch)} icon={AlertCircle}/><Card title={uiText("بنود بتكلفة مفقودة")} value={String(audit.missingCost)} icon={AlertCircle}/><Card title={uiText("بنود بسعر بيع مفقود")} value={String(audit.invalidPrice)} icon={AlertCircle}/><Card title={uiText("بنود دولار بسعر صرف غير صالح")} value={String(audit.invalidFx)} icon={AlertCircle}/></div>{audit.truncated&&<p style={{color:'#b45309'}}>{uiText("تنبيه: يوجد أكثر من 1000 بند؛ النتائج تخص العينة الأولى فقط وليست مراجعة شاملة.")}</p>}<p>{uiText("وجود تكلفة مسجلة لا يثبت أنها مطابقة لتكلفة الدفعة الأصلية؛ يلزم فحص مستقل للربط وتاريخ الصرف قبل اعتماد الربح النهائي.")}</p></>}</div>
 <div className="card" style={{padding:16,marginBottom:16}}><h2>{uiText("undefinedتدقيق ومطابقة الحسابات")}</h2><p>{uiText("مقارنة الملخص مع تفاصيل العمليات.")}</p><div className="kpis"><Card title={uiText("فحوصات بفروقات ظاهرة")} value={String(reconciliationProblems.length)} icon={AlertCircle}/><Card title={uiText("عدد فحوصات المطابقة")} value={String(reconciliation.length)} icon={Receipt}/></div><div className="tableWrap"><table><thead><tr><th>{uiText("الفحص")}</th><th>{uiText("النتيجة")}</th><th>{uiText("ملاحظات")}</th></tr></thead><tbody>{reconciliation.map(x=><tr key={x.name}><td>{x.name}</td><td style={{color:(x.difference!=null?Math.abs(x.difference)>0.01:x.count>0)?'#dc2626':undefined}}>{x.difference!=null?money(x.difference)+' ل.س':x.count!=null?String(x.count):uiText("غير متاح")}</td><td>{x.note}</td></tr>)}</tbody></table></div><p><strong>{uiText("قيود الاعتماد:")}</strong>{uiText(" لم يُثبت بعد أن تكلفة كل بند بيع مرتبطة بدفعته الفعلية وسعر صرفه التاريخي. لا يُعرض مجموع ربح الأصناف باعتباره صافي ربح نهائياً، ولا تُحتسب مصاريف المحاكاة ضمن الحسابات الرسمية. أسماء الشركات والموردين غير متاحة حالياً ضمن عناصر التقرير.")}</p></div>
 <div className="card" style={{padding:16,marginBottom:16}}><h2>{uiText("توقع أرباح نهاية الشهر")}</h2><p>{uiText("توقع حسابي تقريبي مبني على متوسط الربح اليومي حتى اليوم، وليس نموذجاً تنبؤياً مدرباً. السيناريو المتحفظ يفترض انخفاض متوسط الأيام المتبقية 20%، والمتفائل ارتفاعه 20%.")}</p>{forecastReady?<><div className="kpis">{forecastCases.map(x=><Card key={x.label} title={'سيناريو '+x.label} value={money(x.value)+' ل.س'} icon={TrendingUp}/>)}</div><p>{uiText("الأيام المرصودة: ")}{observedDays}{uiText(" من ")}{daysInMonth}{uiText(". الربح المحسوب حتى اليوم: ")}{money(sm.profit)}{uiText(" ل.س. هذه التقديرات لا تخصم مصاريف تشغيلية غير مسجلة.")}</p></>:<div className="emptyCart">{uiText("لإظهار التوقع، اختر من أول الشهر الحالي حتى اليوم، مع مرور 7 أيام على الأقل وتوفر رقم ربح في التقرير. لا نعرض توقعاً عند نقص البيانات.")}</div>}</div>
 <div className="card" style={{padding:16,marginBottom:16}}><h2>{uiText("التقرير المالي الاحترافي")}</h2><p>{uiText("تقرير للفترة المحددة يشمل المؤشرات المحاسبية الأساسية والمصاريف التجريبية. التصدير بصيغة CSV المناسبة لبرنامج Excel؛ والطباعة متاحة من المتصفح مع بقاء التنبيهات على دقة الأرقام.")}</p><div style={{display:'flex',gap:10,flexWrap:'wrap'}}><button className="secondaryAction" onClick={exportFinancial}><Download/>{uiText(" تصدير التقرير المالي CSV")}</button><button className="secondaryAction" onClick={printConfiguredReport}><FileDown/>{uiText(" طباعة / حفظ PDF")}</button></div><p>{uiText("عند الطباعة اختر «حفظ كملف PDF» من نافذة الطباعة. لا يتم إنشاء أو حفظ أي ملف على الخادم.")}</p></div>
 <div className="card" style={{padding:16,marginBottom:16}}><h2>{uiText("التنبيهات المالية الذكية")}</h2><p>{uiText("تنبيهات فورية من بيانات الفترة المختارة، للقراءة فقط. لا يتم تعديل الأسعار أو إرسال إشعارات خارج النظام.")}</p>{alerts.length===0?<div className="emptyCart">{uiText("لا توجد تنبيهات حسب قواعد المراقبة الحالية.")}</div>:<div style={{display:'grid',gap:10,marginTop:12}}>{alerts.map((x,i)=><div key={i} style={{padding:12,borderRadius:10,border:'1px solid rgba(148,163,184,.3)',borderRight:'4px solid '+(x.level==='high'?'#dc2626':'#d97706')}}><strong>{x.label}</strong><p style={{margin:'4px 0 0'}}>{x.detail}</p></div>)}</div>}</div>
 <div className="card" style={{padding:16,marginBottom:16}}><h2>{uiText("تحليل الأرباح حسب الشركة والمورد")}</h2><p>{uiText("يظهر التحليل عند توفر بيانات الشركة أو المورد.")}</p>{[['الشركات',companyRows],['الموردون',supplierRows]].map(([label,rows])=><div key={label} style={{marginTop:16}}><h3>{label}</h3>{rows.length?<div className="tableWrap"><table><thead><tr><th>{uiText("الاسم")}</th><th>{uiText("الأصناف")}</th><th>{uiText("صافي المبيعات (ل.س)")}</th><th>{uiText("الربح المحسوب (ل.س)")}</th></tr></thead><tbody>{rows.slice(0,30).map(x=><tr key={x.name}><td>{x.name}</td><td>{x.count}</td><td>{money(x.sales)}</td><td>{money(x.profit)}</td></tr>)}</tbody></table></div>:<p>{uiText("بيانات ربط الأصناف بـ")}{label==='الشركات'?uiText("الشركات"):uiText("الموردين")}{uiText(" غير متاحة في نتائج التقرير الحالية؛ يتطلب تفعيل التحليل مراجعة مصدر الربط أولاً.")}</p>}</div>)}</div>
 <div className="card" style={{padding:16,marginBottom:16}}><h2>{uiText("مراقبة ربحية الأصناف")}</h2><div className="kpis"><Card title={uiText("أصناف مسجلة بخسارة")} value={String(loss.length)} icon={AlertCircle}/><Card title={uiText("أصناف هامشها أقل من 10%")} value={String(low.length)} icon={Activity}/><Card title={uiText("أصناف ضمن التقرير")} value={String(items.length)} icon={Package}/></div><p>{uiText("التنبيهات تحليلية وليست تعديلاً تلقائياً للأسعار. هامش الربح هنا محسوب من صافي المبيعات والربح الواردين في التقرير الحالي.")}</p></div>
 <div className="card" style={{padding:16,marginBottom:16}}><div style={{display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:12}}><h2>{uiText("تحليل ربح كل دواء")}</h2><button className="secondaryAction" onClick={csv}><Download/>{uiText(" تصدير CSV")}</button></div><div style={{display:'flex',gap:10,flexWrap:'wrap',margin:'12px 0'}}><input aria-label={uiText("البحث عن دواء")} placeholder={uiText("ابحث باسم الدواء")} value={query} onChange={e=>setQuery(e.target.value)}/><select aria-label={uiText("تصفية الربحية")} value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">{uiText("جميع الأصناف")}</option><option value="loss">{uiText("أصناف بخسارة")}</option><option value="low">{uiText("هامش أقل من 10%")}</option><option value="positive">{uiText("أصناف رابحة")}</option></select><select aria-label={uiText("ترتيب الأصناف")} value={sort} onChange={e=>setSort(e.target.value)}><option value="profit">{uiText("الأعلى ربحاً")}</option><option value="sales">{uiText("الأعلى مبيعات")}</option><option value="quantity">{uiText("الأكثر كمية")}</option><option value="margin">{uiText("أعلى هامش")}</option></select></div><p>{uiText("نتائج التصفية: ")}{visible.length}{uiText(" صنف. يعرض الجدول أول 100 نتيجة؛ التصدير يشمل كل النتائج المفلترة.")}</p><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الكمية")}</th><th>{uiText("صافي المبيعات (ل.س)")}</th><th>{uiText("الربح المحسوب (ل.س)")}</th><th>{uiText("الهامش")}</th><th>{uiText("المرتجعات (ل.س)")}</th></tr></thead><tbody>{visible.map((x,i)=><tr key={i} className={i>=100?'profitPrintExtra':''}><td>{x.product_name||'—'}</td><td>{money(x.quantity)}</td><td>{money(x.net_sales)}</td><td style={{color:profit(x)<0?'#dc2626':undefined}}>{money(x.net_profit)}</td><td>{margin(x)===null?'—':margin(x).toFixed(1)+'%'}</td><td>{money(x.return_amount)}</td></tr>)}</tbody></table></div>{visible.length===0&&<div className="emptyCart">{uiText("لا توجد نتائج مطابقة.")}</div>}</div>
 <div className="card" style={{padding:16}}><h2>{uiText("ملاحظات الدقة المحاسبية")}</h2><p>{uiText("الربح من التقرير المحاسبي الحالي، والتوقعات تقديرية، والمصاريف المدخلة غير محفوظة.")}</p></div></>}
 </div></>;
}

function Reports(){
 const now=new Date();
 const [startDate,setStartDate]=useState(localDateKey(new Date(now.getFullYear(),now.getMonth(),1)));
 const [endDate,setEndDate]=useState(localDateKey(now));
 const [compare,setCompare]=useState(true),[data,setData]=useState(null),[busy,setBusy]=useState(false),[err,setErr]=useState(''),[detail,setDetail]=useState(null),[activeTab,setActiveTab]=useState('overview');
 const validDateKey=k=>/^\d{4}-\d{2}-\d{2}$/.test(String(k||''));
 const dateOnly=k=>{if(!validDateKey(k))return null;const [y,m,d]=String(k).split('-').map(Number);const x=new Date(y,m-1,d);return x.getFullYear()===y&&x.getMonth()===m-1&&x.getDate()===d?x:null};
 const calendarDays=(a,b)=>{const [ay,am,ad]=a.split('-').map(Number),[by,bm,bd]=b.split('-').map(Number);return Math.floor((Date.UTC(by,bm-1,bd)-Date.UTC(ay,am-1,ad))/86400000)+1};
 const load=async(startOverride,endOverride)=>{
  const sk=typeof startOverride==='string'?startOverride:startDate;
  const ek=typeof endOverride==='string'?endOverride:endDate;
  const sDay=dateOnly(sk),eDay=dateOnly(ek);
  if(!sDay||!eDay){setErr('التاريخ غير صالح. اختر تاريخاً صحيحاً من حقلي «من» و«إلى».');return}
  if(sDay>eDay){setErr('تاريخ البداية يجب أن يسبق أو يساوي تاريخ النهاية.');return}
  setBusy(true);setErr('');
  try{
   const s=new Date(sDay.getFullYear(),sDay.getMonth(),sDay.getDate(),0,0,0,0);
   const e=new Date(eDay.getFullYear(),eDay.getMonth(),eDay.getDate()+1,0,0,0,0);
   let cs=null,ce=null;
   if(compare){const days=calendarDays(sk,ek);const previousEnd=new Date(sDay.getFullYear(),sDay.getMonth(),sDay.getDate(),0,0,0,0);const previousStart=new Date(previousEnd.getFullYear(),previousEnd.getMonth(),previousEnd.getDate()-days,0,0,0,0);cs=previousStart;ce=previousEnd}
   const {data:result,error}=await supabase.rpc('admin_accounting_report',{p_start:s.toISOString(),p_end:e.toISOString(),p_compare_start:cs?.toISOString()||null,p_compare_end:ce?.toISOString()||null});
   if(error)throw error;if(!result||typeof result!=='object')throw new Error('لم تصل بيانات صحيحة من تقرير المحاسبة');setData(result);
  }catch(ex){setErr(ex?.message||'تعذر تحميل التقرير');setData(null)}finally{setBusy(false)}
 };
 useEffect(()=>{load()},[]);
 const quick=kind=>{const n=new Date();let s=new Date(n.getFullYear(),n.getMonth(),n.getDate()),e=new Date(n.getFullYear(),n.getMonth(),n.getDate());if(kind==='week')s=new Date(n.getFullYear(),n.getMonth(),n.getDate()-6);if(kind==='month')s=new Date(n.getFullYear(),n.getMonth(),1);if(kind==='prevmonth'){s=new Date(n.getFullYear(),n.getMonth()-1,1);e=new Date(n.getFullYear(),n.getMonth(),0)}const sk=localDateKey(s),ek=localDateKey(e);setStartDate(sk);setEndDate(ek);load(sk,ek)};
 const exportCsv=()=>{if(!data)return;const rows=[['التاريخ والساعة','النوع','التفاصيل','المبلغ'],...(data.sales_rows||[]).map(x=>[localDateTime(x.created_at),x.payment_method==='credit'?'بيع بالدين':'بيع نقدي',x.debtor_name||'بيع',x.total]),...(data.purchase_rows||[]).map(x=>[localDateTime(x.created_at),'شراء',x.supplier_name||'',x.total]),...(data.debt_rows||[]).map(x=>[localDateTime(x.created_at),x.type==='payment'?'دفعة دين':'دين',x.debtor_name||'',x.amount]),...(data.return_rows||[]).map(x=>[localDateTime(x.created_at),x.type==='customer'?'مرتجع زبون':'مرتجع مورد',x.product_name||'',x.amount])];const csv='\ufeff'+rows.map(r=>r.map(v=>`"${String(v??'').replaceAll('"','""')}"`).join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download=`pharmacy-abdelhadi-report-${startDate}-${endDate}.csv`;a.click();URL.revokeObjectURL(a.href)};

 const printFullReport=()=>{
  if(!data||busy)return;
  const workspace=document.querySelector('.reportWorkspace');
  if(!workspace)return;
  const root=workspace.cloneNode(true);
  root.querySelectorAll('.reportFilter,.reportTabs,.reportHeaderActions,.reportQuickLinks,button,input').forEach(el=>el.remove());
  root.querySelectorAll('.reportPrintExtraRow').forEach(el=>el.classList.remove('reportPrintExtraRow'));
  root.querySelectorAll('.reportTabPanel').forEach(el=>{el.style.display='block';el.style.visibility='visible'});
  // Keep the application's real report styling; hide only decorative icons and interactive controls.
  const frame=document.createElement('iframe');
  frame.setAttribute('aria-hidden','true');
  frame.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0;opacity:0;pointer-events:none';
  document.body.appendChild(frame);
  const doc=frame.contentDocument;
  const styles=Array.from(document.querySelectorAll('style,link[rel="stylesheet"]')).map(el=>el.outerHTML).join('');
  const override=`
  @page{size:A4 portrait;margin:15mm 13mm 15mm}
  html,body{direction:rtl!important;background:white!important;color:#182d24!important;font-family:Tahoma,Arial,sans-serif!important;margin:0!important;padding:0!important}
  .reportWorkspace{width:100%!important;max-width:none!important;margin:0!important;padding:0!important;display:block!important;overflow:visible!important}
  .reportTabPanel,.reportTabPanel:not(.reportTabActive){display:block!important;visibility:visible!important;position:static!important;max-height:none!important;height:auto!important;overflow:visible!important}
  .reportPrintMovements,.reportPrintIntegrity{break-before:page!important}
  .reportPrintTabTitle{display:block!important;font-size:18px!important;margin:10px 0 12px!important;break-after:avoid!important}
  .reportSectionCard,.reportTableCard,.reportIntegrity,.reportVisuals,.reportVisualsGrid,.reportItemsPanel{max-height:none!important;height:auto!important;overflow:visible!important;transform:none!important;break-inside:auto!important;box-shadow:none!important}
  .reportGrid,.reportGridPolished,.reportVisualsGrid,.reportItemsGrid{display:block!important;height:auto!important;max-height:none!important;overflow:visible!important}
  .reportTableCard{break-before:auto!important;page-break-before:auto!important;margin-bottom:12px!important}
  .tableWrap,.reportTableCard .tableWrap{height:auto!important;max-height:none!important;overflow:visible!important;display:block!important;width:100%!important}
  table{width:100%!important;min-width:0!important;table-layout:auto!important;border-collapse:collapse!important;font-size:9px!important}
  thead{display:table-header-group!important}tr{break-inside:avoid!important}th,td{white-space:normal!important;overflow-wrap:anywhere!important;padding:4px!important}
  .reportPrintExtraRow{display:table-row!important}.reportPrintRowDetails{display:block!important;font-size:9px!important}
  .reportPrintRowDetails span{display:inline!important;margin-left:8px!important}
  .reportWorkspace svg,.reportWorkspace .lucide{display:none!important}
  .reportWorkspace .reportVisuals svg{display:block!important;max-width:100%!important;max-height:210px!important;width:100%!important;height:auto!important}
  .reportWorkspace .reportVisuals .lucide{display:none!important}
  .reportWorkspace .reportVisuals .card,.reportWorkspace .kpis>.card{break-inside:avoid!important}
  .reportWorkspace .card{min-height:0!important}
  .reportWorkspace button,.reportWorkspace input{display:none!important}
  .printHeader{display:flex;align-items:center;justify-content:space-between;border-bottom:2px solid #0b7956;padding:0 0 9px;margin:0 0 14px;break-after:avoid}
  .printHeader h1{color:#087f5b;font-size:20px;margin:0}.printHeader p{font-size:10px;margin:3px 0}.printHeader h2{font-size:13px;margin:4px 0}.printHeader img{width:70px;height:70px;object-fit:contain}
  @media print{.printHeader{display:flex!important}.reportWorkspace{display:block!important}}
  `;
  const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  doc.open();
  doc.write('<!doctype html><html lang="'+document.documentElement.lang+'" dir="'+getSystemDirection()+'"><head><meta charset="utf-8"><title>'+esc(uiText("تقرير صيدلية عبدالهادي"))+'</title>'+styles+'<style>'+override+'</style></head><body><header class="printHeader"><div><h1>'+esc(uiText("صيدلية عبدالهادي"))+'</h1><p>'+esc(uiText("تاريخ ووقت الطباعة: "))+esc(localDateTime(new Date()))+'</p><p>'+esc(uiText("الفترة المحاسبية: "))+esc(startDate)+' — '+esc(endDate)+'</p><h2>'+esc(uiText("التقارير والمحاسبة"))+'</h2></div><img src="/logo.png" alt="'+esc(uiText("شعار الصيدلية"))+'"></header><main class="reportWorkspace">'+root.innerHTML+'</main></body></html>');
  doc.close();
  const print=()=>{try{frame.contentWindow.focus();frame.contentWindow.print()}finally{setTimeout(()=>frame.remove(),60000)}};
  if(doc.fonts?.ready){doc.fonts.ready.then(()=>setTimeout(print,350))}else{setTimeout(print,700)}
 };
 const sm=data?.summary||{},cmp=data?.comparison||{},checks=data?.checks||{};
 const diff=k=>cmp[k]==null?null:Number(sm[k]||0)-Number(cmp[k]||0),n=v=>Number(v||0),ok=v=>v===true||Math.abs(Number(v||0))<0.0001;
 const openRows=(title,rows,type)=>setDetail({title,rows:rows||[],type});
 const section=(title,sub,children,extra='')=><section className={`reportSection reportSectionCard ${extra}`}><div className="reportSectionHead"><div><h2>{title}</h2><span>{sub}</span></div></div>{children}</section>;
 const tabs=[['overview','نظرة عامة'],['movements','الحركات'],['integrity','فحص الأرقام']];
 return <><PageHead title={uiText("التقارير والمحاسبة")} sub={uiText("لوحة تقارير مرتبة — أرقام مترابطة مع المبيعات والمشتريات والصندوق والمرتجعات")} refresh={()=>load()} actions={<div className="reportHeaderActions"><button className="secondaryAction" onClick={()=>quick('today')}>{uiText("اليوم")}</button><button className="secondaryAction" onClick={()=>quick('week')}>{uiText("7 أيام")}</button><button className="secondaryAction" onClick={()=>quick('month')}>{uiText("هذا الشهر")}</button><button className="secondaryAction" onClick={()=>quick('prevmonth')}>{uiText("الشهر السابق")}</button><button className="secondaryAction" onClick={exportCsv} disabled={!data}><Download/>{uiText(" تصدير")}</button><button className="secondaryAction" onClick={printFullReport} disabled={!data||busy}><FileDown/>{uiText(" طباعة")}</button></div>}/>
 <div className="reportWorkspace">
  <div className="reportFilter reportFilterModern"><div className="reportFilterHead"><div><b>{uiText("الفترة المحاسبية")}</b><span>{startDate} ← {endDate}</span></div><div className="reportStatus">{busy?<span className="reportLoading"><RefreshCw className="spin"/>{uiText(" جاري تحديث الأرقام…")}</span>:data?<span className="reportReady">{uiText("● البيانات محملة")}</span>:null}</div></div><div className="reportFilterGrid"><label>{uiText("من تاريخ")}<input type="date" value={startDate} onChange={e=>setStartDate(e.target.value)}/></label><label>{uiText("إلى تاريخ")}<input type="date" value={endDate} onChange={e=>setEndDate(e.target.value)}/></label><label className="reportCompareToggle"><input type="checkbox" checked={compare} onChange={e=>setCompare(e.target.checked)}/><span><b>{uiText("مقارنة")}</b><small>{uiText("مع الفترة السابقة بنفس عدد الأيام")}</small></span></label><RefreshButton className="primary reportUpdateBtn" refresh={load} disabled={busy} label="تحديث التقرير"/></div></div>
  {err&&<div className="error reportError reportErrorModern"><AlertCircle/><div><b>{uiText("تعذر تحديث التقرير")}</b><span>{err}</span></div></div>}
  {data&&<><SupplierAdvanceTotals totals={data.supplier_advances}/>
   <ReportVisuals data={data} sm={sm}/>
   <div className="reportTabs" role="tablist">{tabs.map(([id,label])=><button key={id} className={activeTab===id?'active':''} onClick={()=>setActiveTab(id)}>{label}{id==='integrity'&&<ShieldCheck/>}</button>)}</div>
   <div className={`reportTabPanel reportPrintOverview ${activeTab==='overview'?'reportTabActive':''}`}><h2 className="reportPrintTabTitle">{uiText("القسم الأول — نظرة عامة")}</h2>
    {section('المبيعات والربحية','الصورة المالية للمبيعات خلال الفترة',<div className="kpis reportKpis reportKpisPolished">
      <Card title={uiText("إجمالي المبيعات")} value={`${money(sm.sales)} ل.س`} icon={TrendingUp} meta={diff('sales')!=null?`الفرق: ${money(diff('sales'))} ل.س`:''}/><Card title={uiText("صافي المبيعات")} value={`${money(sm.net_sales)} ل.س`} icon={Receipt}/><Card title={uiText("المبيعات النقدية")} value={`${money(sm.cash_sales)} ل.س`} icon={Receipt}/><Card title={uiText("المبيعات بالدين")} value={`${money(sm.credit_sales)} ل.س`} icon={Users}/><Card title={uiText("صافي الربح")} value={`${money(sm.profit)} ل.س`} icon={Activity}/><Card title={uiText("هامش الربح")} value={`${money(sm.margin)}%`} icon={TrendingUp}/>
    </div>,'salesSection')}
    {section('المشتريات والديون','قيمة المشتريات، المرتجعات والتحصيلات',<div className="kpis reportKpis reportKpisPolished"><Card title={uiText("إجمالي المشتريات")} value={`${money(sm.purchases)} ل.س`} icon={Truck}/><Card title={uiText("مرتجعات الموردين")} value={`${money(sm.supplier_returns)} ل.س`} icon={RefreshCw}/><Card title={uiText("صافي المشتريات")} value={`${money(sm.net_purchases)} ل.س`} icon={Truck}/><Card title={uiText("ديون جديدة")} value={`${money(sm.new_debt)} ل.س`} icon={Users}/><Card title={uiText("تحصيل ديون")} value={`${money(sm.debt_collections)} ل.س`} icon={Receipt}/><Card title={uiText("الديون الحالية")} value={`${money(sm.outstanding_debt)} ل.س`} icon={Users} alert/></div>,'purchaseSection')}
    {section('الصندوق والمرتجعات','حركة النقد والعمليات التي تؤثر على الصندوق',<div className="kpis reportKpis reportKpisPolished"><Card title={uiText("صافي حركة الصندوق")} value={`${money(sm.cash_net)} ل.س`} icon={Receipt}/><Card title={uiText("الرصيد الحالي للصندوق")} value={`${money(sm.cash_balance)} ل.س`} icon={Receipt}/><Card title={uiText("مرتجعات الزبائن")} value={`${money(sm.customer_returns)} ل.س`} icon={RefreshCw}/><Card title={uiText("فواتير البيع")} value={money(sm.sales_count)} icon={Receipt}/><Card title={uiText("فواتير الشراء")} value={money(sm.purchase_count)} icon={Truck}/></div>,'cashSection')}
    <div className="reportGrid reportGridPolished"><div className="card reportCompare reportPanel"><div className="cardHead"><div><h2>{uiText("مقارنة الفترة السابقة")}</h2><p>{uiText("نفس عدد الأيام تقريباً")}</p></div><TrendingUp/></div><div className="tableWrap"><table><thead><tr><th>{uiText("المؤشر")}</th><th>{uiText("الحالي")}</th><th>{uiText("السابق")}</th><th>{uiText("الفرق")}</th></tr></thead><tbody>{[['المبيعات','sales'],['صافي المبيعات','net_sales'],['المشتريات','purchases'],['صافي الربح','profit'],['ديون جديدة','new_debt'],['تحصيل ديون','debt_collections']].map(([l,k])=><tr key={k}><td><b>{l}</b></td><td>{money(sm[k])}</td><td>{cmp[k]==null?'—':money(cmp[k])}</td><td className={cmp[k]!=null&&diff(k)<0?'negativeDiff':''}>{cmp[k]==null?'—':money(diff(k))}</td></tr>)}</tbody></table></div></div><div className="card reportPanel"><div className="cardHead"><div><h2>{uiText("ملخص سريع")}</h2><p>{uiText("افتح أي مجموعة لرؤية التفاصيل")}</p></div><Receipt/></div><div className="reportQuickLinks"><button onClick={()=>openRows('تفاصيل المبيعات',data.sales_rows,'sales')}><span>{uiText("المبيعات")}</span><b>{data.sales_rows?.length||0}{uiText(" فاتورة")}</b></button><button onClick={()=>openRows('تفاصيل المشتريات',data.purchase_rows,'purchases')}><span>{uiText("المشتريات")}</span><b>{data.purchase_rows?.length||0}{uiText(" فاتورة")}</b></button><button onClick={()=>openRows('الديون والدفعات',data.debt_rows,'debt')}><span>{uiText("الديون والدفعات")}</span><b>{data.debt_rows?.length||0}{uiText(" حركة")}</b></button><button onClick={()=>openRows('حركات الصندوق',data.cash_rows,'cash')}><span>{uiText("الصندوق")}</span><b>{data.cash_rows?.length||0}{uiText(" حركة")}</b></button><button onClick={()=>openRows('المرتجعات',data.return_rows,'returns')}><span>{uiText("المرتجعات")}</span><b>{data.return_rows?.length||0}{uiText(" حركة")}</b></button></div></div></div>
   </div>
   <div className={`reportTabPanel reportPrintMovements ${activeTab==='movements'?'reportTabActive':''}`}><h2 className="reportPrintTabTitle">{uiText("القسم الثاني — الحركات")}</h2><div className="reportGrid reportGridPolished"><ReportTable title={uiText("المبيعات")} rows={data.sales_rows||[]} type="sales" onOpen={openRows}/><ReportTable title={uiText("المشتريات")} rows={data.purchase_rows||[]} type="purchases" onOpen={openRows}/><ReportTable title={uiText("الديون والدفعات")} rows={data.debt_rows||[]} type="debt" onOpen={openRows}/><ReportTable title={uiText("حركات الصندوق")} rows={data.cash_rows||[]} type="cash" onOpen={openRows}/><ReportTable title={uiText("المرتجعات")} rows={data.return_rows||[]} type="returns" onOpen={openRows}/></div><div className="card reportItemsPanel"><div className="cardHead"><div><h2>{uiText("أكثر الأصناف مبيعاً")}</h2><p>{uiText("مرتبة حسب صافي قيمة المبيعات")}</p></div><Activity/></div><div className="reportItemsGrid">{(data.items||[]).slice(0,12).map((x,i)=><button className="reportItem reportItemBtn" key={i} onClick={()=>setDetail({title:x.product_name,rows:[x],type:'item'})}><span><b>#{i+1}</b>{x.product_name}<small>{money(x.quantity)}{uiText(" وحدة")}</small></span><strong>{money(x.net_sales)}{uiText(" ل.س")}<small>{uiText("ربح ")}{money(x.net_profit)}</small></strong></button>)}</div>{!(data.items||[]).length&&<div className="emptyCart">{uiText("لا توجد مبيعات ضمن الفترة.")}</div>}</div></div>
   <div className={`reportTabPanel reportPrintIntegrity ${activeTab==='integrity'?'reportTabActive':''}`}><h2 className="reportPrintTabTitle">{uiText("القسم الثالث — فحص الأرقام")}</h2><div className="card reportIntegrity reportIntegrityModern"><div className="cardHead"><div><h2>{uiText("فحص صحة الأرقام")}</h2><p>{uiText("فحص تلقائي قبل اعتماد التقرير")}</p></div><ShieldCheck/></div><div className="integrityList"><div><span>{uiText("المبيعات = نقدي + دين")}</span><b className={ok(checks.sales_split_delta)?'good':'bad'}>{ok(checks.sales_split_delta)?uiText("مطابق"):uiText("يوجد فرق")}</b></div><div><span>{uiText("صافي المبيعات = المبيعات − مرتجعات الزبائن")}</span><b className="good">{uiText("محسوب آلياً")}</b></div><div><span>{uiText("صافي المشتريات = المشتريات − مرتجعات الموردين")}</span><b className="good">{uiText("محسوب آلياً")}</b></div><div><span>{uiText("كل فاتورة بيع تطابق أصنافها وخصمها")}</span><b className={n(checks.sales_item_mismatch_count)===0?'good':'bad'}>{n(checks.sales_item_mismatch_count)===0?uiText("مطابق"):'يوجد '+n(checks.sales_item_mismatch_count)+' فاتورة'}</b></div><div><span>{uiText("كميات مرتجعات الزبائن ضمن الكمية المباعة")}</span><b className={n(checks.customer_return_mismatch_count)===0?'good':'bad'}>{n(checks.customer_return_mismatch_count)===0?uiText("مطابق"):'يوجد '+n(checks.customer_return_mismatch_count)+' خطأ'}</b></div><div><span>{uiText("كميات مرتجعات الموردين ضمن كميات الشراء")}</span><b className={n(checks.supplier_return_mismatch_count)===0?'good':'bad'}>{n(checks.supplier_return_mismatch_count)===0?uiText("مطابق"):'يوجد '+n(checks.supplier_return_mismatch_count)+' خطأ'}</b></div><div><span>{uiText("صافي الصندوق = الداخل − الخارج")}</span><b className={ok(checks.cash_delta)?'good':'bad'}>{ok(checks.cash_delta)?uiText("مطابق"):uiText("يوجد فرق")}</b></div></div><div className="reportIntegrityNote"><ShieldCheck/>{uiText(" إذا ظهر «يوجد فرق»، لا تعتمد الرقم قبل مراجعة الحركات.")}</div></div></div>
  </>}
 </div>
 {detail&&<Modal onClose={()=>setDetail(null)} title={detail.title}>{detail.type==='item'?<div className="detailGrid"><div><b>{uiText("الصنف")}</b><span>{detail.rows[0]?.product_name||'—'}</span></div><div><b>{uiText("الكمية")}</b><span>{money(detail.rows[0]?.quantity)}</span></div><div><b>{uiText("صافي المبيعات")}</b><span>{money(detail.rows[0]?.net_sales)}{uiText(" ل.س")}</span></div><div><b>{uiText("الربح الصافي")}</b><span>{money(detail.rows[0]?.net_profit)}{uiText(" ل.س")}</span></div><div><b>{uiText("المرتجع")}</b><span>{money(detail.rows[0]?.return_amount)}{uiText(" ل.س")}</span></div></div>:<ReportTable title="" rows={detail.rows||[]} type={detail.type}/>}</Modal>}
 </>;
}

function ReportTable({title,rows,type,onOpen}){return <div className="card reportTableCard"><div className="cardHead"><div><h2>{title}</h2><p>{rows.length}{uiText(" حركة ضمن الفترة")}</p></div>{onOpen&&<button className="secondaryAction" onClick={()=>onOpen(title,rows,type)}>{uiText("عرض الكل")}</button>}</div><div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ والساعة")}</th><th>{uiText("التفاصيل")}</th><th>{uiText("المبلغ")}</th></tr></thead><tbody>{rows.map((r,i)=><tr key={r.id||i} className={i>=100?'reportPrintExtraRow':''}><td>{localDateTime(r.created_at)}</td><td>{type==='sales'?(r.payment_method==='credit'?`دين — ${r.debtor_name||'—'}`:uiText("نقدي")):type==='purchases'?(r.supplier_name||'شراء'):type==='debt'?(r.type==='payment'?`دفعة — ${r.debtor_name}`:r.type==='adjustment'?`تسوية — ${r.debtor_name}`:`دين — ${r.debtor_name}`):type==='returns'?(r.type==='customer'?`مرتجع من الزبون — ${r.product_name||'—'}`:`مرتجع إلى المورد — ${r.product_name||'—'}`):(r.description||r.type)}<div className="reportPrintRowDetails">{(type==='sales'?[['معرّف الفاتورة',r.id],['إجمالي الفاتورة',r.total],['المدفوع',r.paid_amount],['المتبقي',r.due_amount],['المدين',r.debtor_name]]:type==='purchases'?[['رقم الفاتورة',r.invoice_number],['الإجمالي الأصلي',r.original_total],['العملة',r.currency],['سعر الصرف',r.fx_rate],['المورد',r.supplier_name],['البونص',r.bonus_quantity]]:type==='debt'?[['نوع الحركة',r.type],['مدين',r.debtor_name],['مدين / زيادة دين',r.debit],['دائن / تحصيل',r.credit],['ملاحظات',r.notes]]:type==='cash'?[['نوع الحركة',r.type],['القيمة الأصلية',r.original_amount],['العملة',r.currency],['سعر الصرف',r.fx_rate],['البيان',r.description]]:type==='returns'?[['نوع المرتجع',r.type],['الصنف',r.product_name],['الكمية',r.quantity],['السبب',r.reason]]:[]).filter(([,v])=>v!==null&&v!==undefined&&v!=='').map(([label,value],j)=><span key={j}><b>{label}:</b> {String(value)}</span>)}</div></td><td>{money(r.amount??r.total)}{uiText(" ل.س")}</td></tr>)}</tbody></table>{!rows.length&&<div className="emptyCart">{uiText("لا توجد حركات ضمن الفترة.")}</div>}</div></div>}

function Cashbox(){
 const [data,setData]=useState({cash_in:0,cash_out:0,net:0,balance:0,entries:[]}),[show,setShow]=useState(false),[form,setForm]=useState({type:'expense',amount:'',description:''}),[startDate,setStartDate]=useState(localDateKey(new Date())),[endDate,setEndDate]=useState(localDateKey(new Date()));
 const [actualCash,setActualCash]=useState(''),[countHistory,setCountHistory]=useState([]);
 const [countNote,setCountNote]=useState('');
 const loadCountHistory=async()=>{const {data,error}=await supabase.rpc('admin_cashbox_count_history',{p_limit:10});if(!error)setCountHistory(Array.isArray(data)?data:[])};
 const [saveCountDraft,savingCashCount]=useSingleSubmission(async()=>{if(actualCash.trim()===''||!Number.isFinite(Number(actualCash))||Number(actualCash)<0)return notify('أدخل قيمة النقد الفعلي بشكل صحيح');setCountNote('');try{const {data,error}=await supabase.rpc('admin_record_cashbox_count',{p_actual_amount:Number(actualCash),p_note:'جرد درج الكاشير'});if(error)throw error;setCountNote(`تم حفظ الجرد كسجل تدقيق دون تعديل الصندوق. الرصيد الدفتري وقت الجرد: ${money(data?.expected_balance)} ل.س، الفرق: ${money(data?.difference)} ل.س.`);await loadCountHistory()}catch(e){notify(e?.message||'تعذر حفظ الجرد. تأكد من تطبيق CASHBOX_DRAWER_COUNTS_V6_4_16.sql أولاً.')}});
 const countDifference=actualCash.trim()===''?null:Number(actualCash)-Number(data.balance||0);
 useEffect(()=>{loadCountHistory().catch(()=>{})},[]);
 const load=async()=>{const s=new Date(startDate+'T00:00:00'),e=new Date(endDate+'T23:59:59.999');const reconcile=await supabase.rpc('admin_cashbox_reconcile');if(reconcile.error)throw reconcile.error;const {data,error}=await supabase.rpc('admin_cashbox_summary_v2',{p_start:s.toISOString(),p_end:e.toISOString()});if(error)throw error;setData(data||{})};useEffect(()=>{load().catch(e=>notify(e.message))},[startDate,endDate]);
 const [save,savingCashEntry]=useSingleSubmission(async()=>{if(!(Number(form.amount)>0))return notify('أدخل مبلغاً صحيحاً');try{const {error}=await supabase.rpc('admin_cashbox_manual_entry',{p_type:form.type,p_amount:Number(form.amount),p_description:form.description.trim()||null});if(error)throw error;setShow(false);setForm({type:'expense',amount:'',description:''});await load();notify('تم تسجيل حركة الصندوق')}catch(e){notify(e.message)}});
 return <><PageHead title={uiText("الصندوق")} sub={uiText("النقد الداخل والخارج ورصيد الصندوق مع تاريخ ووقت كل حركة")} refresh={()=>Promise.all([load(),loadCountHistory()])} actions={<button className="primary" onClick={()=>setShow(true)}>{uiText("+ حركة صندوق")}</button>}/><div className="card reportFilter"><div className="formGrid"><label>{uiText("من")}<input type="date" value={startDate} onChange={e=>setStartDate(e.target.value)}/></label><label>{uiText("إلى")}<input type="date" value={endDate} onChange={e=>setEndDate(e.target.value)}/></label></div></div><div className="kpis"><Card title={uiText("داخل الفترة")} value={`${money(data.cash_in)} ل.س`} icon={TrendingUp}/><Card title={uiText("خارج الفترة")} value={`${money(data.cash_out)} ل.س`} icon={Truck}/><Card title={uiText("صافي الفترة")} value={`${money(data.net)} ل.س`} icon={Activity}/><Card title={uiText("الرصيد الدفتري الحالي")} value={`${money(data.balance)} ل.س`} icon={Receipt}/></div><div className="card cashDrawerCount"><div className="cardHead"><div><h2>{uiText("جرد درج الكاشير")}</h2><p>{uiText("قارن النقد الموجود فعلياً مع الرصيد الدفتري قبل أي تسوية.")}</p></div></div><div className="cashDrawerCountRow"><label>{uiText("النقد الموجود فعلياً (ل.س)")}<input type="number" min="0" step="1" value={actualCash} onChange={e=>{setActualCash(e.target.value);setCountNote('')}} placeholder={uiText("عدّ النقود الموجودة بالدرج")}/></label><div className="cashDrawerDifference"><small>{uiText("الفرق عن الرصيد الدفتري")}</small><b className={countDifference===null?'':Math.abs(countDifference)<0.0001?'good':'dangerText'}>{countDifference===null?'—':`${countDifference>0?String.fromCharCode(43):''}${money(countDifference)} ل.س`}</b></div><button type="button" className="secondaryAction" onClick={saveCountDraft} disabled={savingCashCount}>{savingCashCount?uiText("جارٍ حفظ الجرد…"):uiText("حفظ نتيجة الجرد")}</button></div>{countNote&&<p className="muted">{countNote}</p>}{countHistory.length>0&&<div className="cashCountHistory"><b>{uiText("آخر عمليات الجرد المسجلة")}</b>{countHistory.map((x,i)=><div key={x.id||i}><span>{localDateTime(x.counted_at||x.created_at)}{uiText(" · الفعلي ")}{money(x.actual_amount)}{uiText(" ل.س")}</span><strong className={Number(x.difference)===0?'good':'dangerText'}>{uiText("الفرق ")}{money(x.difference)}{uiText(" ل.س")}</strong></div>)}</div>}<p className="muted">{uiText("مهم: حفظ نتيجة الجرد لا يغيّر الرصيد ولا ينشئ قيد تسوية تلقائياً. إذا ظهر فرق، راجع الحركات أولاً.")}</p></div><div className="card"><div className="cardHead"><h2>{uiText("حركات الصندوق")}</h2><span>{(data.entries||[]).length}{uiText(" حركة")}</span></div><div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ والساعة")}</th><th>{uiText("النوع")}</th><th>{uiText("الوصف")}</th><th>{uiText("المبلغ")}</th></tr></thead><tbody>{(data.entries||[]).map(x=><tr key={x.id}><td>{localDateTime(x.created_at)}</td><td>{({sale_cash:'بيع نقدي',debtor_payment:'تحصيل دين',expense:'مصروف',income:'دخل',purchase_payment:'دفع شراء',withdrawal:'سحب',deposit:'إيداع',adjustment:'تسوية',customer_return_refund:'استرداد مرتجع زبون'})[x.type]||x.type}</td><td>{x.description||'—'}</td><td className={Number(x.amount)<0?'dangerText':''}>{money(x.amount)}{uiText(" ل.س")}{x.currency&&<small>{uiText("الأصلي: ")}{money(x.original_amount)} {x.currency==='USD'?'$':uiText("ل.س")}{uiText(" · الصرف ")}{money(x.fx_rate)}</small>}</td></tr>)}</tbody></table></div></div>{show&&<Modal onClose={()=>setShow(false)} title={uiText("تسجيل حركة صندوق")}><label>{uiText("نوع الحركة")}<select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option value="expense">{uiText("مصروف")}</option><option value="income">{uiText("دخل")}</option><option value="withdrawal">{uiText("سحب")}</option><option value="deposit">{uiText("إيداع")}</option><option value="adjustment">{uiText("تسوية")}</option></select></label><label>{uiText("المبلغ")}<input type="number" min="0.01" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})}/></label><label>{uiText("الوصف")}<textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label><button className="primary full" disabled={savingCashEntry} onClick={save}>{savingCashEntry?uiText("جارٍ الحفظ…"):uiText("حفظ الحركة")}</button></Modal>}</>}

function Debtors(){
 const [invoiceDetail,setInvoiceDetail]=useState(null),[invoiceBusy,setInvoiceBusy]=useState(false);
 const [rows,setRows]=useState([]),[q,setQ]=useState(''),[selected,setSelected]=useState(null),[payment,setPayment]=useState({amount:'',notes:'',method:'cash'}),[showPayment,setShowPayment]=useState(false),[showNew,setShowNew]=useState(false),[newD,setNewD]=useState({name:'',phone:'',address:'',notes:''});
 const load=async()=>{const {data,error}=await supabase.rpc('admin_list_debtors');if(error)throw error;setRows(data||[])};useEffect(()=>{load().catch(e=>notify(e.message))},[]);const filtered=rows.filter(r=>(`${r.name} ${r.phone||''}`).toLowerCase().includes(q.toLowerCase()));
 const openInvoice=async t=>{if(!t.sale_id||!selected?.debtor?.id)return;setInvoiceBusy(true);try{
  // The existing authorized debtor ledger RPC already returns this debtor's sale items and historical sale total.
  // Do not query the RLS-protected sales table directly or widen table access.
  const {data,error}=await supabase.rpc('admin_debtor_ledger',{p_debtor_id:selected.debtor.id});
  if(error)throw error;
  const transaction=(data?.transactions||[]).find(x=>x.sale_id===t.sale_id&&x.type==='sale');
  if(!transaction)throw new Error('الفاتورة غير موجودة ضمن كشف حساب هذا المتدين');
  const items=Array.isArray(transaction.items)?transaction.items:[];
  const subtotal=items.reduce((sum,item)=>sum+Number(item.quantity||0)*Number(item.unit_price||0),0);
  const total=Number(transaction.sale_total);
  if(!Number.isFinite(total)||total<0)throw new Error('إجمالي الفاتورة التاريخي غير متاح');
  const discount=Math.max(0,subtotal-total);
  setInvoiceDetail({sale:{id:transaction.sale_id,created_at:transaction.created_at,subtotal,discount,total,payment_method:'credit',due_amount:total,paid_amount:0},items,debtorName:data.debtor?.name||selected.debtor.name,discountInferred:true});
 }catch(e){notify(e?.message||'تعذر تحميل الفاتورة')}finally{setInvoiceBusy(false)}};
 const open=async r=>{const {data,error}=await supabase.rpc('admin_debtor_ledger',{p_debtor_id:r.id});if(error)notify(error.message);else{setInvoiceDetail(null);setSelected(data)}};
 const [create,creatingDebtor]=useSingleSubmission(async()=>{if(!newD.name.trim())return notify('أدخل الاسم');const {data,error}=await supabase.rpc('admin_create_debtor',{p_name:newD.name.trim(),p_phone:newD.phone.trim()||null,p_address:newD.address.trim()||null,p_notes:newD.notes.trim()||null});if(error)return notify(error.message);setShowNew(false);setNewD({name:'',phone:'',address:'',notes:''});await load();const r=(await supabase.rpc('admin_search_debtors',{p_query:newD.name.trim()})).data?.[0];if(r)open(r)});
 const [recordPayment,recordingPayment]=useSingleSubmission(async()=>{if(!selected||!(Number(payment.amount)>0))return notify('أدخل مبلغ الدفعة');const {error}=await supabase.rpc('admin_record_debtor_payment',{p_debtor_id:selected.debtor.id,p_amount:Number(payment.amount),p_notes:payment.notes.trim()||null,p_payment_method:payment.method});if(error)return notify(error.message);setShowPayment(false);setPayment({amount:'',notes:'',method:'cash'});await load();await open(selected.debtor)});
 return <><PageHead title={uiText("المتدينين")} sub={uiText("ملفات الديون وكشف الحساب والدفعات مع التاريخ والساعة")} refresh={load} actions={<button className="primary" onClick={()=>setShowNew(true)}>{uiText("+ متدين جديد")}</button>}/><div className="toolbar"><div className="search"><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder={uiText("ابحث باسم المتدين أو الهاتف…")}/></div></div><div className="tableWrap"><table><thead><tr><th>{uiText("الاسم")}</th><th>{uiText("الهاتف")}</th><th>{uiText("إجمالي الدين")}</th><th>{uiText("المدفوع")}</th><th>{uiText("المتبقي")}</th><th>{uiText("آخر حركة")}</th><th></th></tr></thead><tbody>{filtered.map(r=><tr key={r.id}><td><b>{r.name}</b></td><td>{r.phone||'—'}</td><td>{money(r.total_debt)}{uiText(" ل.س")}</td><td>{money(r.total_paid)}{uiText(" ل.س")}</td><td><b className={Number(r.balance)>0?'dangerText':''}>{money(r.balance)}{uiText(" ل.س")}</b></td><td>{r.last_activity?localDateTime(r.last_activity):'—'}</td><td><button className="primary miniBtn" onClick={()=>open(r)}>{uiText("فتح الملف")}</button></td></tr>)}</tbody></table>{!filtered.length&&<div className="emptyCart">{uiText("لا توجد ملفات مطابقة.")}</div>}</div>{selected&&<Modal onClose={()=>{setInvoiceDetail(null);setSelected(null)}} title={`كشف حساب: ${selected.debtor?.name||'—'}`}><div className="detailGrid"><div><b>{uiText("الهاتف")}</b><span>{selected.debtor?.phone||'—'}</span></div><div><b>{uiText("العنوان")}</b><span>{selected.debtor?.address||'—'}</span></div><div><b>{uiText("الرصيد الحالي")}</b><span className="dangerText">{money(selected.balance)}{uiText(" ل.س")}</span></div></div><div className="supplierDebtHint">{uiText("لتسجيل دين جديد للمورد، نستخدم فاتورة شراء آجلة من شاشة المشتريات حتى يبقى الدين مرتبطاً بالمخزون والفاتورة والتدقيق بشكل صحيح.")}</div><div className="posBottomActions"><button className="primary" onClick={()=>setShowPayment(true)}>{uiText("💰 تسجيل دفعة")}</button></div><div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ والساعة")}</th><th>{uiText("الحركة")}</th><th>{uiText("التفاصيل")}</th><th>{uiText("مدين")}</th><th>{uiText("دائن")}</th><th>{uiText("الرصيد بعد الحركة")}</th></tr></thead><tbody>{(()=>{let bal=Number(selected.balance||0);const tx=[...(selected.transactions||[])];let total=0;const chronological=[...tx].sort((a,b)=>new Date(a.created_at)-new Date(b.created_at));const balances=new Map();chronological.forEach(t=>{total+=Number(t.debit||0)-Number(t.credit||0);balances.set(t.id,total)});return tx.map(t=><tr key={t.id}><td>{localDateTime(t.created_at)}</td><td>{t.type==='payment'?uiText("دفعة"):t.type==='sale'?uiText("شراء بالدين"):uiText("تسوية")}</td><td>{t.type==='sale'?(t.items||[]).map(i=>`${i.product_name} × ${money(i.quantity)}`).join('، ')||'فاتورة بيع':(t.notes||'دفعة')}{t.type==='sale'&&t.sale_id&&<div><button type="button" className="secondaryAction miniBtn" disabled={invoiceBusy} onClick={()=>openInvoice(t)}>{uiText("تفاصيل الفاتورة")}</button></div>}</td><td>{money(t.debit)}</td><td>{money(t.credit)}</td><td>{money(balances.get(t.id))}</td></tr>)})()}</tbody></table></div>{invoiceDetail&&<section className="debtorInvoiceDetail" aria-label={uiText("تفاصيل فاتورة البيع")}><div className="debtorInvoiceDetailHead"><h3>{uiText("تفاصيل فاتورة البيع — للعرض فقط")}</h3><button type="button" className="secondaryAction miniBtn" onClick={()=>setInvoiceDetail(null)}>{uiText("إغلاق التفاصيل")}</button></div><div className="detailGrid"><div><b>{uiText("المتدين")}</b><span>{invoiceDetail.debtorName}</span></div><div><b>{uiText("رقم الفاتورة")}</b><span>{invoiceDetail.sale.id}</span></div><div><b>{uiText("التاريخ والساعة")}</b><span>{localDateTime(invoiceDetail.sale.created_at)}</span></div><div><b>{uiText("طريقة الدفع")}</b><span>{invoiceDetail.sale.payment_method==='credit'?uiText("بيع بالدين"):uiText("نقداً")}</span></div></div><div className="tableWrap"><table><thead><tr><th>{uiText("الصنف")}</th><th>{uiText("الكمية")}</th><th>{uiText("سعر الوحدة وقت البيع")}</th><th>{uiText("الإجمالي")}</th></tr></thead><tbody>{invoiceDetail.items.map((item,index)=><tr key={index}><td>{item.product_name||'—'}</td><td>{money(item.quantity)}</td><td>{money(item.unit_price)}{uiText(" ل.س")}</td><td>{money(Number(item.quantity||0)*Number(item.unit_price||0))}{uiText(" ل.س")}</td></tr>)}</tbody></table></div><div className="debtorInvoiceSummary"><div>{uiText("الإجمالي قبل الخصم: ")}<b>{money(invoiceDetail.sale.subtotal)}{uiText(" ل.س")}</b></div><div>{uiText("خصم الفاتورة: ")}<b>{money(invoiceDetail.sale.discount)}{uiText(" ل.س")}</b></div><div>{uiText("الإجمالي بعد الخصم: ")}<b>{money(invoiceDetail.sale.total)}{uiText(" ل.س")}</b></div><div>{uiText("المدفوع عند البيع: ")}<b>{money(invoiceDetail.sale.paid_amount)}{uiText(" ل.س")}</b></div><div>{uiText("الدين الأصلي: ")}<b>{money(invoiceDetail.sale.due_amount)}{uiText(" ل.س")}</b></div></div><small>{uiText("الخصم المعروض محسوب من مجموع أسعار الأصناف ناقص إجمالي الفاتورة المحفوظ. الدفعات اللاحقة تُعرض في كشف الحساب ولا تُنسب لهذه الفاتورة.")}</small></section>}</Modal>}{showPayment&&<Modal onClose={()=>setShowPayment(false)} title={`تسجيل دفعة — ${selected?.debtor?.name||''}`}><label>{uiText("المبلغ")}<input type="number" min="0.01" value={payment.amount} onChange={e=>setPayment({...payment,amount:e.target.value})}/></label><label>{uiText("طريقة الدفع")}<select value={payment.method} onChange={e=>setPayment({...payment,method:e.target.value})}><option value="cash">{uiText("نقداً")}</option><option value="other">{uiText("طريقة أخرى")}</option></select></label><label>{uiText("ملاحظات")}<textarea value={payment.notes} onChange={e=>setPayment({...payment,notes:e.target.value})}/></label><button className="primary full" onClick={recordPayment} disabled={recordingPayment}>{recordingPayment?uiText("جارٍ الحفظ…"):uiText("تسجيل الدفعة")}</button></Modal>}{showNew&&<Modal onClose={()=>setShowNew(false)} title={uiText("إضافة ملف متدين")}><label>{uiText("الاسم *")}<input value={newD.name} onChange={e=>setNewD({...newD,name:e.target.value})}/></label><label>{uiText("الهاتف")}<input value={newD.phone} onChange={e=>setNewD({...newD,phone:e.target.value})}/></label><label>{uiText("العنوان")}<input value={newD.address} onChange={e=>setNewD({...newD,address:e.target.value})}/></label><label>{uiText("ملاحظات")}<textarea value={newD.notes} onChange={e=>setNewD({...newD,notes:e.target.value})}/></label><button className="primary full" onClick={create} disabled={creatingDebtor}>{creatingDebtor?uiText("جارٍ الحفظ…"):uiText("حفظ الملف")}</button></Modal>}</>}

// A receipt is metadata of an actual supplier payment, never an invoice balance.
const receiptTag='رقم وصل الاستلام: ';
const attachReceipt=(receipt,notes='')=>[receiptTag+String(receipt||'').trim(),String(notes||'').trim()].filter(Boolean).join('\n');
const getReceipt=notes=>{const match=String(notes||'').match(/(?:^|\n)رقم وصل الاستلام: ([^\n]+)/);return match?.[1]?.trim()||''};
const getPaymentNotes=notes=>String(notes||'').split('\n').filter(x=>!x.startsWith(receiptTag)).join('\n').trim();
function SupplierAdvanceTotals({totals}){if(!totals)return null;return <section className="supplierCreditPanel"><h3>{uiText("أرصدة مقدمة لصالح الصيدلية")}</h3><div className="supplierCreditGrid">{['USD','SYP'].map(c=><div key={c}><b>{c==='USD'?uiText("دولار"):uiText("ليرة سورية")}</b><span>{uiText("الرصيد الحالي: ")}{supplierMoney(totals[c]?.balance)}</span><small>{uiText("مضاف خلال الفترة: ")}{supplierMoney(totals[c]?.created)}{uiText(" · مستخدم: ")}{supplierMoney(totals[c]?.used)}</small></div>)}</div><p>{uiText("الأرصدة المقدمة ليست شراءً إضافياً أو مصروفاً. استخدامها بفواتير لاحقة لا يكرر خروج النقد.")}</p></section>}
function SupplierDebts({go}){
 const [allSuppliers,setAllSuppliers]=useState([]),[newAdvance,setNewAdvance]=useState(false),[advanceDraft,setAdvanceDraft]=useState({supplier_id:'',currency:'USD'});
 const [rows,setRows]=useState([]),[selected,setSelected]=useState(null),[invoiceDetail,setInvoiceDetail]=useState(null),[loading,setLoading]=useState(false),[showPayment,setShowPayment]=useState(false),[payment,setPayment]=useState({amount:'',purchase_id:'',method:'cash',notes:'',receipt_number:'',tender_currency:'USD',fx_rate:'',request_id:crypto.randomUUID()});
 const unit=c=>c==='USD'?'$':'ل.س';
 const fmt=(v,c)=>`${supplierMoney(v)} ${unit(c)}`;
 const load=async()=>{setLoading(true);try{const [r,ss]=await Promise.all([supabase.rpc('admin_currency_supplier_debt_list_v1'),supabase.rpc('admin_list_suppliers')]);if(r.error)throw r.error;setRows(Array.isArray(r.data)?r.data:[]);if(!ss.error)setAllSuppliers(ss.data||[])}catch(e){notify(e.message||'تعذر تحميل ديون الموردين')}finally{setLoading(false)}};
 useEffect(()=>{load()},[]);
 const open=async r=>{setLoading(true);try{const {data,error}=await supabase.rpc('admin_currency_supplier_ledger_v1',{p_supplier_id:r.id,p_currency:r.currency});if(error)throw error;setSelected(data);setInvoiceDetail(null);const fx=await supabase.rpc('admin_get_currency_settings');if(fx.error)throw fx.error;setPayment({amount:'',purchase_id:'',method:'cash',notes:'',receipt_number:'',tender_currency:r.currency,fx_rate:String(fx.data?.usd_to_syp||''),request_id:crypto.randomUUID()});return true}catch(e){notify(e.message||'تعذر تحميل كشف المورد');return false}finally{setLoading(false)}};
 const paying=useRef(false);
 const settleAmount=()=>supplierSettlement(payment.amount,payment.tender_currency,selected?.supplier?.currency,payment.fx_rate);
 const pay=async()=>{
  if(paying.current||!selected)return;
  const amount=Number(payment.amount),settled=settleAmount(),currency=selected.supplier.currency;
  if(!Number.isFinite(amount)||amount<=0||Math.abs(amount*100-Math.round(amount*100))>1e-7)return notify('أدخل مبلغاً موجباً بمنزلتين عشريتين كحد أقصى');
  if(!settled||settled<=0)return notify('أدخل سعر صرف صحيحاً');
  if(!payment.receipt_number.trim())return notify('رقم وصل الاستلام إجباري');
  const inv=(selected.invoices||[]).find(x=>x.id===payment.purchase_id);
  paying.current=true;setLoading(true);
  try{const {data,error}=await supabase.rpc('admin_record_supplier_payment_advance_v3',{p_supplier_id:selected.supplier.id,p_amount:amount,p_debt_currency:currency,p_tender_currency:payment.tender_currency,p_fx_rate:Number(payment.fx_rate),p_request_id:payment.request_id,p_purchase_id:payment.purchase_id||null,p_payment_method:payment.method,p_notes:attachReceipt(payment.receipt_number,payment.notes)});if(error)throw error;setShowPayment(false);const ref={id:selected.supplier.id,currency};await load();await open(ref);notify(`تم حفظ الدفعة وربطها بالصندوق${Number(data?.advance_amount)>0?` — رصيد جديد لصالح الصيدلية: ${fmt(data.advance_amount,currency)}`:''}`)}
  catch(e){notify(e.message||'تعذر تسجيل الدفعة')}finally{paying.current=false;setLoading(false)}
 };

 const totals=c=>rows.filter(r=>r.currency===c).reduce((acc,r)=>({invoice:acc.invoice+Number(r.invoice_total||0),paid:acc.paid+Number(r.paid_total||0),balance:acc.balance+Number(r.balance||0),credit:acc.credit+Number(r.advance_credit||0)}),{invoice:0,paid:0,balance:0,credit:0});
 const summary=selected?.summary||{},currency=selected?.supplier?.currency||'SYP';
 return <><PageHead title={uiText("ديون الموردين")} sub={uiText("حساب مستقل لكل عملة مع اختيار عملة السداد وسعر الصرف")} refresh={load} actions={<>{go&&<button className="primary" onClick={()=>go('purchases',{openNew:true})}>{uiText("+ تسجيل دين / فاتورة آجلة")}</button>}<button className="secondaryAction" onClick={()=>setNewAdvance(true)}>{uiText("+ دفعة مقدمة لمورد")}</button></>}/>
 {['SYP','USD'].map(c=><div key={c}><h3>{uiText("حسابات الموردين — ")}{c==='USD'?uiText("الدولار الأمريكي"):uiText("الليرة السورية")}</h3><div className="kpis"><Card title={uiText("إجمالي الفواتير")} value={fmt(totals(c).invoice,c)} icon={Receipt}/><Card title={uiText("إجمالي المدفوع")} value={fmt(totals(c).paid,c)} icon={WalletCards}/><Card title={uiText("المستحق للموردين")} value={fmt(totals(c).balance,c)} icon={Truck} alert/><div className="supplierCreditPanel"><b>{uiText("رصيد لصالح الصيدلية")}</b><h3>{fmt(totals(c).credit,c)}</h3></div></div><div className="tableWrap"><table><thead><tr><th>{uiText("المورد")}</th><th>{uiText("العملة")}</th><th>{uiText("عدد الفواتير")}</th><th>{uiText("إجمالي الفواتير")}</th><th>{uiText("المدفوع")}</th><th>{uiText("المستحق للمورد")}</th><th>{uiText("رصيد لصالح الصيدلية")}</th><th>{uiText("آخر دفعة")}</th><th></th></tr></thead><tbody>{rows.filter(r=>r.currency===c).map(r=><tr key={r.id+'-'+c}><td><b>{r.name}</b><small>{r.phone||''}</small></td><td>{c==='USD'?uiText("دولار"):uiText("ليرة سورية")}</td><td>{r.invoice_count}</td><td>{fmt(r.invoice_total,c)}</td><td>{fmt(r.paid_total,c)}</td><td><b className={Number(r.balance)>0?'dangerText':''}>{fmt(r.balance,c)}</b></td><td><span className="supplierCreditBadge">{fmt(r.advance_credit,c)}</span></td><td>{r.last_payment?localDateTime(r.last_payment):'—'}</td><td><button className="primary miniBtn" onClick={()=>open(r)}>{uiText("فتح الحساب")}</button></td></tr>)}</tbody></table>{!rows.some(r=>r.currency===c)&&!loading&&<div className="emptyCart">{uiText("لا توجد فواتير بهذه العملة.")}</div>}</div></div>)}
 {selected&&<Modal onClose={()=>setSelected(null)} title={`حساب المورد: ${selected.supplier?.name||'—'} — ${currency==='USD'?'دولار':'ليرة سورية'}`}><div className="detailGrid"><div><b>{uiText("إجمالي الفواتير")}</b><span>{fmt(summary.invoice_total,currency)}</span></div><div><b>{uiText("إجمالي المدفوع")}</b><span>{fmt(summary.paid_total,currency)}</span></div><div><b>{uiText("المتبقي")}</b><span className="dangerText">{fmt(summary.balance,currency)}</span></div></div><div className="supplierCreditPanel"><b>{uiText("رصيد لصالح الصيدلية عند المورد")}</b><h3>{fmt(summary.advance_credit,currency)}</h3><p>{uiText("يُستخدم تلقائياً للفواتير الجديدة بنفس العملة، ولا ينشئ حركة صندوق جديدة عند استخدامه.")}</p></div><div className="posBottomActions"><button className="primary" onClick={()=>setShowPayment(true)}>{uiText("💰 تسجيل دفعة للمورد")}</button>{go&&<button className="secondaryAction" onClick={()=>{setSelected(null);go('purchases',{openNew:true,supplier_id:selected.supplier.id})}}>{uiText("+ تسجيل فاتورة لهذا المورد")}</button>}</div><h3>{uiText("الفواتير")}</h3><div className="tableWrap"><table><thead><tr><th>{uiText("رقم الفاتورة")}</th><th>{uiText("التاريخ")}</th><th>{uiText("الإجمالي")}</th><th>{uiText("المدفوع")}</th><th>{uiText("المتبقي")}</th><th>{uiText("التفاصيل")}</th></tr></thead><tbody>{(selected.invoices||[]).map(inv=><tr key={inv.id}><td><b>{inv.invoice_number||'—'}</b></td><td>{inv.invoice_date||localDateTime(inv.created_at)}</td><td>{fmt(inv.total,currency)}</td><td>{fmt(inv.paid_amount,currency)}</td><td className={Number(inv.due_amount)>0?'dangerText':''}>{fmt(inv.due_amount,currency)}</td><td><button className="iconBtn" onClick={()=>setInvoiceDetail(inv)} title={uiText("تفاصيل الفاتورة")}><FileText/></button></td></tr>)}</tbody></table></div><h3>{uiText("الدفعات المقدمة واستخدام الرصيد")}</h3><div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ")}</th><th>{uiText("رقم الوصل")}</th><th>{uiText("الرصيد المضاف")}</th><th>{uiText("الرصيد المتبقي")}</th><th>{uiText("الفواتير التي استخدمته")}</th></tr></thead><tbody>{(selected.advances||[]).map(l=><tr key={l.id}><td>{localDateTime(l.created_at)}</td><td>{getReceipt(l.notes)||'—'}</td><td>{fmt(l.amount,currency)}</td><td><span className="supplierCreditBadge">{fmt(l.remaining,currency)}</span></td><td>{(l.applications||[]).map(a=>`${a.invoice_number||'—'} (${fmt(a.amount,currency)})`).join('، ')||'لم يُستخدم بعد'}</td></tr>)}</tbody></table></div><h3>{uiText("دفعات المورد")}</h3><div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ")}</th><th>{uiText("المحسوم من الدين")}</th><th>{uiText("المدفوع فعلياً")}</th><th>{uiText("سعر الصرف")}</th><th>{uiText("طريقة الدفع")}</th><th>{uiText("الفاتورة/الفواتير")}</th><th>{uiText("رقم وصل الاستلام")}</th><th>{uiText("ملاحظات")}</th></tr></thead><tbody>{(selected.payments||[]).map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{fmt(p.settled_amount??p.amount,currency)}{Number(p.advance_remaining)>0&&<small className="supplierCreditBadge">{uiText("متبقي كرصيد: ")}{fmt(p.advance_remaining,currency)}</small>}</td><td>{fmt(p.tender_amount??p.amount,p.tender_currency||p.currency||currency)}</td><td>{money(p.tender_fx_rate??p.fx_rate)}</td><td>{p.payment_method==='cash'?uiText("من الصندوق"):uiText("أخرى")}</td><td>{(p.allocations||[]).map(a=>`${a.invoice_number||'—'} (${fmt(a.amount,currency)})`).join('، ')||'—'}</td><td><b>{getReceipt(p.notes)||'—'}</b></td><td>{getPaymentNotes(p.notes)||'—'}</td></tr>)}</tbody></table>{!(selected.payments||[]).length&&<div className="emptyCart">{uiText("لا توجد دفعات.")}</div>}</div></Modal>}
 {invoiceDetail&&<Modal onClose={()=>setInvoiceDetail(null)} title={`تفاصيل الفاتورة: ${invoiceDetail.invoice_number||'—'}`}><div className="detailGrid"><div><b>{uiText("المورد")}</b><span>{selected?.supplier?.name||'—'}</span></div><div><b>{uiText("العملة")}</b><span>{currency==='USD'?uiText("دولار"):uiText("ليرة سورية")}</span></div><div><b>{uiText("الإجمالي")}</b><span>{fmt(invoiceDetail.total,currency)}</span></div><div><b>{uiText("المدفوع")}</b><span>{fmt(invoiceDetail.paid_amount,currency)}</span></div><div><b>{uiText("المتبقي")}</b><span className="dangerText">{fmt(invoiceDetail.due_amount,currency)}</span></div></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الباركود")}</th><th>{uiText("الكمية")}</th><th>{uiText("سعر الشراء")}</th><th>{uiText("سعر المبيع")}</th><th>{uiText("الصلاحية")}</th></tr></thead><tbody>{(invoiceDetail.items||[]).map((i,n)=><tr key={n}><td>{i.product_name||'—'}</td><td>{i.barcode||'—'}</td><td>{money(i.quantity)}</td><td>{fmt(i.purchase_price,currency)}</td><td>{fmt(i.sale_price,i.sale_currency||currency)}</td><td>{i.expiry_date||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("أرقام وصول استلام الدفعات")}</h3><div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ")}</th><th>{uiText("المبلغ")}</th><th>{uiText("رقم وصل الاستلام")}</th></tr></thead><tbody>{(selected?.payments||[]).flatMap(p=>(p.allocations||[]).filter(x=>x.purchase_id===invoiceDetail.id).map(x=><tr key={p.id+'-'+x.purchase_id}><td>{localDateTime(p.created_at)}</td><td>{fmt(x.amount,currency)}</td><td>{getReceipt(p.notes)||'—'}</td></tr>))}</tbody></table></div><p className="muted">{uiText("ملاحظات: ")}{invoiceDetail.notes||'—'}</p></Modal>}
 {newAdvance&&<Modal title={uiText("دفعة مقدمة أو تسديد لمورد")} onClose={()=>setNewAdvance(false)}><label>{uiText("المورد")}<select value={advanceDraft.supplier_id} onChange={e=>setAdvanceDraft({...advanceDraft,supplier_id:e.target.value})}><option value="">{uiText("اختر المورد")}</option>{allSuppliers.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select></label><label>{uiText("عملة حساب المورد")}<select value={advanceDraft.currency} onChange={e=>setAdvanceDraft({...advanceDraft,currency:e.target.value})}><option value="USD">{uiText("دولار")}</option><option value="SYP">{uiText("ليرة سورية")}</option></select></label><p>{uiText("إذا لم توجد فواتير مستحقة، تُحفظ الدفعة كاملة رصيداً لصالح الصيدلية.")}</p><button className="primary" disabled={!advanceDraft.supplier_id||loading} onClick={async()=>{if(await open({id:advanceDraft.supplier_id,currency:advanceDraft.currency})){setNewAdvance(false);setShowPayment(true)}}}>{uiText("متابعة الدفعة")}</button></Modal>}
 {showPayment&&<Modal onClose={()=>setShowPayment(false)} title={`دفعة للمورد — ${selected?.supplier?.name||''} (${unit(currency)})`}><label>{uiText("الفاتورة")}<select value={payment.purchase_id} onChange={e=>setPayment({...payment,purchase_id:e.target.value})}><option value="">{uiText("توزيع على أقدم فواتير ")}{unit(currency)}{uiText(" فقط")}</option>{(selected?.invoices||[]).filter(x=>Number(x.due_amount)>0).map(x=><option key={x.id} value={x.id}>{x.invoice_number||'—'}{uiText(" — المتبقي ")}{fmt(x.due_amount,currency)}</option>)}</select></label><label>{uiText("عملة الدفع")}<select value={payment.tender_currency} onChange={e=>setPayment({...payment,tender_currency:e.target.value})}><option value="USD">{uiText("دولار أمريكي")}</option><option value="SYP">{uiText("ليرة سورية")}</option></select></label><label>{uiText("سعر الصرف — ليرة لكل دولار")}<input type="number" min="0.000001" step="any" value={payment.fx_rate} onChange={e=>setPayment({...payment,fx_rate:e.target.value})}/></label><label>{uiText("المبلغ المدفوع (")}{unit(payment.tender_currency)})<input type="number" min="0.01" step="0.01" value={payment.amount} onChange={e=>setPayment({...payment,amount:e.target.value})}/></label><div className="supplierDebtHint">{uiText("عملة الدين: ")}{unit(currency)}{uiText(" · المحسوم من الدين: ")}{settleAmount()===null?'—':fmt(Math.min(settleAmount(),Number((selected?.invoices||[]).find(x=>x.id===payment.purchase_id)?.due_amount??selected?.summary?.balance??0)),currency)}{uiText(" · المستحق للمورد بعد التسديد: ")}{settleAmount()===null?'—':fmt(Math.max(Number(selected?.summary?.balance||0)-Math.min(settleAmount(),Number((selected?.invoices||[]).find(x=>x.id===payment.purchase_id)?.due_amount??selected?.summary?.balance??0)),0),currency)}{uiText(". يُحفظ سعر الصرف مع الدفعة. عند اختلاف العملتين تتم التسوية حتى 6 منازل عشرية.")}</div><div className="supplierCreditPanel">{uiText("الزيادة التي ستُضاف لصالح الصيدلية: ")}<b>{settleAmount()===null?'—':fmt(Math.max(settleAmount()-Number((selected?.invoices||[]).find(x=>x.id===payment.purchase_id)?.due_amount??selected?.summary?.balance??0),0),currency)}</b><p>{uiText("عند اختيار فاتورة محددة، الزائد عنها يُحفظ كرصيد مقدّم. التوزيع العام يسدد الفواتير المفتوحة أولاً.")}</p></div><label>{uiText("طريقة الدفع")}<select value={payment.method} onChange={e=>setPayment({...payment,method:e.target.value})}><option value="cash">{uiText("من الصندوق")}</option><option value="other">{uiText("طريقة أخرى")}</option></select></label><label>{uiText("رقم وصل الاستلام *")}<input required maxLength={120} value={payment.receipt_number||''} onChange={e=>setPayment({...payment,receipt_number:e.target.value})} placeholder={uiText("أدخل رقم الوصل قبل حفظ الدفعة")}/></label><label>{uiText("ملاحظات")}<textarea value={payment.notes} onChange={e=>setPayment({...payment,notes:e.target.value})}/></label><button className="primary full" onClick={pay} disabled={loading}>{loading?uiText("جارٍ الحفظ…"):`حفظ دفعة ${unit(payment.tender_currency)}`}</button></Modal>}</>}

function Suppliers(){
 const empty={name:'',phone:'',address:'',notes:''};
 const [rows,setRows]=useState([]),[show,setShow]=useState(false),[editId,setEditId]=useState(null),[form,setForm]=useState(empty),[busy,setBusy]=useState(false),[err,setErr]=useState('');
 const [discounts,setDiscounts]=useState({}),[discountError,setDiscountError]=useState(false);
 const [detail,setDetail]=useState(null),[history,setHistory]=useState([]),[ledgers,setLedgers]=useState({USD:null,SYP:null}),[historyBusy,setHistoryBusy]=useState(false),[historyError,setHistoryError]=useState(''),[invoiceDetail,setInvoiceDetail]=useState(null),[historyCurrency,setHistoryCurrency]=useState('ALL'),[historyStatus,setHistoryStatus]=useState('ALL'),[historyQuery,setHistoryQuery]=useState('');
 const fmtCurrency=(amount,c)=>supplierMoney(amount)+' '+(c==='USD'?'$':'ل.س');
 const safeAmount=v=>{const n=Number(v);return Number.isFinite(n)?n:0};
 const load=async()=>{setErr('');const {data,error}=await supabase.rpc('admin_list_suppliers');if(error){setErr(error.message);throw error}setRows(Array.isArray(data)?data:[])};
 useEffect(()=>{load().catch(()=>{})},[]);
 const save=async()=>{if(!form.name.trim())return notify('أدخل اسم المورد');setBusy(true);setErr('');try{const rpc=editId?'admin_update_supplier':'admin_create_supplier';const args=editId?{p_id:editId,p_name:form.name.trim(),p_phone:form.phone.trim()||null,p_address:form.address.trim()||null,p_notes:form.notes.trim()||null}:{p_name:form.name.trim(),p_phone:form.phone.trim()||null,p_address:form.address.trim()||null,p_notes:form.notes.trim()||null};const {error}=await supabase.rpc(rpc,args);if(error)throw error;setShow(false);setEditId(null);setForm(empty);await load()}catch(e){notify(e?.message||'تعذر حفظ المورد')}finally{setBusy(false)}};
 const remove=async(r)=>{if(!confirm(`حذف المورد «${r.name}»؟`))return;const {data,error}=await supabase.rpc('admin_delete_supplier',{p_id:r.id});if(error)notify(error.code==='23503'?'لا يمكن حذف مورد مرتبط بحركات أو دفعات مالية':error.message);else if(!data)notify('لم يتم العثور على المورد');else load().catch(()=>{})};
 const openHistory=async(r)=>{setDetail(r);setHistory([]);setLedgers({USD:null,SYP:null});setInvoiceDetail(null);setHistoryCurrency('ALL');setHistoryStatus('ALL');setHistoryQuery('');setHistoryError('');setDiscounts({});setDiscountError(false);setHistoryBusy(true);
  try{const [h,sy,us]=await Promise.all([supabase.rpc('admin_currency_supplier_purchase_history_v1',{p_supplier_id:r.id}),supabase.rpc('admin_currency_supplier_ledger_v1',{p_supplier_id:r.id,p_currency:'SYP'}),supabase.rpc('admin_currency_supplier_ledger_v1',{p_supplier_id:r.id,p_currency:'USD'})]);
   if(h.error)throw h.error;if(sy.error)throw sy.error;if(us.error)throw us.error;
   setHistory(Array.isArray(h.data)?h.data:[]);setLedgers({SYP:sy.data,USD:us.data});
   // Discount metadata is invoice-level; fetch from the existing admin read-only RPC.
   // Failure must not hide the supplier ledger or invent a zero discount.
   const d=await supabase.rpc('admin_list_purchases_currency_v1');
   if(d.error){setDiscountError(true)}else{const map={};for(const p of (Array.isArray(d.data)?d.data:[])){if(p?.id)map[p.id]={discount_type:p.discount_type,discount_value:p.discount_value,discount_amount:p.discount_amount,subtotal:p.subtotal,total:p.total,currency:p.currency}}setDiscounts(map)}
  }catch(e){setHistoryError(e.message||'تعذر تحميل كشف المورد');notify(e.message||'تعذر تحميل سجل المشتريات')}finally{setHistoryBusy(false)}};
 const invoiceStatus=x=>Number(x.due_amount||0)>0.005?(Number(x.paid_amount||0)>0.005?'partial':'unpaid'):'paid';
 const filtered=history.filter(x=>(historyCurrency==='ALL'||x.currency===historyCurrency)&&(historyStatus==='ALL'||invoiceStatus(x)===historyStatus)&&(!historyQuery||String(x.invoice_number||'').toLowerCase().includes(historyQuery.trim().toLowerCase())));
 const showInvoice=x=>{const invoice=(ledgers[x.currency]?.invoices||[]).find(i=>i.id===x.id);if(!invoice)return notify('تفاصيل هذه الفاتورة غير متاحة حالياً');setInvoiceDetail(invoice)};
 const totals=c=>{const list=history.filter(x=>x.currency===c);return {count:list.length,total:list.reduce((a,x)=>a+safeAmount(x.total),0),paid:list.reduce((a,x)=>a+safeAmount(x.paid_amount),0),due:list.reduce((a,x)=>a+safeAmount(x.due_amount),0),credit:list.reduce((a,x)=>a+safeAmount(x.credit_amount),0),unpaid:list.filter(x=>invoiceStatus(x)==='unpaid').length,partial:list.filter(x=>invoiceStatus(x)==='partial').length}};
 const statusLabel=x=>invoiceStatus(x)==='paid'?'مسددة':invoiceStatus(x)==='partial'?'مدفوعة جزئياً':'آجلة';
 const invoiceDiscount=invoiceDetail?discounts[invoiceDetail.id]:null;
 const discountLabel=invoiceDiscount?(invoiceDiscount.discount_type==='percent'?`${money(invoiceDiscount.discount_value||0)}%`:(invoiceDiscount.discount_type==='amount'?fmtCurrency(invoiceDiscount.discount_value,invoiceDetail.currency):'بدون خصم')):'غير متاح';
 // Purchase entry stores per-item discount as a net unit cost and a structured note.
 // Only recover a rate when name, currency and recorded net cost agree; never infer from invoice totals.
 const itemDiscounts=useMemo(()=>{
  if(!invoiceDetail)return [];
  const notes=String(invoiceDetail.notes||'');
  const rows=[...notes.matchAll(/(?:^|\n)حسم صنف: ([^\n|]+) \| سعر قبل الحسم ([0-9]+(?:\.[0-9]+)?) (USD|SYP) \| حسم ([0-9]+(?:\.[0-9]+)?)% \| سعر صافي ([0-9]+(?:\.[0-9]+)?) (USD|SYP)(?=\n|$)/g)].map(m=>({name:m[1].trim(),gross:Number(m[2]),currency:m[3],rate:Number(m[4]),net:Number(m[5]),netCurrency:m[6],used:false}));
  return (invoiceDetail.items||[]).map(i=>{
   const matches=rows.filter(r=>!r.used&&r.name===String(i.product_name||'').trim()&&r.currency===invoiceDetail.currency&&r.netCurrency===invoiceDetail.currency&&r.rate>=0&&r.rate<100&&Math.abs(r.net-Number(i.purchase_price||0))<0.000001&&Math.abs(r.gross*(1-r.rate/100)-r.net)<0.000002);
   if(matches.length!==1)return null;
   matches[0].used=true;return {rate:matches[0].rate,gross:matches[0].gross,net:matches[0].net};
  });
 },[invoiceDetail]);
 const invoiceItemsGross=(invoiceDetail?.items||[]).reduce((sum,i,n)=>sum+Number(i.quantity||0)*(itemDiscounts[n]?.gross??Number(i.purchase_price||0)),0);
 const invoiceItemsNet=(invoiceDetail?.items||[]).reduce((sum,i)=>sum+Number(i.quantity||0)*Number(i.purchase_price||0),0);
 const invoicePayments=invoiceDetail?(ledgers[invoiceDetail.currency]?.payments||[]).flatMap(p=>{const allocations=(p.allocations||[]).filter(a=>a.purchase_id===invoiceDetail.id);if(!allocations.length&&p.origin_purchase_id===invoiceDetail.id)allocations.push({amount:0,purchase_id:invoiceDetail.id});return allocations.map(a=>({...a,date:p.created_at,method:p.payment_method,notes:p.notes,tender_currency:p.tender_currency||p.currency,tender_amount:p.tender_amount??p.amount,tender_fx_rate:p.tender_fx_rate??p.fx_rate,advance_created:p.origin_purchase_id===invoiceDetail.id?p.advance_initial:0}))}):[];
 return <><PageHead title={uiText("الموردون")} sub={uiText("إدارة الموردين وربطهم بكل فواتير المشتريات والدفعات")} refresh={load} actions={<button className="primary" onClick={()=>{setEditId(null);setForm(empty);setShow(true)}}><Plus/>{uiText(" إضافة مورد")}</button>}/>{err&&<div className="error" style={{marginBottom:12}}>{err}</div>}<div className="tableWrap"><table><thead><tr><th>{uiText("المورد")}</th><th>{uiText("الهاتف")}</th><th>{uiText("العنوان")}</th><th>{uiText("السجل")}</th><th>{uiText("معلومات")}</th><th>{uiText("إجراءات")}</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td><button className="linkButton" onClick={()=>openHistory(r)}><b>{r.name}</b></button></td><td>{r.phone||'—'}</td><td>{r.address||'—'}</td><td><span className="activePill">{uiText("سجل المشتريات")}</span></td><td>{r.notes||'—'}</td><td className="actions"><button className="iconBtn" title={uiText("سجل المشتريات")} onClick={()=>openHistory(r)}><Receipt/></button><button className="iconBtn" title={uiText("تعديل")} onClick={()=>{setEditId(r.id);setForm({...empty,...r});setShow(true)}}>✏️</button><button className="iconBtn danger" onClick={()=>remove(r)}><Trash2/></button></td></tr>)}</tbody></table>{!rows.length&&!err&&<div className="emptyCart">{uiText("لا يوجد موردون حالياً. اضغط «إضافة مورد» للبدء.")}</div>}</div>
 {show&&<Modal onClose={()=>{if(!busy)setShow(false)}} title={editId?uiText("تعديل المورد"):uiText("إضافة مورد جديد")}><div className="formGrid"><label>{uiText("اسم المورد *")}<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} autoFocus/></label><label>{uiText("الهاتف")}<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label><label>{uiText("العنوان")}<input value={form.address} onChange={e=>setForm({...form,address:e.target.value})}/></label><label>{uiText("ملاحظات")}<textarea value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})}/></label></div><button className="primary full" disabled={busy} onClick={save}>{busy?uiText("جارٍ الحفظ…"):editId?uiText("حفظ التعديلات"):uiText("إضافة المورد")}</button></Modal>}
 {detail&&<PortalModal className="supplierLedgerDialog" onClose={()=>{setDetail(null);setInvoiceDetail(null)}} title={`سجل مشتريات المورد: ${detail.name}`}><section className="supplier-ledger-preview" dir="rtl">
 <header className="slp-hero"><div className="slp-hero-icon"><Truck size={26}/></div><div><span className="slp-eyebrow">{uiText("كشف حساب المورد • عرض للقراءة فقط")}</span><h2>{detail.name}</h2><p>{detail.phone?'الهاتف: '+detail.phone:uiText("جميع فواتير المشتريات والدفعات المسجلة")}</p></div><div className="slp-count"><FileText size={19}/><div><strong>{history.length}</strong><small>{uiText("إجمالي الفواتير")}</small></div></div></header>
 {historyBusy?<div className="slp-state">{uiText("جارٍ تحميل الفواتير والحسابات بالعملتين…")}</div>:historyError?<div className="error">{historyError}</div>:<>
 <div className="slp-currencies">{['SYP','USD'].map(c=>{const t=totals(c);return <article key={c} className={`slp-currency slp-${c.toLowerCase()}`}><div className="slp-currency-title"><span className="slp-currency-symbol">{c==='USD'?'$':uiText("ل.س")}</span><div><h3>{c==='USD'?uiText("حساب الدولار الأمريكي"):uiText("حساب الليرة السورية")}</h3><small>{t.count}{uiText(" فاتورة • ")}{t.unpaid}{uiText(" آجلة • ")}{t.partial}{uiText(" جزئية")}</small></div></div><div className="slp-financial-row"><span>{uiText("إجمالي الفواتير")}</span><strong dir="ltr">{fmtCurrency(t.total,c)}</strong></div><div className="slp-financial-row"><span>{uiText("المدفوع المسجل")}</span><strong dir="ltr">{fmtCurrency(t.paid,c)}</strong></div><div className="slp-financial-row"><span>{uiText("إشعارات الدائن")}</span><strong dir="ltr">{fmtCurrency(t.credit,c)}</strong></div><div className="slp-financial-row supplierCreditPanel"><span>{uiText("رصيد لصالح الصيدلية")}</span><strong>{fmtCurrency(ledgers[c]?.summary?.advance_credit,c)}</strong></div><div className="slp-financial-row slp-outstanding"><span>{uiText("الدين المتبقي")}</span><strong dir="ltr">{fmtCurrency(t.due,c)}</strong></div></article>})}</div>
 <div className="slp-section-head"><button type="button" onClick={()=>printAdminDocument('supplier',{
   title:uiText('كشف المورد')+' · '+detail.name,columns:['رقم الفاتورة','العملة','الإجمالي','الدين المتبقي'].map(uiText),
   rows:filtered.map(row=>[row.invoice_number||'—',row.currency,money(row.total),money(row.due_amount)])
 })}>{uiText('طباعة كشف المورد')}</button><div><h3>{uiText("فواتير المشتريات")}</h3><p>{uiText("اضغط على رقم الفاتورة لعرض الأدوية والتفاصيل المالية والدفعات")}</p></div><span className="slp-results">{filtered.length}{uiText(" من ")}{history.length}</span></div>
 <div className="slp-filters"><label><span>{uiText("العملة")}</span><select value={historyCurrency} onChange={e=>setHistoryCurrency(e.target.value)}><option value="ALL">{uiText("جميع العملات")}</option><option value="SYP">{uiText("ليرة سورية")}</option><option value="USD">{uiText("دولار")}</option></select></label><label><span>{uiText("حالة الدفع")}</span><select value={historyStatus} onChange={e=>setHistoryStatus(e.target.value)}><option value="ALL">{uiText("جميع الحالات")}</option><option value="paid">{uiText("مسددة")}</option><option value="partial">{uiText("مدفوعة جزئياً")}</option><option value="unpaid">{uiText("آجلة")}</option></select></label><label className="slp-search"><span>{uiText("رقم الفاتورة")}</span><input value={historyQuery} onChange={e=>setHistoryQuery(e.target.value)} placeholder={uiText("ابحث برقم الفاتورة")}/></label></div>
 <div className="tableWrap slp-table"><table><thead><tr><th>{uiText("رقم الفاتورة")}</th><th>{uiText("التاريخ")}</th><th>{uiText("العملة")}</th><th>{uiText("الأصناف")}</th><th>{uiText("الإجمالي")}</th><th>{uiText("المدفوع")}</th><th>{uiText("المتبقي")}</th><th>{uiText("الحالة")}</th><th>{uiText("عرض")}</th></tr></thead><tbody>{filtered.map(x=><tr key={x.id}><td><button className="slp-invoice-link" onClick={()=>showInvoice(x)}>{x.invoice_number||String(x.id).slice(0,8)}</button></td><td>{x.invoice_date||localDateTime(x.created_at)}</td><td><span className={`slp-chip slp-chip-${x.currency==='USD'?'usd':'syp'}`}>{x.currency==='USD'?'USD':'SYP'}</span></td><td>{x.item_count||0}</td><td dir="ltr">{fmtCurrency(x.total,x.currency)}</td><td dir="ltr">{fmtCurrency(x.paid_amount,x.currency)}</td><td dir="ltr" className={Number(x.due_amount)>0?'slp-due':''}>{fmtCurrency(x.due_amount,x.currency)}</td><td><span className={`slp-status slp-status-${invoiceStatus(x)}`}>{statusLabel(x)}</span></td><td><button className="slp-view" onClick={()=>showInvoice(x)}><Eye size={15}/>{uiText(" التفاصيل")}</button></td></tr>)}</tbody></table>{!filtered.length&&<div className="slp-state">{uiText("لا توجد فواتير مطابقة للبحث.")}</div>}</div></>}</section></PortalModal>}
 {invoiceDetail&&<PortalModal className="supplierInvoiceDialog" onClose={()=>setInvoiceDetail(null)} title={`تفاصيل فاتورة الشراء: ${invoiceDetail.invoice_number||'—'}`}><section className="supplier-ledger-preview slp-invoice" dir="rtl"><div className="slp-invoice-banner"><div><span className="slp-eyebrow">{uiText("تفاصيل فاتورة شراء • قراءة فقط")}</span><h2>{uiText("فاتورة رقم ")}{invoiceDetail.invoice_number||"—"}</h2><p>{detail?.name||"—"} • {invoiceDetail.invoice_date||localDateTime(invoiceDetail.created_at)}</p></div><span className={`slp-chip slp-chip-${invoiceDetail.currency==="USD"?"usd":"syp"}`}>{invoiceDetail.currency}</span></div><div className="supplierSummary slp-invoice-meta"><div><b>{uiText("المورد")}</b><span>{detail?.name||'—'}</span></div><div><b>{uiText("رقم الفاتورة")}</b><span>{invoiceDetail.invoice_number||'—'}</span></div><div><b>{uiText("التاريخ")}</b><span>{invoiceDetail.invoice_date||localDateTime(invoiceDetail.created_at)}</span></div><div><b>{uiText("العملة")}</b><span>{invoiceDetail.currency==='USD'?uiText("دولار"):uiText("ليرة سورية")}</span></div><div><b>{uiText("سعر الصرف المسجل")}</b><span>{invoiceDetail.fx_rate||'—'}</span></div><div><b>{uiText("الحالة")}</b><span>{statusLabel(invoiceDetail)}</span></div></div><h3 className="slp-detail-heading"><Package size={18}/>{uiText(" الأدوية والأصناف")}</h3><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الباركود")}</th><th>{uiText("الكمية")}</th><th>{uiText("المجاني")}</th><th>{uiText("سعر الشراء")}</th><th>{uiText("إجمالي الصنف قبل الخصم")}</th><th>{uiText("سعر المبيع")}</th><th>{uiText("الخصم")}</th><th>{uiText("الإجمالي بعد الخصم")}</th><th>{uiText("الصلاحية")}</th></tr></thead><tbody>{(invoiceDetail.items||[]).map((i,n)=><tr key={i.batch_id||n}><td>{i.product_name||'—'}</td><td>{i.barcode||'—'}</td><td>{money(i.quantity)}</td><td>{money(i.bonus_quantity||0)}</td><td>{fmtCurrency(i.purchase_price,invoiceDetail.currency)}</td><td>{fmtCurrency(Number(i.quantity||0)*(itemDiscounts[n]?.gross??Number(i.purchase_price||0)),invoiceDetail.currency)}</td><td>{fmtCurrency(i.sale_price,i.sale_currency||invoiceDetail.currency)}</td><td className="slp-line-discount"><span title={itemDiscounts[n]?uiText("خصم الصنف المسجل عند الشراء"):uiText("لا يوجد خصم صنف موثّق يمكن مطابقته")}>{itemDiscounts[n]?`${money(itemDiscounts[n].rate)}%`:'—'}</span></td><td className="slp-line-net" dir="ltr">{fmtCurrency(Number(i.quantity||0)*Number(i.purchase_price||0),invoiceDetail.currency)}</td><td>{i.expiry_date||'—'}</td></tr>)}</tbody></table>{!(invoiceDetail.items||[]).length&&<div className="emptyCart">{uiText("لا توجد أصناف مرتبطة بهذه الفاتورة.")}</div>}</div>
 <div className="slp-discount-summary"><div><b>{uiText("نوع الخصم المسجل")}</b><span>{discountError?uiText("تعذّر تحميل بيانات الخصم"):discountLabel}</span></div><div><b>{uiText("قيمة الخصم الفعلية على الفاتورة")}</b><strong dir="ltr">{invoiceDiscount?fmtCurrency(invoiceDiscount.discount_amount,invoiceDetail.currency):uiText("غير متاح")}</strong></div></div>
 <div className="supplierSummary slp-invoice-totals"><div><b>{uiText("مجموع الأصناف قبل حسم الصنف (للحالات الموثّقة)")}</b><span>{fmtCurrency(invoiceItemsGross,invoiceDetail.currency)}</span></div><div><b>{uiText("مجموع الأصناف بعد حسم الصنف")}</b><span>{fmtCurrency(invoiceItemsNet,invoiceDetail.currency)}</span></div><div><b>{uiText("إجمالي الفاتورة المسجل بعد الخصم")}</b><span>{fmtCurrency(invoiceDetail.total,invoiceDetail.currency)}</span></div><div><b>{uiText("المدفوع")}</b><span>{fmtCurrency(invoiceDetail.paid_amount,invoiceDetail.currency)}</span></div><div><b>{uiText("إشعارات الدائن")}</b><span>{fmtCurrency(invoiceDetail.credit_amount,invoiceDetail.currency)}</span></div><div><b>{uiText("الدين المتبقي")}</b><span className="dangerText">{fmtCurrency(invoiceDetail.due_amount,invoiceDetail.currency)}</span></div></div>
 <h3 className="slp-detail-heading"><WalletCards size={18}/>{uiText(" الدفعات المرتبطة بالفاتورة")}</h3><div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ")}</th><th>{uiText("المحسوم من الفاتورة")}</th><th>{uiText("إجمالي الدفعة الأصلية")}</th><th>{uiText("سعر الصرف")}</th><th>{uiText("طريقة الدفع")}</th><th>{uiText("رقم وصل الاستلام")}</th><th>{uiText("ملاحظات")}</th></tr></thead><tbody>{invoicePayments.map((p,n)=><tr key={n}><td>{localDateTime(p.date)}</td><td>{fmtCurrency(p.amount,invoiceDetail.currency)}{Number(p.advance_created)>0&&<small className="supplierCreditBadge">{uiText("زيادة لصالحك: ")}{fmtCurrency(p.advance_created,invoiceDetail.currency)}</small>}</td><td>{fmtCurrency(p.tender_amount,p.tender_currency)}<small>{uiText("قد تكون موزعة على عدة فواتير")}</small></td><td>{supplierMoney(p.tender_fx_rate)}</td><td>{p.method==='cash'?uiText("نقداً"):p.method||'—'}</td><td><b>{getReceipt(p.notes)||'—'}</b></td><td>{getPaymentNotes(p.notes)||'—'}</td></tr>)}</tbody></table>{!invoicePayments.length&&<div className="emptyCart">{uiText("لا توجد دفعات مرتبطة بهذه الفاتورة.")}</div>}</div><p className="muted">{uiText("ملاحظات الفاتورة: ")}{invoiceDetail.notes||'—'}</p></section></PortalModal>}</>;
}
function expiryMonthValue(value){return value?String(value).slice(0,7):''}
function expiryMonthToDate(value){
 const v=String(value||'').trim();
 if(!/^\d{4}-\d{2}$/.test(v))return '';
 const [y,m]=v.split('-').map(Number);
 const last=new Date(y,m,0).getDate();
 return `${y}-${String(m).padStart(2,'0')}-${String(last).padStart(2,'0')}`;
}

function Purchases({focus,go}){
 const emptyForm={supplier_id:'',invoice_number:'',invoice_date:localDateKey(new Date()),currency:'SYP',notes:''}; const emptyLine={product_id:'',product_name:'',barcode:'',quantity:1,bonus_quantity:0,purchase_price:0,sale_price:0,sale_currency:'SYP',line_discount_type:'percent',line_discount:0,expiry_date:''};
 const [editProductError,setEditProductError]=useState('');
 const [editProduct,setEditProduct]=useState(null),[editProductAliases,setEditProductAliases]=useState([]),[editProductBusy,setEditProductBusy]=useState(false),[editProductAliasesReady,setEditProductAliasesReady]=useState(false);
 const [autoPriceEnabled,setAutoPriceEnabled]=useState(false),[profitPercent,setProfitPercent]=useState('20');
 const calcProfitPrice=(purchase,currency,saleCurrency)=>{const cost=Number(purchase),rate=Number(profitPercent);if(!autoPriceEnabled||!Number.isFinite(cost)||cost<0||!Number.isFinite(rate)||rate<0||rate>300||currency!==saleCurrency)return null;return Math.round((cost*(1+rate/100)+Number.EPSILON)*100)/100};
 const [detailCurrencySaving,setDetailCurrencySaving]=useState(null),[detailCurrencyDrafts,setDetailCurrencyDrafts]=useState({});
 const [rows,setRows]=useState([]),[suppliers,setSuppliers]=useState([]),[products,setProducts]=useState([]),[show,setShow]=useState(false),[detail,setDetail]=useState(null),[form,setForm]=useState(emptyForm),[lines,setLines]=useState([{...emptyLine}]),[busy,setBusy]=useState(false),[q,setQ]=useState(''),[scanOpen,setScanOpen]=useState(false),[invoiceScanOpen,setInvoiceScanOpen]=useState(false),[newProductOpen,setNewProductOpen]=useState(false),[newProductAliases,setNewProductAliases]=useState([]),[newProductTargetLine,setNewProductTargetLine]=useState(null),[newSupplierOpen,setNewSupplierOpen]=useState(false),[newSupplier,setNewSupplier]=useState({name:'',phone:'',address:'',notes:''}),[supplierQ,setSupplierQ]=useState(''),[productQ,setProductQ]=useState(''),[productSearchBusy,setProductSearchBusy]=useState(false),[productCache,setProductCache]=useState([]),[payment,setPayment]=useState({amount:'',method:'cash',notes:'',receipt_number:''}),[payFull,setPayFull]=useState(false),[discountType,setDiscountType]=useState('none'),[discountValue,setDiscountValue]=useState(''),[newProduct,setNewProduct]=useState({name:'',barcode:'',active_ingredient:'',strength:'',dosage_form:'',manufacturer:'',category:'',unit:'box',parts_per_unit:1,purchase_price:0,sale_price:0,reorder_level:0,active:true,sale_currency:'SYP',customer_visible:false}),[expiryPicker,setExpiryPicker]=useState(null);
 const [supplierCredit,setSupplierCredit]=useState(0),[creditKey,setCreditKey]=useState(''),[creditLoading,setCreditLoading]=useState(false),[creditError,setCreditError]=useState('');
 const purchaseRequest=useRef(null);if(!purchaseRequest.current)purchaseRequest.current=crypto.randomUUID();
 const purchaseSaving=useRef(false);
 useEffect(()=>{if(show)purchaseRequest.current=crypto.randomUUID()},[show]);
 useEffect(()=>{let active=true;const key=form.supplier_id+':'+form.currency;setCreditError('');setCreditKey('');setSupplierCredit(0);
  if(!show||!form.supplier_id){setCreditKey(key);setCreditLoading(false);return()=>{active=false}}
  setCreditLoading(true);supabase.rpc('admin_supplier_advance_summary_v1',{p_supplier_id:form.supplier_id,p_currency:form.currency}).then(({data,error})=>{if(!active)return;if(error)setCreditError(error.message);else{setSupplierCredit(Number(data?.advance_credit||0));setCreditKey(key)}setCreditLoading(false)}).catch(e=>{if(active){setCreditError(e.message);setCreditLoading(false)}});
  return()=>{active=false}
 },[form.supplier_id,form.currency,show]);
 const load=async()=>{const [a,b]=await Promise.all([supabase.rpc('admin_list_purchases_currency_v1'),supabase.rpc('admin_list_suppliers')]);if(a.error)throw a.error;if(b.error)throw b.error;setRows(a.data||[]);setSuppliers(b.data||[])}; const expiryMonths=['كانون الثاني','شباط','آذار','نيسان','أيار','حزيران','تموز','آب','أيلول','تشرين الأول','تشرين الثاني','كانون الأول'];
 const expiryYears=Array.from({length:15},(_,i)=>new Date().getFullYear()-1+i);
 const openExpiryPicker=(lineIndex)=>{const current=lines[lineIndex]?.expiry_date||'';const y=/^(\d{4})-(\d{2})/.test(current)?Number(current.slice(0,4)):new Date().getFullYear();setExpiryPicker({line:lineIndex,year:y});};
 const chooseExpiryMonth=(month)=>{if(!expiryPicker)return;const y=Number(expiryPicker.year);const m=Number(month);const last=new Date(y,m,0).getDate();const value=`${y}-${String(m).padStart(2,'0')}-${String(last).padStart(2,'0')}`;updateLine(expiryPicker.line,'expiry_date',value);setExpiryPicker(null);};
useEffect(()=>{load().catch(e=>notify(e.message))},[]);
 useEffect(()=>{const t=setTimeout(async()=>{const term=productQ.trim();setProductSearchBusy(true);try{const {data,error}=await supabase.rpc('admin_search_purchase_products_cost_v1',{p_query:term||null,p_limit:40});if(error)throw error;const found=Array.isArray(data)?data:[];setProducts(found);setProductCache(prev=>{const m=new Map(prev.map(x=>[x.id,x]));found.forEach(x=>m.set(x.id,x));return [...m.values()].slice(-120)});}catch(e){setProducts([]);console.warn('purchase product search',e)}finally{setProductSearchBusy(false)}},140);return()=>clearTimeout(t)},[productQ]);
 useEffect(()=>{if(!focus)return;if(focus.openNew||focus.supplier_id){setShow(true);if(focus.supplier_id)setForm(x=>({...x,supplier_id:focus.supplier_id}));setSupplierQ('')}},[focus]);
 const addLine=()=>setLines(x=>[...x,{...emptyLine}]); const updateLine=(i,k,v)=>setLines(x=>x.map((r,n)=>{if(n!==i)return r;const next={...r,[k]:v};if(k==='purchase_price'||k==='line_discount'||k==='line_discount_type'){const gross=Number(next.purchase_price||0),disc=Number(next.line_discount||0),net=next.line_discount_type==='amount'?Math.max(0,gross-disc):gross*(1-disc/100);const price=calcProfitPrice(net,form.currency,next.sale_currency);if(price!==null)next.sale_price=price}return next})); const removeLine=i=>setLines(x=>x.length===1?[{...emptyLine}]:x.filter((_,n)=>n!==i));
 const addProductToInvoice=p=>{if(!p?.id)return;setProducts(old=>[p,...old.filter(x=>x.id!==p.id)]);setProductCache(old=>[p,...old.filter(x=>x.id!==p.id)].slice(0,120));setLines(x=>{const idx=x.findIndex(r=>r.product_id===p.id);if(idx>=0)return x.map((r,n)=>n===idx?{...r,quantity:Number(r.quantity||0)+1}:r);const blank=x.findIndex(r=>!r.product_id);const next={...emptyLine,product_id:p.id,product_name:p.name||'',barcode:p.barcode||'',purchase_price:(form.currency==='USD'?(p.purchase_cost_usd??0):(p.purchase_price??0)),sale_price:p.sale_price??0,sale_currency:p.sale_currency==='USD'?'USD':'SYP'};if(blank>=0)return x.map((r,n)=>n===blank?next:r);return [...x,next]});setProductQ('')};
 const chooseProduct=(i,id)=>{const p=products.find(x=>x.id===id)||productCache.find(x=>x.id===id);if(!p)return;setLines(x=>x.map((r,n)=>n===i?{...r,product_id:id,product_name:p.name||'',barcode:p.barcode||'',purchase_price:(form.currency==='USD'?(p.purchase_cost_usd??0):(p.purchase_price??0)),sale_price:p.sale_price??0,sale_currency:p.sale_currency==='USD'?'USD':'SYP'}:r));};
 const addByBarcode=async(code)=>{const c=String(code||'').trim();if(!c)return;setProductSearchBusy(true);try{const {data,error}=await supabase.rpc('admin_search_purchase_products_cost_v1',{p_query:c,p_limit:10});if(error)throw error;const {data:resolvedId,error:resolveError}=await supabase.rpc('admin_resolve_product_barcode',{p_barcode:c});if(resolveError)throw resolveError;const p=(data||[]).find(x=>x.id===resolvedId);if(p){addProductToInvoice(p);return}const blankIndex=lines.findIndex(r=>!r.product_id);setNewProduct(x=>({...x,barcode:c}));setNewProductTargetLine(blankIndex>=0?blankIndex:lines.length);setNewProductAliases([]);setNewProductOpen(true);setProductQ('')}catch(e){notify(e?.message||'تعذر البحث عن الدواء')}finally{setProductSearchBusy(false)}};
 const addFirstPurchaseSearchResult=()=>{const term=String(productQ||'').trim();if(!term||productSearchBusy)return;if(/^\d{4,}$/.test(term)){addByBarcode(term);return}const p=products[0];if(p)addProductToInvoice(p);};
 const openInvoiceProduct=async productId=>{
  if(!productId)return;
  setEditProductError('');setEditProductBusy(true);setEditProductAliasesReady(false);
  try{
   const known=products.find(p=>p.id===productId)||productCache.find(p=>p.id===productId);
   const {data,error}=await supabase.rpc('admin_search_purchase_products_cost_v1',{p_query:known?.barcode||known?.name||'',p_limit:40});
   if(error)throw error;
   const product=(data||[]).find(p=>p.id===productId)||known;
   if(!product||!product.id)throw new Error('تعذّر تحميل بطاقة الدواء');
   const aliases=await supabase.rpc('admin_get_product_barcodes',{p_product_id:productId});
   if(aliases.error)throw aliases.error;
   setEditProduct({...product,id:productId});
   setEditProductAliases((aliases.data||[]).map(x=>x.barcode));setEditProductAliasesReady(true);
  }catch(e){notify(e.message||'تعذر فتح بطاقة الدواء')}finally{setEditProductBusy(false)}
 };
 const saveInvoiceProduct=async()=>{
  if(!editProduct||!editProductAliasesReady){setEditProductError('انتظر تحميل جميع بيانات الدواء والباركودات');return;}
  const name=String(editProduct.name||'').trim();if(!name){setEditProductError('اسم الدواء مطلوب');return;}
  // Valid USD prices must not be blocked by an arbitrary 100-dollar threshold.
  setEditProductError('');setEditProductBusy(true);
  try{
   const p=editProduct;
   const payload={name,barcode:String(p.barcode||'').trim()||null,active_ingredient:String(p.active_ingredient||'').trim()||null,strength:String(p.strength||'').trim()||null,dosage_form:String(p.dosage_form||'').trim()||null,manufacturer:String(p.manufacturer||'').trim()||null,category:String(p.category||'').trim()||null,unit:String(p.unit||'piece').trim()||'piece',reorder_level:Math.max(0,Number(p.reorder_level)||0),purchase_price:Math.max(0,Number(p.purchase_price)||0),sale_price:Math.max(0,Number(p.sale_price)||0),parts_per_unit:Math.max(1,Number(p.parts_per_unit)||1),customer_visible:!!p.customer_visible,sale_currency:p.sale_currency==='USD'?'USD':'SYP'};
   const {data,error}=await supabase.rpc('admin_save_product_with_barcodes',{p_product_id:p.id,p_payload:payload,p_barcodes:editProductAliases});
   if(error)throw error;
   const saved=Array.isArray(data)?data[0]:data;if(!saved?.id)throw new Error('تعذّر تأكيد حفظ بطاقة الدواء');
   setProducts(old=>old.map(x=>x.id===saved.id?saved:x));setProductCache(old=>old.map(x=>x.id===saved.id?saved:x));
   // Preserve invoice quantities, purchase cost, discount, and expiry already entered.
   setLines(old=>old.map(x=>x.product_id===saved.id?{...x,product_name:saved.name,barcode:saved.barcode}:x));
   setEditProduct(null);setEditProductAliasesReady(false);notify('تم تحديث بطاقة الدواء دون تعديل كميات الفاتورة أو خصوماتها');
  }catch(e){const message=e?.message||'تعذر تعديل الدواء';setEditProductError(message);notify(message,'error')}finally{setEditProductBusy(false)}
 };
 const openNewProductModal=()=>{const blank=lines.findIndex(r=>!r.product_id);const target=blank>=0?blank:lines.length;setLines(x=>blank>=0?x:[...x,{...emptyLine}]);setNewProduct(prev=>({...prev,barcode:blank>=0?(lines[blank]?.barcode||''):''}));setNewProductTargetLine(target);setNewProductAliases([]);setNewProductOpen(true)};
 const saveNewProduct=async()=>{if(!newProduct.name.trim()||!newProduct.barcode.trim())return notify('اسم الدواء والباركود مطلوبان');setBusy(true);try{const payload={name:newProduct.name.trim(),barcode:newProduct.barcode.trim()||null,active_ingredient:String(newProduct.active_ingredient||'').trim()||null,strength:String(newProduct.strength||'').trim()||null,dosage_form:String(newProduct.dosage_form||'').trim()||null,manufacturer:String(newProduct.manufacturer||'').trim()||null,category:String(newProduct.category||'').trim()||null,unit:String(newProduct.unit||'box').trim()||'box',active:newProduct.active!==false,reorder_level:Math.max(0,Number(newProduct.reorder_level)||0),purchase_price:Math.max(0,Number(newProduct.purchase_price)||0),sale_price:Math.max(0,Number(newProduct.sale_price)||0),parts_per_unit:Math.max(1,Number(newProduct.parts_per_unit)||1),customer_visible:!!newProduct.customer_visible,sale_currency:newProduct.sale_currency==='USD'?'USD':'SYP'};const {data,error}=await supabase.rpc('admin_save_product_with_barcodes',{p_product_id:null,p_payload:payload,p_barcodes:newProductAliases});if(error)throw error;const product=Array.isArray(data)?data[0]:data;if(!product?.id)throw new Error('لم يُرجع النظام المنتج الجديد بشكل صحيح');setProducts(x=>[product,...x.filter(p=>p.id!==product.id)]);setProductCache(x=>[product,...x.filter(p=>p.id!==product.id)].slice(0,120));setLines(x=>{const target=newProductTargetLine!=null?newProductTargetLine:x.findIndex(r=>!r.product_id);const line={...emptyLine,product_id:product.id,product_name:product.name||newProduct.name.trim(),barcode:product.barcode||newProduct.barcode,purchase_price:product.purchase_price||0,sale_price:product.sale_price||0,sale_currency:(product.sale_currency||newProduct.sale_currency)==='USD'?'USD':'SYP'};if(target>=0&&target<x.length)return x.map((r,n)=>n===target?line:r);return [...x,line]});setNewProductOpen(false);setNewProductAliases([]);setNewProductTargetLine(null);setNewProduct({name:'',barcode:'',active_ingredient:'',strength:'',dosage_form:'',manufacturer:'',category:'',unit:'box',parts_per_unit:1,purchase_price:0,sale_price:0,reorder_level:0,active:true,sale_currency:'SYP',customer_visible:false})}catch(e){notify(e.message||'تعذر إضافة الدواء')}finally{setBusy(false)}};
 const openCameraDetector=async(videoId,onValue,onClose)=>{if(!('BarcodeDetector' in window))return notify('المتصفح لا يدعم تصوير الباركود. استخدم قارئ USB أو أدخل الرقم يدوياً.');try{const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});const video=document.getElementById(videoId);if(!video)throw new Error('تعذر فتح نافذة التصوير');video.srcObject=stream;await video.play();const detector=new BarcodeDetector({formats:['ean_13','ean_8','code_128','upc_a','upc_e']});const id=setInterval(async()=>{if(!document.getElementById(videoId)){stream.getTracks().forEach(t=>t.stop());clearInterval(id);return}try{const codes=await detector.detect(video);if(codes[0]?.rawValue){clearInterval(id);stream.getTracks().forEach(t=>t.stop());onClose();await onValue(codes[0].rawValue)}}catch{}},450);return()=>{clearInterval(id);stream.getTracks().forEach(t=>t.stop())}}catch{onClose();notify('تعذر تشغيل الكاميرا. تحقق من صلاحيتها.')}};
 const startProductScan=async()=>{setScanOpen(true);await openCameraDetector('purchaseBarcodeVideo',addByBarcode,()=>setScanOpen(false))};
 const startInvoiceScan=async()=>{setInvoiceScanOpen(true);await openCameraDetector('purchaseInvoiceBarcodeVideo',code=>{setForm(x=>({...x,invoice_number:String(code||'').trim()}))},()=>setInvoiceScanOpen(false))};
 const lineNetPrice=x=>{const gross=Number(x.purchase_price||0),discount=Math.max(0,Number(x.line_discount||0));const net=x.line_discount_type==='amount'?Math.max(0,gross-discount):gross*(1-discount/100);return Math.round((net+Number.EPSILON)*1000000)/1000000};
 const lineGrossTotal=x=>Number(x.quantity||0)*Number(x.purchase_price||0);
 const lineDiscountAmount=x=>Math.round((Math.max(0,Number(x.purchase_price||0)-lineNetPrice(x))*Number(x.quantity||0)+Number.EPSILON)*100)/100;
 const invoiceLines=lines.filter(x=>x.product_id&&Number(x.quantity)>0&&x.expiry_date);
 const lineDiscountTotal=invoiceLines.reduce((a,x)=>a+lineDiscountAmount(x),0); const subtotal=Math.round((invoiceLines.reduce((a,x)=>a+Number(x.quantity||0)*lineNetPrice(x),0)+Number.EPSILON)*100)/100; const bonusTotal=invoiceLines.reduce((a,x)=>a+Math.max(0,Number(x.bonus_quantity||0)),0); const rawDiscountValue=Math.max(0,Number(discountValue)||0); const discountAmount=discountType==='percent'?Math.min(subtotal,Math.round((subtotal*rawDiscountValue/100)*100)/100):discountType==='amount'?Math.min(subtotal,Math.round(rawDiscountValue*100)/100):0; const total=Math.max(0,Math.round((subtotal-discountAmount)*100)/100); const availableCredit=creditKey===form.supplier_id+':'+form.currency?supplierCredit:0; const creditPreview=purchaseAdvancePreview(total,0,availableCredit); const fullCashDue=Math.ceil((Math.max(creditPreview?.cashDue||0,0)-1e-9)*100)/100; const paidAmount=payFull?Math.max(fullCashDue,0):Math.max(0,Math.round(((Number(payment.amount)||0)+Number.EPSILON)*100)/100); const settlementPreview=purchaseAdvancePreview(total,paidAmount,availableCredit); const dueAmount=settlementPreview?.due||0;
 const save=async()=>{const valid=lines.filter(x=>x.product_id&&Number(x.quantity)>0&&x.expiry_date);if(!form.supplier_id&&!newSupplier.name.trim())return notify('اختر المورد أو أضف مورداً جديداً');if(!valid.length)return notify('أضف صنفاً واحداً على الأقل مع الكمية والصلاحية');if(lines.some(x=>(x.product_id||x.barcode||x.product_name||Number(x.purchase_price)>0||Number(x.sale_price)>0||x.expiry_date)&&(!x.product_id||!(Number(x.quantity)>0)||!x.expiry_date)))return notify('يوجد صنف غير مكتمل في الفاتورة. أكمل اسم الصنف والكمية والصلاحية أو احذف السطر قبل الحفظ.');if(valid.some(x=>Number(x.purchase_price)<=0||Number(x.sale_price)<=0))return notify('سعر النت وسعر المبيع يجب أن يكونا أكبر من صفر لكل صنف');if(valid.some(x=>{const d=Number(x.line_discount||0),g=Number(x.purchase_price||0);return !Number.isFinite(d)||d<0||(x.line_discount_type==='amount'?d>=g:d>=100)}))return notify('خصم الصنف غير صالح؛ يجب أن يكون أقل من سعر الشراء');if(discountType==='percent'&&(rawDiscountValue<0||rawDiscountValue>100))return notify('نسبة الخصم يجب أن تكون بين 0 و100٪');if(discountType==='amount'&&rawDiscountValue>subtotal)return notify('قيمة الخصم لا يمكن أن تتجاوز إجمالي الفاتورة');if(paidAmount>0&&!payment.receipt_number.trim())return notify('رقم وصل الاستلام إجباري عند الدفع الكامل أو الجزئي');if(!payFull&&(!Number.isFinite(Number(payment.amount||0))||Number(payment.amount||0)<0))return notify('المبلغ المدفوع غير صالح');if(purchaseSaving.current)return;if(form.supplier_id&&(creditLoading||creditKey!==form.supplier_id+':'+form.currency||creditError))return notify('انتظر تحميل رصيد المورد؛ إذا تعذر، أعد فتح الفاتورة');if(!settlementPreview)return notify('قيمة مالية غير صالحة');purchaseSaving.current=true;setBusy(true);try{const {data,error}=await supabase.rpc('admin_create_purchase_with_advance_v3',{p_currency:form.currency,p_request_id:purchaseRequest.current,p_expected_advance:availableCredit,p_supplier_id:form.supplier_id||null,p_new_supplier:form.supplier_id?null:{name:newSupplier.name.trim(),phone:newSupplier.phone.trim()||null,address:newSupplier.address.trim()||null,notes:newSupplier.notes.trim()||null},p_invoice_number:form.invoice_number.trim()||null,p_invoice_date:form.invoice_date||localDateKey(new Date()),p_notes:[form.notes.trim(),...valid.filter(x=>Number(x.line_discount)>0).map(x=>`حسم صنف: ${x.product_name||x.barcode||x.product_id} | سعر أصلي ${x.purchase_price} ${form.currency} | الخصم ${x.line_discount_type==='amount'?`${x.line_discount} ${form.currency}`:`${x.line_discount}%`} | صافي ${lineNetPrice(x)} ${form.currency}`)].filter(Boolean).join('\n')||null,p_items:valid.map(x=>({product_id:x.product_id,quantity:Number(x.quantity),bonus_quantity:Math.max(0,Number(x.bonus_quantity)||0),purchase_price:Number(x.purchase_price)||0,line_discount_type:x.line_discount_type==='amount'?'amount':'percent',line_discount_value:Number(x.line_discount||0),sale_price:Number(x.sale_price)||0,sale_currency:x.sale_currency==='USD'?'USD':'SYP',sale_price_currency:x.sale_currency==='USD'?'USD':'SYP',expiry_date:x.expiry_date})),p_payment_amount:paidAmount,p_payment_method:payment.method,p_payment_notes:paidAmount>0?attachReceipt(payment.receipt_number,payment.notes):payment.notes.trim()||null,p_discount_type:discountType,p_discount_value:rawDiscountValue});if(error)throw error;setShow(false);setForm({...emptyForm,invoice_date:localDateKey(new Date())});setLines([{...emptyLine}]);setNewSupplier({name:'',phone:'',address:'',notes:''});setPayment({amount:'',method:'cash',notes:'',receipt_number:''});setPayFull(false);setDiscountType('none');setDiscountValue('');await load();notify(`تم حفظ الفاتورة بنجاح${data?.public_code?` — ${data.public_code}`:''}${Number(data?.discount_amount)>0?` — الخصم ${money(data.discount_amount)} ${form.currency==="USD"?"$":"ل.س"}`:''}${Number(data?.applied_advance)>0?` — مستخدم من رصيدك ${supplierMoney(data.applied_advance)}`:''}${Number(data?.advance_created)>0?` — رصيد زائد لصالح الصيدلية ${supplierMoney(data.advance_created)}`:''}${Number(data?.due_amount)>0?` — المتبقي ${supplierMoney(data.due_amount)} ${form.currency==="USD"?"$":"ل.س"}`:''}`)}catch(e){notify(e.message||'تعذر تسجيل المشتريات')}finally{purchaseSaving.current=false;setBusy(false)}};
 const createSupplierOnly=async()=>{if(!newSupplier.name.trim())return notify('أدخل اسم المورد');const duplicate=suppliers.find(x=>String(x.name||'').trim().toLowerCase()===newSupplier.name.trim().toLowerCase());if(duplicate){setForm(x=>({...x,supplier_id:duplicate.id}));setSupplierQ('');setNewSupplierOpen(false);return notify('هذا المورد موجود مسبقاً، تم اختياره للفاتورة.')}setBusy(true);try{const {data,error}=await supabase.rpc('admin_create_supplier',{p_name:newSupplier.name.trim(),p_phone:newSupplier.phone.trim()||null,p_address:newSupplier.address.trim()||null,p_notes:newSupplier.notes.trim()||null});if(error)throw error;const supplier=Array.isArray(data)?data[0]:data;if(!supplier?.id)throw new Error('لم يُرجع النظام المورد الجديد بشكل صحيح');setSuppliers(x=>[supplier,...x.filter(s=>s.id!==supplier.id)].sort((a,b)=>String(a.name).localeCompare(String(b.name))));setForm(x=>({...x,supplier_id:supplier.id}));setNewSupplier({name:'',phone:'',address:'',notes:''});setNewSupplierOpen(false);notify('تمت إضافة المورد واختياره للفاتورة')}catch(e){notify(e.message||'تعذر إضافة المورد')}finally{setBusy(false)}};
 const openDetail=async r=>{const {data,error}=await supabase.rpc('admin_currency_purchase_detail_v1',{p_purchase_id:r.id});if(error)notify(error.message);else {setDetail(data||null);setDetailCurrencyDrafts({})}}; const saveDetailSaleCurrency=async x=>{const currency=detailCurrencyDrafts[x.id]||x.sale_currency||'SYP';if(currency===(x.sale_currency||'SYP'))return;setDetailCurrencySaving(x.id);try{const {error}=await supabase.rpc('admin_update_purchase_item_sale_currency_v1',{p_purchase_item_id:x.id,p_sale_currency:currency});if(error)throw error;const {data,error:readError}=await supabase.rpc('admin_currency_purchase_detail_v1',{p_purchase_id:detail.id});if(readError)throw readError;setDetail(data);setDetailCurrencyDrafts(v=>{const next={...v};delete next[x.id];return next});setProducts(v=>v.map(p=>p.id===x.product_id?{...p,sale_currency:currency}:p));setProductCache(v=>v.map(p=>p.id===x.product_id?{...p,sale_currency:currency}:p));}catch(e){notify('تعذر تعديل عملة المبيع: '+(e.message||'خطأ غير معروف'))}finally{setDetailCurrencySaving(null)}}; const deletePurchase=async r=>{if(!confirm(`حذف فاتورة ${r.invoice_number||String(r.id).slice(0,8)}؟`))return;setBusy(true);try{const {error}=await supabase.rpc('admin_delete_purchase',{p_purchase_id:r.id});if(error)throw error;setDetail(null);await load();notify('تم حذف الفاتورة وتسجيل العملية')}catch(e){notify(e.message||'تعذر حذف الفاتورة')}finally{setBusy(false)}}; const filtered=rows.filter(r=>(`${r.invoice_number||''} ${r.supplier_name||''}`).toLowerCase().includes(q.toLowerCase())); const visibleSuppliers=suppliers.filter(x=>(x.name||'').toLowerCase().includes(supplierQ.trim().toLowerCase()));
 return <><PageHead title={uiText("المشتريات")} sub={uiText("فاتورة المورد → باركود → دفعة → مخزون")} refresh={load} actions={<><button className="secondaryAction" onClick={()=>go?.('supplierDebts')}>{uiText("💳 ديون الموردين")}</button><button className="primary" onClick={()=>{setForm({...emptyForm,invoice_date:localDateKey(new Date())});setLines([{...emptyLine}]);setProductQ('');setSupplierQ('');setPayment({amount:'',method:'cash',notes:'',receipt_number:''});setPayFull(false);setDiscountType('none');setDiscountValue('');setShow(true)}}><Plus/>{uiText(" فاتورة شراء جديدة")}</button></>}/><div className="purchaseWorkflow"><div><b>1</b><span>{uiText("المورد")}</span></div><div><b>2</b><span>{uiText("الباركود")}</span></div><div><b>3</b><span>{uiText("الدفعات")}</span></div><div><b>4</b><span>{uiText("المخزون")}</span></div></div><div className="toolbar"><div className="search"><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder={uiText("ابحث برقم الفاتورة أو المورد…")}/></div></div><div className="tableWrap"><table><thead><tr><th>{uiText("الفاتورة")}</th><th>{uiText("المورد")}</th><th>{uiText("التاريخ")}</th><th>{uiText("الأصناف")}</th><th>{uiText("البونص")}</th><th>{uiText("الإجمالي")}</th><th>{uiText("المدفوع")}</th><th>{uiText("المتبقي")}</th><th>{uiText("الحالة")}</th><th></th></tr></thead><tbody>{filtered.map(r=><tr key={r.id} className="clickRow"><td onClick={()=>openDetail(r)}><b>{r.invoice_number||String(r.id).slice(0,8)}</b></td><td>{r.supplier_name||'—'}</td><td>{r.invoice_date||localDateTime(r.created_at)}</td><td>{r.item_count||0}</td><td>{money(r.bonus_quantity||0)}</td><td>{money(r.total)} {r.currency==='USD'?'$':uiText("ل.س")}</td><td>{money(r.paid_amount||0)} {r.currency==='USD'?'$':uiText("ل.س")}</td><td className={Number(r.due_amount)>0?'dangerText':''}>{money(r.due_amount||0)} {r.currency==='USD'?'$':uiText("ل.س")}</td><td><span className={r.payment_status==='paid'?'activePill':Number(r.paid_amount||0)>0?'warnPill':'mutedPill'}>{r.payment_status==='paid'?uiText("مدفوعة بالكامل"):Number(r.paid_amount||0)>0?uiText("مدفوعة جزئياً"):uiText("غير مدفوعة")}</span></td><td><button className="iconBtn" onClick={()=>openDetail(r)}><FileText/></button><button className="iconBtn danger" onClick={()=>deletePurchase(r)} disabled={busy}><Trash2/></button></td></tr>)}</tbody></table></div>
 {show&&<PortalModal onClose={()=>!busy&&setShow(false)} title={uiText("فاتورة شراء جديدة")} className="purchaseInvoiceModal">
 <div className="purchaseInvoiceHeader">
  <div className="purchaseInvoiceBrand">
   <div className="purchaseInvoiceMark">{uiText("ش")}</div>
   <div><span>{uiText("فاتورة مشتريات")}</span><h2>{uiText("فاتورة شراء جديدة")}</h2><small>{uiText("توريد أدوية وربطها بالمخزون وحساب المورد")}</small></div>
  </div>
  <div className="purchaseInvoiceCurrencySlot"><label className="purchaseInvoiceCurrencyPicker">{uiText("عملة فاتورة الشراء")}<select aria-label={uiText("عملة فاتورة الشراء")} value={form.currency||"SYP"} onChange={e=>{if(lines.some(x=>x.product_id)&&!confirm("تغيير عملة الفاتورة يغيّر وحدة سعر الشراء والمدفوع والخصم. تأكد من إعادة إدخال المبالغ بالعملة الجديدة. هل تريد المتابعة؟"))return;setForm(v=>({...v,currency:e.target.value}));setLines(current=>current.map(line=>{const product=products.find(p=>p.id===line.product_id)||productCache.find(p=>p.id===line.product_id);return product?{...line,purchase_price:e.target.value==='USD'?(product.purchase_cost_usd??0):(product.purchase_price??0)}:line}));setPayment(v=>({...v,amount:""}));setPayFull(false);setDiscountValue("");}}><option value="SYP">{uiText("الليرة السورية (SYP)")}</option><option value="USD">{uiText("الدولار الأمريكي (USD)")}</option></select></label></div><div className="purchaseInvoiceMeta">
   <div><span>{uiText("رقم الفاتورة")}</span><b>{form.invoice_number||'غير محدد'}</b></div>
   <div><span>{uiText("التاريخ")}</span><b>{form.invoice_date||'—'}</b></div>
  </div>
 </div>
 <div className="purchaseInvoiceLayout">
  <div className="purchaseInvoiceMain">
   <div className="purchaseSection purchaseSupplierSection">
    <div className="purchaseSectionHead"><div><b>{uiText("بيانات المورد والفاتورة")}</b><small>{uiText("اختر المورد أو أضفه مباشرة من هنا")}</small></div><span className="purchaseSectionBadge">1</span></div>
    <div className="purchaseSupplierGrid">
     <label>{uiText("المورد * ")}<div className="supplierChooser"><div className="supplierChooserTop"><input value={supplierQ} onChange={e=>setSupplierQ(e.target.value)} placeholder={uiText("ابحث باسم المورد…")}/><button type="button" className="secondaryAction" onClick={()=>{setNewSupplierOpen(true);setNewSupplier({name:supplierQ.trim(),phone:'',address:'',notes:''})}}><Plus/>{uiText(" مورد جديد")}</button></div><select value={form.supplier_id} onChange={e=>setForm({...form,supplier_id:e.target.value})}><option value="">{uiText("اختر المورد")}</option>{visibleSuppliers.map(x=><option key={x.id} value={x.id}>{x.name}{x.phone?` — ${x.phone}`:''}</option>)}</select></div>
     </label>
     <label>{uiText("رقم فاتورة المورد")}<div className="purchaseInlineInput"><input value={form.invoice_number} onChange={e=>setForm({...form,invoice_number:e.target.value})}/><button type="button" className="secondaryAction" onClick={startInvoiceScan} title={uiText("تصوير باركود رقم الفاتورة")}><ScanLine/></button></div></label>
     <label>{uiText("تاريخ الفاتورة")}<input type="date" value={form.invoice_date} onChange={e=>setForm({...form,invoice_date:e.target.value})}/></label>
     <label>{uiText("ملاحظات")}<textarea value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})}/></label>
    </div>
   </div>

   <div className="purchaseSection purchaseBarcodeSection">
    <div className="purchaseSectionHead"><div><b>{uiText("إضافة الأدوية بسرعة")}</b><small>{uiText("قارئ USB أو كاميرا أو بحث مباشر")}</small></div><span className="purchaseSectionBadge">2</span></div>
    <div className="barcodeIntake purchaseBarcodeCompact">
     <div className="barcodeIntakeHead"><div><h3>{uiText("🔎 البحث الرئيسي عن الدواء")}</h3><small>{uiText("ابحث بالاسم أو المادة الفعالة أو الباركود — البحث هنا فقط")}</small></div><button className="primary" onClick={startProductScan}><ScanLine/>{uiText(" تصوير باركود الدواء")}</button></div>
     <div className="barcodeManual purchaseMainProductSearch"><input autoFocus value={productQ} onChange={e=>setProductQ(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();addFirstPurchaseSearchResult()}}} placeholder={uiText("ابحث بالاسم / العلمي / الباركود…")} autoComplete="off"/><button className="secondaryAction" onClick={addFirstPurchaseSearchResult} disabled={!productQ.trim()||productSearchBusy}>{uiText("إضافة أول نتيجة")}</button></div>
     {productQ.trim()&&<div className="purchaseMainSearchResults">{productSearchBusy?<div className="muted">{uiText("جارٍ البحث عن الدواء…")}</div>:products.length?products.slice(0,8).map(p=><button type="button" key={p.id} onClick={()=>addProductToInvoice(p)}><span><b>{p.name||'—'}</b><small>{[p.strength,p.dosage_form,p.active_ingredient].filter(Boolean).join(' • ')||'—'}</small></span><span>{p.barcode||'بدون باركود'}</span></button>):<div className="muted">{uiText("لا يوجد دواء مطابق. إذا كان الباركود غير موجود فعلاً يمكنك استخدام «إضافة دواء جديد».")}</div>}</div>}
     <p className="muted">{uiText("المسح المتكرر لنفس الدواء يزيد الكمية تلقائياً. البحث والاختيار يتمان من هذا الحقل الرئيسي فقط.")}</p>
    </div>
   </div>

   <div className="purchaseSection purchaseItemsSection">
    <div className="purchaseSectionHead"><div><b>{uiText("أصناف الفاتورة")}</b><small>{lines.filter(x=>x.product_id).length}{uiText(" صنف مضاف")}</small></div><div className="purchaseSectionHeadActions"><span className="purchaseSectionBadge">3</span><button className="secondaryAction" onClick={addLine}><Plus/>{uiText(" إضافة صنف")}</button><button className="primary purchaseNewProductTopButton" onClick={openNewProductModal}><Plus/>{uiText(" إضافة دواء جديد")}</button></div></div>
    <div className="card" style={{padding:12,marginBottom:12,display:'flex',gap:14,alignItems:'center',flexWrap:'wrap'}}><label style={{display:'flex',alignItems:'center',gap:8}}><input type="checkbox" checked={autoPriceEnabled} onChange={e=>setAutoPriceEnabled(e.target.checked)}/>{uiText(" التسعير التلقائي التجريبي")}</label><label>{uiText("نسبة الربح % ")}<input type="number" min="0" max="300" step="0.1" value={profitPercent} onChange={e=>setProfitPercent(e.target.value)} style={{maxWidth:100}}/></label><small>{uiText("يحسب سعر المبيع عند تعديل سعر الشراء فقط، إذا تطابقت عملة الشراء والمبيع. يمكنك تعديل سعر المبيع يدوياً. لا يغيّر الأسعار السابقة تلقائياً.")}</small></div><div className="tableWrap purchaseProfessionalTable"><table><thead><tr><th>{uiText("الباركود")}</th><th>{uiText("الدواء")}</th><th>{uiText("المادة الفعالة")}</th><th>{uiText("الكمية")}</th><th>{uiText("البونص")}</th><th>{uiText("إجمالي الداخل")}</th><th>{uiText("سعر الشراء (")}{form.currency==="USD"?"$":uiText("ل.س")})</th><th>{uiText("سعر المبيع")}</th><th>{uiText("خصم الصنف")}</th><th>{uiText("عملة المبيع")}</th><th>{uiText("الصلاحية")}</th><th>{uiText("الإجمالي")}</th><th></th></tr></thead><tbody>{lines.map((x,i)=>{const p=products.find(z=>z.id===x.product_id)||productCache.find(z=>z.id===x.product_id);return <tr key={i}><td><span className="purchaseBarcodeCell">{latinDigits(x.barcode||p?.barcode||'—')}</span></td><td><div className="purchaseProductDisplay"><button type="button" className="purchaseProductEditLink" disabled={!x.product_id||editProductBusy} onClick={()=>openInvoiceProduct(x.product_id)} title={uiText("فتح بطاقة الدواء وتعديل بياناته")}>{latinDigits(x.product_name||p?.name||'اختر الدواء من البحث الرئيسي')}{x.product_id&&<Pencil size={13}/>}</button>{(p?.strength||p?.dosage_form)&&<small>{latinDigits([p?.strength,p?.dosage_form].filter(Boolean).join(' — '))}</small>}</div></td><td><span className="purchaseIngredientCell">{latinDigits(p?.active_ingredient||'—')}</span></td><td><input type="number" min="1" value={x.quantity} onChange={e=>updateLine(i,'quantity',e.target.value)}/></td><td><input type="number" min="0" value={x.bonus_quantity??0} onChange={e=>updateLine(i,'bonus_quantity',e.target.value)}/></td><td><b>{money(Number(x.quantity||0)+Math.max(0,Number(x.bonus_quantity||0)))}</b></td><td><input type="number" min="0" value={x.purchase_price} onChange={e=>updateLine(i,'purchase_price',e.target.value)}/></td><td><input aria-label={uiText("سعر المبيع")} type="number" min="0" value={x.sale_price} onChange={e=>updateLine(i,'sale_price',e.target.value)}/></td><td><div className="purchaseLineDiscountControl"><select aria-label={uiText("نوع خصم الصنف")} value={x.line_discount_type||"percent"} onChange={e=>updateLine(i,"line_discount_type",e.target.value)}><option value="percent">%</option><option value="amount">{form.currency==="USD"?"$":uiText("ل.س")}</option></select><input aria-label={uiText("قيمة خصم الصنف")} title={uiText("خصم هذا الصنف فقط، مستقل عن خصم الفاتورة")} type="number" min="0" step="0.01" max={x.line_discount_type==="amount"?Math.max(0,Number(x.purchase_price||0)-0.01):99.99} value={x.line_discount??0} onChange={e=>updateLine(i,"line_discount",e.target.value)}/></div></td><td><select aria-label={uiText("عملة المبيع")} value={x.sale_currency||'SYP'} onChange={e=>updateLine(i,'sale_currency',e.target.value)}><option value="SYP">{uiText("ل.س")}</option><option value="USD">USD $</option></select></td><td><div className="purchaseExpiryPicker"><button type="button" className={`purchaseExpiryButton ${x.expiry_date?'hasValue':''}`} onClick={e=>{e.preventDefault();e.stopPropagation();openExpiryPicker(i)}}><CalendarDays/><span>{x.expiry_date?`${x.expiry_date.slice(0,7)}`:uiText("اختيار الصلاحية")}</span><ChevronDown/></button>{x.expiry_date&&<small>{uiText("يحفظ: ")}{x.expiry_date}</small>}</div></td><td><b className="purchaseLineTotal">{money(Number(x.quantity||0)*lineNetPrice(x))}</b><small>{form.currency==="USD"?"$":uiText("ل.س")}</small></td><td><button className="iconBtn danger" title={uiText("حذف الصنف")} onClick={()=>removeLine(i)}><Trash2/></button></td></tr>})}</tbody></table></div>
   </div>
  </div>

  {expiryPicker&&(()=>{const line=lines[expiryPicker.line];const currentMonth=line?.expiry_date?Number(line.expiry_date.slice(5,7)):null;return <PurchaseExpiryPickerPortal year={expiryPicker.year} years={expiryYears} months={expiryMonths} currentMonth={currentMonth} onYearChange={year=>setExpiryPicker(v=>v?{...v,year}:v)} onSelect={chooseExpiryMonth} onClose={()=>setExpiryPicker(null)}/>})()}

  <aside className="purchaseInvoiceSidebar">
   <div className="purchaseSummaryCard">
    <div className="purchaseSummaryHead"><span>{uiText("الملخص المالي")}</span><Receipt/></div>
    <div className="purchaseSummaryTotal"><small>{uiText("الإجمالي بعد الخصم")}</small><strong>{money(total)} <em>{form.currency==="USD"?"$":uiText("ل.س")}</em></strong></div>
    <div className="purchaseSummaryRows">
     <div><span>{uiText("إجمالي الأصناف بعد حسمها")}</span><b>{money(subtotal)} {form.currency==="USD"?"$":uiText("ل.س")}</b></div>
     <div><span>{uiText("حسم الأصناف المستقل")}</span><b>{money(lineDiscountTotal)} {form.currency==='USD'?'$':uiText("ل.س")}</b></div>
     <div><span>{uiText("خصم الفاتورة")}</span><b className={discountAmount>0?'dangerText':''}>{discountAmount>0?`− ${money(discountAmount)}`:'0'} {form.currency==='USD'?'$':uiText("ل.س")}</b></div>
     <div><span>{uiText("عدد الأصناف")}</span><b>{lines.filter(x=>x.product_id).length}</b></div>
     <div><span>{uiText("المدفوع الآن")}</span><b>{money(paidAmount)} {form.currency==="USD"?"$":uiText("ل.س")}</b></div>
     <div className="due"><span>{uiText("المتبقي / دين المورد")}</span><b>{supplierMoney(dueAmount)} {form.currency==="USD"?"$":uiText("ل.س")}</b></div>
    </div>
     <div className={`purchasePaymentStatus ${dueAmount===0?'paid':'due'}`}><span>{dueAmount===0?uiText("✓ مدفوعة بالكامل"):(paidAmount+Number(settlementPreview?.used||0))>0?uiText("◐ مدفوعة جزئيًا"):uiText("○ غير مدفوعة")}</span><small>{dueAmount===0?uiText("لا يوجد دين على هذه الفاتورة"):`الدين الحالي ${supplierMoney(dueAmount)} ${form.currency==='USD'?'$':'ل.س'}`}</small></div>
   </div>

   <div className="purchaseDiscountCard">
    <div className="purchaseSidebarTitle">{uiText("الخصم على إجمالي الفاتورة")}</div>
    <div className="purchaseDiscountModes">
     <button type="button" className={discountType==='none'?'active':''} onClick={()=>{setDiscountType('none');setDiscountValue('')}}>{uiText("بدون خصم")}</button>
     <button type="button" className={discountType==='percent'?'active':''} onClick={()=>setDiscountType('percent')}>{uiText("نسبة مئوية ٪")}</button>
     <button type="button" className={discountType==='amount'?'active':''} onClick={()=>setDiscountType('amount')}>{uiText("مبلغ ثابت (")}{form.currency==='USD'?'$':uiText("ل.س")})</button>
    </div>
     {discountType!=='none'&&<label>{discountType==='percent'?uiText("نسبة الخصم"):uiText("قيمة الخصم")}<div className="purchaseDiscountInput"><input type="number" min="0" max={discountType==='percent'?100:subtotal} step="0.01" inputMode="decimal" value={discountValue} onChange={e=>setDiscountValue(e.target.value)} placeholder="0"/><span>{discountType==='percent'?uiText("٪"):form.currency==='USD'?'$':uiText("ل.س")}</span></div></label>}
     <div className="purchaseDiscountBreakdown"><span>{uiText("بعد حسم الأصناف ")}<b>{money(subtotal)} {form.currency==='USD'?'$':uiText("ل.س")}</b></span><span>{uiText("قيمة الخصم ")}<b>{money(discountAmount)} {form.currency==='USD'?'$':uiText("ل.س")}</b></span><span>{uiText("بعد الخصم ")}<strong>{money(total)} {form.currency==='USD'?'$':uiText("ل.س")}</strong></span></div>
   </div>

   <div className="purchasePaymentCard">
    <div className="purchaseSidebarTitle">{uiText("الدفع والرصيد المقدّم")}</div><div className="supplierCreditPanel">{creditLoading?uiText("جارٍ تحميل رصيد المورد…"):creditError?<span role="alert">{uiText("تعذر تحميل الرصيد؛ أعد فتح الفاتورة")}</span>:<><b>{uiText("رصيدك الحالي: ")}{supplierMoney(availableCredit)} {form.currency==='USD'?'$':uiText("ل.س")}</b><p>{uiText("المستخدم لهذه الفاتورة: ")}{supplierMoney(settlementPreview?.used)}{uiText(" · الرصيد الجديد من الزيادة: ")}{supplierMoney(settlementPreview?.created)}</p><p>{uiText("رصيدك بعد الحفظ: ")}{supplierMoney(settlementPreview?.balance)} {form.currency==='USD'?'$':uiText("ل.س")}</p></>}</div>
    <label>{uiText("المبلغ المدفوع")}<input className="purchaseBigAmount" type="number" min="0" step="0.01" value={payFull?String(paidAmount):payment.amount} onChange={e=>{setPayFull(false);setPayment({...payment,amount:e.target.value})}} placeholder="0"/></label>
    <div className="purchaseQuickPay"><button type="button" onClick={()=>{setPayFull(true);setPayment({...payment,amount:String(fullCashDue)})}} disabled={!total}>{uiText("دفع كامل")}</button><button type="button" onClick={()=>{setPayFull(false);setPayment({...payment,amount:'0'})}}>{uiText("آجل")}</button></div>
    <label>{uiText("طريقة الدفع")}<select value={payment.method} onChange={e=>setPayment({...payment,method:e.target.value})}><option value="cash">{uiText("نقداً — من الصندوق")}</option><option value="other">{uiText("طريقة أخرى")}</option></select></label>
    {paidAmount>0&&<label>{uiText("رقم وصل الاستلام *")}<input required maxLength={120} value={payment.receipt_number||''} onChange={e=>setPayment({...payment,receipt_number:e.target.value})} placeholder={uiText("رقم الوصل للدفع الكامل أو الجزئي")}/></label>}
    <label>{uiText("ملاحظات الدفع")}<textarea value={payment.notes} onChange={e=>setPayment({...payment,notes:e.target.value})} placeholder={uiText("اختياري…")}/></label>
   </div>

   <div className="purchaseSupplierLinkCard"><span>{uiText("حساب المورد")}</span><b>{form.supplier_id?suppliers.find(s=>s.id===form.supplier_id)?.name||'المورد المحدد':uiText("سيتم ربط الدين بالمورد")}</b><small>{uiText("الدفع والدين والدفعات تُسجل على نفس الفاتورة.")}</small></div>
  </aside>
  <div className="purchaseInvoiceStickyFooter" role="group" aria-label={uiText("إجمالي فاتورة الشراء وإجراءات الحفظ")}>
   <div className="purchaseStickyAmounts">
    <span>{uiText("الإجمالي النهائي ")}<strong>{money(total)} {form.currency==="USD"?uiText("دولار"):uiText("ل.س")}</strong></span>
    <span>{uiText("المدفوع الآن ")}<b>{money(paidAmount)} {form.currency==="USD"?uiText("دولار"):uiText("ل.س")}</b></span>
    <span className="supplierCreditBadge">{uiText("المستخدم من الرصيد ")}<b>{supplierMoney(settlementPreview?.used)}</b></span><span>{uiText("المتبقي ")}<b>{supplierMoney(dueAmount)} {form.currency==="USD"?uiText("دولار"):uiText("ل.س")}</b></span>
   </div>
   <div className="purchaseStickyActions">
    <button className="secondaryAction purchaseCancelButton" type="button" disabled={busy} onClick={()=>setShow(false)}>{uiText("إلغاء")}</button>
    <button className="primary purchaseSaveButton" type="button" disabled={busy||creditLoading||!!creditError} onClick={save}>{busy?uiText("جارٍ الحفظ…"):uiText("حفظ واستلام الفاتورة")}</button>
   </div>
  </div>
 </div>
</PortalModal>}
 {editProduct&&<ProductForm inlineError={editProductError} form={editProduct} setForm={setEditProduct} save={saveInvoiceProduct} close={()=>!editProductBusy&&setEditProduct(null)} edit busy={editProductBusy||!editProductAliasesReady} aliasCodes={editProductAliases} setAliasCodes={setEditProductAliases} suggestions={productCache} asPortal/>}
 {newProductOpen&&<ProductForm form={newProduct} setForm={setNewProduct} save={saveNewProduct} close={()=>!busy&&setNewProductOpen(false)} edit={false} busy={busy} aliasCodes={newProductAliases} setAliasCodes={setNewProductAliases} suggestions={productCache} onUsbBarcode={code=>setNewProduct(p=>({...p,barcode:code}))} asPortal/>}
 {newSupplierOpen&&<PortalModal className="purchaseNewSupplierModal" onClose={()=>!busy&&setNewSupplierOpen(false)} title={uiText("إضافة مورد جديد")}><div className="formGrid"><label>{uiText("اسم المورد *")}<input value={newSupplier.name} onChange={e=>setNewSupplier({...newSupplier,name:e.target.value})} autoFocus/></label><label>{uiText("الهاتف")}<input value={newSupplier.phone} onChange={e=>setNewSupplier({...newSupplier,phone:e.target.value})}/></label><label>{uiText("العنوان")}<input value={newSupplier.address} onChange={e=>setNewSupplier({...newSupplier,address:e.target.value})}/></label><label>{uiText("ملاحظات")}<textarea value={newSupplier.notes} onChange={e=>setNewSupplier({...newSupplier,notes:e.target.value})}/></label></div><button className="primary full" disabled={busy} onClick={createSupplierOnly}>{uiText("حفظ واختيار المورد")}</button></PortalModal>}

 {invoiceScanOpen&&<div className="modal"><div className="modalBox"><button className="x" onClick={()=>setInvoiceScanOpen(false)}>×</button><h2>{uiText("تصوير باركود رقم فاتورة المورد")}</h2><video id="purchaseInvoiceBarcodeVideo" className="barcodeVideo" playsInline/><p className="muted">{uiText("وجّه الكاميرا نحو باركود رقم الفاتورة.")}</p></div></div>}
 {scanOpen&&<div className="modal"><div className="modalBox"><button className="x" onClick={()=>setScanOpen(false)}>×</button><h2>{uiText("تصوير باركود الدواء")}</h2><video id="purchaseBarcodeVideo" className="barcodeVideo" playsInline/><p className="muted">{uiText("وجّه الكاميرا نحو باركود الدواء.")}</p></div></div>}
 {detail&&<Modal onClose={()=>setDetail(null)} title={`فاتورة ${detail.invoice_number||String(detail.id).slice(0,8)}`}><div className="supplierSummary"><div><b>{uiText("المورد")}</b><span>{detail.supplier_name||'—'}</span></div><div><b>{uiText("التاريخ")}</b><span>{detail.invoice_date||'—'}</span></div><div><b>{uiText("إجمالي الأصناف بعد حسمها")}</b><span>{money(detail.subtotal??detail.total)} {detail.currency==='USD'?'<span>{money(detail.discount_amount||0)} {detail.currency==='USD'?'$':uiText("ل.س")}{detail.discount_type==='percent'&&Number(detail.discount_value)>0?` (${money(detail.discount_value)}٪)`:''}</span></div><div><b>{uiText("بعد الخصم")}</b><span><strong>{money(detail.total)} {detail.currency==='USD'?'$':uiText("ل.س")}</strong></span></div><div><b>{uiText("المدفوع")}</b><span>{money(detail.paid_amount||0)} {detail.currency==='USD'?'$':uiText("ل.س")}</span></div><div><b>{uiText("المتبقي")}</b><span className={Number(detail.due_amount)>0?'dangerText':''}>{money(detail.due_amount||0)} {detail.currency==='USD'?'$':uiText("ل.س")}</span></div><div><b>{uiText("حالة الدفع")}</b><span>{detail.payment_status==='paid'?uiText("مدفوعة بالكامل"):Number(detail.paid_amount||0)>0?uiText("مدفوعة جزئياً"):uiText("غير مدفوعة")}</span></div></div><h3>{uiText("الأصناف")}</h3><p className="muted">{uiText("تعديل عملة المبيع فقط، دون تغيير السعر الرقمي أو الكمية أو المدفوعات. تعتمد نقطة البيع سعر الصرف الحالي.")}</p><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الباركود")}</th><th>{uiText("المادة الفعالة")}</th><th>{uiText("الكمية")}</th><th>{uiText("البونص")}</th><th>{uiText("إجمالي الداخل")}</th><th>{uiText("سعر الشراء (")}{detail.currency==='USD'?'$':uiText("ل.س")})</th><th>{uiText("سعر المبيع")}</th><th>{uiText("عملة المبيع")}</th><th>{uiText("الصلاحية")}</th></tr></thead><tbody>{(detail.items||[]).map(x=><tr key={x.id}><td>{latinDigits(x.product_name)}</td><td>{latinDigits(x.barcode||'—')}</td><td>{x.active_ingredient||'—'}</td><td>{x.quantity}</td><td>{x.bonus_quantity||0}</td><td>{money(Number(x.quantity||0)+Number(x.bonus_quantity||0))}</td><td>{money(x.purchase_price)} {detail.currency==='USD'?' {x.sale_currency==='USD'?'$':uiText("ل.س")}</td><td><div className="purchaseDetailCurrencyEdit"><select aria-label={`عملة بيع ${x.product_name}`} disabled={detailCurrencySaving!==null} value={detailCurrencyDrafts[x.id]||x.sale_currency||'SYP'} onChange={e=>setDetailCurrencyDrafts(v=>({...v,[x.id]:e.target.value}))}><option value="SYP">{uiText("ليرة سورية")}</option><option value="USD">{uiText("دولار USD")}</option></select><button type="button" className="secondaryAction" disabled={detailCurrencySaving!==null||(detailCurrencyDrafts[x.id]||x.sale_currency||'SYP')===(x.sale_currency||'SYP')} onClick={()=>saveDetailSaleCurrency(x)}>{detailCurrencySaving===x.id?uiText("جارٍ الحفظ…"):uiText("حفظ العملة")}</button></div></td><td>{x.expiry_date||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("وصول استلام الدفعات")}</h3><div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ")}</th><th>{uiText("رقم وصل الاستلام")}</th></tr></thead><tbody>{(detail.payments||[]).map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{getReceipt(p.notes)||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("دفعات الفاتورة")}</h3>{(detail.payments||[]).length?<div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ والساعة")}</th><th>{uiText("المحسوم من الفاتورة")}</th><th>{uiText("إجمالي الدفعة الأصلية")}</th><th>{uiText("سعر الصرف")}</th><th>{uiText("طريقة الدفع")}</th><th>{uiText("ملاحظات")}</th></tr></thead><tbody>{detail.payments.map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{p.from_advance&&<small className="supplierCreditBadge">{uiText("مستخدم من دفعة مقدمة")}</small>}{Number(p.advance_created)>0&&<small className="supplierCreditBadge">{uiText("رصيد زائد ")}{supplierMoney(p.advance_created)}</small>}{supplierMoney(p.amount)} {detail.currency==='USD'?'$':uiText("ل.س")}</td><td>{supplierMoney(p.tender_amount??p.amount)} {(p.tender_currency||p.currency||detail.currency)==='USD'?'$':uiText("ل.س")}<small>{uiText("قد تكون موزعة على عدة فواتير")}</small></td><td>{supplierMoney(p.tender_fx_rate??p.fx_rate)}</td><td>{p.payment_method==='cash'?uiText("نقداً — خرج من الصندوق"):uiText("طريقة أخرى")}</td><td>{p.notes||'—'}</td></tr>)}</tbody></table></div>:<div className="emptyCart">{uiText("لم تسجل دفعة لهذه الفاتورة.")}</div>}<div className="purchaseAuditNote">{uiText("الدفع النقدي المسجل هنا مرتبط بحركة خروج من الصندوق وسجل التدقيق عبر نظام المحاسبة.")}</div></Modal>}
 </>}

function Customers(){
 const [rows,setRows]=useState([]),[selected,setSelected]=useState(null),[busy,setBusy]=useState(false),[q,setQ]=useState('');
 const load=async()=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_customer_profiles');if(error)throw error;setRows(data||[])}catch(e){notify(e.message||'تعذر تحميل العملاء')}finally{setBusy(false)}};
 useEffect(()=>{load()},[]);
 const open=async r=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_customer_history',{p_customer_id:r.id});if(error)throw error;setSelected(data)}catch(e){notify(e.message||'تعذر تحميل سجل العميل')}finally{setBusy(false)}};
 const filtered=rows.filter(r=>(`${r.name||''} ${r.phone||''} ${r.address||''}`).toLowerCase().includes(q.toLowerCase()));
 return <><PageHead title={uiText("العملاء")} sub={uiText("ملفات العملاء، الطلبات السابقة وإجمالي الإنفاق")} refresh={load}/><div className="toolbar"><div className="search"><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder={uiText("ابحث بالاسم أو الهاتف…")}/></div></div><div className="tableWrap"><table><thead><tr><th>{uiText("الاسم")}</th><th>{uiText("الهاتف")}</th><th>{uiText("الطلبات")}</th><th>{uiText("إجمالي المشتريات")}</th><th>{uiText("آخر طلب")}</th><th>{uiText("الملف")}</th></tr></thead><tbody>{filtered.map(r=><tr key={r.id}><td><b>{r.name||'—'}</b><small>{r.address||''}</small></td><td>{r.phone||'—'}</td><td>{r.orders_count||0}</td><td>{money(r.total_spent)}{uiText(" ل.س")}</td><td>{r.last_order_at?localDateTime(r.last_order_at):'—'}</td><td><button className="iconBtn" onClick={()=>open(r)}><FileText/></button></td></tr>)}</tbody></table>{!filtered.length&&<div className="emptyCart">{uiText("لا يوجد عملاء مطابقون.")}</div>}</div>{selected&&<Modal onClose={()=>setSelected(null)} title={`ملف العميل: ${selected.customer?.name||'—'}`}><div className="detailGrid"><div><b>{uiText("الهاتف")}</b><span>{selected.customer?.phone||'—'}</span></div><div><b>{uiText("العنوان")}</b><span>{selected.customer?.address||'—'}</span></div></div><h3>{uiText("الطلبات السابقة")}</h3>{(selected.orders||[]).length?<div className="tableWrap"><table><thead><tr><th>{uiText("الطلب")}</th><th>{uiText("التاريخ")}</th><th>{uiText("الحالة")}</th><th>{uiText("الإجمالي")}</th></tr></thead><tbody>{selected.orders.map(o=><tr key={o.id}><td>{o.public_code||String(o.id).slice(0,8)}</td><td>{localDateTime(o.created_at)}</td><td>{o.status}</td><td>{money(o.total)}{uiText(" ل.س")}</td></tr>)}</tbody></table></div>:<div className="emptyCart">{uiText("لا توجد طلبات سابقة.")}</div>}</Modal>}</>}

async function readPages(query){
 const pageSize=500;
 const rows=[];
 for(let offset=0;;offset+=pageSize){
  const {data,error}=await query(offset,offset+pageSize-1);
  if(error)throw error;
  const page=Array.isArray(data)?data:[];
  rows.push(...page);
  if(page.length<pageSize)return rows;
 }
}

function SmartInventory(){
 const [reorder,setReorder]=useState([]),[batches,setBatches]=useState([]),[loading,setLoading]=useState(false),[disposal,setDisposal]=useState(null),[countOpen,setCountOpen]=useState(false),[countId,setCountId]=useState(null),[items,setItems]=useState([]),[qtyDrafts,setQtyDrafts]=useState({}),[productQ,setProductQ]=useState(''),[productResults,setProductResults]=useState([]),[scanOpen,setScanOpen]=useState(false),[selectedProduct,setSelectedProduct]=useState(null),[lastCountResult,setLastCountResult]=useState(null);
 const [loadErrors,setLoadErrors]=useState([]),[searchState,setSearchState]=useState('idle');
 const searchInput=useRef(null);
 const [countProduct,setCountProduct]=useState(null);
 const countSession=useRef(null);
 const load=async()=>{
  setLoading(true);
  setLoadErrors([]);
  const today=new Date();
  const expiryLimit=new Date(today);
  expiryLimit.setDate(today.getDate()+30);
  const sections=[
   ['اقتراحات إعادة الطلب',()=>readPages((from,to)=>supabase.rpc('admin_reorder_recommendations')
    .gt('reorder_level',0).order('current_stock').order('product_name').order('product_id').range(from,to)),setReorder],
   ['الدفعات المنتهية والقريبة من الانتهاء',()=>readPages((from,to)=>supabase.rpc('admin_get_inventory')
    .gt('quantity',0).lte('expiry_date',localDateKey(expiryLimit)).order('expiry_date').order('batch_id').range(from,to)),setBatches],
   ['نتيجة آخر جرد',async()=>{
    const {data,error}=await supabase.rpc('admin_latest_inventory_count_result');
    if(error)throw error;
    return data;
   },setLastCountResult]
  ];
  const results=await Promise.allSettled(sections.map(async([,fetchSection,update])=>update(await fetchSection())));
  setLoadErrors(results.flatMap((result,i)=>result.status==='rejected'
   ? [sections[i][0]+' — '+(result.reason?.message||'تعذر التحميل')] : []));
  setLoading(false);
 };
 useEffect(()=>{load()},[]);

 const selectProduct=product=>{
  setSelectedProduct(product);
  setProductQ(product.barcode||product.name||'');
  setProductResults([]);
  setSearchState('idle');
 };
 const changeProductQuery=value=>{
  setSelectedProduct(null);
  setProductQ(value);
  setProductResults([]);
  setSearchState(value.trim()?'loading':'idle');
 };
 useEffect(()=>{
  const q=productQ.trim();
  if(!q||selectedProduct)return;
  let current=true;
  const timer=setTimeout(async()=>{
   try{
    const {data,error}=await supabase.rpc('admin_search_inventory_products',{p_query:q});
    if(error)throw error;
    if(!current)return;
    const rows=Array.isArray(data)?data:[];
    setProductResults(rows);
    setSearchState(rows.length?'ready':'empty');
    const barcodeCandidate=q.length>=4&&/^[0-9A-Za-z_-]+$/.test(q);
    if(barcodeCandidate&&rows.length){
     const exact=rows.find(row=>row.barcode===q);
     if(exact){selectProduct(exact);return;}
     const {data:id}=await supabase.rpc('admin_resolve_product_barcode',{p_barcode:q});
     if(current&&id){
      const match=rows.find(row=>row.id===id);
      if(match)selectProduct(match);
     }
    }
   }catch(error){
    if(current)setSearchState('error');
   }
  },150);
  return()=>{current=false;clearTimeout(timer)};
 },[productQ,selectedProduct]);
 const handleProductSearchKeyDown=e=>{
  if(e.key==='Enter'){
   e.preventDefault();
   if(productResults.length)selectProduct(productResults[0]);
  }
 };
 const startScan=async()=>{if(!('BarcodeDetector' in window))return notify('المتصفح لا يدعم تصوير الباركود. أدخل الباركود في البحث أو استخدم قارئ باركود USB.');setScanOpen(true);try{const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});const video=document.getElementById('smartBarcodeVideo');video.srcObject=stream;await video.play();const detector=new BarcodeDetector({formats:['ean_13','ean_8','code_128','upc_a','upc_e']});const id=setInterval(async()=>{if(!document.getElementById('smartBarcodeVideo')){stream.getTracks().forEach(t=>t.stop());clearInterval(id);return}try{const codes=await detector.detect(video);if(codes[0]?.rawValue){clearInterval(id);stream.getTracks().forEach(t=>t.stop());setScanOpen(false);changeProductQuery(codes[0].rawValue)}}catch{}},450)}catch{setScanOpen(false);notify('تعذر تشغيل الكاميرا. تحقق من صلاحيتها.')}};
 const startingCountLock=useRef(false);
 const startCount=async product=>{
  if(startingCountLock.current)return;
  startingCountLock.current=true;
  try{
   await openCount(product);
  }finally{
   startingCountLock.current=false;
  }
 };
 const openCount=async product=>{
  const productId=product?.id??null;
  if(!countSession.current||countSession.current.productId!==productId){
   const rpc=product?'admin_start_product_inventory_count':'admin_start_inventory_count';
   const args=product
    ? {p_product_id:product.id,p_notes:`جرد منفرد: ${product.name}`}
    : {p_notes:'جرد شامل'};
   const {data,error}=await supabase.rpc(rpc,args);
   if(error)throw error;
   if(!data)throw new Error('تعذر إنشاء جلسة الجرد');
   countSession.current={id:data,productId};
  }
  const id=countSession.current.id;
  const rows=await readPages((from,to)=>supabase.rpc('admin_inventory_count_items',{p_count_id:id})
   .order('product_name').order('id').range(from,to));
  if(!rows.length)throw new Error('لا توجد مواد ضمن جلسة الجرد');
  setCountId(id);
  setCountProduct(product);
  setItems(rows);
  setQtyDrafts(Object.fromEntries(rows.map(row=>[row.id,row.actual_quantity==null?'':String(row.actual_quantity)])));
  setCountOpen(true);
 };
 const [startProductCount,startingProductCount]=useSingleSubmission(async()=>{
  if(selectedProduct)await startCount(selectedProduct);
 });
 const [startFullCount,startingFullCount]=useSingleSubmission(async()=>{
  await startCount(null);
 });
 const startingCount=startingProductCount||startingFullCount;
 const setActualDraft=(it,v)=>{if(!/^\d*(?:\.\d*)?$/.test(v))return;setQtyDrafts(d=>({...d,[it.id]:v}));setItems(x=>x.map(i=>i.id===it.id?{...i,actual_quantity:v===''?null:Number(v),difference:v===''?null:Number(v)-Number(i.expected_quantity||0)}:i))};
 const saveActual=async(it)=>{const raw=qtyDrafts[it.id]??'';if(raw==='')return false;const n=Number(raw);if(!Number.isFinite(n)||n<0)return false;const {error}=await supabase.rpc('admin_set_inventory_count_actual',{p_item_id:it.id,p_actual:n});if(error){notify(error.message);return false}return true};
 const [complete,completingCount]=useSingleSubmission(async()=>{if(items.some(x=>{const value=qtyDrafts[x.id]??'';return value===''||!Number.isFinite(Number(value))||Number(value)<0}))return notify('أدخل الكمية الفعلية لكل منتج. الصفر مسموح.');try{for(let i=0;i<items.length;i+=8){const saved=await Promise.all(items.slice(i,i+8).map(saveActual));if(saved.includes(false))throw new Error('تعذر حفظ إحدى كميات الجرد');}const {data,error}=await supabase.rpc('admin_complete_inventory_count',{p_count_id:countId});if(error)throw error;countSession.current=null;setCountOpen(false);const readResult=async(name)=>{try{return await supabase.rpc(name,{p_count_id:countId})}catch(error){return {error}}};const [result,salesSnap]=await Promise.all([readResult('admin_inventory_count_result'),readResult('admin_inventory_count_sales_summary')]);const salesRows=Array.isArray(salesSnap.data)?salesSnap.data:[];const salesMap=new Map(salesRows.map(x=>[x.product_id,x]));if(result.error){console.warn('تعذر جلب نتيجة الجرد المحفوظة:',result.error.message);const fallbackRows=items.reduce((acc,it)=>{const key=it.product_id||it.batch_id||it.id;const before=Number(it.expected_quantity||0);const after=Number(it.actual_quantity||0);const existing=acc.find(x=>x.product_id===key);if(existing){existing.before_quantity+=before;existing.after_quantity+=after;existing.expected_after_sales=Math.max(0,existing.before_quantity-Number(existing.sold_quantity||0));existing.difference=existing.after_quantity-existing.expected_after_sales;existing.result=existing.difference===0?'matched':existing.difference<0?'shortage':'surplus';existing.batch_count+=1}else{const snap=salesMap.get(key)||{};const sold=Number(snap.sold_quantity||0);const expected=Math.max(0,before-sold);const difference=after-expected;acc.push({product_id:key,product_name:it.product_name,barcode:it.barcode||'',before_quantity:before,sold_quantity:sold,sales_value:Number(snap.sales_value||0),invoice_count:Number(snap.invoice_count||0),expected_after_sales:expected,after_quantity:after,difference,result:difference===0?'matched':difference<0?'shortage':'surplus',batch_count:1})}return acc},[]);setLastCountResult({count_id:countId,mode:countProduct?'single_product':'full',completed_at:new Date().toISOString(),summary:{total:fallbackRows.length,matched:fallbackRows.filter(x=>x.result==='matched').length,shortage:fallbackRows.filter(x=>x.result==='shortage').length,surplus:fallbackRows.filter(x=>x.result==='surplus').length,net_difference:fallbackRows.reduce((a,x)=>a+x.difference,0),sales_value:fallbackRows.reduce((a,x)=>a+Number(x.sales_value||0),0)},rows:fallbackRows})}else{const payload=result.data||null;if(payload?.rows){payload.rows=payload.rows.map(x=>({...x,sales_value:Number(salesMap.get(x.product_id)?.sales_value||0),invoice_count:Number(salesMap.get(x.product_id)?.invoice_count||0)}));payload.summary={...(payload.summary||{}),sales_value:payload.rows.reduce((a,x)=>a+Number(x.sales_value||0),0)}}setLastCountResult(payload)}setCountOpen(false);setSelectedProduct(null);setProductQ('');setItems([]);setQtyDrafts({});await load();notify('تم اعتماد الجرد');window.scrollTo({top:0,behavior:'smooth'});}catch(e){notify(e.message||'تعذر اعتماد الجرد')}});
 const [disposeStock,disposingStock]=useSingleSubmission(async()=>{if(!disposal)return;const {error}=await supabase.rpc('admin_dispose_stock',{p_batch_id:disposal.id,p_quantity:Number(disposal.quantity),p_reason:disposal.reason||'تالف/منتهي الصلاحية'});if(error)return notify(error.message);setDisposal(null);await load()});
 const today=localDateKey(new Date());
 const exp=batches.filter(x=>x.expiry_date>=today);
 const expired=batches.filter(x=>x.expiry_date<today);
 const resultRows=lastCountResult?.rows||[], resultSummary=lastCountResult?.summary||{};
 const resultLabel=(r)=>r==='matched'?'مطابق':r==='shortage'?'نقص':'زيادة';
 const resultClass=(r)=>r==='matched'?'good':r==='shortage'?'bad':'warn';
 return <><PageHead title={uiText("المخزون الذكي")} sub={uiText("إعادة الطلب + جرد كامل أو جرد منتج واحد بالاسم أو الباركود")} refresh={load} actions={<><button className="secondaryAction" onClick={()=>searchInput.current?.focus()}>{uiText("جرد منتج محدد")}</button><button className="primary" onClick={startFullCount} disabled={startingCount||completingCount}><Sparkles/> {startingFullCount?uiText("جارٍ بدء الجرد…"):uiText("جرد شامل")}</button></>}/><div className="card singleCountBox"><div className="cardHead"><div><h2>{uiText("🔎 جرد منتج محدد")}</h2><p>{uiText("ابحث باسم الدواء أو المادة الفعالة أو امسح الباركود ثم اعمل جرد لهذا المنتج فقط.")}</p></div><ScanLine/></div><div className="search"><Search/><input ref={searchInput} value={productQ} onChange={e=>changeProductQuery(e.target.value)} disabled={startingCount||completingCount} onKeyDown={handleProductSearchKeyDown} placeholder={uiText("اسم الدواء أو المادة الفعالة أو الباركود…")} autoComplete="off"/><button className="scanBtn" onClick={startScan}><ScanLine/>{uiText(" باركود")}</button></div>{searchState==='loading'&&<p role="status">{uiText("جارٍ البحث…")}</p>}{searchState==='empty'&&<p>{uiText("ما في منتج مطابق للبحث.")}</p>}{searchState==='error'&&<p role="alert">{uiText("تعذر البحث. أعد إدخال الاسم أو الباركود.")}</p>}{productResults.length&&!selectedProduct?<div className="smartSearchResults">{productResults.map(p=><button key={p.id} disabled={startingCount||completingCount} onClick={()=>selectProduct(p)}><b>{p.name}</b><span>{p.active_ingredient||'—'} • {p.barcode||'بدون باركود'}{uiText(" • الرصيد ")}{money(p.stock)}</span></button>)}</div>:null}{selectedProduct&&<div className="selectedProduct"><div><b>{selectedProduct.name}</b><span>{selectedProduct.barcode||'—'}{uiText(" • الرصيد الحالي ")}{money(selectedProduct.stock)}{uiText(" • إجمالي الداخل ")}{money(selectedProduct.total_received||0)}{uiText(" • إجمالي المبيع ")}{money(selectedProduct.total_sold||0)}</span></div><button className="primary" onClick={startProductCount} disabled={startingCount||completingCount}>{startingProductCount?uiText("جارٍ بدء الجرد…"):uiText("بدء جرد هذا المنتج")}</button><button className="secondaryAction" disabled={startingCount||completingCount} onClick={()=>changeProductQuery('')}>{uiText("إلغاء")}</button></div>}</div>{loadErrors.length>0&&<div className="error" role="alert">{loadErrors.join(" | ")}</div>}{lastCountResult&&<div className="card smartCountResultCard"><div className="cardHead"><div><h2>{uiText("📋 نتيجة آخر جرد")}</h2><p>{lastCountResult.mode==='single_product'?uiText("جرد منتج محدد"):uiText("جرد شامل")}{uiText(" • المباع = إجمالي ما بيع من جميع دفعات المنتج خلال فترة الجرد • بدأ ")}{localDateTime(lastCountResult.started_at)}{uiText(" • اعتمد ")}{localDateTime(lastCountResult.completed_at)}</p></div><span className="activePill">{uiText("تم الاعتماد")}</span></div><div className="smartCountSummary"><div><span>{uiText("المواد المجردة")}</span><b>{resultSummary.total||0}</b></div><div><span>{uiText("مطابق")}</span><b className="good">{resultSummary.matched||0}</b></div><div><span>{uiText("نقص")}</span><b className="bad">{resultSummary.shortage||0}</b></div><div><span>{uiText("زيادة")}</span><b className="warn">{resultSummary.surplus||0}</b></div><div><span>{uiText("صافي الفرق")}</span><b className={Number(resultSummary.net_difference||0)===0?'good':Number(resultSummary.net_difference||0)<0?'bad':'warn'}>{money(resultSummary.net_difference||0)}</b></div><div><span>{uiText("إجمالي قيمة المبيعات")}</span><b>{money(resultSummary.sales_value||0)}{uiText(" ل.س")}</b></div></div><div className="tableWrap smartCountResultTable"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("قبل الجرد")}</th><th>{uiText("إجمالي المباع أثناء الجرد")}</th><th>{uiText("قيمة المبيعات")}</th><th>{uiText("المتوقع بعد البيع")}</th><th>{uiText("الفعلي بعد الجرد")}</th><th>{uiText("الفرق")}</th><th>{uiText("النتيجة")}</th></tr></thead><tbody>{resultRows.map(r=><tr key={r.product_id}><td><b>{r.product_name}</b><small>{r.barcode||'بدون باركود'}{Number(r.batch_count)>1?` • ${r.batch_count} دفعات`:''}</small></td><td>{money(r.before_quantity)}</td><td><b className="soldCount">{money(r.sold_quantity||0)}</b></td><td><b>{money(r.sales_value||0)}{uiText(" ل.س")}</b><small>{Number(r.invoice_count||0)}{uiText(" فاتورة")}</small></td><td>{money(r.expected_after_sales||0)}</td><td>{money(r.after_quantity)}</td><td className={Number(r.difference)===0?'':Number(r.difference)<0?'bad':'warn'}>{Number(r.difference)>0?'+':''}{money(r.difference)}</td><td><span className={`resultPill ${resultClass(r.result)}`}>{resultLabel(r.result)}</span></td></tr>)}</tbody></table>{!resultRows.length&&<div className="emptyCart">{uiText("لا توجد مواد ضمن نتيجة هذا الجرد.")}</div>}</div></div>}<div className="kpis"><Card title={uiText("بحاجة لإعادة طلب")} value={reorder.length} icon={AlertTriangle} alert/><Card title={uiText("تنتهي خلال 30 يوم")} value={exp.length} icon={CalendarClock} alert/><Card title={uiText("دفعات منتهية")} value={expired.length} icon={AlertCircle} alert/><Card title={uiText("اقتراحات شراء")} value={`${money(reorder.reduce((a,x)=>a+Number(x.estimated_cost||0),0))} ل.س`} icon={Truck}/></div><div className="dashboardGrid"><div className="card"><div className="cardHead"><h2>{uiText("🛒 اقتراحات إعادة الطلب")}</h2></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("المتوفر")}</th><th>{uiText("الحد")}</th><th>{uiText("اقترح")}</th><th>{uiText("التكلفة")}</th><th>{uiText("المورد")}</th></tr></thead><tbody>{reorder.map(x=><tr key={x.product_id}><td><b>{x.product_name}</b><small>{x.barcode||''}</small></td><td>{money(x.current_stock)}</td><td>{money(x.reorder_level)}</td><td>{money(x.suggested_quantity)}</td><td>{money(x.estimated_cost)}{uiText(" ل.س")}</td><td>{x.suggested_supplier||'—'}</td></tr>)}</tbody></table></div></div><div className="card"><div className="cardHead"><h2>{uiText("♻️ منتهٍ / تالف")}</h2></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الصلاحية")}</th><th>{uiText("الكمية")}</th><th></th></tr></thead><tbody>{expired.slice(0,30).map(x=><tr key={x.batch_id}><td>{x.name||'—'}</td><td>{x.expiry_date}</td><td>{money(x.quantity)}</td><td><button className="dangerBtn" onClick={()=>setDisposal({id:x.batch_id,quantity:1,reason:'منتهي الصلاحية'})}>{uiText("إتلاف")}</button></td></tr>)}</tbody></table></div></div></div>{scanOpen&&<div className="modal"><div className="modalBox"><button className="x" onClick={()=>setScanOpen(false)}>×</button><h2>{uiText("تصوير باركود الجرد")}</h2><video id="smartBarcodeVideo" className="barcodeVideo" playsInline/><p className="muted">{uiText("وجّه الكاميرا نحو باركود المنتج.")}</p></div></div>}{countOpen&&<Modal onClose={()=>{if(!completingCount)setCountOpen(false)}} title={countProduct?`جرد: ${countProduct.name}`:uiText("جرد المخزون")}><p className="muted">{uiText("أدخل الكمية الفعلية لكل منتج. النظام يجمع رصيد دفعات المنتج تلقائياً.")}</p><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الرصيد بالنظام")}</th><th>{uiText("الموجود الفعلي على الرف")}</th><th>{uiText("الفرق")}</th><th>{uiText("إجمالي المبيع")}</th><th>{uiText("قيمة المبيعات")}</th></tr></thead><tbody>{items.map(it=><tr key={it.id}><td><b>{it.product_name}</b><small>{it.barcode||''}</small></td><td>{money(it.expected_quantity)}</td><td><input className="qtyInput smartCountQty" inputMode="decimal" type="text" min="0" value={qtyDrafts[it.id]??''} onChange={e=>setActualDraft(it,e.target.value)} disabled={completingCount} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();e.currentTarget.blur()}}} placeholder="0" aria-label={`الكمية الفعلية لـ ${it.product_name}`}/></td><td>{it.actual_quantity==null?'—':money(it.difference)}</td><td>{countProduct?money(countProduct.total_sold||0):'—'}</td><td>{countProduct?money(countProduct.total_sold_value||0)+' ل.س':'—'}</td></tr>)}</tbody></table></div><button className="primary full" onClick={complete} disabled={completingCount}>{completingCount?uiText("جارٍ اعتماد الجرد…"):uiText("اعتماد الجرد")}</button></Modal>}{disposal&&<Modal onClose={()=>setDisposal(null)} title={uiText("تسجيل إتلاف")}><label>{uiText("الكمية")}<input type="number" min="0.01" value={disposal.quantity} onChange={e=>setDisposal({...disposal,quantity:e.target.value})}/></label><label>{uiText("السبب")}<textarea value={disposal.reason} onChange={e=>setDisposal({...disposal,reason:e.target.value})}/></label><button className="primary full" onClick={disposeStock} disabled={disposingStock||loading}>{uiText("حفظ الإتلاف")}</button></Modal>}</>}

function Returns(){
 const [rows,setRows]=useState([]),[saleItemId,setSaleItemId]=useState(''),[qty,setQty]=useState(1),[reason,setReason]=useState('مرتجع من الزبون'),[showCustomer,setShowCustomer]=useState(false),[showSupplier,setShowSupplier]=useState(false),[saleItems,setSaleItems]=useState([]),[returnOptions,setReturnOptions]=useState([]),[supplierPurchase,setSupplierPurchase]=useState(''),[supplierMode,setSupplierMode]=useState('count_1'),[supplierSelected,setSupplierSelected]=useState([]),[supplierReason,setSupplierReason]=useState('مرتجع إلى المورد');
 const load=async()=>{const [r,s,o]=await Promise.all([supabase.rpc('admin_return_list'),supabase.rpc('admin_list_sale_items'),supabase.rpc('admin_supplier_return_options')]);if(r.error)throw r.error;if(s.error)throw s.error;if(o.error)throw o.error;setRows(r.data||[]);setSaleItems(s.data||[]);setReturnOptions(o.data||[])};useEffect(()=>{load().catch(e=>notify(e.message))},[]);
 const [customerReturn,savingCustomerReturn]=useSingleSubmission(async()=>{const n=Number(qty);if(!saleItemId)return notify('اختر صنف البيع');if(!Number.isFinite(n)||n<=0)return notify('أدخل كمية موجبة');try{const {error}=await supabase.rpc('admin_customer_return',{p_sale_item_id:saleItemId,p_quantity:n,p_reason:reason});if(error)throw error;setShowCustomer(false);setSaleItemId('');setQty(1);await load();notify('تم تسجيل مرتجع الزبون وإعادة الكمية للدفعة')}catch(e){notify(e.message||'تعذر تسجيل المرتجع')}});
 const purchases=[...new Map(returnOptions.map(x=>[x.purchase_id,x])).values()];
 const purchaseItems=returnOptions.filter(x=>x.purchase_id===supplierPurchase);
 const toggleItem=(item)=>{setSupplierSelected(cur=>{const exists=cur.find(x=>x.batch_id===item.batch_id);if(exists)return cur.filter(x=>x.batch_id!==item.batch_id);return [...cur,{batch_id:item.batch_id,quantity:1}]})};
 const selectedCount=supplierSelected.length;
 const [supplierReturn,savingSupplierReturn]=useSingleSubmission(async()=>{if(!supplierPurchase)return notify('اختر فاتورة الشراء');if(supplierMode!=='full'&&selectedCount===0)return notify('حدد منتجاً واحداً على الأقل');if(['count_1','count_2','count_3'].includes(supplierMode)&&selectedCount!==Number(supplierMode.split('_')[1]))return notify(`يجب تحديد ${Number(supplierMode.split('_')[1])} منتج`);const items=supplierSelected.map(x=>({...x,quantity:Number(x.quantity)}));if(items.some(x=>!Number.isFinite(x.quantity)||x.quantity<=0))return notify('كل كمية مرتجع يجب أن تكون موجبة');try{const {error}=await supabase.rpc('admin_supplier_return_bundle',{p_purchase_id:supplierPurchase,p_mode:supplierMode,p_items:items,p_reason:supplierReason});if(error)throw error;setShowSupplier(false);setSupplierPurchase('');setSupplierSelected([]);setSupplierMode('count_1');await load();notify('تم تسجيل مرتجع المورد وتحديث المخزون')}catch(e){notify(e.message||'تعذر تسجيل مرتجع المورد')}});
 return <><PageHead title={uiText("المرتجعات")} sub={uiText("مرتجع من الزبون أو مرتجع إلى المورد مع تحديث المخزون والتدقيق")} refresh={load} actions={<><button className="primary" onClick={()=>setShowCustomer(true)}>{uiText("مرتجع زبون")}</button><button className="secondaryAction" onClick={()=>setShowSupplier(true)}>{uiText("مرتجع للمورد")}</button></>}/><div className="tableWrap"><table><thead><tr><th>{uiText("النوع")}</th><th>{uiText("الدواء")}</th><th>{uiText("الكمية")}</th><th>{uiText("القيمة")}</th><th>{uiText("السبب")}</th><th>{uiText("التاريخ")}</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td>{r.return_type==='customer'?uiText("من الزبون"):uiText("إلى المورد")}</td><td>{r.product_name}</td><td>{money(r.quantity)}</td><td>{money(r.amount)}{uiText(" ل.س")}</td><td>{r.reason||'—'}</td><td>{localDateTime(r.created_at)}</td></tr>)}</tbody></table>{!rows.length&&<div className="emptyCart">{uiText("لا توجد مرتجعات.")}</div>}</div>{showCustomer&&<Modal onClose={()=>setShowCustomer(false)} title={uiText("مرتجع من الزبون")}><label>{uiText("صنف البيع")}<select value={saleItemId} onChange={e=>setSaleItemId(e.target.value)}><option value="">{uiText("اختر صنف البيع")}</option>{saleItems.map(x=><option key={x.id} value={x.id}>{x.product_name}{uiText(" — كمية ")}{x.quantity} — {localDateTime(x.created_at)}</option>)}</select></label><label>{uiText("الكمية")}<input type="number" min="0.01" value={qty} onChange={e=>setQty(e.target.value)}/></label><label>{uiText("السبب")}<textarea value={reason} onChange={e=>setReason(e.target.value)}/></label><button className="primary full" onClick={customerReturn} disabled={savingCustomerReturn||savingSupplierReturn}>{uiText("تسجيل المرتجع")}</button></Modal>}{showSupplier&&<Modal onClose={()=>setShowSupplier(false)} title={uiText("مرتجع إلى المورد")}><label>{uiText("فاتورة الشراء")}<select value={supplierPurchase} onChange={e=>{setSupplierPurchase(e.target.value);setSupplierSelected([])}}><option value="">{uiText("اختر فاتورة الشراء")}</option>{purchases.map(p=><option key={p.purchase_id} value={p.purchase_id}>{p.invoice_number||'بدون رقم'} — {p.supplier_name||'بدون مورد'} — {p.purchase_date||'—'}</option>)}</select></label>{supplierPurchase&&<><label>{uiText("نوع المرتجع")}<select value={supplierMode} onChange={e=>{setSupplierMode(e.target.value);setSupplierSelected([])}}><option value="full">{uiText("الدفعة/الفاتورة كاملة (المتوفر القابل للإرجاع)")}</option><option value="count_1">{uiText("منتج واحد")}</option><option value="count_2">{uiText("منتجان")}</option><option value="count_3">{uiText("ثلاثة منتجات")}</option><option value="selected">{uiText("منتجات محددة")}</option></select></label>{supplierMode!=='full'&&<div className="returnProductPicker">{purchaseItems.map(item=>{const chosen=supplierSelected.find(x=>x.batch_id===item.batch_id);return <div className={`returnProductOption ${chosen?'selected':''}`} key={item.batch_id}><button type="button" onClick={()=>toggleItem(item)}><b>{item.product_name}</b><small>{uiText("المتوفر: ")}{money(item.available_quantity)}{uiText(" • سعر النت: ")}{money(item.purchase_price)}{uiText(" ل.س • الصلاحية: ")}{item.expiry_date||'—'}</small></button>{chosen&&<input type="number" min="0.01" max={item.available_quantity} value={chosen.quantity} onChange={e=>setSupplierSelected(cur=>cur.map(x=>x.batch_id===item.batch_id?{...x,quantity:e.target.value}:x))}/>}</div>})}</div>}<label>{uiText("السبب")}<textarea value={supplierReason} onChange={e=>setSupplierReason(e.target.value)}/></label><button className="primary full" onClick={supplierReturn} disabled={savingCustomerReturn||savingSupplierReturn}>{uiText("تسجيل المرتجع")}</button></>}</Modal>}</>}
function AuditDetailsModal({log,close,actionLabel}){
 if(!log)return null;
 const [tab,setTab]=useState('summary');
 const d=log.details&&typeof log.details==='object'?log.details:{};
 const items=Array.isArray(d.items)?d.items:[];
 const labels={
  supplier_name:'اسم المورد',supplier_id:'معرّف المورد',invoice_number:'رقم الفاتورة',invoice_date:'تاريخ الفاتورة',total:'الإجمالي',items_count:'عدد الأصناف',notes:'ملاحظات',reason:'السبب',quantity:'الكمية',purchase_price:'سعر الشراء',sale_price:'سعر البيع',old_quantity:'الكمية السابقة',new_quantity:'الكمية الجديدة',net_difference:'صافي الفرق',amount:'القيمة',product_name:'اسم الدواء',batch_number:'رقم الدفعة',type:'نوع الحركة',signed_amount:'المبلغ بعد الإشارة',payment_method:'طريقة الدفع',previous_balance:'الرصيد السابق',new_balance:'الرصيد الجديد',mode:'نوع العملية',count_id:'معرّف الجرد',purchase_id:'معرّف الشراء',sale_id:'معرّف البيع',sale_item_id:'معرّف صنف البيع',debtor_name:'اسم المتدين',customer_name:'اسم العميل',cashbox_entry_id:'معرّف حركة الصندوق',supplier_payment_id:'معرّف دفعة المورد'
 };
 const action=actionLabel[log.action]||log.action||'تفاصيل العملية';
 const format=(k,v)=>{
  if(v==null||v==='')return '—';
  if(typeof v==='boolean')return v?'نعم':'لا';
  if(typeof v==='object')return JSON.stringify(v,null,2);
  if(['amount','total','purchase_price','sale_price','old_quantity','new_quantity','net_difference','quantity','signed_amount','previous_balance','new_balance'].includes(k)&&Number.isFinite(Number(v)))return `${money(v)} ل.س`;
  return String(v);
 };
 return <div className="modal" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div className="modalBox auditModal auditDetailsModal" dir="rtl">
  <button className="x" onClick={close}>×</button>
  <div className="auditModalHead"><div><span className="auditEyebrow">{uiText("سجل الأمان والتدقيق")}</span><h2>{action}</h2><p>{localDateTime(log.created_at)} • {log.entity_type||'—'}</p></div><FileText/></div>
  <div className="auditTabs" role="tablist"><button className={tab==='summary'?'active':''} onClick={()=>setTab('summary')}>{uiText("ملخص العملية")}</button><button className={tab==='items'?'active':''} onClick={()=>setTab('items')}>{uiText("الأصناف والدفعات ")}<b>{items.length}</b></button><button className={tab==='data'?'active':''} onClick={()=>setTab('data')}>{uiText("البيانات والتدقيق")}</button></div>
  {tab==='summary'&&<div className="auditSummaryPanel"><div className="auditHeroStat"><span>{uiText("نوع العملية")}</span><strong>{action}</strong></div><div className="auditHeroStat"><span>{uiText("التاريخ والوقت")}</span><strong>{localDateTime(log.created_at)}</strong></div><div className="auditHeroStat"><span>{uiText("نوع السجل")}</span><strong>{log.entity_type||'—'}</strong></div><div className="auditHeroStat"><span>{uiText("عدد الأصناف")}</span><strong>{items.length}</strong></div><div className="auditFieldGrid">{Object.entries(d).filter(([k])=>k!=='items').slice(0,8).map(([k,v])=><div className="auditField" key={k}><b>{labels[k]||k}</b><span>{format(k,v)}</span></div>)}</div></div>}
  {tab==='items'&&<div className="auditItemsPanel">{items.length?<div className="auditDetailCards">{items.map((it,i)=><div className="auditItemCard" key={i}><div className="auditItemTitle"><b>{it.product_name||'منتج غير معروف'}</b><span>#{i+1}</span></div><div className="auditItemGrid"><span><b>{uiText("رقم الدفعة")}</b>{it.batch_number||'—'}</span><span><b>{uiText("الكمية")}</b>{it.quantity??'—'}</span><span><b>{uiText("سعر الشراء")}</b>{it.purchase_price!=null?money(it.purchase_price)+' ل.س':'—'}</span><span><b>{uiText("سعر المبيع")}</b>{it.sale_price!=null?money(it.sale_price)+' ل.س':'—'}</span><span><b>{uiText("الصلاحية")}</b>{it.expiry_date||'—'}</span><span><b>{uiText("الباركود")}</b>{it.barcode||'—'}</span></div></div>)}</div>:<div className="auditEmptyState">{uiText("لا توجد أصناف أو دفعات مرتبطة بهذه العملية.")}</div>}</div>}
  {tab==='data'&&<div className="auditDataPanel"><div className="auditSectionTitle"><b>{uiText("البيانات المسجلة")}</b><span>{uiText("كل القيم كما سُجلت في سجل التدقيق")}</span></div>{Object.entries(d).filter(([k])=>k!=='items').map(([k,v])=><div className="auditField auditFieldWide" key={k}><b>{labels[k]||k}</b><span>{format(k,v)}</span></div>)}{!Object.keys(d).length&&<div className="auditEmptyState">{uiText("لا توجد تفاصيل إضافية لهذه العملية.")}</div>}</div>}
 </div></div>
}
function Security(){const [logs,setLogs]=useState([]),[err,setErr]=useState(''),[selected,setSelected]=useState(null),[health,setHealth]=useState(null),[integrity,setIntegrity]=useState(null),[healthBusy,setHealthBusy]=useState(false);const load=async()=>{setErr('');const {data,error}=await supabase.from('audit_logs').select('*').order('created_at',{ascending:false}).limit(150);if(error){setErr(error.message);throw error}
 const base=data||[];
 const ids=[...new Set(base.filter(r=>r.entity_type==='sale'&&r.entity_id).map(r=>r.entity_id))];
 let numbers={};
 if(ids.length){const result=await supabase.rpc('admin_sale_invoice_numbers_v1',{p_sale_ids:ids});if(!result.error)numbers=result.data||{};}
 setLogs(base.map(r=>({...r,sale_invoice_number:r.entity_type==='sale'?numbers[r.entity_id]||null:null})))};const checkHealth=async()=>{setHealthBusy(true);try{const [h,i]=await Promise.all([supabase.rpc('admin_system_healthcheck'),supabase.rpc('admin_financial_integrity_check')]);if(h.error)throw h.error;if(i.error)throw i.error;setHealth(h.data);setIntegrity(i.data)}catch(e){notify(e?.message||'تعذر إتمام فحص ترابط النظام')}finally{setHealthBusy(false)}};useEffect(()=>{load().catch(console.warn)},[]);const actionLabel={complete_sale:'إتمام بيع',admin_create_batch:'إضافة دفعة',admin_create_purchase:'إضافة فاتورة شراء',admin_delete_purchase:'حذف فاتورة شراء',create_public_order:'إنشاء طلب',admin_update_order_status:'تغيير حالة طلب',admin_delete_order:'حذف طلب',admin_delete_batch:'حذف دفعة',adjust_stock:'تعديل مخزون',admin_create_supplier:'إضافة مورد',admin_update_supplier:'تعديل مورد',admin_delete_supplier:'حذف مورد',inventory_count_complete:'اعتماد جرد',admin_dispose_stock:'إتلاف مخزون',customer_return:'مرتجع من الزبون',supplier_return:'مرتجع إلى المورد',admin_update_product_price:'تعديل أسعار منتج',supplier_payment:'دفعة لمورد',supplier_payment_currency_v2:'دفعة مورد بعملة مختارة',supplier_payment_advance_v3:'دفعة مورد ورصيد مقدم',supplier_advance_applied:'استخدام رصيد مقدم',purchase_with_supplier_advance:'شراء مع رصيد المورد',debtor_payment:'تحصيل دين',cashbox_entry:'حركة صندوق',cashbox_count:'جرد درج الكاشير',admin_create_debtor:'إضافة متدين'};return <><PageHead title={uiText("الأمان والتدقيق")} sub={uiText("صلاحيات الإدارة وسجل العمليات وفحص ترابط الحسابات")} refresh={load} actions={<button className="secondaryAction" onClick={checkHealth} disabled={healthBusy}><Activity/> {healthBusy?uiText("جارٍ الفحص…"):uiText("فحص ترابط النظام")}</button>}/>{health&&<div className="card securityHealthCard"><div className="cardHead"><div><h2>{uiText("حالة النظام")}</h2><p>{health.admin?uiText("جلسة الإدارة والصلاحيات سليمة"):uiText("تحقق من صلاحية الإدارة")}</p></div><span className={health.admin?'activePill':'mutedPill'}>{health.admin?uiText("سليم"):uiText("يحتاج تحقق")}</span></div><div className="detailGrid"><div><b>{uiText("الجداول الأساسية")}</b><span>{Object.values(health.tables||{}).filter(Boolean).length} / {Object.keys(health.tables||{}).length}</span></div><div><b>{uiText("الأعمدة الأساسية")}</b><span>{Object.values(health.columns||{}).filter(Boolean).length} / {Object.keys(health.columns||{}).length}</span></div><div><b>{uiText("الدوال الأساسية")}</b><span>{Object.values(health.functions||{}).filter(Boolean).length} / {Object.keys(health.functions||{}).length}</span></div></div>{integrity&&<div className="integrityChecksGrid">{[['مبيعات نقدية مرتبطة بالصندوق','missing_cash_sales'],['تحصيل ديون نقدي مرتبط بالصندوق','missing_cash_debtor_payments'],['دفعات موردين نقدية مرتبطة بالصندوق','missing_cash_supplier_payments'],['مرتجعات زبائن نقدية مرتبطة بالاسترداد','missing_customer_refunds'],['فواتير بيع بدون أصناف','sales_without_items'],['فواتير شراء بدون أصناف','purchases_without_items'],['دفعات موردين بدون توزيع على فاتورة','supplier_payments_without_allocations'],['مرتجعات بدون حركة مخزون','returns_without_stock_movement'],['تعارض أرصدة فواتير الموردين','purchase_balance_mismatches'],['تطابق دفعات الموردين مع الصندوق','supplier_payment_cash_mismatches'],['توزيع دفعات الموردين بالكامل','supplier_payment_allocation_mismatches'],['سلامة الدفعات المقدمة واستخدامها','supplier_advance_invalid_balances']].map(([label,key])=><div key={key}><span>{label}</span><b className={Number(integrity[key]||0)===0?'good':'bad'}>{Number(integrity[key]||0)===0?uiText("سليم"):integrity[key]}</b></div>)}</div>}</div>}
 <div className="card securityIntro"><h2>{uiText("حماية النظام")}</h2><p>{uiText("الوصول الإداري يعتمد على Supabase Auth ودور الإدارة. كل عملية مالية مهمة يجب أن ترتبط بالمخزون أو الصندوق أو الذمم وسجل التدقيق حسب نوعها.")}</p></div>{err&&<div className="error" style={{marginTop:12}}>{err}</div>}<div className="tableWrap"><table><thead><tr><th>{uiText("العملية")}</th><th>{uiText("نوع السجل")}</th><th>{uiText("التاريخ والوقت")}</th><th>{uiText("التفاصيل")}</th></tr></thead><tbody>{logs.map(r=><tr key={r.id}><td>{actionLabel[r.action]||r.action||'—'}{r.sale_invoice_number&&<div style={{fontWeight:700}}>{uiText("فاتورة بيع رقم ")}{r.sale_invoice_number}</div>}</td><td>{r.entity_type||'—'}</td><td>{localDateTime(r.created_at)}</td><td className="auditDetails"><button type="button" className="auditDocBtn" title={uiText("فتح تفاصيل العملية")} aria-label={uiText("فتح تفاصيل العملية")} onClick={(e)=>{e.stopPropagation();setSelected({...r,details:{...(r.details||{}),...(r.sale_invoice_number?{invoice_number:r.sale_invoice_number}:{})}})}}><FileText size={18}/><span>{uiText("التفاصيل")}</span></button></td></tr>)}</tbody></table>{!logs.length&&!err&&<div className="emptyCart">{uiText("لا توجد عمليات مسجلة بعد.")}</div>}</div>{selected&&<AuditDetailsModal log={selected} close={()=>setSelected(null)} actionLabel={actionLabel}/>}</>}

function Login({onSignIn}){
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[err,setErr]=useState('');
 const [recoveryMessage,setRecoveryMessage]=useState('');
 const [requestRecovery,recoveryBusy]=useSingleSubmission(async()=>{
   setRecoveryMessage('');
   if(!email.trim()){setRecoveryMessage(uiText('أدخل بريد الحساب أولاً.'));return;}
   try{
     const {error}=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo:window.location.origin+'/'});
     setRecoveryMessage(uiText(error?'تعذّر إرسال طلب الاسترداد. حاول مجدداً.':'إذا كان البريد مرتبطاً بحساب فستصلك رسالة الاسترداد.'));
   }catch{setRecoveryMessage(uiText('تعذّر الاتصال بخدمة الاسترداد.'));}
 });
 const [passwordVisible,setPasswordVisible]=useState(false);
 const [animationRun,setAnimationRun]=useState(0);
 const [submitLogin,busy]=useSingleSubmission(async()=>{
  setErr('');
  const {error}=await onSignIn({email,password});
  if(error)setErr(error.message);
 });
 return <main className="publicLogin publicEmeraldLogin publicCapsuleGateway" dir={getSystemDirection()}>
  <a href="#home" className="publicBack">{uiText("العودة للموقع ")}<ChevronLeft size={17} aria-hidden="true"/></a>
  <div className="publicLoginStage">
   <div className="gatewayLayout">
    <div className="publicLoginIdentity">
     <img src="/logo.png" alt={CFG.name} width="80" height="80"/>
     <strong>{CFG.name}</strong>
    </div>
   <div className="gatewayFormStage">
   <div className="gatewayFrame" aria-hidden="true"/>
   <form className="publicLoginCard" onSubmit={e=>{e.preventDefault();submitLogin()}} aria-labelledby="admin-login-title">
    <div className="publicLoginFields">
     <h1 id="admin-login-title">{uiText("دخول الإدارة")}</h1>
     <label htmlFor="admin-login-email">{uiText("البريد الإلكتروني")}<span className="publicLoginField"><Mail size={18} aria-hidden="true"/><input id="admin-login-email" type="email" dir="ltr" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} required/></span></label>
     <label htmlFor="admin-login-password">{uiText("كلمة المرور")}<span className="publicLoginField"><ShieldCheck size={18} aria-hidden="true"/><input id="admin-login-password" type={passwordVisible?'text':'password'} dir="ltr" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required/><button type="button" className="gatewayPasswordToggle" aria-controls="admin-login-password" aria-pressed={passwordVisible} onClick={()=>setPasswordVisible(value=>!value)}>{passwordVisible?uiText("إخفاء"):uiText("إظهار")}</button></span></label>
     <button type="button" onClick={requestRecovery} disabled={busy||recoveryBusy}>{uiText("نسيت كلمة المرور")}</button><a href="/?workspace=recover">{uiText("استرداد بالبريد الاحتياطي")}</a><a href="/?workspace=staff">{uiText("دخول الموظفين والدعم")}</a>
     {recoveryMessage&&<p role="status">{recoveryMessage}</p>}
     {err&&<div className="error" role="alert">{err}</div>}
     <button className="publicPrimary" type="submit" disabled={busy}><span>{busy?uiText("جارٍ الدخول…"):uiText("الدخول إلى لوحة الإدارة")}</span><ChevronLeft size={18} aria-hidden="true"/></button>
    </div>
   </form>
   <div key={animationRun} className="gatewayAnimation" aria-hidden="true">
   <div className="publicLoginParticles">
    {Array.from({length:24},(_,i)=>{
     const side=Math.floor(i/6), step=(i%6)/5;
     const x=side===0?step*100:side===1?100:side===2?(1-step)*100:0;
     const y=side===0?0:side===1?step*100:side===2?100:(1-step)*100;
     return <i key={i} style={{'--particle-x':`${x}%`,'--particle-y':`${y}%`,'--particle-delay':`${550+(i%6)*48}ms`}}/>;
    })}
   </div>
   <div className="publicLoginCapsule" aria-hidden="true">
    <span className="publicCapsuleHalf publicCapsuleRight"><span>{CFG.name}</span></span>
    <span className="publicCapsuleHalf publicCapsuleLeft"><img src="/logo.png" alt=""/></span>
   </div>
   </div>
   </div>
   </div>
   <button type="button" className="gatewayReplay" onClick={()=>setAnimationRun(value=>value+1)}><RefreshCw size={15} aria-hidden="true"/>{uiText(" إعادة حركة الدخول")}</button>
  </div>
 </main>;
}
function AdminWelcome({owner,onContinue,startup=false}){
 const duration=4200;
 useEffect(()=>{
  if(!onContinue)return;
  const timer=window.setTimeout(onContinue,window.matchMedia('(prefers-reduced-motion: reduce)').matches?1000:duration);
  return()=>window.clearTimeout(timer);
 },[onContinue]);
 const moveLight=event=>{
  if(event.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const screen=event.currentTarget;
  const bounds=screen.getBoundingClientRect();
  screen.style.setProperty('--welcome-light-x',`${event.clientX-bounds.left}px`);
  screen.style.setProperty('--welcome-light-y',`${event.clientY-bounds.top}px`);
 };
 return <main className={startup?"publicLogin pharmacyWelcome startupWelcome":"publicLogin pharmacyWelcome"} dir="rtl" onPointerMove={moveLight} style={{'--welcome-duration':`${duration}ms`}}>
  <div className="pharmacyWelcomeScenery" aria-hidden="true"><i/><i/><i/></div>
  <div className="pharmacyWelcomeContent">
   <div className="pharmacyWelcomeEmblem" aria-hidden="true">
    <span className="pharmacyWelcomeHalo"/>
    <span className="pharmacyWelcomeSeal"/>
    <div className="welcomeOpeningCapsule"><i/><i/></div>
    <div className="welcomePellets">
     {Array.from({length:12},(_,i)=><i key={i} style={{'--angle':`${i*30}deg`,'--delay':`${640+i*32}ms`}}/>)}
    </div>
    <img src="/logo.png" alt="" width="108" height="108"/>
   </div>
   <div className="pharmacyWelcomeMessage" role="status">
    <h1>{startup?uiText("أهلاً بك في صيدلية عبدالهادي"):owner?<><span>{uiText("أهلاً بك، مديرنا")}</span><strong>{uiText("دكتور نصر")}</strong></>:uiText("أهلاً بك في إدارة الصيدلية")}</h1>
    {startup&&<p className="startupStatus">{uiText("جاري تشغيل النظام…")}</p>}
   </div>
  </div>
 </main>;
}

const ownerEmail='drnaser@pharmahadi.com';
const isAdminSession=session=>session?.user?.email===ownerEmail||session?.user?.app_metadata?.role==='admin'||['system_owner','system_admin'].includes(session?.user?.app_metadata?.system_role);

function Root(){
 useSystemLanguage();
 const recovery=React.useSyncExternalStore(managerRecovery.subscribe,managerRecovery.getState,managerRecovery.getState);
 useEffect(()=>{
   if(recovery!=='pending')return;
   const timer=setTimeout(()=>managerRecovery.timeout(),12000);
   return ()=>clearTimeout(timer);
 },[recovery]);
 const finishRecovery=()=>{
   managerRecovery.reset();window.history.replaceState(null,'',window.location.pathname+'#admin');
 };
 const [session,setSession]=useState(null);
 const [checked,setChecked]=useState(false);
 const [opening,setOpening]=useState(true);
 useEffect(()=>{const timer=setTimeout(()=>setOpening(false),850);return()=>clearTimeout(timer);},[]);
 const [welcome,setWelcome]=useState(false);
 const signingIn=useRef(false);
 const continueToAdmin=React.useCallback(()=>setWelcome(false),[]);

 useEffect(()=>{
  let alive=true;
  if(!supabase){setChecked(true);return;}
  (async()=>{
   const {data}=await supabase.auth.getSession();
   let current=data?.session||null;
   if(current?.user?.email===ownerEmail&&current.user.app_metadata?.role!=='admin'){
    try{const result=await supabase.auth.refreshSession();current=result.data?.session||current}catch{}
   }
   if(alive){setSession(current);setChecked(true);}
  })();
  const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,current)=>{
   if(!signingIn.current)setSession(current);
   if(!current)setWelcome(false);
  });
  return()=>{alive=false;subscription.unsubscribe()};
 },[]);

 const signIn=async credentials=>{
  signingIn.current=true;
  try{
   const result=await supabase.auth.signInWithPassword(credentials);
   if(!result.error){
    setWelcome(isAdminSession(result.data?.session));
    setSession(result.data?.session||null);
   }
   return result;
  }finally{signingIn.current=false;}
 };
 if(recovery==='ready')return <RecoveryPasswordForm auth={supabase.auth} enabled recoveryState={recovery} onDone={finishRecovery} onRestart={finishRecovery}/>;
 if(recovery==='pending')return <Splash/>;
 if(recovery==='failed'||recovery==='invalid')return <main className="login"><p role="alert">{uiText("تعذّر التحقق من رابط الاسترداد.")}</p><button onClick={finishRecovery}>{uiText("العودة إلى الدخول")}</button></main>;
 if(!checked||(opening&&isAdminSession(session)))return <AdminWelcome startup/>;
 if(isAdminSession(session)){
  if(welcome)return <AdminWelcome owner={session.user.email===ownerEmail} onContinue={continueToAdmin}/>;
  return <Admin onLogout={()=>supabase.auth.signOut()}/>;
 }
 return <CustomerOrLogin onSignIn={signIn}/>;
}
function CustomerOrLogin({onSignIn}){
 const [login,setLogin]=useState(()=>location.hash==='#admin');
 useEffect(()=>{
  const sync=()=>{setLogin(location.hash==='#admin');if(location.hash==='#admin'||location.hash==='#home')window.scrollTo(0,0)};
  window.addEventListener('hashchange',sync);
  return()=>window.removeEventListener('hashchange',sync);
 },[]);
 return login?<Login onSignIn={onSignIn}/>:<Customer/>;
}
createRoot(document.getElementById('root')).render(<><AppErrorBoundary>{workspace==='staff'?<Staff Shell={Admin}/>:['recover','mail'].includes(workspace)?<Recovery/>:<Root/>}</AppErrorBoundary><SmartToastHost/></>);


:uiText("ل.س")}{Number(x.line_discount_percent)>0&&<small className="muted">{`خصم ${money(x.line_discount_amount)} ${detail.currency==='USD'?'</small>}</td><td>{money(x.sale_price)} {x.sale_currency==='USD'?'$':uiText("ل.س")}</td><td><div className="purchaseDetailCurrencyEdit"><select aria-label={`عملة بيع ${x.product_name}`} disabled={detailCurrencySaving!==null} value={detailCurrencyDrafts[x.id]||x.sale_currency||'SYP'} onChange={e=>setDetailCurrencyDrafts(v=>({...v,[x.id]:e.target.value}))}><option value="SYP">{uiText("ليرة سورية")}</option><option value="USD">{uiText("دولار USD")}</option></select><button type="button" className="secondaryAction" disabled={detailCurrencySaving!==null||(detailCurrencyDrafts[x.id]||x.sale_currency||'SYP')===(x.sale_currency||'SYP')} onClick={()=>saveDetailSaleCurrency(x)}>{detailCurrencySaving===x.id?uiText("جارٍ الحفظ…"):uiText("حفظ العملة")}</button></div></td><td>{x.expiry_date||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("وصول استلام الدفعات")}</h3><div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ")}</th><th>{uiText("رقم وصل الاستلام")}</th></tr></thead><tbody>{(detail.payments||[]).map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{getReceipt(p.notes)||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("دفعات الفاتورة")}</h3>{(detail.payments||[]).length?<div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ والساعة")}</th><th>{uiText("المحسوم من الفاتورة")}</th><th>{uiText("إجمالي الدفعة الأصلية")}</th><th>{uiText("سعر الصرف")}</th><th>{uiText("طريقة الدفع")}</th><th>{uiText("ملاحظات")}</th></tr></thead><tbody>{detail.payments.map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{p.from_advance&&<small className="supplierCreditBadge">{uiText("مستخدم من دفعة مقدمة")}</small>}{Number(p.advance_created)>0&&<small className="supplierCreditBadge">{uiText("رصيد زائد ")}{supplierMoney(p.advance_created)}</small>}{supplierMoney(p.amount)} {detail.currency==='USD'?'$':uiText("ل.س")}</td><td>{supplierMoney(p.tender_amount??p.amount)} {(p.tender_currency||p.currency||detail.currency)==='USD'?'$':uiText("ل.س")}<small>{uiText("قد تكون موزعة على عدة فواتير")}</small></td><td>{supplierMoney(p.tender_fx_rate??p.fx_rate)}</td><td>{p.payment_method==='cash'?uiText("نقداً — خرج من الصندوق"):uiText("طريقة أخرى")}</td><td>{p.notes||'—'}</td></tr>)}</tbody></table></div>:<div className="emptyCart">{uiText("لم تسجل دفعة لهذه الفاتورة.")}</div>}<div className="purchaseAuditNote">{uiText("الدفع النقدي المسجل هنا مرتبط بحركة خروج من الصندوق وسجل التدقيق عبر نظام المحاسبة.")}</div></Modal>}
 </>}

function Customers(){
 const [rows,setRows]=useState([]),[selected,setSelected]=useState(null),[busy,setBusy]=useState(false),[q,setQ]=useState('');
 const load=async()=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_customer_profiles');if(error)throw error;setRows(data||[])}catch(e){notify(e.message||'تعذر تحميل العملاء')}finally{setBusy(false)}};
 useEffect(()=>{load()},[]);
 const open=async r=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_customer_history',{p_customer_id:r.id});if(error)throw error;setSelected(data)}catch(e){notify(e.message||'تعذر تحميل سجل العميل')}finally{setBusy(false)}};
 const filtered=rows.filter(r=>(`${r.name||''} ${r.phone||''} ${r.address||''}`).toLowerCase().includes(q.toLowerCase()));
 return <><PageHead title={uiText("العملاء")} sub={uiText("ملفات العملاء، الطلبات السابقة وإجمالي الإنفاق")} refresh={load}/><div className="toolbar"><div className="search"><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder={uiText("ابحث بالاسم أو الهاتف…")}/></div></div><div className="tableWrap"><table><thead><tr><th>{uiText("الاسم")}</th><th>{uiText("الهاتف")}</th><th>{uiText("الطلبات")}</th><th>{uiText("إجمالي المشتريات")}</th><th>{uiText("آخر طلب")}</th><th>{uiText("الملف")}</th></tr></thead><tbody>{filtered.map(r=><tr key={r.id}><td><b>{r.name||'—'}</b><small>{r.address||''}</small></td><td>{r.phone||'—'}</td><td>{r.orders_count||0}</td><td>{money(r.total_spent)}{uiText(" ل.س")}</td><td>{r.last_order_at?localDateTime(r.last_order_at):'—'}</td><td><button className="iconBtn" onClick={()=>open(r)}><FileText/></button></td></tr>)}</tbody></table>{!filtered.length&&<div className="emptyCart">{uiText("لا يوجد عملاء مطابقون.")}</div>}</div>{selected&&<Modal onClose={()=>setSelected(null)} title={`ملف العميل: ${selected.customer?.name||'—'}`}><div className="detailGrid"><div><b>{uiText("الهاتف")}</b><span>{selected.customer?.phone||'—'}</span></div><div><b>{uiText("العنوان")}</b><span>{selected.customer?.address||'—'}</span></div></div><h3>{uiText("الطلبات السابقة")}</h3>{(selected.orders||[]).length?<div className="tableWrap"><table><thead><tr><th>{uiText("الطلب")}</th><th>{uiText("التاريخ")}</th><th>{uiText("الحالة")}</th><th>{uiText("الإجمالي")}</th></tr></thead><tbody>{selected.orders.map(o=><tr key={o.id}><td>{o.public_code||String(o.id).slice(0,8)}</td><td>{localDateTime(o.created_at)}</td><td>{o.status}</td><td>{money(o.total)}{uiText(" ل.س")}</td></tr>)}</tbody></table></div>:<div className="emptyCart">{uiText("لا توجد طلبات سابقة.")}</div>}</Modal>}</>}

async function readPages(query){
 const pageSize=500;
 const rows=[];
 for(let offset=0;;offset+=pageSize){
  const {data,error}=await query(offset,offset+pageSize-1);
  if(error)throw error;
  const page=Array.isArray(data)?data:[];
  rows.push(...page);
  if(page.length<pageSize)return rows;
 }
}

function SmartInventory(){
 const [reorder,setReorder]=useState([]),[batches,setBatches]=useState([]),[loading,setLoading]=useState(false),[disposal,setDisposal]=useState(null),[countOpen,setCountOpen]=useState(false),[countId,setCountId]=useState(null),[items,setItems]=useState([]),[qtyDrafts,setQtyDrafts]=useState({}),[productQ,setProductQ]=useState(''),[productResults,setProductResults]=useState([]),[scanOpen,setScanOpen]=useState(false),[selectedProduct,setSelectedProduct]=useState(null),[lastCountResult,setLastCountResult]=useState(null);
 const [loadErrors,setLoadErrors]=useState([]),[searchState,setSearchState]=useState('idle');
 const searchInput=useRef(null);
 const [countProduct,setCountProduct]=useState(null);
 const countSession=useRef(null);
 const load=async()=>{
  setLoading(true);
  setLoadErrors([]);
  const today=new Date();
  const expiryLimit=new Date(today);
  expiryLimit.setDate(today.getDate()+30);
  const sections=[
   ['اقتراحات إعادة الطلب',()=>readPages((from,to)=>supabase.rpc('admin_reorder_recommendations')
    .gt('reorder_level',0).order('current_stock').order('product_name').order('product_id').range(from,to)),setReorder],
   ['الدفعات المنتهية والقريبة من الانتهاء',()=>readPages((from,to)=>supabase.rpc('admin_get_inventory')
    .gt('quantity',0).lte('expiry_date',localDateKey(expiryLimit)).order('expiry_date').order('batch_id').range(from,to)),setBatches],
   ['نتيجة آخر جرد',async()=>{
    const {data,error}=await supabase.rpc('admin_latest_inventory_count_result');
    if(error)throw error;
    return data;
   },setLastCountResult]
  ];
  const results=await Promise.allSettled(sections.map(async([,fetchSection,update])=>update(await fetchSection())));
  setLoadErrors(results.flatMap((result,i)=>result.status==='rejected'
   ? [sections[i][0]+' — '+(result.reason?.message||'تعذر التحميل')] : []));
  setLoading(false);
 };
 useEffect(()=>{load()},[]);

 const selectProduct=product=>{
  setSelectedProduct(product);
  setProductQ(product.barcode||product.name||'');
  setProductResults([]);
  setSearchState('idle');
 };
 const changeProductQuery=value=>{
  setSelectedProduct(null);
  setProductQ(value);
  setProductResults([]);
  setSearchState(value.trim()?'loading':'idle');
 };
 useEffect(()=>{
  const q=productQ.trim();
  if(!q||selectedProduct)return;
  let current=true;
  const timer=setTimeout(async()=>{
   try{
    const {data,error}=await supabase.rpc('admin_search_inventory_products',{p_query:q});
    if(error)throw error;
    if(!current)return;
    const rows=Array.isArray(data)?data:[];
    setProductResults(rows);
    setSearchState(rows.length?'ready':'empty');
    const barcodeCandidate=q.length>=4&&/^[0-9A-Za-z_-]+$/.test(q);
    if(barcodeCandidate&&rows.length){
     const exact=rows.find(row=>row.barcode===q);
     if(exact){selectProduct(exact);return;}
     const {data:id}=await supabase.rpc('admin_resolve_product_barcode',{p_barcode:q});
     if(current&&id){
      const match=rows.find(row=>row.id===id);
      if(match)selectProduct(match);
     }
    }
   }catch(error){
    if(current)setSearchState('error');
   }
  },150);
  return()=>{current=false;clearTimeout(timer)};
 },[productQ,selectedProduct]);
 const handleProductSearchKeyDown=e=>{
  if(e.key==='Enter'){
   e.preventDefault();
   if(productResults.length)selectProduct(productResults[0]);
  }
 };
 const startScan=async()=>{if(!('BarcodeDetector' in window))return notify('المتصفح لا يدعم تصوير الباركود. أدخل الباركود في البحث أو استخدم قارئ باركود USB.');setScanOpen(true);try{const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});const video=document.getElementById('smartBarcodeVideo');video.srcObject=stream;await video.play();const detector=new BarcodeDetector({formats:['ean_13','ean_8','code_128','upc_a','upc_e']});const id=setInterval(async()=>{if(!document.getElementById('smartBarcodeVideo')){stream.getTracks().forEach(t=>t.stop());clearInterval(id);return}try{const codes=await detector.detect(video);if(codes[0]?.rawValue){clearInterval(id);stream.getTracks().forEach(t=>t.stop());setScanOpen(false);changeProductQuery(codes[0].rawValue)}}catch{}},450)}catch{setScanOpen(false);notify('تعذر تشغيل الكاميرا. تحقق من صلاحيتها.')}};
 const startingCountLock=useRef(false);
 const startCount=async product=>{
  if(startingCountLock.current)return;
  startingCountLock.current=true;
  try{
   await openCount(product);
  }finally{
   startingCountLock.current=false;
  }
 };
 const openCount=async product=>{
  const productId=product?.id??null;
  if(!countSession.current||countSession.current.productId!==productId){
   const rpc=product?'admin_start_product_inventory_count':'admin_start_inventory_count';
   const args=product
    ? {p_product_id:product.id,p_notes:`جرد منفرد: ${product.name}`}
    : {p_notes:'جرد شامل'};
   const {data,error}=await supabase.rpc(rpc,args);
   if(error)throw error;
   if(!data)throw new Error('تعذر إنشاء جلسة الجرد');
   countSession.current={id:data,productId};
  }
  const id=countSession.current.id;
  const rows=await readPages((from,to)=>supabase.rpc('admin_inventory_count_items',{p_count_id:id})
   .order('product_name').order('id').range(from,to));
  if(!rows.length)throw new Error('لا توجد مواد ضمن جلسة الجرد');
  setCountId(id);
  setCountProduct(product);
  setItems(rows);
  setQtyDrafts(Object.fromEntries(rows.map(row=>[row.id,row.actual_quantity==null?'':String(row.actual_quantity)])));
  setCountOpen(true);
 };
 const [startProductCount,startingProductCount]=useSingleSubmission(async()=>{
  if(selectedProduct)await startCount(selectedProduct);
 });
 const [startFullCount,startingFullCount]=useSingleSubmission(async()=>{
  await startCount(null);
 });
 const startingCount=startingProductCount||startingFullCount;
 const setActualDraft=(it,v)=>{if(!/^\d*(?:\.\d*)?$/.test(v))return;setQtyDrafts(d=>({...d,[it.id]:v}));setItems(x=>x.map(i=>i.id===it.id?{...i,actual_quantity:v===''?null:Number(v),difference:v===''?null:Number(v)-Number(i.expected_quantity||0)}:i))};
 const saveActual=async(it)=>{const raw=qtyDrafts[it.id]??'';if(raw==='')return false;const n=Number(raw);if(!Number.isFinite(n)||n<0)return false;const {error}=await supabase.rpc('admin_set_inventory_count_actual',{p_item_id:it.id,p_actual:n});if(error){notify(error.message);return false}return true};
 const [complete,completingCount]=useSingleSubmission(async()=>{if(items.some(x=>{const value=qtyDrafts[x.id]??'';return value===''||!Number.isFinite(Number(value))||Number(value)<0}))return notify('أدخل الكمية الفعلية لكل منتج. الصفر مسموح.');try{for(let i=0;i<items.length;i+=8){const saved=await Promise.all(items.slice(i,i+8).map(saveActual));if(saved.includes(false))throw new Error('تعذر حفظ إحدى كميات الجرد');}const {data,error}=await supabase.rpc('admin_complete_inventory_count',{p_count_id:countId});if(error)throw error;countSession.current=null;setCountOpen(false);const readResult=async(name)=>{try{return await supabase.rpc(name,{p_count_id:countId})}catch(error){return {error}}};const [result,salesSnap]=await Promise.all([readResult('admin_inventory_count_result'),readResult('admin_inventory_count_sales_summary')]);const salesRows=Array.isArray(salesSnap.data)?salesSnap.data:[];const salesMap=new Map(salesRows.map(x=>[x.product_id,x]));if(result.error){console.warn('تعذر جلب نتيجة الجرد المحفوظة:',result.error.message);const fallbackRows=items.reduce((acc,it)=>{const key=it.product_id||it.batch_id||it.id;const before=Number(it.expected_quantity||0);const after=Number(it.actual_quantity||0);const existing=acc.find(x=>x.product_id===key);if(existing){existing.before_quantity+=before;existing.after_quantity+=after;existing.expected_after_sales=Math.max(0,existing.before_quantity-Number(existing.sold_quantity||0));existing.difference=existing.after_quantity-existing.expected_after_sales;existing.result=existing.difference===0?'matched':existing.difference<0?'shortage':'surplus';existing.batch_count+=1}else{const snap=salesMap.get(key)||{};const sold=Number(snap.sold_quantity||0);const expected=Math.max(0,before-sold);const difference=after-expected;acc.push({product_id:key,product_name:it.product_name,barcode:it.barcode||'',before_quantity:before,sold_quantity:sold,sales_value:Number(snap.sales_value||0),invoice_count:Number(snap.invoice_count||0),expected_after_sales:expected,after_quantity:after,difference,result:difference===0?'matched':difference<0?'shortage':'surplus',batch_count:1})}return acc},[]);setLastCountResult({count_id:countId,mode:countProduct?'single_product':'full',completed_at:new Date().toISOString(),summary:{total:fallbackRows.length,matched:fallbackRows.filter(x=>x.result==='matched').length,shortage:fallbackRows.filter(x=>x.result==='shortage').length,surplus:fallbackRows.filter(x=>x.result==='surplus').length,net_difference:fallbackRows.reduce((a,x)=>a+x.difference,0),sales_value:fallbackRows.reduce((a,x)=>a+Number(x.sales_value||0),0)},rows:fallbackRows})}else{const payload=result.data||null;if(payload?.rows){payload.rows=payload.rows.map(x=>({...x,sales_value:Number(salesMap.get(x.product_id)?.sales_value||0),invoice_count:Number(salesMap.get(x.product_id)?.invoice_count||0)}));payload.summary={...(payload.summary||{}),sales_value:payload.rows.reduce((a,x)=>a+Number(x.sales_value||0),0)}}setLastCountResult(payload)}setCountOpen(false);setSelectedProduct(null);setProductQ('');setItems([]);setQtyDrafts({});await load();notify('تم اعتماد الجرد');window.scrollTo({top:0,behavior:'smooth'});}catch(e){notify(e.message||'تعذر اعتماد الجرد')}});
 const [disposeStock,disposingStock]=useSingleSubmission(async()=>{if(!disposal)return;const {error}=await supabase.rpc('admin_dispose_stock',{p_batch_id:disposal.id,p_quantity:Number(disposal.quantity),p_reason:disposal.reason||'تالف/منتهي الصلاحية'});if(error)return notify(error.message);setDisposal(null);await load()});
 const today=localDateKey(new Date());
 const exp=batches.filter(x=>x.expiry_date>=today);
 const expired=batches.filter(x=>x.expiry_date<today);
 const resultRows=lastCountResult?.rows||[], resultSummary=lastCountResult?.summary||{};
 const resultLabel=(r)=>r==='matched'?'مطابق':r==='shortage'?'نقص':'زيادة';
 const resultClass=(r)=>r==='matched'?'good':r==='shortage'?'bad':'warn';
 return <><PageHead title={uiText("المخزون الذكي")} sub={uiText("إعادة الطلب + جرد كامل أو جرد منتج واحد بالاسم أو الباركود")} refresh={load} actions={<><button className="secondaryAction" onClick={()=>searchInput.current?.focus()}>{uiText("جرد منتج محدد")}</button><button className="primary" onClick={startFullCount} disabled={startingCount||completingCount}><Sparkles/> {startingFullCount?uiText("جارٍ بدء الجرد…"):uiText("جرد شامل")}</button></>}/><div className="card singleCountBox"><div className="cardHead"><div><h2>{uiText("🔎 جرد منتج محدد")}</h2><p>{uiText("ابحث باسم الدواء أو المادة الفعالة أو امسح الباركود ثم اعمل جرد لهذا المنتج فقط.")}</p></div><ScanLine/></div><div className="search"><Search/><input ref={searchInput} value={productQ} onChange={e=>changeProductQuery(e.target.value)} disabled={startingCount||completingCount} onKeyDown={handleProductSearchKeyDown} placeholder={uiText("اسم الدواء أو المادة الفعالة أو الباركود…")} autoComplete="off"/><button className="scanBtn" onClick={startScan}><ScanLine/>{uiText(" باركود")}</button></div>{searchState==='loading'&&<p role="status">{uiText("جارٍ البحث…")}</p>}{searchState==='empty'&&<p>{uiText("ما في منتج مطابق للبحث.")}</p>}{searchState==='error'&&<p role="alert">{uiText("تعذر البحث. أعد إدخال الاسم أو الباركود.")}</p>}{productResults.length&&!selectedProduct?<div className="smartSearchResults">{productResults.map(p=><button key={p.id} disabled={startingCount||completingCount} onClick={()=>selectProduct(p)}><b>{p.name}</b><span>{p.active_ingredient||'—'} • {p.barcode||'بدون باركود'}{uiText(" • الرصيد ")}{money(p.stock)}</span></button>)}</div>:null}{selectedProduct&&<div className="selectedProduct"><div><b>{selectedProduct.name}</b><span>{selectedProduct.barcode||'—'}{uiText(" • الرصيد الحالي ")}{money(selectedProduct.stock)}{uiText(" • إجمالي الداخل ")}{money(selectedProduct.total_received||0)}{uiText(" • إجمالي المبيع ")}{money(selectedProduct.total_sold||0)}</span></div><button className="primary" onClick={startProductCount} disabled={startingCount||completingCount}>{startingProductCount?uiText("جارٍ بدء الجرد…"):uiText("بدء جرد هذا المنتج")}</button><button className="secondaryAction" disabled={startingCount||completingCount} onClick={()=>changeProductQuery('')}>{uiText("إلغاء")}</button></div>}</div>{loadErrors.length>0&&<div className="error" role="alert">{loadErrors.join(" | ")}</div>}{lastCountResult&&<div className="card smartCountResultCard"><div className="cardHead"><div><h2>{uiText("📋 نتيجة آخر جرد")}</h2><p>{lastCountResult.mode==='single_product'?uiText("جرد منتج محدد"):uiText("جرد شامل")}{uiText(" • المباع = إجمالي ما بيع من جميع دفعات المنتج خلال فترة الجرد • بدأ ")}{localDateTime(lastCountResult.started_at)}{uiText(" • اعتمد ")}{localDateTime(lastCountResult.completed_at)}</p></div><span className="activePill">{uiText("تم الاعتماد")}</span></div><div className="smartCountSummary"><div><span>{uiText("المواد المجردة")}</span><b>{resultSummary.total||0}</b></div><div><span>{uiText("مطابق")}</span><b className="good">{resultSummary.matched||0}</b></div><div><span>{uiText("نقص")}</span><b className="bad">{resultSummary.shortage||0}</b></div><div><span>{uiText("زيادة")}</span><b className="warn">{resultSummary.surplus||0}</b></div><div><span>{uiText("صافي الفرق")}</span><b className={Number(resultSummary.net_difference||0)===0?'good':Number(resultSummary.net_difference||0)<0?'bad':'warn'}>{money(resultSummary.net_difference||0)}</b></div><div><span>{uiText("إجمالي قيمة المبيعات")}</span><b>{money(resultSummary.sales_value||0)}{uiText(" ل.س")}</b></div></div><div className="tableWrap smartCountResultTable"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("قبل الجرد")}</th><th>{uiText("إجمالي المباع أثناء الجرد")}</th><th>{uiText("قيمة المبيعات")}</th><th>{uiText("المتوقع بعد البيع")}</th><th>{uiText("الفعلي بعد الجرد")}</th><th>{uiText("الفرق")}</th><th>{uiText("النتيجة")}</th></tr></thead><tbody>{resultRows.map(r=><tr key={r.product_id}><td><b>{r.product_name}</b><small>{r.barcode||'بدون باركود'}{Number(r.batch_count)>1?` • ${r.batch_count} دفعات`:''}</small></td><td>{money(r.before_quantity)}</td><td><b className="soldCount">{money(r.sold_quantity||0)}</b></td><td><b>{money(r.sales_value||0)}{uiText(" ل.س")}</b><small>{Number(r.invoice_count||0)}{uiText(" فاتورة")}</small></td><td>{money(r.expected_after_sales||0)}</td><td>{money(r.after_quantity)}</td><td className={Number(r.difference)===0?'':Number(r.difference)<0?'bad':'warn'}>{Number(r.difference)>0?'+':''}{money(r.difference)}</td><td><span className={`resultPill ${resultClass(r.result)}`}>{resultLabel(r.result)}</span></td></tr>)}</tbody></table>{!resultRows.length&&<div className="emptyCart">{uiText("لا توجد مواد ضمن نتيجة هذا الجرد.")}</div>}</div></div>}<div className="kpis"><Card title={uiText("بحاجة لإعادة طلب")} value={reorder.length} icon={AlertTriangle} alert/><Card title={uiText("تنتهي خلال 30 يوم")} value={exp.length} icon={CalendarClock} alert/><Card title={uiText("دفعات منتهية")} value={expired.length} icon={AlertCircle} alert/><Card title={uiText("اقتراحات شراء")} value={`${money(reorder.reduce((a,x)=>a+Number(x.estimated_cost||0),0))} ل.س`} icon={Truck}/></div><div className="dashboardGrid"><div className="card"><div className="cardHead"><h2>{uiText("🛒 اقتراحات إعادة الطلب")}</h2></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("المتوفر")}</th><th>{uiText("الحد")}</th><th>{uiText("اقترح")}</th><th>{uiText("التكلفة")}</th><th>{uiText("المورد")}</th></tr></thead><tbody>{reorder.map(x=><tr key={x.product_id}><td><b>{x.product_name}</b><small>{x.barcode||''}</small></td><td>{money(x.current_stock)}</td><td>{money(x.reorder_level)}</td><td>{money(x.suggested_quantity)}</td><td>{money(x.estimated_cost)}{uiText(" ل.س")}</td><td>{x.suggested_supplier||'—'}</td></tr>)}</tbody></table></div></div><div className="card"><div className="cardHead"><h2>{uiText("♻️ منتهٍ / تالف")}</h2></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الصلاحية")}</th><th>{uiText("الكمية")}</th><th></th></tr></thead><tbody>{expired.slice(0,30).map(x=><tr key={x.batch_id}><td>{x.name||'—'}</td><td>{x.expiry_date}</td><td>{money(x.quantity)}</td><td><button className="dangerBtn" onClick={()=>setDisposal({id:x.batch_id,quantity:1,reason:'منتهي الصلاحية'})}>{uiText("إتلاف")}</button></td></tr>)}</tbody></table></div></div></div>{scanOpen&&<div className="modal"><div className="modalBox"><button className="x" onClick={()=>setScanOpen(false)}>×</button><h2>{uiText("تصوير باركود الجرد")}</h2><video id="smartBarcodeVideo" className="barcodeVideo" playsInline/><p className="muted">{uiText("وجّه الكاميرا نحو باركود المنتج.")}</p></div></div>}{countOpen&&<Modal onClose={()=>{if(!completingCount)setCountOpen(false)}} title={countProduct?`جرد: ${countProduct.name}`:uiText("جرد المخزون")}><p className="muted">{uiText("أدخل الكمية الفعلية لكل منتج. النظام يجمع رصيد دفعات المنتج تلقائياً.")}</p><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الرصيد بالنظام")}</th><th>{uiText("الموجود الفعلي على الرف")}</th><th>{uiText("الفرق")}</th><th>{uiText("إجمالي المبيع")}</th><th>{uiText("قيمة المبيعات")}</th></tr></thead><tbody>{items.map(it=><tr key={it.id}><td><b>{it.product_name}</b><small>{it.barcode||''}</small></td><td>{money(it.expected_quantity)}</td><td><input className="qtyInput smartCountQty" inputMode="decimal" type="text" min="0" value={qtyDrafts[it.id]??''} onChange={e=>setActualDraft(it,e.target.value)} disabled={completingCount} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();e.currentTarget.blur()}}} placeholder="0" aria-label={`الكمية الفعلية لـ ${it.product_name}`}/></td><td>{it.actual_quantity==null?'—':money(it.difference)}</td><td>{countProduct?money(countProduct.total_sold||0):'—'}</td><td>{countProduct?money(countProduct.total_sold_value||0)+' ل.س':'—'}</td></tr>)}</tbody></table></div><button className="primary full" onClick={complete} disabled={completingCount}>{completingCount?uiText("جارٍ اعتماد الجرد…"):uiText("اعتماد الجرد")}</button></Modal>}{disposal&&<Modal onClose={()=>setDisposal(null)} title={uiText("تسجيل إتلاف")}><label>{uiText("الكمية")}<input type="number" min="0.01" value={disposal.quantity} onChange={e=>setDisposal({...disposal,quantity:e.target.value})}/></label><label>{uiText("السبب")}<textarea value={disposal.reason} onChange={e=>setDisposal({...disposal,reason:e.target.value})}/></label><button className="primary full" onClick={disposeStock} disabled={disposingStock||loading}>{uiText("حفظ الإتلاف")}</button></Modal>}</>}

function Returns(){
 const [rows,setRows]=useState([]),[saleItemId,setSaleItemId]=useState(''),[qty,setQty]=useState(1),[reason,setReason]=useState('مرتجع من الزبون'),[showCustomer,setShowCustomer]=useState(false),[showSupplier,setShowSupplier]=useState(false),[saleItems,setSaleItems]=useState([]),[returnOptions,setReturnOptions]=useState([]),[supplierPurchase,setSupplierPurchase]=useState(''),[supplierMode,setSupplierMode]=useState('count_1'),[supplierSelected,setSupplierSelected]=useState([]),[supplierReason,setSupplierReason]=useState('مرتجع إلى المورد');
 const load=async()=>{const [r,s,o]=await Promise.all([supabase.rpc('admin_return_list'),supabase.rpc('admin_list_sale_items'),supabase.rpc('admin_supplier_return_options')]);if(r.error)throw r.error;if(s.error)throw s.error;if(o.error)throw o.error;setRows(r.data||[]);setSaleItems(s.data||[]);setReturnOptions(o.data||[])};useEffect(()=>{load().catch(e=>notify(e.message))},[]);
 const [customerReturn,savingCustomerReturn]=useSingleSubmission(async()=>{const n=Number(qty);if(!saleItemId)return notify('اختر صنف البيع');if(!Number.isFinite(n)||n<=0)return notify('أدخل كمية موجبة');try{const {error}=await supabase.rpc('admin_customer_return',{p_sale_item_id:saleItemId,p_quantity:n,p_reason:reason});if(error)throw error;setShowCustomer(false);setSaleItemId('');setQty(1);await load();notify('تم تسجيل مرتجع الزبون وإعادة الكمية للدفعة')}catch(e){notify(e.message||'تعذر تسجيل المرتجع')}});
 const purchases=[...new Map(returnOptions.map(x=>[x.purchase_id,x])).values()];
 const purchaseItems=returnOptions.filter(x=>x.purchase_id===supplierPurchase);
 const toggleItem=(item)=>{setSupplierSelected(cur=>{const exists=cur.find(x=>x.batch_id===item.batch_id);if(exists)return cur.filter(x=>x.batch_id!==item.batch_id);return [...cur,{batch_id:item.batch_id,quantity:1}]})};
 const selectedCount=supplierSelected.length;
 const [supplierReturn,savingSupplierReturn]=useSingleSubmission(async()=>{if(!supplierPurchase)return notify('اختر فاتورة الشراء');if(supplierMode!=='full'&&selectedCount===0)return notify('حدد منتجاً واحداً على الأقل');if(['count_1','count_2','count_3'].includes(supplierMode)&&selectedCount!==Number(supplierMode.split('_')[1]))return notify(`يجب تحديد ${Number(supplierMode.split('_')[1])} منتج`);const items=supplierSelected.map(x=>({...x,quantity:Number(x.quantity)}));if(items.some(x=>!Number.isFinite(x.quantity)||x.quantity<=0))return notify('كل كمية مرتجع يجب أن تكون موجبة');try{const {error}=await supabase.rpc('admin_supplier_return_bundle',{p_purchase_id:supplierPurchase,p_mode:supplierMode,p_items:items,p_reason:supplierReason});if(error)throw error;setShowSupplier(false);setSupplierPurchase('');setSupplierSelected([]);setSupplierMode('count_1');await load();notify('تم تسجيل مرتجع المورد وتحديث المخزون')}catch(e){notify(e.message||'تعذر تسجيل مرتجع المورد')}});
 return <><PageHead title={uiText("المرتجعات")} sub={uiText("مرتجع من الزبون أو مرتجع إلى المورد مع تحديث المخزون والتدقيق")} refresh={load} actions={<><button className="primary" onClick={()=>setShowCustomer(true)}>{uiText("مرتجع زبون")}</button><button className="secondaryAction" onClick={()=>setShowSupplier(true)}>{uiText("مرتجع للمورد")}</button></>}/><div className="tableWrap"><table><thead><tr><th>{uiText("النوع")}</th><th>{uiText("الدواء")}</th><th>{uiText("الكمية")}</th><th>{uiText("القيمة")}</th><th>{uiText("السبب")}</th><th>{uiText("التاريخ")}</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td>{r.return_type==='customer'?uiText("من الزبون"):uiText("إلى المورد")}</td><td>{r.product_name}</td><td>{money(r.quantity)}</td><td>{money(r.amount)}{uiText(" ل.س")}</td><td>{r.reason||'—'}</td><td>{localDateTime(r.created_at)}</td></tr>)}</tbody></table>{!rows.length&&<div className="emptyCart">{uiText("لا توجد مرتجعات.")}</div>}</div>{showCustomer&&<Modal onClose={()=>setShowCustomer(false)} title={uiText("مرتجع من الزبون")}><label>{uiText("صنف البيع")}<select value={saleItemId} onChange={e=>setSaleItemId(e.target.value)}><option value="">{uiText("اختر صنف البيع")}</option>{saleItems.map(x=><option key={x.id} value={x.id}>{x.product_name}{uiText(" — كمية ")}{x.quantity} — {localDateTime(x.created_at)}</option>)}</select></label><label>{uiText("الكمية")}<input type="number" min="0.01" value={qty} onChange={e=>setQty(e.target.value)}/></label><label>{uiText("السبب")}<textarea value={reason} onChange={e=>setReason(e.target.value)}/></label><button className="primary full" onClick={customerReturn} disabled={savingCustomerReturn||savingSupplierReturn}>{uiText("تسجيل المرتجع")}</button></Modal>}{showSupplier&&<Modal onClose={()=>setShowSupplier(false)} title={uiText("مرتجع إلى المورد")}><label>{uiText("فاتورة الشراء")}<select value={supplierPurchase} onChange={e=>{setSupplierPurchase(e.target.value);setSupplierSelected([])}}><option value="">{uiText("اختر فاتورة الشراء")}</option>{purchases.map(p=><option key={p.purchase_id} value={p.purchase_id}>{p.invoice_number||'بدون رقم'} — {p.supplier_name||'بدون مورد'} — {p.purchase_date||'—'}</option>)}</select></label>{supplierPurchase&&<><label>{uiText("نوع المرتجع")}<select value={supplierMode} onChange={e=>{setSupplierMode(e.target.value);setSupplierSelected([])}}><option value="full">{uiText("الدفعة/الفاتورة كاملة (المتوفر القابل للإرجاع)")}</option><option value="count_1">{uiText("منتج واحد")}</option><option value="count_2">{uiText("منتجان")}</option><option value="count_3">{uiText("ثلاثة منتجات")}</option><option value="selected">{uiText("منتجات محددة")}</option></select></label>{supplierMode!=='full'&&<div className="returnProductPicker">{purchaseItems.map(item=>{const chosen=supplierSelected.find(x=>x.batch_id===item.batch_id);return <div className={`returnProductOption ${chosen?'selected':''}`} key={item.batch_id}><button type="button" onClick={()=>toggleItem(item)}><b>{item.product_name}</b><small>{uiText("المتوفر: ")}{money(item.available_quantity)}{uiText(" • سعر النت: ")}{money(item.purchase_price)}{uiText(" ل.س • الصلاحية: ")}{item.expiry_date||'—'}</small></button>{chosen&&<input type="number" min="0.01" max={item.available_quantity} value={chosen.quantity} onChange={e=>setSupplierSelected(cur=>cur.map(x=>x.batch_id===item.batch_id?{...x,quantity:e.target.value}:x))}/>}</div>})}</div>}<label>{uiText("السبب")}<textarea value={supplierReason} onChange={e=>setSupplierReason(e.target.value)}/></label><button className="primary full" onClick={supplierReturn} disabled={savingCustomerReturn||savingSupplierReturn}>{uiText("تسجيل المرتجع")}</button></>}</Modal>}</>}
function AuditDetailsModal({log,close,actionLabel}){
 if(!log)return null;
 const [tab,setTab]=useState('summary');
 const d=log.details&&typeof log.details==='object'?log.details:{};
 const items=Array.isArray(d.items)?d.items:[];
 const labels={
  supplier_name:'اسم المورد',supplier_id:'معرّف المورد',invoice_number:'رقم الفاتورة',invoice_date:'تاريخ الفاتورة',total:'الإجمالي',items_count:'عدد الأصناف',notes:'ملاحظات',reason:'السبب',quantity:'الكمية',purchase_price:'سعر الشراء',sale_price:'سعر البيع',old_quantity:'الكمية السابقة',new_quantity:'الكمية الجديدة',net_difference:'صافي الفرق',amount:'القيمة',product_name:'اسم الدواء',batch_number:'رقم الدفعة',type:'نوع الحركة',signed_amount:'المبلغ بعد الإشارة',payment_method:'طريقة الدفع',previous_balance:'الرصيد السابق',new_balance:'الرصيد الجديد',mode:'نوع العملية',count_id:'معرّف الجرد',purchase_id:'معرّف الشراء',sale_id:'معرّف البيع',sale_item_id:'معرّف صنف البيع',debtor_name:'اسم المتدين',customer_name:'اسم العميل',cashbox_entry_id:'معرّف حركة الصندوق',supplier_payment_id:'معرّف دفعة المورد'
 };
 const action=actionLabel[log.action]||log.action||'تفاصيل العملية';
 const format=(k,v)=>{
  if(v==null||v==='')return '—';
  if(typeof v==='boolean')return v?'نعم':'لا';
  if(typeof v==='object')return JSON.stringify(v,null,2);
  if(['amount','total','purchase_price','sale_price','old_quantity','new_quantity','net_difference','quantity','signed_amount','previous_balance','new_balance'].includes(k)&&Number.isFinite(Number(v)))return `${money(v)} ل.س`;
  return String(v);
 };
 return <div className="modal" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div className="modalBox auditModal auditDetailsModal" dir="rtl">
  <button className="x" onClick={close}>×</button>
  <div className="auditModalHead"><div><span className="auditEyebrow">{uiText("سجل الأمان والتدقيق")}</span><h2>{action}</h2><p>{localDateTime(log.created_at)} • {log.entity_type||'—'}</p></div><FileText/></div>
  <div className="auditTabs" role="tablist"><button className={tab==='summary'?'active':''} onClick={()=>setTab('summary')}>{uiText("ملخص العملية")}</button><button className={tab==='items'?'active':''} onClick={()=>setTab('items')}>{uiText("الأصناف والدفعات ")}<b>{items.length}</b></button><button className={tab==='data'?'active':''} onClick={()=>setTab('data')}>{uiText("البيانات والتدقيق")}</button></div>
  {tab==='summary'&&<div className="auditSummaryPanel"><div className="auditHeroStat"><span>{uiText("نوع العملية")}</span><strong>{action}</strong></div><div className="auditHeroStat"><span>{uiText("التاريخ والوقت")}</span><strong>{localDateTime(log.created_at)}</strong></div><div className="auditHeroStat"><span>{uiText("نوع السجل")}</span><strong>{log.entity_type||'—'}</strong></div><div className="auditHeroStat"><span>{uiText("عدد الأصناف")}</span><strong>{items.length}</strong></div><div className="auditFieldGrid">{Object.entries(d).filter(([k])=>k!=='items').slice(0,8).map(([k,v])=><div className="auditField" key={k}><b>{labels[k]||k}</b><span>{format(k,v)}</span></div>)}</div></div>}
  {tab==='items'&&<div className="auditItemsPanel">{items.length?<div className="auditDetailCards">{items.map((it,i)=><div className="auditItemCard" key={i}><div className="auditItemTitle"><b>{it.product_name||'منتج غير معروف'}</b><span>#{i+1}</span></div><div className="auditItemGrid"><span><b>{uiText("رقم الدفعة")}</b>{it.batch_number||'—'}</span><span><b>{uiText("الكمية")}</b>{it.quantity??'—'}</span><span><b>{uiText("سعر الشراء")}</b>{it.purchase_price!=null?money(it.purchase_price)+' ل.س':'—'}</span><span><b>{uiText("سعر المبيع")}</b>{it.sale_price!=null?money(it.sale_price)+' ل.س':'—'}</span><span><b>{uiText("الصلاحية")}</b>{it.expiry_date||'—'}</span><span><b>{uiText("الباركود")}</b>{it.barcode||'—'}</span></div></div>)}</div>:<div className="auditEmptyState">{uiText("لا توجد أصناف أو دفعات مرتبطة بهذه العملية.")}</div>}</div>}
  {tab==='data'&&<div className="auditDataPanel"><div className="auditSectionTitle"><b>{uiText("البيانات المسجلة")}</b><span>{uiText("كل القيم كما سُجلت في سجل التدقيق")}</span></div>{Object.entries(d).filter(([k])=>k!=='items').map(([k,v])=><div className="auditField auditFieldWide" key={k}><b>{labels[k]||k}</b><span>{format(k,v)}</span></div>)}{!Object.keys(d).length&&<div className="auditEmptyState">{uiText("لا توجد تفاصيل إضافية لهذه العملية.")}</div>}</div>}
 </div></div>
}
function Security(){const [logs,setLogs]=useState([]),[err,setErr]=useState(''),[selected,setSelected]=useState(null),[health,setHealth]=useState(null),[integrity,setIntegrity]=useState(null),[healthBusy,setHealthBusy]=useState(false);const load=async()=>{setErr('');const {data,error}=await supabase.from('audit_logs').select('*').order('created_at',{ascending:false}).limit(150);if(error){setErr(error.message);throw error}
 const base=data||[];
 const ids=[...new Set(base.filter(r=>r.entity_type==='sale'&&r.entity_id).map(r=>r.entity_id))];
 let numbers={};
 if(ids.length){const result=await supabase.rpc('admin_sale_invoice_numbers_v1',{p_sale_ids:ids});if(!result.error)numbers=result.data||{};}
 setLogs(base.map(r=>({...r,sale_invoice_number:r.entity_type==='sale'?numbers[r.entity_id]||null:null})))};const checkHealth=async()=>{setHealthBusy(true);try{const [h,i]=await Promise.all([supabase.rpc('admin_system_healthcheck'),supabase.rpc('admin_financial_integrity_check')]);if(h.error)throw h.error;if(i.error)throw i.error;setHealth(h.data);setIntegrity(i.data)}catch(e){notify(e?.message||'تعذر إتمام فحص ترابط النظام')}finally{setHealthBusy(false)}};useEffect(()=>{load().catch(console.warn)},[]);const actionLabel={complete_sale:'إتمام بيع',admin_create_batch:'إضافة دفعة',admin_create_purchase:'إضافة فاتورة شراء',admin_delete_purchase:'حذف فاتورة شراء',create_public_order:'إنشاء طلب',admin_update_order_status:'تغيير حالة طلب',admin_delete_order:'حذف طلب',admin_delete_batch:'حذف دفعة',adjust_stock:'تعديل مخزون',admin_create_supplier:'إضافة مورد',admin_update_supplier:'تعديل مورد',admin_delete_supplier:'حذف مورد',inventory_count_complete:'اعتماد جرد',admin_dispose_stock:'إتلاف مخزون',customer_return:'مرتجع من الزبون',supplier_return:'مرتجع إلى المورد',admin_update_product_price:'تعديل أسعار منتج',supplier_payment:'دفعة لمورد',supplier_payment_currency_v2:'دفعة مورد بعملة مختارة',supplier_payment_advance_v3:'دفعة مورد ورصيد مقدم',supplier_advance_applied:'استخدام رصيد مقدم',purchase_with_supplier_advance:'شراء مع رصيد المورد',debtor_payment:'تحصيل دين',cashbox_entry:'حركة صندوق',cashbox_count:'جرد درج الكاشير',admin_create_debtor:'إضافة متدين'};return <><PageHead title={uiText("الأمان والتدقيق")} sub={uiText("صلاحيات الإدارة وسجل العمليات وفحص ترابط الحسابات")} refresh={load} actions={<button className="secondaryAction" onClick={checkHealth} disabled={healthBusy}><Activity/> {healthBusy?uiText("جارٍ الفحص…"):uiText("فحص ترابط النظام")}</button>}/>{health&&<div className="card securityHealthCard"><div className="cardHead"><div><h2>{uiText("حالة النظام")}</h2><p>{health.admin?uiText("جلسة الإدارة والصلاحيات سليمة"):uiText("تحقق من صلاحية الإدارة")}</p></div><span className={health.admin?'activePill':'mutedPill'}>{health.admin?uiText("سليم"):uiText("يحتاج تحقق")}</span></div><div className="detailGrid"><div><b>{uiText("الجداول الأساسية")}</b><span>{Object.values(health.tables||{}).filter(Boolean).length} / {Object.keys(health.tables||{}).length}</span></div><div><b>{uiText("الأعمدة الأساسية")}</b><span>{Object.values(health.columns||{}).filter(Boolean).length} / {Object.keys(health.columns||{}).length}</span></div><div><b>{uiText("الدوال الأساسية")}</b><span>{Object.values(health.functions||{}).filter(Boolean).length} / {Object.keys(health.functions||{}).length}</span></div></div>{integrity&&<div className="integrityChecksGrid">{[['مبيعات نقدية مرتبطة بالصندوق','missing_cash_sales'],['تحصيل ديون نقدي مرتبط بالصندوق','missing_cash_debtor_payments'],['دفعات موردين نقدية مرتبطة بالصندوق','missing_cash_supplier_payments'],['مرتجعات زبائن نقدية مرتبطة بالاسترداد','missing_customer_refunds'],['فواتير بيع بدون أصناف','sales_without_items'],['فواتير شراء بدون أصناف','purchases_without_items'],['دفعات موردين بدون توزيع على فاتورة','supplier_payments_without_allocations'],['مرتجعات بدون حركة مخزون','returns_without_stock_movement'],['تعارض أرصدة فواتير الموردين','purchase_balance_mismatches'],['تطابق دفعات الموردين مع الصندوق','supplier_payment_cash_mismatches'],['توزيع دفعات الموردين بالكامل','supplier_payment_allocation_mismatches'],['سلامة الدفعات المقدمة واستخدامها','supplier_advance_invalid_balances']].map(([label,key])=><div key={key}><span>{label}</span><b className={Number(integrity[key]||0)===0?'good':'bad'}>{Number(integrity[key]||0)===0?uiText("سليم"):integrity[key]}</b></div>)}</div>}</div>}
 <div className="card securityIntro"><h2>{uiText("حماية النظام")}</h2><p>{uiText("الوصول الإداري يعتمد على Supabase Auth ودور الإدارة. كل عملية مالية مهمة يجب أن ترتبط بالمخزون أو الصندوق أو الذمم وسجل التدقيق حسب نوعها.")}</p></div>{err&&<div className="error" style={{marginTop:12}}>{err}</div>}<div className="tableWrap"><table><thead><tr><th>{uiText("العملية")}</th><th>{uiText("نوع السجل")}</th><th>{uiText("التاريخ والوقت")}</th><th>{uiText("التفاصيل")}</th></tr></thead><tbody>{logs.map(r=><tr key={r.id}><td>{actionLabel[r.action]||r.action||'—'}{r.sale_invoice_number&&<div style={{fontWeight:700}}>{uiText("فاتورة بيع رقم ")}{r.sale_invoice_number}</div>}</td><td>{r.entity_type||'—'}</td><td>{localDateTime(r.created_at)}</td><td className="auditDetails"><button type="button" className="auditDocBtn" title={uiText("فتح تفاصيل العملية")} aria-label={uiText("فتح تفاصيل العملية")} onClick={(e)=>{e.stopPropagation();setSelected({...r,details:{...(r.details||{}),...(r.sale_invoice_number?{invoice_number:r.sale_invoice_number}:{})}})}}><FileText size={18}/><span>{uiText("التفاصيل")}</span></button></td></tr>)}</tbody></table>{!logs.length&&!err&&<div className="emptyCart">{uiText("لا توجد عمليات مسجلة بعد.")}</div>}</div>{selected&&<AuditDetailsModal log={selected} close={()=>setSelected(null)} actionLabel={actionLabel}/>}</>}

function Login({onSignIn}){
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[err,setErr]=useState('');
 const [recoveryMessage,setRecoveryMessage]=useState('');
 const [requestRecovery,recoveryBusy]=useSingleSubmission(async()=>{
   setRecoveryMessage('');
   if(!email.trim()){setRecoveryMessage(uiText('أدخل بريد الحساب أولاً.'));return;}
   try{
     const {error}=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo:window.location.origin+'/'});
     setRecoveryMessage(uiText(error?'تعذّر إرسال طلب الاسترداد. حاول مجدداً.':'إذا كان البريد مرتبطاً بحساب فستصلك رسالة الاسترداد.'));
   }catch{setRecoveryMessage(uiText('تعذّر الاتصال بخدمة الاسترداد.'));}
 });
 const [passwordVisible,setPasswordVisible]=useState(false);
 const [animationRun,setAnimationRun]=useState(0);
 const [submitLogin,busy]=useSingleSubmission(async()=>{
  setErr('');
  const {error}=await onSignIn({email,password});
  if(error)setErr(error.message);
 });
 return <main className="publicLogin publicEmeraldLogin publicCapsuleGateway" dir={getSystemDirection()}>
  <a href="#home" className="publicBack">{uiText("العودة للموقع ")}<ChevronLeft size={17} aria-hidden="true"/></a>
  <div className="publicLoginStage">
   <div className="gatewayLayout">
    <div className="publicLoginIdentity">
     <img src="/logo.png" alt={CFG.name} width="80" height="80"/>
     <strong>{CFG.name}</strong>
    </div>
   <div className="gatewayFormStage">
   <div className="gatewayFrame" aria-hidden="true"/>
   <form className="publicLoginCard" onSubmit={e=>{e.preventDefault();submitLogin()}} aria-labelledby="admin-login-title">
    <div className="publicLoginFields">
     <h1 id="admin-login-title">{uiText("دخول الإدارة")}</h1>
     <label htmlFor="admin-login-email">{uiText("البريد الإلكتروني")}<span className="publicLoginField"><Mail size={18} aria-hidden="true"/><input id="admin-login-email" type="email" dir="ltr" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} required/></span></label>
     <label htmlFor="admin-login-password">{uiText("كلمة المرور")}<span className="publicLoginField"><ShieldCheck size={18} aria-hidden="true"/><input id="admin-login-password" type={passwordVisible?'text':'password'} dir="ltr" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required/><button type="button" className="gatewayPasswordToggle" aria-controls="admin-login-password" aria-pressed={passwordVisible} onClick={()=>setPasswordVisible(value=>!value)}>{passwordVisible?uiText("إخفاء"):uiText("إظهار")}</button></span></label>
     <button type="button" onClick={requestRecovery} disabled={busy||recoveryBusy}>{uiText("نسيت كلمة المرور")}</button><a href="/?workspace=recover">{uiText("استرداد بالبريد الاحتياطي")}</a><a href="/?workspace=staff">{uiText("دخول الموظفين والدعم")}</a>
     {recoveryMessage&&<p role="status">{recoveryMessage}</p>}
     {err&&<div className="error" role="alert">{err}</div>}
     <button className="publicPrimary" type="submit" disabled={busy}><span>{busy?uiText("جارٍ الدخول…"):uiText("الدخول إلى لوحة الإدارة")}</span><ChevronLeft size={18} aria-hidden="true"/></button>
    </div>
   </form>
   <div key={animationRun} className="gatewayAnimation" aria-hidden="true">
   <div className="publicLoginParticles">
    {Array.from({length:24},(_,i)=>{
     const side=Math.floor(i/6), step=(i%6)/5;
     const x=side===0?step*100:side===1?100:side===2?(1-step)*100:0;
     const y=side===0?0:side===1?step*100:side===2?100:(1-step)*100;
     return <i key={i} style={{'--particle-x':`${x}%`,'--particle-y':`${y}%`,'--particle-delay':`${550+(i%6)*48}ms`}}/>;
    })}
   </div>
   <div className="publicLoginCapsule" aria-hidden="true">
    <span className="publicCapsuleHalf publicCapsuleRight"><span>{CFG.name}</span></span>
    <span className="publicCapsuleHalf publicCapsuleLeft"><img src="/logo.png" alt=""/></span>
   </div>
   </div>
   </div>
   </div>
   <button type="button" className="gatewayReplay" onClick={()=>setAnimationRun(value=>value+1)}><RefreshCw size={15} aria-hidden="true"/>{uiText(" إعادة حركة الدخول")}</button>
  </div>
 </main>;
}
function AdminWelcome({owner,onContinue,startup=false}){
 const duration=4200;
 useEffect(()=>{
  if(!onContinue)return;
  const timer=window.setTimeout(onContinue,window.matchMedia('(prefers-reduced-motion: reduce)').matches?1000:duration);
  return()=>window.clearTimeout(timer);
 },[onContinue]);
 const moveLight=event=>{
  if(event.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const screen=event.currentTarget;
  const bounds=screen.getBoundingClientRect();
  screen.style.setProperty('--welcome-light-x',`${event.clientX-bounds.left}px`);
  screen.style.setProperty('--welcome-light-y',`${event.clientY-bounds.top}px`);
 };
 return <main className={startup?"publicLogin pharmacyWelcome startupWelcome":"publicLogin pharmacyWelcome"} dir="rtl" onPointerMove={moveLight} style={{'--welcome-duration':`${duration}ms`}}>
  <div className="pharmacyWelcomeScenery" aria-hidden="true"><i/><i/><i/></div>
  <div className="pharmacyWelcomeContent">
   <div className="pharmacyWelcomeEmblem" aria-hidden="true">
    <span className="pharmacyWelcomeHalo"/>
    <span className="pharmacyWelcomeSeal"/>
    <div className="welcomeOpeningCapsule"><i/><i/></div>
    <div className="welcomePellets">
     {Array.from({length:12},(_,i)=><i key={i} style={{'--angle':`${i*30}deg`,'--delay':`${640+i*32}ms`}}/>)}
    </div>
    <img src="/logo.png" alt="" width="108" height="108"/>
   </div>
   <div className="pharmacyWelcomeMessage" role="status">
    <h1>{startup?uiText("أهلاً بك في صيدلية عبدالهادي"):owner?<><span>{uiText("أهلاً بك، مديرنا")}</span><strong>{uiText("دكتور نصر")}</strong></>:uiText("أهلاً بك في إدارة الصيدلية")}</h1>
    {startup&&<p className="startupStatus">{uiText("جاري تشغيل النظام…")}</p>}
   </div>
  </div>
 </main>;
}

const ownerEmail='drnaser@pharmahadi.com';
const isAdminSession=session=>session?.user?.email===ownerEmail||session?.user?.app_metadata?.role==='admin'||['system_owner','system_admin'].includes(session?.user?.app_metadata?.system_role);

function Root(){
 useSystemLanguage();
 const recovery=React.useSyncExternalStore(managerRecovery.subscribe,managerRecovery.getState,managerRecovery.getState);
 useEffect(()=>{
   if(recovery!=='pending')return;
   const timer=setTimeout(()=>managerRecovery.timeout(),12000);
   return ()=>clearTimeout(timer);
 },[recovery]);
 const finishRecovery=()=>{
   managerRecovery.reset();window.history.replaceState(null,'',window.location.pathname+'#admin');
 };
 const [session,setSession]=useState(null);
 const [checked,setChecked]=useState(false);
 const [opening,setOpening]=useState(true);
 useEffect(()=>{const timer=setTimeout(()=>setOpening(false),850);return()=>clearTimeout(timer);},[]);
 const [welcome,setWelcome]=useState(false);
 const signingIn=useRef(false);
 const continueToAdmin=React.useCallback(()=>setWelcome(false),[]);

 useEffect(()=>{
  let alive=true;
  if(!supabase){setChecked(true);return;}
  (async()=>{
   const {data}=await supabase.auth.getSession();
   let current=data?.session||null;
   if(current?.user?.email===ownerEmail&&current.user.app_metadata?.role!=='admin'){
    try{const result=await supabase.auth.refreshSession();current=result.data?.session||current}catch{}
   }
   if(alive){setSession(current);setChecked(true);}
  })();
  const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,current)=>{
   if(!signingIn.current)setSession(current);
   if(!current)setWelcome(false);
  });
  return()=>{alive=false;subscription.unsubscribe()};
 },[]);

 const signIn=async credentials=>{
  signingIn.current=true;
  try{
   const result=await supabase.auth.signInWithPassword(credentials);
   if(!result.error){
    setWelcome(isAdminSession(result.data?.session));
    setSession(result.data?.session||null);
   }
   return result;
  }finally{signingIn.current=false;}
 };
 if(recovery==='ready')return <RecoveryPasswordForm auth={supabase.auth} enabled recoveryState={recovery} onDone={finishRecovery} onRestart={finishRecovery}/>;
 if(recovery==='pending')return <Splash/>;
 if(recovery==='failed'||recovery==='invalid')return <main className="login"><p role="alert">{uiText("تعذّر التحقق من رابط الاسترداد.")}</p><button onClick={finishRecovery}>{uiText("العودة إلى الدخول")}</button></main>;
 if(!checked||(opening&&isAdminSession(session)))return <AdminWelcome startup/>;
 if(isAdminSession(session)){
  if(welcome)return <AdminWelcome owner={session.user.email===ownerEmail} onContinue={continueToAdmin}/>;
  return <Admin onLogout={()=>supabase.auth.signOut()}/>;
 }
 return <CustomerOrLogin onSignIn={signIn}/>;
}
function CustomerOrLogin({onSignIn}){
 const [login,setLogin]=useState(()=>location.hash==='#admin');
 useEffect(()=>{
  const sync=()=>{setLogin(location.hash==='#admin');if(location.hash==='#admin'||location.hash==='#home')window.scrollTo(0,0)};
  window.addEventListener('hashchange',sync);
  return()=>window.removeEventListener('hashchange',sync);
 },[]);
 return login?<Login onSignIn={onSignIn}/>:<Customer/>;
}
createRoot(document.getElementById('root')).render(<><AppErrorBoundary>{workspace==='staff'?<Staff Shell={Admin}/>:['recover','mail'].includes(workspace)?<Recovery/>:<Root/>}</AppErrorBoundary><SmartToastHost/></>);


:uiText("ل.س")}</span></div><div><b>{uiText("حسم الأصناف المستقل")}</b><span>{money((detail.items||[]).reduce((a,x)=>a+Number(x.line_discount_amount||0),0))} {detail.currency==='USD'?'<span>{money(detail.discount_amount||0)} {detail.currency==='USD'?'$':uiText("ل.س")}{detail.discount_type==='percent'&&Number(detail.discount_value)>0?` (${money(detail.discount_value)}٪)`:''}</span></div><div><b>{uiText("بعد الخصم")}</b><span><strong>{money(detail.total)} {detail.currency==='USD'?'$':uiText("ل.س")}</strong></span></div><div><b>{uiText("المدفوع")}</b><span>{money(detail.paid_amount||0)} {detail.currency==='USD'?'$':uiText("ل.س")}</span></div><div><b>{uiText("المتبقي")}</b><span className={Number(detail.due_amount)>0?'dangerText':''}>{money(detail.due_amount||0)} {detail.currency==='USD'?'$':uiText("ل.س")}</span></div><div><b>{uiText("حالة الدفع")}</b><span>{detail.payment_status==='paid'?uiText("مدفوعة بالكامل"):Number(detail.paid_amount||0)>0?uiText("مدفوعة جزئياً"):uiText("غير مدفوعة")}</span></div></div><h3>{uiText("الأصناف")}</h3><p className="muted">{uiText("تعديل عملة المبيع فقط، دون تغيير السعر الرقمي أو الكمية أو المدفوعات. تعتمد نقطة البيع سعر الصرف الحالي.")}</p><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الباركود")}</th><th>{uiText("المادة الفعالة")}</th><th>{uiText("الكمية")}</th><th>{uiText("البونص")}</th><th>{uiText("إجمالي الداخل")}</th><th>{uiText("سعر الشراء (")}{detail.currency==='USD'?'$':uiText("ل.س")})</th><th>{uiText("سعر المبيع")}</th><th>{uiText("عملة المبيع")}</th><th>{uiText("الصلاحية")}</th></tr></thead><tbody>{(detail.items||[]).map(x=><tr key={x.id}><td>{latinDigits(x.product_name)}</td><td>{latinDigits(x.barcode||'—')}</td><td>{x.active_ingredient||'—'}</td><td>{x.quantity}</td><td>{x.bonus_quantity||0}</td><td>{money(Number(x.quantity||0)+Number(x.bonus_quantity||0))}</td><td>{money(x.purchase_price)} {detail.currency==='USD'?' {x.sale_currency==='USD'?'$':uiText("ل.س")}</td><td><div className="purchaseDetailCurrencyEdit"><select aria-label={`عملة بيع ${x.product_name}`} disabled={detailCurrencySaving!==null} value={detailCurrencyDrafts[x.id]||x.sale_currency||'SYP'} onChange={e=>setDetailCurrencyDrafts(v=>({...v,[x.id]:e.target.value}))}><option value="SYP">{uiText("ليرة سورية")}</option><option value="USD">{uiText("دولار USD")}</option></select><button type="button" className="secondaryAction" disabled={detailCurrencySaving!==null||(detailCurrencyDrafts[x.id]||x.sale_currency||'SYP')===(x.sale_currency||'SYP')} onClick={()=>saveDetailSaleCurrency(x)}>{detailCurrencySaving===x.id?uiText("جارٍ الحفظ…"):uiText("حفظ العملة")}</button></div></td><td>{x.expiry_date||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("وصول استلام الدفعات")}</h3><div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ")}</th><th>{uiText("رقم وصل الاستلام")}</th></tr></thead><tbody>{(detail.payments||[]).map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{getReceipt(p.notes)||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("دفعات الفاتورة")}</h3>{(detail.payments||[]).length?<div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ والساعة")}</th><th>{uiText("المحسوم من الفاتورة")}</th><th>{uiText("إجمالي الدفعة الأصلية")}</th><th>{uiText("سعر الصرف")}</th><th>{uiText("طريقة الدفع")}</th><th>{uiText("ملاحظات")}</th></tr></thead><tbody>{detail.payments.map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{p.from_advance&&<small className="supplierCreditBadge">{uiText("مستخدم من دفعة مقدمة")}</small>}{Number(p.advance_created)>0&&<small className="supplierCreditBadge">{uiText("رصيد زائد ")}{supplierMoney(p.advance_created)}</small>}{supplierMoney(p.amount)} {detail.currency==='USD'?'$':uiText("ل.س")}</td><td>{supplierMoney(p.tender_amount??p.amount)} {(p.tender_currency||p.currency||detail.currency)==='USD'?'$':uiText("ل.س")}<small>{uiText("قد تكون موزعة على عدة فواتير")}</small></td><td>{supplierMoney(p.tender_fx_rate??p.fx_rate)}</td><td>{p.payment_method==='cash'?uiText("نقداً — خرج من الصندوق"):uiText("طريقة أخرى")}</td><td>{p.notes||'—'}</td></tr>)}</tbody></table></div>:<div className="emptyCart">{uiText("لم تسجل دفعة لهذه الفاتورة.")}</div>}<div className="purchaseAuditNote">{uiText("الدفع النقدي المسجل هنا مرتبط بحركة خروج من الصندوق وسجل التدقيق عبر نظام المحاسبة.")}</div></Modal>}
 </>}

function Customers(){
 const [rows,setRows]=useState([]),[selected,setSelected]=useState(null),[busy,setBusy]=useState(false),[q,setQ]=useState('');
 const load=async()=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_customer_profiles');if(error)throw error;setRows(data||[])}catch(e){notify(e.message||'تعذر تحميل العملاء')}finally{setBusy(false)}};
 useEffect(()=>{load()},[]);
 const open=async r=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_customer_history',{p_customer_id:r.id});if(error)throw error;setSelected(data)}catch(e){notify(e.message||'تعذر تحميل سجل العميل')}finally{setBusy(false)}};
 const filtered=rows.filter(r=>(`${r.name||''} ${r.phone||''} ${r.address||''}`).toLowerCase().includes(q.toLowerCase()));
 return <><PageHead title={uiText("العملاء")} sub={uiText("ملفات العملاء، الطلبات السابقة وإجمالي الإنفاق")} refresh={load}/><div className="toolbar"><div className="search"><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder={uiText("ابحث بالاسم أو الهاتف…")}/></div></div><div className="tableWrap"><table><thead><tr><th>{uiText("الاسم")}</th><th>{uiText("الهاتف")}</th><th>{uiText("الطلبات")}</th><th>{uiText("إجمالي المشتريات")}</th><th>{uiText("آخر طلب")}</th><th>{uiText("الملف")}</th></tr></thead><tbody>{filtered.map(r=><tr key={r.id}><td><b>{r.name||'—'}</b><small>{r.address||''}</small></td><td>{r.phone||'—'}</td><td>{r.orders_count||0}</td><td>{money(r.total_spent)}{uiText(" ل.س")}</td><td>{r.last_order_at?localDateTime(r.last_order_at):'—'}</td><td><button className="iconBtn" onClick={()=>open(r)}><FileText/></button></td></tr>)}</tbody></table>{!filtered.length&&<div className="emptyCart">{uiText("لا يوجد عملاء مطابقون.")}</div>}</div>{selected&&<Modal onClose={()=>setSelected(null)} title={`ملف العميل: ${selected.customer?.name||'—'}`}><div className="detailGrid"><div><b>{uiText("الهاتف")}</b><span>{selected.customer?.phone||'—'}</span></div><div><b>{uiText("العنوان")}</b><span>{selected.customer?.address||'—'}</span></div></div><h3>{uiText("الطلبات السابقة")}</h3>{(selected.orders||[]).length?<div className="tableWrap"><table><thead><tr><th>{uiText("الطلب")}</th><th>{uiText("التاريخ")}</th><th>{uiText("الحالة")}</th><th>{uiText("الإجمالي")}</th></tr></thead><tbody>{selected.orders.map(o=><tr key={o.id}><td>{o.public_code||String(o.id).slice(0,8)}</td><td>{localDateTime(o.created_at)}</td><td>{o.status}</td><td>{money(o.total)}{uiText(" ل.س")}</td></tr>)}</tbody></table></div>:<div className="emptyCart">{uiText("لا توجد طلبات سابقة.")}</div>}</Modal>}</>}

async function readPages(query){
 const pageSize=500;
 const rows=[];
 for(let offset=0;;offset+=pageSize){
  const {data,error}=await query(offset,offset+pageSize-1);
  if(error)throw error;
  const page=Array.isArray(data)?data:[];
  rows.push(...page);
  if(page.length<pageSize)return rows;
 }
}

function SmartInventory(){
 const [reorder,setReorder]=useState([]),[batches,setBatches]=useState([]),[loading,setLoading]=useState(false),[disposal,setDisposal]=useState(null),[countOpen,setCountOpen]=useState(false),[countId,setCountId]=useState(null),[items,setItems]=useState([]),[qtyDrafts,setQtyDrafts]=useState({}),[productQ,setProductQ]=useState(''),[productResults,setProductResults]=useState([]),[scanOpen,setScanOpen]=useState(false),[selectedProduct,setSelectedProduct]=useState(null),[lastCountResult,setLastCountResult]=useState(null);
 const [loadErrors,setLoadErrors]=useState([]),[searchState,setSearchState]=useState('idle');
 const searchInput=useRef(null);
 const [countProduct,setCountProduct]=useState(null);
 const countSession=useRef(null);
 const load=async()=>{
  setLoading(true);
  setLoadErrors([]);
  const today=new Date();
  const expiryLimit=new Date(today);
  expiryLimit.setDate(today.getDate()+30);
  const sections=[
   ['اقتراحات إعادة الطلب',()=>readPages((from,to)=>supabase.rpc('admin_reorder_recommendations')
    .gt('reorder_level',0).order('current_stock').order('product_name').order('product_id').range(from,to)),setReorder],
   ['الدفعات المنتهية والقريبة من الانتهاء',()=>readPages((from,to)=>supabase.rpc('admin_get_inventory')
    .gt('quantity',0).lte('expiry_date',localDateKey(expiryLimit)).order('expiry_date').order('batch_id').range(from,to)),setBatches],
   ['نتيجة آخر جرد',async()=>{
    const {data,error}=await supabase.rpc('admin_latest_inventory_count_result');
    if(error)throw error;
    return data;
   },setLastCountResult]
  ];
  const results=await Promise.allSettled(sections.map(async([,fetchSection,update])=>update(await fetchSection())));
  setLoadErrors(results.flatMap((result,i)=>result.status==='rejected'
   ? [sections[i][0]+' — '+(result.reason?.message||'تعذر التحميل')] : []));
  setLoading(false);
 };
 useEffect(()=>{load()},[]);

 const selectProduct=product=>{
  setSelectedProduct(product);
  setProductQ(product.barcode||product.name||'');
  setProductResults([]);
  setSearchState('idle');
 };
 const changeProductQuery=value=>{
  setSelectedProduct(null);
  setProductQ(value);
  setProductResults([]);
  setSearchState(value.trim()?'loading':'idle');
 };
 useEffect(()=>{
  const q=productQ.trim();
  if(!q||selectedProduct)return;
  let current=true;
  const timer=setTimeout(async()=>{
   try{
    const {data,error}=await supabase.rpc('admin_search_inventory_products',{p_query:q});
    if(error)throw error;
    if(!current)return;
    const rows=Array.isArray(data)?data:[];
    setProductResults(rows);
    setSearchState(rows.length?'ready':'empty');
    const barcodeCandidate=q.length>=4&&/^[0-9A-Za-z_-]+$/.test(q);
    if(barcodeCandidate&&rows.length){
     const exact=rows.find(row=>row.barcode===q);
     if(exact){selectProduct(exact);return;}
     const {data:id}=await supabase.rpc('admin_resolve_product_barcode',{p_barcode:q});
     if(current&&id){
      const match=rows.find(row=>row.id===id);
      if(match)selectProduct(match);
     }
    }
   }catch(error){
    if(current)setSearchState('error');
   }
  },150);
  return()=>{current=false;clearTimeout(timer)};
 },[productQ,selectedProduct]);
 const handleProductSearchKeyDown=e=>{
  if(e.key==='Enter'){
   e.preventDefault();
   if(productResults.length)selectProduct(productResults[0]);
  }
 };
 const startScan=async()=>{if(!('BarcodeDetector' in window))return notify('المتصفح لا يدعم تصوير الباركود. أدخل الباركود في البحث أو استخدم قارئ باركود USB.');setScanOpen(true);try{const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});const video=document.getElementById('smartBarcodeVideo');video.srcObject=stream;await video.play();const detector=new BarcodeDetector({formats:['ean_13','ean_8','code_128','upc_a','upc_e']});const id=setInterval(async()=>{if(!document.getElementById('smartBarcodeVideo')){stream.getTracks().forEach(t=>t.stop());clearInterval(id);return}try{const codes=await detector.detect(video);if(codes[0]?.rawValue){clearInterval(id);stream.getTracks().forEach(t=>t.stop());setScanOpen(false);changeProductQuery(codes[0].rawValue)}}catch{}},450)}catch{setScanOpen(false);notify('تعذر تشغيل الكاميرا. تحقق من صلاحيتها.')}};
 const startingCountLock=useRef(false);
 const startCount=async product=>{
  if(startingCountLock.current)return;
  startingCountLock.current=true;
  try{
   await openCount(product);
  }finally{
   startingCountLock.current=false;
  }
 };
 const openCount=async product=>{
  const productId=product?.id??null;
  if(!countSession.current||countSession.current.productId!==productId){
   const rpc=product?'admin_start_product_inventory_count':'admin_start_inventory_count';
   const args=product
    ? {p_product_id:product.id,p_notes:`جرد منفرد: ${product.name}`}
    : {p_notes:'جرد شامل'};
   const {data,error}=await supabase.rpc(rpc,args);
   if(error)throw error;
   if(!data)throw new Error('تعذر إنشاء جلسة الجرد');
   countSession.current={id:data,productId};
  }
  const id=countSession.current.id;
  const rows=await readPages((from,to)=>supabase.rpc('admin_inventory_count_items',{p_count_id:id})
   .order('product_name').order('id').range(from,to));
  if(!rows.length)throw new Error('لا توجد مواد ضمن جلسة الجرد');
  setCountId(id);
  setCountProduct(product);
  setItems(rows);
  setQtyDrafts(Object.fromEntries(rows.map(row=>[row.id,row.actual_quantity==null?'':String(row.actual_quantity)])));
  setCountOpen(true);
 };
 const [startProductCount,startingProductCount]=useSingleSubmission(async()=>{
  if(selectedProduct)await startCount(selectedProduct);
 });
 const [startFullCount,startingFullCount]=useSingleSubmission(async()=>{
  await startCount(null);
 });
 const startingCount=startingProductCount||startingFullCount;
 const setActualDraft=(it,v)=>{if(!/^\d*(?:\.\d*)?$/.test(v))return;setQtyDrafts(d=>({...d,[it.id]:v}));setItems(x=>x.map(i=>i.id===it.id?{...i,actual_quantity:v===''?null:Number(v),difference:v===''?null:Number(v)-Number(i.expected_quantity||0)}:i))};
 const saveActual=async(it)=>{const raw=qtyDrafts[it.id]??'';if(raw==='')return false;const n=Number(raw);if(!Number.isFinite(n)||n<0)return false;const {error}=await supabase.rpc('admin_set_inventory_count_actual',{p_item_id:it.id,p_actual:n});if(error){notify(error.message);return false}return true};
 const [complete,completingCount]=useSingleSubmission(async()=>{if(items.some(x=>{const value=qtyDrafts[x.id]??'';return value===''||!Number.isFinite(Number(value))||Number(value)<0}))return notify('أدخل الكمية الفعلية لكل منتج. الصفر مسموح.');try{for(let i=0;i<items.length;i+=8){const saved=await Promise.all(items.slice(i,i+8).map(saveActual));if(saved.includes(false))throw new Error('تعذر حفظ إحدى كميات الجرد');}const {data,error}=await supabase.rpc('admin_complete_inventory_count',{p_count_id:countId});if(error)throw error;countSession.current=null;setCountOpen(false);const readResult=async(name)=>{try{return await supabase.rpc(name,{p_count_id:countId})}catch(error){return {error}}};const [result,salesSnap]=await Promise.all([readResult('admin_inventory_count_result'),readResult('admin_inventory_count_sales_summary')]);const salesRows=Array.isArray(salesSnap.data)?salesSnap.data:[];const salesMap=new Map(salesRows.map(x=>[x.product_id,x]));if(result.error){console.warn('تعذر جلب نتيجة الجرد المحفوظة:',result.error.message);const fallbackRows=items.reduce((acc,it)=>{const key=it.product_id||it.batch_id||it.id;const before=Number(it.expected_quantity||0);const after=Number(it.actual_quantity||0);const existing=acc.find(x=>x.product_id===key);if(existing){existing.before_quantity+=before;existing.after_quantity+=after;existing.expected_after_sales=Math.max(0,existing.before_quantity-Number(existing.sold_quantity||0));existing.difference=existing.after_quantity-existing.expected_after_sales;existing.result=existing.difference===0?'matched':existing.difference<0?'shortage':'surplus';existing.batch_count+=1}else{const snap=salesMap.get(key)||{};const sold=Number(snap.sold_quantity||0);const expected=Math.max(0,before-sold);const difference=after-expected;acc.push({product_id:key,product_name:it.product_name,barcode:it.barcode||'',before_quantity:before,sold_quantity:sold,sales_value:Number(snap.sales_value||0),invoice_count:Number(snap.invoice_count||0),expected_after_sales:expected,after_quantity:after,difference,result:difference===0?'matched':difference<0?'shortage':'surplus',batch_count:1})}return acc},[]);setLastCountResult({count_id:countId,mode:countProduct?'single_product':'full',completed_at:new Date().toISOString(),summary:{total:fallbackRows.length,matched:fallbackRows.filter(x=>x.result==='matched').length,shortage:fallbackRows.filter(x=>x.result==='shortage').length,surplus:fallbackRows.filter(x=>x.result==='surplus').length,net_difference:fallbackRows.reduce((a,x)=>a+x.difference,0),sales_value:fallbackRows.reduce((a,x)=>a+Number(x.sales_value||0),0)},rows:fallbackRows})}else{const payload=result.data||null;if(payload?.rows){payload.rows=payload.rows.map(x=>({...x,sales_value:Number(salesMap.get(x.product_id)?.sales_value||0),invoice_count:Number(salesMap.get(x.product_id)?.invoice_count||0)}));payload.summary={...(payload.summary||{}),sales_value:payload.rows.reduce((a,x)=>a+Number(x.sales_value||0),0)}}setLastCountResult(payload)}setCountOpen(false);setSelectedProduct(null);setProductQ('');setItems([]);setQtyDrafts({});await load();notify('تم اعتماد الجرد');window.scrollTo({top:0,behavior:'smooth'});}catch(e){notify(e.message||'تعذر اعتماد الجرد')}});
 const [disposeStock,disposingStock]=useSingleSubmission(async()=>{if(!disposal)return;const {error}=await supabase.rpc('admin_dispose_stock',{p_batch_id:disposal.id,p_quantity:Number(disposal.quantity),p_reason:disposal.reason||'تالف/منتهي الصلاحية'});if(error)return notify(error.message);setDisposal(null);await load()});
 const today=localDateKey(new Date());
 const exp=batches.filter(x=>x.expiry_date>=today);
 const expired=batches.filter(x=>x.expiry_date<today);
 const resultRows=lastCountResult?.rows||[], resultSummary=lastCountResult?.summary||{};
 const resultLabel=(r)=>r==='matched'?'مطابق':r==='shortage'?'نقص':'زيادة';
 const resultClass=(r)=>r==='matched'?'good':r==='shortage'?'bad':'warn';
 return <><PageHead title={uiText("المخزون الذكي")} sub={uiText("إعادة الطلب + جرد كامل أو جرد منتج واحد بالاسم أو الباركود")} refresh={load} actions={<><button className="secondaryAction" onClick={()=>searchInput.current?.focus()}>{uiText("جرد منتج محدد")}</button><button className="primary" onClick={startFullCount} disabled={startingCount||completingCount}><Sparkles/> {startingFullCount?uiText("جارٍ بدء الجرد…"):uiText("جرد شامل")}</button></>}/><div className="card singleCountBox"><div className="cardHead"><div><h2>{uiText("🔎 جرد منتج محدد")}</h2><p>{uiText("ابحث باسم الدواء أو المادة الفعالة أو امسح الباركود ثم اعمل جرد لهذا المنتج فقط.")}</p></div><ScanLine/></div><div className="search"><Search/><input ref={searchInput} value={productQ} onChange={e=>changeProductQuery(e.target.value)} disabled={startingCount||completingCount} onKeyDown={handleProductSearchKeyDown} placeholder={uiText("اسم الدواء أو المادة الفعالة أو الباركود…")} autoComplete="off"/><button className="scanBtn" onClick={startScan}><ScanLine/>{uiText(" باركود")}</button></div>{searchState==='loading'&&<p role="status">{uiText("جارٍ البحث…")}</p>}{searchState==='empty'&&<p>{uiText("ما في منتج مطابق للبحث.")}</p>}{searchState==='error'&&<p role="alert">{uiText("تعذر البحث. أعد إدخال الاسم أو الباركود.")}</p>}{productResults.length&&!selectedProduct?<div className="smartSearchResults">{productResults.map(p=><button key={p.id} disabled={startingCount||completingCount} onClick={()=>selectProduct(p)}><b>{p.name}</b><span>{p.active_ingredient||'—'} • {p.barcode||'بدون باركود'}{uiText(" • الرصيد ")}{money(p.stock)}</span></button>)}</div>:null}{selectedProduct&&<div className="selectedProduct"><div><b>{selectedProduct.name}</b><span>{selectedProduct.barcode||'—'}{uiText(" • الرصيد الحالي ")}{money(selectedProduct.stock)}{uiText(" • إجمالي الداخل ")}{money(selectedProduct.total_received||0)}{uiText(" • إجمالي المبيع ")}{money(selectedProduct.total_sold||0)}</span></div><button className="primary" onClick={startProductCount} disabled={startingCount||completingCount}>{startingProductCount?uiText("جارٍ بدء الجرد…"):uiText("بدء جرد هذا المنتج")}</button><button className="secondaryAction" disabled={startingCount||completingCount} onClick={()=>changeProductQuery('')}>{uiText("إلغاء")}</button></div>}</div>{loadErrors.length>0&&<div className="error" role="alert">{loadErrors.join(" | ")}</div>}{lastCountResult&&<div className="card smartCountResultCard"><div className="cardHead"><div><h2>{uiText("📋 نتيجة آخر جرد")}</h2><p>{lastCountResult.mode==='single_product'?uiText("جرد منتج محدد"):uiText("جرد شامل")}{uiText(" • المباع = إجمالي ما بيع من جميع دفعات المنتج خلال فترة الجرد • بدأ ")}{localDateTime(lastCountResult.started_at)}{uiText(" • اعتمد ")}{localDateTime(lastCountResult.completed_at)}</p></div><span className="activePill">{uiText("تم الاعتماد")}</span></div><div className="smartCountSummary"><div><span>{uiText("المواد المجردة")}</span><b>{resultSummary.total||0}</b></div><div><span>{uiText("مطابق")}</span><b className="good">{resultSummary.matched||0}</b></div><div><span>{uiText("نقص")}</span><b className="bad">{resultSummary.shortage||0}</b></div><div><span>{uiText("زيادة")}</span><b className="warn">{resultSummary.surplus||0}</b></div><div><span>{uiText("صافي الفرق")}</span><b className={Number(resultSummary.net_difference||0)===0?'good':Number(resultSummary.net_difference||0)<0?'bad':'warn'}>{money(resultSummary.net_difference||0)}</b></div><div><span>{uiText("إجمالي قيمة المبيعات")}</span><b>{money(resultSummary.sales_value||0)}{uiText(" ل.س")}</b></div></div><div className="tableWrap smartCountResultTable"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("قبل الجرد")}</th><th>{uiText("إجمالي المباع أثناء الجرد")}</th><th>{uiText("قيمة المبيعات")}</th><th>{uiText("المتوقع بعد البيع")}</th><th>{uiText("الفعلي بعد الجرد")}</th><th>{uiText("الفرق")}</th><th>{uiText("النتيجة")}</th></tr></thead><tbody>{resultRows.map(r=><tr key={r.product_id}><td><b>{r.product_name}</b><small>{r.barcode||'بدون باركود'}{Number(r.batch_count)>1?` • ${r.batch_count} دفعات`:''}</small></td><td>{money(r.before_quantity)}</td><td><b className="soldCount">{money(r.sold_quantity||0)}</b></td><td><b>{money(r.sales_value||0)}{uiText(" ل.س")}</b><small>{Number(r.invoice_count||0)}{uiText(" فاتورة")}</small></td><td>{money(r.expected_after_sales||0)}</td><td>{money(r.after_quantity)}</td><td className={Number(r.difference)===0?'':Number(r.difference)<0?'bad':'warn'}>{Number(r.difference)>0?'+':''}{money(r.difference)}</td><td><span className={`resultPill ${resultClass(r.result)}`}>{resultLabel(r.result)}</span></td></tr>)}</tbody></table>{!resultRows.length&&<div className="emptyCart">{uiText("لا توجد مواد ضمن نتيجة هذا الجرد.")}</div>}</div></div>}<div className="kpis"><Card title={uiText("بحاجة لإعادة طلب")} value={reorder.length} icon={AlertTriangle} alert/><Card title={uiText("تنتهي خلال 30 يوم")} value={exp.length} icon={CalendarClock} alert/><Card title={uiText("دفعات منتهية")} value={expired.length} icon={AlertCircle} alert/><Card title={uiText("اقتراحات شراء")} value={`${money(reorder.reduce((a,x)=>a+Number(x.estimated_cost||0),0))} ل.س`} icon={Truck}/></div><div className="dashboardGrid"><div className="card"><div className="cardHead"><h2>{uiText("🛒 اقتراحات إعادة الطلب")}</h2></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("المتوفر")}</th><th>{uiText("الحد")}</th><th>{uiText("اقترح")}</th><th>{uiText("التكلفة")}</th><th>{uiText("المورد")}</th></tr></thead><tbody>{reorder.map(x=><tr key={x.product_id}><td><b>{x.product_name}</b><small>{x.barcode||''}</small></td><td>{money(x.current_stock)}</td><td>{money(x.reorder_level)}</td><td>{money(x.suggested_quantity)}</td><td>{money(x.estimated_cost)}{uiText(" ل.س")}</td><td>{x.suggested_supplier||'—'}</td></tr>)}</tbody></table></div></div><div className="card"><div className="cardHead"><h2>{uiText("♻️ منتهٍ / تالف")}</h2></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الصلاحية")}</th><th>{uiText("الكمية")}</th><th></th></tr></thead><tbody>{expired.slice(0,30).map(x=><tr key={x.batch_id}><td>{x.name||'—'}</td><td>{x.expiry_date}</td><td>{money(x.quantity)}</td><td><button className="dangerBtn" onClick={()=>setDisposal({id:x.batch_id,quantity:1,reason:'منتهي الصلاحية'})}>{uiText("إتلاف")}</button></td></tr>)}</tbody></table></div></div></div>{scanOpen&&<div className="modal"><div className="modalBox"><button className="x" onClick={()=>setScanOpen(false)}>×</button><h2>{uiText("تصوير باركود الجرد")}</h2><video id="smartBarcodeVideo" className="barcodeVideo" playsInline/><p className="muted">{uiText("وجّه الكاميرا نحو باركود المنتج.")}</p></div></div>}{countOpen&&<Modal onClose={()=>{if(!completingCount)setCountOpen(false)}} title={countProduct?`جرد: ${countProduct.name}`:uiText("جرد المخزون")}><p className="muted">{uiText("أدخل الكمية الفعلية لكل منتج. النظام يجمع رصيد دفعات المنتج تلقائياً.")}</p><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الرصيد بالنظام")}</th><th>{uiText("الموجود الفعلي على الرف")}</th><th>{uiText("الفرق")}</th><th>{uiText("إجمالي المبيع")}</th><th>{uiText("قيمة المبيعات")}</th></tr></thead><tbody>{items.map(it=><tr key={it.id}><td><b>{it.product_name}</b><small>{it.barcode||''}</small></td><td>{money(it.expected_quantity)}</td><td><input className="qtyInput smartCountQty" inputMode="decimal" type="text" min="0" value={qtyDrafts[it.id]??''} onChange={e=>setActualDraft(it,e.target.value)} disabled={completingCount} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();e.currentTarget.blur()}}} placeholder="0" aria-label={`الكمية الفعلية لـ ${it.product_name}`}/></td><td>{it.actual_quantity==null?'—':money(it.difference)}</td><td>{countProduct?money(countProduct.total_sold||0):'—'}</td><td>{countProduct?money(countProduct.total_sold_value||0)+' ل.س':'—'}</td></tr>)}</tbody></table></div><button className="primary full" onClick={complete} disabled={completingCount}>{completingCount?uiText("جارٍ اعتماد الجرد…"):uiText("اعتماد الجرد")}</button></Modal>}{disposal&&<Modal onClose={()=>setDisposal(null)} title={uiText("تسجيل إتلاف")}><label>{uiText("الكمية")}<input type="number" min="0.01" value={disposal.quantity} onChange={e=>setDisposal({...disposal,quantity:e.target.value})}/></label><label>{uiText("السبب")}<textarea value={disposal.reason} onChange={e=>setDisposal({...disposal,reason:e.target.value})}/></label><button className="primary full" onClick={disposeStock} disabled={disposingStock||loading}>{uiText("حفظ الإتلاف")}</button></Modal>}</>}

function Returns(){
 const [rows,setRows]=useState([]),[saleItemId,setSaleItemId]=useState(''),[qty,setQty]=useState(1),[reason,setReason]=useState('مرتجع من الزبون'),[showCustomer,setShowCustomer]=useState(false),[showSupplier,setShowSupplier]=useState(false),[saleItems,setSaleItems]=useState([]),[returnOptions,setReturnOptions]=useState([]),[supplierPurchase,setSupplierPurchase]=useState(''),[supplierMode,setSupplierMode]=useState('count_1'),[supplierSelected,setSupplierSelected]=useState([]),[supplierReason,setSupplierReason]=useState('مرتجع إلى المورد');
 const load=async()=>{const [r,s,o]=await Promise.all([supabase.rpc('admin_return_list'),supabase.rpc('admin_list_sale_items'),supabase.rpc('admin_supplier_return_options')]);if(r.error)throw r.error;if(s.error)throw s.error;if(o.error)throw o.error;setRows(r.data||[]);setSaleItems(s.data||[]);setReturnOptions(o.data||[])};useEffect(()=>{load().catch(e=>notify(e.message))},[]);
 const [customerReturn,savingCustomerReturn]=useSingleSubmission(async()=>{const n=Number(qty);if(!saleItemId)return notify('اختر صنف البيع');if(!Number.isFinite(n)||n<=0)return notify('أدخل كمية موجبة');try{const {error}=await supabase.rpc('admin_customer_return',{p_sale_item_id:saleItemId,p_quantity:n,p_reason:reason});if(error)throw error;setShowCustomer(false);setSaleItemId('');setQty(1);await load();notify('تم تسجيل مرتجع الزبون وإعادة الكمية للدفعة')}catch(e){notify(e.message||'تعذر تسجيل المرتجع')}});
 const purchases=[...new Map(returnOptions.map(x=>[x.purchase_id,x])).values()];
 const purchaseItems=returnOptions.filter(x=>x.purchase_id===supplierPurchase);
 const toggleItem=(item)=>{setSupplierSelected(cur=>{const exists=cur.find(x=>x.batch_id===item.batch_id);if(exists)return cur.filter(x=>x.batch_id!==item.batch_id);return [...cur,{batch_id:item.batch_id,quantity:1}]})};
 const selectedCount=supplierSelected.length;
 const [supplierReturn,savingSupplierReturn]=useSingleSubmission(async()=>{if(!supplierPurchase)return notify('اختر فاتورة الشراء');if(supplierMode!=='full'&&selectedCount===0)return notify('حدد منتجاً واحداً على الأقل');if(['count_1','count_2','count_3'].includes(supplierMode)&&selectedCount!==Number(supplierMode.split('_')[1]))return notify(`يجب تحديد ${Number(supplierMode.split('_')[1])} منتج`);const items=supplierSelected.map(x=>({...x,quantity:Number(x.quantity)}));if(items.some(x=>!Number.isFinite(x.quantity)||x.quantity<=0))return notify('كل كمية مرتجع يجب أن تكون موجبة');try{const {error}=await supabase.rpc('admin_supplier_return_bundle',{p_purchase_id:supplierPurchase,p_mode:supplierMode,p_items:items,p_reason:supplierReason});if(error)throw error;setShowSupplier(false);setSupplierPurchase('');setSupplierSelected([]);setSupplierMode('count_1');await load();notify('تم تسجيل مرتجع المورد وتحديث المخزون')}catch(e){notify(e.message||'تعذر تسجيل مرتجع المورد')}});
 return <><PageHead title={uiText("المرتجعات")} sub={uiText("مرتجع من الزبون أو مرتجع إلى المورد مع تحديث المخزون والتدقيق")} refresh={load} actions={<><button className="primary" onClick={()=>setShowCustomer(true)}>{uiText("مرتجع زبون")}</button><button className="secondaryAction" onClick={()=>setShowSupplier(true)}>{uiText("مرتجع للمورد")}</button></>}/><div className="tableWrap"><table><thead><tr><th>{uiText("النوع")}</th><th>{uiText("الدواء")}</th><th>{uiText("الكمية")}</th><th>{uiText("القيمة")}</th><th>{uiText("السبب")}</th><th>{uiText("التاريخ")}</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td>{r.return_type==='customer'?uiText("من الزبون"):uiText("إلى المورد")}</td><td>{r.product_name}</td><td>{money(r.quantity)}</td><td>{money(r.amount)}{uiText(" ل.س")}</td><td>{r.reason||'—'}</td><td>{localDateTime(r.created_at)}</td></tr>)}</tbody></table>{!rows.length&&<div className="emptyCart">{uiText("لا توجد مرتجعات.")}</div>}</div>{showCustomer&&<Modal onClose={()=>setShowCustomer(false)} title={uiText("مرتجع من الزبون")}><label>{uiText("صنف البيع")}<select value={saleItemId} onChange={e=>setSaleItemId(e.target.value)}><option value="">{uiText("اختر صنف البيع")}</option>{saleItems.map(x=><option key={x.id} value={x.id}>{x.product_name}{uiText(" — كمية ")}{x.quantity} — {localDateTime(x.created_at)}</option>)}</select></label><label>{uiText("الكمية")}<input type="number" min="0.01" value={qty} onChange={e=>setQty(e.target.value)}/></label><label>{uiText("السبب")}<textarea value={reason} onChange={e=>setReason(e.target.value)}/></label><button className="primary full" onClick={customerReturn} disabled={savingCustomerReturn||savingSupplierReturn}>{uiText("تسجيل المرتجع")}</button></Modal>}{showSupplier&&<Modal onClose={()=>setShowSupplier(false)} title={uiText("مرتجع إلى المورد")}><label>{uiText("فاتورة الشراء")}<select value={supplierPurchase} onChange={e=>{setSupplierPurchase(e.target.value);setSupplierSelected([])}}><option value="">{uiText("اختر فاتورة الشراء")}</option>{purchases.map(p=><option key={p.purchase_id} value={p.purchase_id}>{p.invoice_number||'بدون رقم'} — {p.supplier_name||'بدون مورد'} — {p.purchase_date||'—'}</option>)}</select></label>{supplierPurchase&&<><label>{uiText("نوع المرتجع")}<select value={supplierMode} onChange={e=>{setSupplierMode(e.target.value);setSupplierSelected([])}}><option value="full">{uiText("الدفعة/الفاتورة كاملة (المتوفر القابل للإرجاع)")}</option><option value="count_1">{uiText("منتج واحد")}</option><option value="count_2">{uiText("منتجان")}</option><option value="count_3">{uiText("ثلاثة منتجات")}</option><option value="selected">{uiText("منتجات محددة")}</option></select></label>{supplierMode!=='full'&&<div className="returnProductPicker">{purchaseItems.map(item=>{const chosen=supplierSelected.find(x=>x.batch_id===item.batch_id);return <div className={`returnProductOption ${chosen?'selected':''}`} key={item.batch_id}><button type="button" onClick={()=>toggleItem(item)}><b>{item.product_name}</b><small>{uiText("المتوفر: ")}{money(item.available_quantity)}{uiText(" • سعر النت: ")}{money(item.purchase_price)}{uiText(" ل.س • الصلاحية: ")}{item.expiry_date||'—'}</small></button>{chosen&&<input type="number" min="0.01" max={item.available_quantity} value={chosen.quantity} onChange={e=>setSupplierSelected(cur=>cur.map(x=>x.batch_id===item.batch_id?{...x,quantity:e.target.value}:x))}/>}</div>})}</div>}<label>{uiText("السبب")}<textarea value={supplierReason} onChange={e=>setSupplierReason(e.target.value)}/></label><button className="primary full" onClick={supplierReturn} disabled={savingCustomerReturn||savingSupplierReturn}>{uiText("تسجيل المرتجع")}</button></>}</Modal>}</>}
function AuditDetailsModal({log,close,actionLabel}){
 if(!log)return null;
 const [tab,setTab]=useState('summary');
 const d=log.details&&typeof log.details==='object'?log.details:{};
 const items=Array.isArray(d.items)?d.items:[];
 const labels={
  supplier_name:'اسم المورد',supplier_id:'معرّف المورد',invoice_number:'رقم الفاتورة',invoice_date:'تاريخ الفاتورة',total:'الإجمالي',items_count:'عدد الأصناف',notes:'ملاحظات',reason:'السبب',quantity:'الكمية',purchase_price:'سعر الشراء',sale_price:'سعر البيع',old_quantity:'الكمية السابقة',new_quantity:'الكمية الجديدة',net_difference:'صافي الفرق',amount:'القيمة',product_name:'اسم الدواء',batch_number:'رقم الدفعة',type:'نوع الحركة',signed_amount:'المبلغ بعد الإشارة',payment_method:'طريقة الدفع',previous_balance:'الرصيد السابق',new_balance:'الرصيد الجديد',mode:'نوع العملية',count_id:'معرّف الجرد',purchase_id:'معرّف الشراء',sale_id:'معرّف البيع',sale_item_id:'معرّف صنف البيع',debtor_name:'اسم المتدين',customer_name:'اسم العميل',cashbox_entry_id:'معرّف حركة الصندوق',supplier_payment_id:'معرّف دفعة المورد'
 };
 const action=actionLabel[log.action]||log.action||'تفاصيل العملية';
 const format=(k,v)=>{
  if(v==null||v==='')return '—';
  if(typeof v==='boolean')return v?'نعم':'لا';
  if(typeof v==='object')return JSON.stringify(v,null,2);
  if(['amount','total','purchase_price','sale_price','old_quantity','new_quantity','net_difference','quantity','signed_amount','previous_balance','new_balance'].includes(k)&&Number.isFinite(Number(v)))return `${money(v)} ل.س`;
  return String(v);
 };
 return <div className="modal" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div className="modalBox auditModal auditDetailsModal" dir="rtl">
  <button className="x" onClick={close}>×</button>
  <div className="auditModalHead"><div><span className="auditEyebrow">{uiText("سجل الأمان والتدقيق")}</span><h2>{action}</h2><p>{localDateTime(log.created_at)} • {log.entity_type||'—'}</p></div><FileText/></div>
  <div className="auditTabs" role="tablist"><button className={tab==='summary'?'active':''} onClick={()=>setTab('summary')}>{uiText("ملخص العملية")}</button><button className={tab==='items'?'active':''} onClick={()=>setTab('items')}>{uiText("الأصناف والدفعات ")}<b>{items.length}</b></button><button className={tab==='data'?'active':''} onClick={()=>setTab('data')}>{uiText("البيانات والتدقيق")}</button></div>
  {tab==='summary'&&<div className="auditSummaryPanel"><div className="auditHeroStat"><span>{uiText("نوع العملية")}</span><strong>{action}</strong></div><div className="auditHeroStat"><span>{uiText("التاريخ والوقت")}</span><strong>{localDateTime(log.created_at)}</strong></div><div className="auditHeroStat"><span>{uiText("نوع السجل")}</span><strong>{log.entity_type||'—'}</strong></div><div className="auditHeroStat"><span>{uiText("عدد الأصناف")}</span><strong>{items.length}</strong></div><div className="auditFieldGrid">{Object.entries(d).filter(([k])=>k!=='items').slice(0,8).map(([k,v])=><div className="auditField" key={k}><b>{labels[k]||k}</b><span>{format(k,v)}</span></div>)}</div></div>}
  {tab==='items'&&<div className="auditItemsPanel">{items.length?<div className="auditDetailCards">{items.map((it,i)=><div className="auditItemCard" key={i}><div className="auditItemTitle"><b>{it.product_name||'منتج غير معروف'}</b><span>#{i+1}</span></div><div className="auditItemGrid"><span><b>{uiText("رقم الدفعة")}</b>{it.batch_number||'—'}</span><span><b>{uiText("الكمية")}</b>{it.quantity??'—'}</span><span><b>{uiText("سعر الشراء")}</b>{it.purchase_price!=null?money(it.purchase_price)+' ل.س':'—'}</span><span><b>{uiText("سعر المبيع")}</b>{it.sale_price!=null?money(it.sale_price)+' ل.س':'—'}</span><span><b>{uiText("الصلاحية")}</b>{it.expiry_date||'—'}</span><span><b>{uiText("الباركود")}</b>{it.barcode||'—'}</span></div></div>)}</div>:<div className="auditEmptyState">{uiText("لا توجد أصناف أو دفعات مرتبطة بهذه العملية.")}</div>}</div>}
  {tab==='data'&&<div className="auditDataPanel"><div className="auditSectionTitle"><b>{uiText("البيانات المسجلة")}</b><span>{uiText("كل القيم كما سُجلت في سجل التدقيق")}</span></div>{Object.entries(d).filter(([k])=>k!=='items').map(([k,v])=><div className="auditField auditFieldWide" key={k}><b>{labels[k]||k}</b><span>{format(k,v)}</span></div>)}{!Object.keys(d).length&&<div className="auditEmptyState">{uiText("لا توجد تفاصيل إضافية لهذه العملية.")}</div>}</div>}
 </div></div>
}
function Security(){const [logs,setLogs]=useState([]),[err,setErr]=useState(''),[selected,setSelected]=useState(null),[health,setHealth]=useState(null),[integrity,setIntegrity]=useState(null),[healthBusy,setHealthBusy]=useState(false);const load=async()=>{setErr('');const {data,error}=await supabase.from('audit_logs').select('*').order('created_at',{ascending:false}).limit(150);if(error){setErr(error.message);throw error}
 const base=data||[];
 const ids=[...new Set(base.filter(r=>r.entity_type==='sale'&&r.entity_id).map(r=>r.entity_id))];
 let numbers={};
 if(ids.length){const result=await supabase.rpc('admin_sale_invoice_numbers_v1',{p_sale_ids:ids});if(!result.error)numbers=result.data||{};}
 setLogs(base.map(r=>({...r,sale_invoice_number:r.entity_type==='sale'?numbers[r.entity_id]||null:null})))};const checkHealth=async()=>{setHealthBusy(true);try{const [h,i]=await Promise.all([supabase.rpc('admin_system_healthcheck'),supabase.rpc('admin_financial_integrity_check')]);if(h.error)throw h.error;if(i.error)throw i.error;setHealth(h.data);setIntegrity(i.data)}catch(e){notify(e?.message||'تعذر إتمام فحص ترابط النظام')}finally{setHealthBusy(false)}};useEffect(()=>{load().catch(console.warn)},[]);const actionLabel={complete_sale:'إتمام بيع',admin_create_batch:'إضافة دفعة',admin_create_purchase:'إضافة فاتورة شراء',admin_delete_purchase:'حذف فاتورة شراء',create_public_order:'إنشاء طلب',admin_update_order_status:'تغيير حالة طلب',admin_delete_order:'حذف طلب',admin_delete_batch:'حذف دفعة',adjust_stock:'تعديل مخزون',admin_create_supplier:'إضافة مورد',admin_update_supplier:'تعديل مورد',admin_delete_supplier:'حذف مورد',inventory_count_complete:'اعتماد جرد',admin_dispose_stock:'إتلاف مخزون',customer_return:'مرتجع من الزبون',supplier_return:'مرتجع إلى المورد',admin_update_product_price:'تعديل أسعار منتج',supplier_payment:'دفعة لمورد',supplier_payment_currency_v2:'دفعة مورد بعملة مختارة',supplier_payment_advance_v3:'دفعة مورد ورصيد مقدم',supplier_advance_applied:'استخدام رصيد مقدم',purchase_with_supplier_advance:'شراء مع رصيد المورد',debtor_payment:'تحصيل دين',cashbox_entry:'حركة صندوق',cashbox_count:'جرد درج الكاشير',admin_create_debtor:'إضافة متدين'};return <><PageHead title={uiText("الأمان والتدقيق")} sub={uiText("صلاحيات الإدارة وسجل العمليات وفحص ترابط الحسابات")} refresh={load} actions={<button className="secondaryAction" onClick={checkHealth} disabled={healthBusy}><Activity/> {healthBusy?uiText("جارٍ الفحص…"):uiText("فحص ترابط النظام")}</button>}/>{health&&<div className="card securityHealthCard"><div className="cardHead"><div><h2>{uiText("حالة النظام")}</h2><p>{health.admin?uiText("جلسة الإدارة والصلاحيات سليمة"):uiText("تحقق من صلاحية الإدارة")}</p></div><span className={health.admin?'activePill':'mutedPill'}>{health.admin?uiText("سليم"):uiText("يحتاج تحقق")}</span></div><div className="detailGrid"><div><b>{uiText("الجداول الأساسية")}</b><span>{Object.values(health.tables||{}).filter(Boolean).length} / {Object.keys(health.tables||{}).length}</span></div><div><b>{uiText("الأعمدة الأساسية")}</b><span>{Object.values(health.columns||{}).filter(Boolean).length} / {Object.keys(health.columns||{}).length}</span></div><div><b>{uiText("الدوال الأساسية")}</b><span>{Object.values(health.functions||{}).filter(Boolean).length} / {Object.keys(health.functions||{}).length}</span></div></div>{integrity&&<div className="integrityChecksGrid">{[['مبيعات نقدية مرتبطة بالصندوق','missing_cash_sales'],['تحصيل ديون نقدي مرتبط بالصندوق','missing_cash_debtor_payments'],['دفعات موردين نقدية مرتبطة بالصندوق','missing_cash_supplier_payments'],['مرتجعات زبائن نقدية مرتبطة بالاسترداد','missing_customer_refunds'],['فواتير بيع بدون أصناف','sales_without_items'],['فواتير شراء بدون أصناف','purchases_without_items'],['دفعات موردين بدون توزيع على فاتورة','supplier_payments_without_allocations'],['مرتجعات بدون حركة مخزون','returns_without_stock_movement'],['تعارض أرصدة فواتير الموردين','purchase_balance_mismatches'],['تطابق دفعات الموردين مع الصندوق','supplier_payment_cash_mismatches'],['توزيع دفعات الموردين بالكامل','supplier_payment_allocation_mismatches'],['سلامة الدفعات المقدمة واستخدامها','supplier_advance_invalid_balances']].map(([label,key])=><div key={key}><span>{label}</span><b className={Number(integrity[key]||0)===0?'good':'bad'}>{Number(integrity[key]||0)===0?uiText("سليم"):integrity[key]}</b></div>)}</div>}</div>}
 <div className="card securityIntro"><h2>{uiText("حماية النظام")}</h2><p>{uiText("الوصول الإداري يعتمد على Supabase Auth ودور الإدارة. كل عملية مالية مهمة يجب أن ترتبط بالمخزون أو الصندوق أو الذمم وسجل التدقيق حسب نوعها.")}</p></div>{err&&<div className="error" style={{marginTop:12}}>{err}</div>}<div className="tableWrap"><table><thead><tr><th>{uiText("العملية")}</th><th>{uiText("نوع السجل")}</th><th>{uiText("التاريخ والوقت")}</th><th>{uiText("التفاصيل")}</th></tr></thead><tbody>{logs.map(r=><tr key={r.id}><td>{actionLabel[r.action]||r.action||'—'}{r.sale_invoice_number&&<div style={{fontWeight:700}}>{uiText("فاتورة بيع رقم ")}{r.sale_invoice_number}</div>}</td><td>{r.entity_type||'—'}</td><td>{localDateTime(r.created_at)}</td><td className="auditDetails"><button type="button" className="auditDocBtn" title={uiText("فتح تفاصيل العملية")} aria-label={uiText("فتح تفاصيل العملية")} onClick={(e)=>{e.stopPropagation();setSelected({...r,details:{...(r.details||{}),...(r.sale_invoice_number?{invoice_number:r.sale_invoice_number}:{})}})}}><FileText size={18}/><span>{uiText("التفاصيل")}</span></button></td></tr>)}</tbody></table>{!logs.length&&!err&&<div className="emptyCart">{uiText("لا توجد عمليات مسجلة بعد.")}</div>}</div>{selected&&<AuditDetailsModal log={selected} close={()=>setSelected(null)} actionLabel={actionLabel}/>}</>}

function Login({onSignIn}){
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[err,setErr]=useState('');
 const [recoveryMessage,setRecoveryMessage]=useState('');
 const [requestRecovery,recoveryBusy]=useSingleSubmission(async()=>{
   setRecoveryMessage('');
   if(!email.trim()){setRecoveryMessage(uiText('أدخل بريد الحساب أولاً.'));return;}
   try{
     const {error}=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo:window.location.origin+'/'});
     setRecoveryMessage(uiText(error?'تعذّر إرسال طلب الاسترداد. حاول مجدداً.':'إذا كان البريد مرتبطاً بحساب فستصلك رسالة الاسترداد.'));
   }catch{setRecoveryMessage(uiText('تعذّر الاتصال بخدمة الاسترداد.'));}
 });
 const [passwordVisible,setPasswordVisible]=useState(false);
 const [animationRun,setAnimationRun]=useState(0);
 const [submitLogin,busy]=useSingleSubmission(async()=>{
  setErr('');
  const {error}=await onSignIn({email,password});
  if(error)setErr(error.message);
 });
 return <main className="publicLogin publicEmeraldLogin publicCapsuleGateway" dir={getSystemDirection()}>
  <a href="#home" className="publicBack">{uiText("العودة للموقع ")}<ChevronLeft size={17} aria-hidden="true"/></a>
  <div className="publicLoginStage">
   <div className="gatewayLayout">
    <div className="publicLoginIdentity">
     <img src="/logo.png" alt={CFG.name} width="80" height="80"/>
     <strong>{CFG.name}</strong>
    </div>
   <div className="gatewayFormStage">
   <div className="gatewayFrame" aria-hidden="true"/>
   <form className="publicLoginCard" onSubmit={e=>{e.preventDefault();submitLogin()}} aria-labelledby="admin-login-title">
    <div className="publicLoginFields">
     <h1 id="admin-login-title">{uiText("دخول الإدارة")}</h1>
     <label htmlFor="admin-login-email">{uiText("البريد الإلكتروني")}<span className="publicLoginField"><Mail size={18} aria-hidden="true"/><input id="admin-login-email" type="email" dir="ltr" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} required/></span></label>
     <label htmlFor="admin-login-password">{uiText("كلمة المرور")}<span className="publicLoginField"><ShieldCheck size={18} aria-hidden="true"/><input id="admin-login-password" type={passwordVisible?'text':'password'} dir="ltr" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required/><button type="button" className="gatewayPasswordToggle" aria-controls="admin-login-password" aria-pressed={passwordVisible} onClick={()=>setPasswordVisible(value=>!value)}>{passwordVisible?uiText("إخفاء"):uiText("إظهار")}</button></span></label>
     <button type="button" onClick={requestRecovery} disabled={busy||recoveryBusy}>{uiText("نسيت كلمة المرور")}</button><a href="/?workspace=recover">{uiText("استرداد بالبريد الاحتياطي")}</a><a href="/?workspace=staff">{uiText("دخول الموظفين والدعم")}</a>
     {recoveryMessage&&<p role="status">{recoveryMessage}</p>}
     {err&&<div className="error" role="alert">{err}</div>}
     <button className="publicPrimary" type="submit" disabled={busy}><span>{busy?uiText("جارٍ الدخول…"):uiText("الدخول إلى لوحة الإدارة")}</span><ChevronLeft size={18} aria-hidden="true"/></button>
    </div>
   </form>
   <div key={animationRun} className="gatewayAnimation" aria-hidden="true">
   <div className="publicLoginParticles">
    {Array.from({length:24},(_,i)=>{
     const side=Math.floor(i/6), step=(i%6)/5;
     const x=side===0?step*100:side===1?100:side===2?(1-step)*100:0;
     const y=side===0?0:side===1?step*100:side===2?100:(1-step)*100;
     return <i key={i} style={{'--particle-x':`${x}%`,'--particle-y':`${y}%`,'--particle-delay':`${550+(i%6)*48}ms`}}/>;
    })}
   </div>
   <div className="publicLoginCapsule" aria-hidden="true">
    <span className="publicCapsuleHalf publicCapsuleRight"><span>{CFG.name}</span></span>
    <span className="publicCapsuleHalf publicCapsuleLeft"><img src="/logo.png" alt=""/></span>
   </div>
   </div>
   </div>
   </div>
   <button type="button" className="gatewayReplay" onClick={()=>setAnimationRun(value=>value+1)}><RefreshCw size={15} aria-hidden="true"/>{uiText(" إعادة حركة الدخول")}</button>
  </div>
 </main>;
}
function AdminWelcome({owner,onContinue,startup=false}){
 const duration=4200;
 useEffect(()=>{
  if(!onContinue)return;
  const timer=window.setTimeout(onContinue,window.matchMedia('(prefers-reduced-motion: reduce)').matches?1000:duration);
  return()=>window.clearTimeout(timer);
 },[onContinue]);
 const moveLight=event=>{
  if(event.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const screen=event.currentTarget;
  const bounds=screen.getBoundingClientRect();
  screen.style.setProperty('--welcome-light-x',`${event.clientX-bounds.left}px`);
  screen.style.setProperty('--welcome-light-y',`${event.clientY-bounds.top}px`);
 };
 return <main className={startup?"publicLogin pharmacyWelcome startupWelcome":"publicLogin pharmacyWelcome"} dir="rtl" onPointerMove={moveLight} style={{'--welcome-duration':`${duration}ms`}}>
  <div className="pharmacyWelcomeScenery" aria-hidden="true"><i/><i/><i/></div>
  <div className="pharmacyWelcomeContent">
   <div className="pharmacyWelcomeEmblem" aria-hidden="true">
    <span className="pharmacyWelcomeHalo"/>
    <span className="pharmacyWelcomeSeal"/>
    <div className="welcomeOpeningCapsule"><i/><i/></div>
    <div className="welcomePellets">
     {Array.from({length:12},(_,i)=><i key={i} style={{'--angle':`${i*30}deg`,'--delay':`${640+i*32}ms`}}/>)}
    </div>
    <img src="/logo.png" alt="" width="108" height="108"/>
   </div>
   <div className="pharmacyWelcomeMessage" role="status">
    <h1>{startup?uiText("أهلاً بك في صيدلية عبدالهادي"):owner?<><span>{uiText("أهلاً بك، مديرنا")}</span><strong>{uiText("دكتور نصر")}</strong></>:uiText("أهلاً بك في إدارة الصيدلية")}</h1>
    {startup&&<p className="startupStatus">{uiText("جاري تشغيل النظام…")}</p>}
   </div>
  </div>
 </main>;
}

const ownerEmail='drnaser@pharmahadi.com';
const isAdminSession=session=>session?.user?.email===ownerEmail||session?.user?.app_metadata?.role==='admin'||['system_owner','system_admin'].includes(session?.user?.app_metadata?.system_role);

function Root(){
 useSystemLanguage();
 const recovery=React.useSyncExternalStore(managerRecovery.subscribe,managerRecovery.getState,managerRecovery.getState);
 useEffect(()=>{
   if(recovery!=='pending')return;
   const timer=setTimeout(()=>managerRecovery.timeout(),12000);
   return ()=>clearTimeout(timer);
 },[recovery]);
 const finishRecovery=()=>{
   managerRecovery.reset();window.history.replaceState(null,'',window.location.pathname+'#admin');
 };
 const [session,setSession]=useState(null);
 const [checked,setChecked]=useState(false);
 const [opening,setOpening]=useState(true);
 useEffect(()=>{const timer=setTimeout(()=>setOpening(false),850);return()=>clearTimeout(timer);},[]);
 const [welcome,setWelcome]=useState(false);
 const signingIn=useRef(false);
 const continueToAdmin=React.useCallback(()=>setWelcome(false),[]);

 useEffect(()=>{
  let alive=true;
  if(!supabase){setChecked(true);return;}
  (async()=>{
   const {data}=await supabase.auth.getSession();
   let current=data?.session||null;
   if(current?.user?.email===ownerEmail&&current.user.app_metadata?.role!=='admin'){
    try{const result=await supabase.auth.refreshSession();current=result.data?.session||current}catch{}
   }
   if(alive){setSession(current);setChecked(true);}
  })();
  const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,current)=>{
   if(!signingIn.current)setSession(current);
   if(!current)setWelcome(false);
  });
  return()=>{alive=false;subscription.unsubscribe()};
 },[]);

 const signIn=async credentials=>{
  signingIn.current=true;
  try{
   const result=await supabase.auth.signInWithPassword(credentials);
   if(!result.error){
    setWelcome(isAdminSession(result.data?.session));
    setSession(result.data?.session||null);
   }
   return result;
  }finally{signingIn.current=false;}
 };
 if(recovery==='ready')return <RecoveryPasswordForm auth={supabase.auth} enabled recoveryState={recovery} onDone={finishRecovery} onRestart={finishRecovery}/>;
 if(recovery==='pending')return <Splash/>;
 if(recovery==='failed'||recovery==='invalid')return <main className="login"><p role="alert">{uiText("تعذّر التحقق من رابط الاسترداد.")}</p><button onClick={finishRecovery}>{uiText("العودة إلى الدخول")}</button></main>;
 if(!checked||(opening&&isAdminSession(session)))return <AdminWelcome startup/>;
 if(isAdminSession(session)){
  if(welcome)return <AdminWelcome owner={session.user.email===ownerEmail} onContinue={continueToAdmin}/>;
  return <Admin onLogout={()=>supabase.auth.signOut()}/>;
 }
 return <CustomerOrLogin onSignIn={signIn}/>;
}
function CustomerOrLogin({onSignIn}){
 const [login,setLogin]=useState(()=>location.hash==='#admin');
 useEffect(()=>{
  const sync=()=>{setLogin(location.hash==='#admin');if(location.hash==='#admin'||location.hash==='#home')window.scrollTo(0,0)};
  window.addEventListener('hashchange',sync);
  return()=>window.removeEventListener('hashchange',sync);
 },[]);
 return login?<Login onSignIn={onSignIn}/>:<Customer/>;
}
createRoot(document.getElementById('root')).render(<><AppErrorBoundary>{workspace==='staff'?<Staff Shell={Admin}/>:['recover','mail'].includes(workspace)?<Recovery/>:<Root/>}</AppErrorBoundary><SmartToastHost/></>);


:uiText("ل.س")}{Number(x.line_discount_percent)>0&&<small className="muted">{`حسم ${money(x.line_discount_percent)}٪ — الصافي ${money(Number(x.purchase_price)*(1-Number(x.line_discount_percent)/100))}`}</small>}</td><td>{money(x.sale_price)} {x.sale_currency==='USD'?'$':uiText("ل.س")}</td><td><div className="purchaseDetailCurrencyEdit"><select aria-label={`عملة بيع ${x.product_name}`} disabled={detailCurrencySaving!==null} value={detailCurrencyDrafts[x.id]||x.sale_currency||'SYP'} onChange={e=>setDetailCurrencyDrafts(v=>({...v,[x.id]:e.target.value}))}><option value="SYP">{uiText("ليرة سورية")}</option><option value="USD">{uiText("دولار USD")}</option></select><button type="button" className="secondaryAction" disabled={detailCurrencySaving!==null||(detailCurrencyDrafts[x.id]||x.sale_currency||'SYP')===(x.sale_currency||'SYP')} onClick={()=>saveDetailSaleCurrency(x)}>{detailCurrencySaving===x.id?uiText("جارٍ الحفظ…"):uiText("حفظ العملة")}</button></div></td><td>{x.expiry_date||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("وصول استلام الدفعات")}</h3><div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ")}</th><th>{uiText("رقم وصل الاستلام")}</th></tr></thead><tbody>{(detail.payments||[]).map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{getReceipt(p.notes)||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("دفعات الفاتورة")}</h3>{(detail.payments||[]).length?<div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ والساعة")}</th><th>{uiText("المحسوم من الفاتورة")}</th><th>{uiText("إجمالي الدفعة الأصلية")}</th><th>{uiText("سعر الصرف")}</th><th>{uiText("طريقة الدفع")}</th><th>{uiText("ملاحظات")}</th></tr></thead><tbody>{detail.payments.map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{p.from_advance&&<small className="supplierCreditBadge">{uiText("مستخدم من دفعة مقدمة")}</small>}{Number(p.advance_created)>0&&<small className="supplierCreditBadge">{uiText("رصيد زائد ")}{supplierMoney(p.advance_created)}</small>}{supplierMoney(p.amount)} {detail.currency==='USD'?'$':uiText("ل.س")}</td><td>{supplierMoney(p.tender_amount??p.amount)} {(p.tender_currency||p.currency||detail.currency)==='USD'?'$':uiText("ل.س")}<small>{uiText("قد تكون موزعة على عدة فواتير")}</small></td><td>{supplierMoney(p.tender_fx_rate??p.fx_rate)}</td><td>{p.payment_method==='cash'?uiText("نقداً — خرج من الصندوق"):uiText("طريقة أخرى")}</td><td>{p.notes||'—'}</td></tr>)}</tbody></table></div>:<div className="emptyCart">{uiText("لم تسجل دفعة لهذه الفاتورة.")}</div>}<div className="purchaseAuditNote">{uiText("الدفع النقدي المسجل هنا مرتبط بحركة خروج من الصندوق وسجل التدقيق عبر نظام المحاسبة.")}</div></Modal>}
 </>}

function Customers(){
 const [rows,setRows]=useState([]),[selected,setSelected]=useState(null),[busy,setBusy]=useState(false),[q,setQ]=useState('');
 const load=async()=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_customer_profiles');if(error)throw error;setRows(data||[])}catch(e){notify(e.message||'تعذر تحميل العملاء')}finally{setBusy(false)}};
 useEffect(()=>{load()},[]);
 const open=async r=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_customer_history',{p_customer_id:r.id});if(error)throw error;setSelected(data)}catch(e){notify(e.message||'تعذر تحميل سجل العميل')}finally{setBusy(false)}};
 const filtered=rows.filter(r=>(`${r.name||''} ${r.phone||''} ${r.address||''}`).toLowerCase().includes(q.toLowerCase()));
 return <><PageHead title={uiText("العملاء")} sub={uiText("ملفات العملاء، الطلبات السابقة وإجمالي الإنفاق")} refresh={load}/><div className="toolbar"><div className="search"><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder={uiText("ابحث بالاسم أو الهاتف…")}/></div></div><div className="tableWrap"><table><thead><tr><th>{uiText("الاسم")}</th><th>{uiText("الهاتف")}</th><th>{uiText("الطلبات")}</th><th>{uiText("إجمالي المشتريات")}</th><th>{uiText("آخر طلب")}</th><th>{uiText("الملف")}</th></tr></thead><tbody>{filtered.map(r=><tr key={r.id}><td><b>{r.name||'—'}</b><small>{r.address||''}</small></td><td>{r.phone||'—'}</td><td>{r.orders_count||0}</td><td>{money(r.total_spent)}{uiText(" ل.س")}</td><td>{r.last_order_at?localDateTime(r.last_order_at):'—'}</td><td><button className="iconBtn" onClick={()=>open(r)}><FileText/></button></td></tr>)}</tbody></table>{!filtered.length&&<div className="emptyCart">{uiText("لا يوجد عملاء مطابقون.")}</div>}</div>{selected&&<Modal onClose={()=>setSelected(null)} title={`ملف العميل: ${selected.customer?.name||'—'}`}><div className="detailGrid"><div><b>{uiText("الهاتف")}</b><span>{selected.customer?.phone||'—'}</span></div><div><b>{uiText("العنوان")}</b><span>{selected.customer?.address||'—'}</span></div></div><h3>{uiText("الطلبات السابقة")}</h3>{(selected.orders||[]).length?<div className="tableWrap"><table><thead><tr><th>{uiText("الطلب")}</th><th>{uiText("التاريخ")}</th><th>{uiText("الحالة")}</th><th>{uiText("الإجمالي")}</th></tr></thead><tbody>{selected.orders.map(o=><tr key={o.id}><td>{o.public_code||String(o.id).slice(0,8)}</td><td>{localDateTime(o.created_at)}</td><td>{o.status}</td><td>{money(o.total)}{uiText(" ل.س")}</td></tr>)}</tbody></table></div>:<div className="emptyCart">{uiText("لا توجد طلبات سابقة.")}</div>}</Modal>}</>}

async function readPages(query){
 const pageSize=500;
 const rows=[];
 for(let offset=0;;offset+=pageSize){
  const {data,error}=await query(offset,offset+pageSize-1);
  if(error)throw error;
  const page=Array.isArray(data)?data:[];
  rows.push(...page);
  if(page.length<pageSize)return rows;
 }
}

function SmartInventory(){
 const [reorder,setReorder]=useState([]),[batches,setBatches]=useState([]),[loading,setLoading]=useState(false),[disposal,setDisposal]=useState(null),[countOpen,setCountOpen]=useState(false),[countId,setCountId]=useState(null),[items,setItems]=useState([]),[qtyDrafts,setQtyDrafts]=useState({}),[productQ,setProductQ]=useState(''),[productResults,setProductResults]=useState([]),[scanOpen,setScanOpen]=useState(false),[selectedProduct,setSelectedProduct]=useState(null),[lastCountResult,setLastCountResult]=useState(null);
 const [loadErrors,setLoadErrors]=useState([]),[searchState,setSearchState]=useState('idle');
 const searchInput=useRef(null);
 const [countProduct,setCountProduct]=useState(null);
 const countSession=useRef(null);
 const load=async()=>{
  setLoading(true);
  setLoadErrors([]);
  const today=new Date();
  const expiryLimit=new Date(today);
  expiryLimit.setDate(today.getDate()+30);
  const sections=[
   ['اقتراحات إعادة الطلب',()=>readPages((from,to)=>supabase.rpc('admin_reorder_recommendations')
    .gt('reorder_level',0).order('current_stock').order('product_name').order('product_id').range(from,to)),setReorder],
   ['الدفعات المنتهية والقريبة من الانتهاء',()=>readPages((from,to)=>supabase.rpc('admin_get_inventory')
    .gt('quantity',0).lte('expiry_date',localDateKey(expiryLimit)).order('expiry_date').order('batch_id').range(from,to)),setBatches],
   ['نتيجة آخر جرد',async()=>{
    const {data,error}=await supabase.rpc('admin_latest_inventory_count_result');
    if(error)throw error;
    return data;
   },setLastCountResult]
  ];
  const results=await Promise.allSettled(sections.map(async([,fetchSection,update])=>update(await fetchSection())));
  setLoadErrors(results.flatMap((result,i)=>result.status==='rejected'
   ? [sections[i][0]+' — '+(result.reason?.message||'تعذر التحميل')] : []));
  setLoading(false);
 };
 useEffect(()=>{load()},[]);

 const selectProduct=product=>{
  setSelectedProduct(product);
  setProductQ(product.barcode||product.name||'');
  setProductResults([]);
  setSearchState('idle');
 };
 const changeProductQuery=value=>{
  setSelectedProduct(null);
  setProductQ(value);
  setProductResults([]);
  setSearchState(value.trim()?'loading':'idle');
 };
 useEffect(()=>{
  const q=productQ.trim();
  if(!q||selectedProduct)return;
  let current=true;
  const timer=setTimeout(async()=>{
   try{
    const {data,error}=await supabase.rpc('admin_search_inventory_products',{p_query:q});
    if(error)throw error;
    if(!current)return;
    const rows=Array.isArray(data)?data:[];
    setProductResults(rows);
    setSearchState(rows.length?'ready':'empty');
    const barcodeCandidate=q.length>=4&&/^[0-9A-Za-z_-]+$/.test(q);
    if(barcodeCandidate&&rows.length){
     const exact=rows.find(row=>row.barcode===q);
     if(exact){selectProduct(exact);return;}
     const {data:id}=await supabase.rpc('admin_resolve_product_barcode',{p_barcode:q});
     if(current&&id){
      const match=rows.find(row=>row.id===id);
      if(match)selectProduct(match);
     }
    }
   }catch(error){
    if(current)setSearchState('error');
   }
  },150);
  return()=>{current=false;clearTimeout(timer)};
 },[productQ,selectedProduct]);
 const handleProductSearchKeyDown=e=>{
  if(e.key==='Enter'){
   e.preventDefault();
   if(productResults.length)selectProduct(productResults[0]);
  }
 };
 const startScan=async()=>{if(!('BarcodeDetector' in window))return notify('المتصفح لا يدعم تصوير الباركود. أدخل الباركود في البحث أو استخدم قارئ باركود USB.');setScanOpen(true);try{const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});const video=document.getElementById('smartBarcodeVideo');video.srcObject=stream;await video.play();const detector=new BarcodeDetector({formats:['ean_13','ean_8','code_128','upc_a','upc_e']});const id=setInterval(async()=>{if(!document.getElementById('smartBarcodeVideo')){stream.getTracks().forEach(t=>t.stop());clearInterval(id);return}try{const codes=await detector.detect(video);if(codes[0]?.rawValue){clearInterval(id);stream.getTracks().forEach(t=>t.stop());setScanOpen(false);changeProductQuery(codes[0].rawValue)}}catch{}},450)}catch{setScanOpen(false);notify('تعذر تشغيل الكاميرا. تحقق من صلاحيتها.')}};
 const startingCountLock=useRef(false);
 const startCount=async product=>{
  if(startingCountLock.current)return;
  startingCountLock.current=true;
  try{
   await openCount(product);
  }finally{
   startingCountLock.current=false;
  }
 };
 const openCount=async product=>{
  const productId=product?.id??null;
  if(!countSession.current||countSession.current.productId!==productId){
   const rpc=product?'admin_start_product_inventory_count':'admin_start_inventory_count';
   const args=product
    ? {p_product_id:product.id,p_notes:`جرد منفرد: ${product.name}`}
    : {p_notes:'جرد شامل'};
   const {data,error}=await supabase.rpc(rpc,args);
   if(error)throw error;
   if(!data)throw new Error('تعذر إنشاء جلسة الجرد');
   countSession.current={id:data,productId};
  }
  const id=countSession.current.id;
  const rows=await readPages((from,to)=>supabase.rpc('admin_inventory_count_items',{p_count_id:id})
   .order('product_name').order('id').range(from,to));
  if(!rows.length)throw new Error('لا توجد مواد ضمن جلسة الجرد');
  setCountId(id);
  setCountProduct(product);
  setItems(rows);
  setQtyDrafts(Object.fromEntries(rows.map(row=>[row.id,row.actual_quantity==null?'':String(row.actual_quantity)])));
  setCountOpen(true);
 };
 const [startProductCount,startingProductCount]=useSingleSubmission(async()=>{
  if(selectedProduct)await startCount(selectedProduct);
 });
 const [startFullCount,startingFullCount]=useSingleSubmission(async()=>{
  await startCount(null);
 });
 const startingCount=startingProductCount||startingFullCount;
 const setActualDraft=(it,v)=>{if(!/^\d*(?:\.\d*)?$/.test(v))return;setQtyDrafts(d=>({...d,[it.id]:v}));setItems(x=>x.map(i=>i.id===it.id?{...i,actual_quantity:v===''?null:Number(v),difference:v===''?null:Number(v)-Number(i.expected_quantity||0)}:i))};
 const saveActual=async(it)=>{const raw=qtyDrafts[it.id]??'';if(raw==='')return false;const n=Number(raw);if(!Number.isFinite(n)||n<0)return false;const {error}=await supabase.rpc('admin_set_inventory_count_actual',{p_item_id:it.id,p_actual:n});if(error){notify(error.message);return false}return true};
 const [complete,completingCount]=useSingleSubmission(async()=>{if(items.some(x=>{const value=qtyDrafts[x.id]??'';return value===''||!Number.isFinite(Number(value))||Number(value)<0}))return notify('أدخل الكمية الفعلية لكل منتج. الصفر مسموح.');try{for(let i=0;i<items.length;i+=8){const saved=await Promise.all(items.slice(i,i+8).map(saveActual));if(saved.includes(false))throw new Error('تعذر حفظ إحدى كميات الجرد');}const {data,error}=await supabase.rpc('admin_complete_inventory_count',{p_count_id:countId});if(error)throw error;countSession.current=null;setCountOpen(false);const readResult=async(name)=>{try{return await supabase.rpc(name,{p_count_id:countId})}catch(error){return {error}}};const [result,salesSnap]=await Promise.all([readResult('admin_inventory_count_result'),readResult('admin_inventory_count_sales_summary')]);const salesRows=Array.isArray(salesSnap.data)?salesSnap.data:[];const salesMap=new Map(salesRows.map(x=>[x.product_id,x]));if(result.error){console.warn('تعذر جلب نتيجة الجرد المحفوظة:',result.error.message);const fallbackRows=items.reduce((acc,it)=>{const key=it.product_id||it.batch_id||it.id;const before=Number(it.expected_quantity||0);const after=Number(it.actual_quantity||0);const existing=acc.find(x=>x.product_id===key);if(existing){existing.before_quantity+=before;existing.after_quantity+=after;existing.expected_after_sales=Math.max(0,existing.before_quantity-Number(existing.sold_quantity||0));existing.difference=existing.after_quantity-existing.expected_after_sales;existing.result=existing.difference===0?'matched':existing.difference<0?'shortage':'surplus';existing.batch_count+=1}else{const snap=salesMap.get(key)||{};const sold=Number(snap.sold_quantity||0);const expected=Math.max(0,before-sold);const difference=after-expected;acc.push({product_id:key,product_name:it.product_name,barcode:it.barcode||'',before_quantity:before,sold_quantity:sold,sales_value:Number(snap.sales_value||0),invoice_count:Number(snap.invoice_count||0),expected_after_sales:expected,after_quantity:after,difference,result:difference===0?'matched':difference<0?'shortage':'surplus',batch_count:1})}return acc},[]);setLastCountResult({count_id:countId,mode:countProduct?'single_product':'full',completed_at:new Date().toISOString(),summary:{total:fallbackRows.length,matched:fallbackRows.filter(x=>x.result==='matched').length,shortage:fallbackRows.filter(x=>x.result==='shortage').length,surplus:fallbackRows.filter(x=>x.result==='surplus').length,net_difference:fallbackRows.reduce((a,x)=>a+x.difference,0),sales_value:fallbackRows.reduce((a,x)=>a+Number(x.sales_value||0),0)},rows:fallbackRows})}else{const payload=result.data||null;if(payload?.rows){payload.rows=payload.rows.map(x=>({...x,sales_value:Number(salesMap.get(x.product_id)?.sales_value||0),invoice_count:Number(salesMap.get(x.product_id)?.invoice_count||0)}));payload.summary={...(payload.summary||{}),sales_value:payload.rows.reduce((a,x)=>a+Number(x.sales_value||0),0)}}setLastCountResult(payload)}setCountOpen(false);setSelectedProduct(null);setProductQ('');setItems([]);setQtyDrafts({});await load();notify('تم اعتماد الجرد');window.scrollTo({top:0,behavior:'smooth'});}catch(e){notify(e.message||'تعذر اعتماد الجرد')}});
 const [disposeStock,disposingStock]=useSingleSubmission(async()=>{if(!disposal)return;const {error}=await supabase.rpc('admin_dispose_stock',{p_batch_id:disposal.id,p_quantity:Number(disposal.quantity),p_reason:disposal.reason||'تالف/منتهي الصلاحية'});if(error)return notify(error.message);setDisposal(null);await load()});
 const today=localDateKey(new Date());
 const exp=batches.filter(x=>x.expiry_date>=today);
 const expired=batches.filter(x=>x.expiry_date<today);
 const resultRows=lastCountResult?.rows||[], resultSummary=lastCountResult?.summary||{};
 const resultLabel=(r)=>r==='matched'?'مطابق':r==='shortage'?'نقص':'زيادة';
 const resultClass=(r)=>r==='matched'?'good':r==='shortage'?'bad':'warn';
 return <><PageHead title={uiText("المخزون الذكي")} sub={uiText("إعادة الطلب + جرد كامل أو جرد منتج واحد بالاسم أو الباركود")} refresh={load} actions={<><button className="secondaryAction" onClick={()=>searchInput.current?.focus()}>{uiText("جرد منتج محدد")}</button><button className="primary" onClick={startFullCount} disabled={startingCount||completingCount}><Sparkles/> {startingFullCount?uiText("جارٍ بدء الجرد…"):uiText("جرد شامل")}</button></>}/><div className="card singleCountBox"><div className="cardHead"><div><h2>{uiText("🔎 جرد منتج محدد")}</h2><p>{uiText("ابحث باسم الدواء أو المادة الفعالة أو امسح الباركود ثم اعمل جرد لهذا المنتج فقط.")}</p></div><ScanLine/></div><div className="search"><Search/><input ref={searchInput} value={productQ} onChange={e=>changeProductQuery(e.target.value)} disabled={startingCount||completingCount} onKeyDown={handleProductSearchKeyDown} placeholder={uiText("اسم الدواء أو المادة الفعالة أو الباركود…")} autoComplete="off"/><button className="scanBtn" onClick={startScan}><ScanLine/>{uiText(" باركود")}</button></div>{searchState==='loading'&&<p role="status">{uiText("جارٍ البحث…")}</p>}{searchState==='empty'&&<p>{uiText("ما في منتج مطابق للبحث.")}</p>}{searchState==='error'&&<p role="alert">{uiText("تعذر البحث. أعد إدخال الاسم أو الباركود.")}</p>}{productResults.length&&!selectedProduct?<div className="smartSearchResults">{productResults.map(p=><button key={p.id} disabled={startingCount||completingCount} onClick={()=>selectProduct(p)}><b>{p.name}</b><span>{p.active_ingredient||'—'} • {p.barcode||'بدون باركود'}{uiText(" • الرصيد ")}{money(p.stock)}</span></button>)}</div>:null}{selectedProduct&&<div className="selectedProduct"><div><b>{selectedProduct.name}</b><span>{selectedProduct.barcode||'—'}{uiText(" • الرصيد الحالي ")}{money(selectedProduct.stock)}{uiText(" • إجمالي الداخل ")}{money(selectedProduct.total_received||0)}{uiText(" • إجمالي المبيع ")}{money(selectedProduct.total_sold||0)}</span></div><button className="primary" onClick={startProductCount} disabled={startingCount||completingCount}>{startingProductCount?uiText("جارٍ بدء الجرد…"):uiText("بدء جرد هذا المنتج")}</button><button className="secondaryAction" disabled={startingCount||completingCount} onClick={()=>changeProductQuery('')}>{uiText("إلغاء")}</button></div>}</div>{loadErrors.length>0&&<div className="error" role="alert">{loadErrors.join(" | ")}</div>}{lastCountResult&&<div className="card smartCountResultCard"><div className="cardHead"><div><h2>{uiText("📋 نتيجة آخر جرد")}</h2><p>{lastCountResult.mode==='single_product'?uiText("جرد منتج محدد"):uiText("جرد شامل")}{uiText(" • المباع = إجمالي ما بيع من جميع دفعات المنتج خلال فترة الجرد • بدأ ")}{localDateTime(lastCountResult.started_at)}{uiText(" • اعتمد ")}{localDateTime(lastCountResult.completed_at)}</p></div><span className="activePill">{uiText("تم الاعتماد")}</span></div><div className="smartCountSummary"><div><span>{uiText("المواد المجردة")}</span><b>{resultSummary.total||0}</b></div><div><span>{uiText("مطابق")}</span><b className="good">{resultSummary.matched||0}</b></div><div><span>{uiText("نقص")}</span><b className="bad">{resultSummary.shortage||0}</b></div><div><span>{uiText("زيادة")}</span><b className="warn">{resultSummary.surplus||0}</b></div><div><span>{uiText("صافي الفرق")}</span><b className={Number(resultSummary.net_difference||0)===0?'good':Number(resultSummary.net_difference||0)<0?'bad':'warn'}>{money(resultSummary.net_difference||0)}</b></div><div><span>{uiText("إجمالي قيمة المبيعات")}</span><b>{money(resultSummary.sales_value||0)}{uiText(" ل.س")}</b></div></div><div className="tableWrap smartCountResultTable"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("قبل الجرد")}</th><th>{uiText("إجمالي المباع أثناء الجرد")}</th><th>{uiText("قيمة المبيعات")}</th><th>{uiText("المتوقع بعد البيع")}</th><th>{uiText("الفعلي بعد الجرد")}</th><th>{uiText("الفرق")}</th><th>{uiText("النتيجة")}</th></tr></thead><tbody>{resultRows.map(r=><tr key={r.product_id}><td><b>{r.product_name}</b><small>{r.barcode||'بدون باركود'}{Number(r.batch_count)>1?` • ${r.batch_count} دفعات`:''}</small></td><td>{money(r.before_quantity)}</td><td><b className="soldCount">{money(r.sold_quantity||0)}</b></td><td><b>{money(r.sales_value||0)}{uiText(" ل.س")}</b><small>{Number(r.invoice_count||0)}{uiText(" فاتورة")}</small></td><td>{money(r.expected_after_sales||0)}</td><td>{money(r.after_quantity)}</td><td className={Number(r.difference)===0?'':Number(r.difference)<0?'bad':'warn'}>{Number(r.difference)>0?'+':''}{money(r.difference)}</td><td><span className={`resultPill ${resultClass(r.result)}`}>{resultLabel(r.result)}</span></td></tr>)}</tbody></table>{!resultRows.length&&<div className="emptyCart">{uiText("لا توجد مواد ضمن نتيجة هذا الجرد.")}</div>}</div></div>}<div className="kpis"><Card title={uiText("بحاجة لإعادة طلب")} value={reorder.length} icon={AlertTriangle} alert/><Card title={uiText("تنتهي خلال 30 يوم")} value={exp.length} icon={CalendarClock} alert/><Card title={uiText("دفعات منتهية")} value={expired.length} icon={AlertCircle} alert/><Card title={uiText("اقتراحات شراء")} value={`${money(reorder.reduce((a,x)=>a+Number(x.estimated_cost||0),0))} ل.س`} icon={Truck}/></div><div className="dashboardGrid"><div className="card"><div className="cardHead"><h2>{uiText("🛒 اقتراحات إعادة الطلب")}</h2></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("المتوفر")}</th><th>{uiText("الحد")}</th><th>{uiText("اقترح")}</th><th>{uiText("التكلفة")}</th><th>{uiText("المورد")}</th></tr></thead><tbody>{reorder.map(x=><tr key={x.product_id}><td><b>{x.product_name}</b><small>{x.barcode||''}</small></td><td>{money(x.current_stock)}</td><td>{money(x.reorder_level)}</td><td>{money(x.suggested_quantity)}</td><td>{money(x.estimated_cost)}{uiText(" ل.س")}</td><td>{x.suggested_supplier||'—'}</td></tr>)}</tbody></table></div></div><div className="card"><div className="cardHead"><h2>{uiText("♻️ منتهٍ / تالف")}</h2></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الصلاحية")}</th><th>{uiText("الكمية")}</th><th></th></tr></thead><tbody>{expired.slice(0,30).map(x=><tr key={x.batch_id}><td>{x.name||'—'}</td><td>{x.expiry_date}</td><td>{money(x.quantity)}</td><td><button className="dangerBtn" onClick={()=>setDisposal({id:x.batch_id,quantity:1,reason:'منتهي الصلاحية'})}>{uiText("إتلاف")}</button></td></tr>)}</tbody></table></div></div></div>{scanOpen&&<div className="modal"><div className="modalBox"><button className="x" onClick={()=>setScanOpen(false)}>×</button><h2>{uiText("تصوير باركود الجرد")}</h2><video id="smartBarcodeVideo" className="barcodeVideo" playsInline/><p className="muted">{uiText("وجّه الكاميرا نحو باركود المنتج.")}</p></div></div>}{countOpen&&<Modal onClose={()=>{if(!completingCount)setCountOpen(false)}} title={countProduct?`جرد: ${countProduct.name}`:uiText("جرد المخزون")}><p className="muted">{uiText("أدخل الكمية الفعلية لكل منتج. النظام يجمع رصيد دفعات المنتج تلقائياً.")}</p><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الرصيد بالنظام")}</th><th>{uiText("الموجود الفعلي على الرف")}</th><th>{uiText("الفرق")}</th><th>{uiText("إجمالي المبيع")}</th><th>{uiText("قيمة المبيعات")}</th></tr></thead><tbody>{items.map(it=><tr key={it.id}><td><b>{it.product_name}</b><small>{it.barcode||''}</small></td><td>{money(it.expected_quantity)}</td><td><input className="qtyInput smartCountQty" inputMode="decimal" type="text" min="0" value={qtyDrafts[it.id]??''} onChange={e=>setActualDraft(it,e.target.value)} disabled={completingCount} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();e.currentTarget.blur()}}} placeholder="0" aria-label={`الكمية الفعلية لـ ${it.product_name}`}/></td><td>{it.actual_quantity==null?'—':money(it.difference)}</td><td>{countProduct?money(countProduct.total_sold||0):'—'}</td><td>{countProduct?money(countProduct.total_sold_value||0)+' ل.س':'—'}</td></tr>)}</tbody></table></div><button className="primary full" onClick={complete} disabled={completingCount}>{completingCount?uiText("جارٍ اعتماد الجرد…"):uiText("اعتماد الجرد")}</button></Modal>}{disposal&&<Modal onClose={()=>setDisposal(null)} title={uiText("تسجيل إتلاف")}><label>{uiText("الكمية")}<input type="number" min="0.01" value={disposal.quantity} onChange={e=>setDisposal({...disposal,quantity:e.target.value})}/></label><label>{uiText("السبب")}<textarea value={disposal.reason} onChange={e=>setDisposal({...disposal,reason:e.target.value})}/></label><button className="primary full" onClick={disposeStock} disabled={disposingStock||loading}>{uiText("حفظ الإتلاف")}</button></Modal>}</>}

function Returns(){
 const [rows,setRows]=useState([]),[saleItemId,setSaleItemId]=useState(''),[qty,setQty]=useState(1),[reason,setReason]=useState('مرتجع من الزبون'),[showCustomer,setShowCustomer]=useState(false),[showSupplier,setShowSupplier]=useState(false),[saleItems,setSaleItems]=useState([]),[returnOptions,setReturnOptions]=useState([]),[supplierPurchase,setSupplierPurchase]=useState(''),[supplierMode,setSupplierMode]=useState('count_1'),[supplierSelected,setSupplierSelected]=useState([]),[supplierReason,setSupplierReason]=useState('مرتجع إلى المورد');
 const load=async()=>{const [r,s,o]=await Promise.all([supabase.rpc('admin_return_list'),supabase.rpc('admin_list_sale_items'),supabase.rpc('admin_supplier_return_options')]);if(r.error)throw r.error;if(s.error)throw s.error;if(o.error)throw o.error;setRows(r.data||[]);setSaleItems(s.data||[]);setReturnOptions(o.data||[])};useEffect(()=>{load().catch(e=>notify(e.message))},[]);
 const [customerReturn,savingCustomerReturn]=useSingleSubmission(async()=>{const n=Number(qty);if(!saleItemId)return notify('اختر صنف البيع');if(!Number.isFinite(n)||n<=0)return notify('أدخل كمية موجبة');try{const {error}=await supabase.rpc('admin_customer_return',{p_sale_item_id:saleItemId,p_quantity:n,p_reason:reason});if(error)throw error;setShowCustomer(false);setSaleItemId('');setQty(1);await load();notify('تم تسجيل مرتجع الزبون وإعادة الكمية للدفعة')}catch(e){notify(e.message||'تعذر تسجيل المرتجع')}});
 const purchases=[...new Map(returnOptions.map(x=>[x.purchase_id,x])).values()];
 const purchaseItems=returnOptions.filter(x=>x.purchase_id===supplierPurchase);
 const toggleItem=(item)=>{setSupplierSelected(cur=>{const exists=cur.find(x=>x.batch_id===item.batch_id);if(exists)return cur.filter(x=>x.batch_id!==item.batch_id);return [...cur,{batch_id:item.batch_id,quantity:1}]})};
 const selectedCount=supplierSelected.length;
 const [supplierReturn,savingSupplierReturn]=useSingleSubmission(async()=>{if(!supplierPurchase)return notify('اختر فاتورة الشراء');if(supplierMode!=='full'&&selectedCount===0)return notify('حدد منتجاً واحداً على الأقل');if(['count_1','count_2','count_3'].includes(supplierMode)&&selectedCount!==Number(supplierMode.split('_')[1]))return notify(`يجب تحديد ${Number(supplierMode.split('_')[1])} منتج`);const items=supplierSelected.map(x=>({...x,quantity:Number(x.quantity)}));if(items.some(x=>!Number.isFinite(x.quantity)||x.quantity<=0))return notify('كل كمية مرتجع يجب أن تكون موجبة');try{const {error}=await supabase.rpc('admin_supplier_return_bundle',{p_purchase_id:supplierPurchase,p_mode:supplierMode,p_items:items,p_reason:supplierReason});if(error)throw error;setShowSupplier(false);setSupplierPurchase('');setSupplierSelected([]);setSupplierMode('count_1');await load();notify('تم تسجيل مرتجع المورد وتحديث المخزون')}catch(e){notify(e.message||'تعذر تسجيل مرتجع المورد')}});
 return <><PageHead title={uiText("المرتجعات")} sub={uiText("مرتجع من الزبون أو مرتجع إلى المورد مع تحديث المخزون والتدقيق")} refresh={load} actions={<><button className="primary" onClick={()=>setShowCustomer(true)}>{uiText("مرتجع زبون")}</button><button className="secondaryAction" onClick={()=>setShowSupplier(true)}>{uiText("مرتجع للمورد")}</button></>}/><div className="tableWrap"><table><thead><tr><th>{uiText("النوع")}</th><th>{uiText("الدواء")}</th><th>{uiText("الكمية")}</th><th>{uiText("القيمة")}</th><th>{uiText("السبب")}</th><th>{uiText("التاريخ")}</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td>{r.return_type==='customer'?uiText("من الزبون"):uiText("إلى المورد")}</td><td>{r.product_name}</td><td>{money(r.quantity)}</td><td>{money(r.amount)}{uiText(" ل.س")}</td><td>{r.reason||'—'}</td><td>{localDateTime(r.created_at)}</td></tr>)}</tbody></table>{!rows.length&&<div className="emptyCart">{uiText("لا توجد مرتجعات.")}</div>}</div>{showCustomer&&<Modal onClose={()=>setShowCustomer(false)} title={uiText("مرتجع من الزبون")}><label>{uiText("صنف البيع")}<select value={saleItemId} onChange={e=>setSaleItemId(e.target.value)}><option value="">{uiText("اختر صنف البيع")}</option>{saleItems.map(x=><option key={x.id} value={x.id}>{x.product_name}{uiText(" — كمية ")}{x.quantity} — {localDateTime(x.created_at)}</option>)}</select></label><label>{uiText("الكمية")}<input type="number" min="0.01" value={qty} onChange={e=>setQty(e.target.value)}/></label><label>{uiText("السبب")}<textarea value={reason} onChange={e=>setReason(e.target.value)}/></label><button className="primary full" onClick={customerReturn} disabled={savingCustomerReturn||savingSupplierReturn}>{uiText("تسجيل المرتجع")}</button></Modal>}{showSupplier&&<Modal onClose={()=>setShowSupplier(false)} title={uiText("مرتجع إلى المورد")}><label>{uiText("فاتورة الشراء")}<select value={supplierPurchase} onChange={e=>{setSupplierPurchase(e.target.value);setSupplierSelected([])}}><option value="">{uiText("اختر فاتورة الشراء")}</option>{purchases.map(p=><option key={p.purchase_id} value={p.purchase_id}>{p.invoice_number||'بدون رقم'} — {p.supplier_name||'بدون مورد'} — {p.purchase_date||'—'}</option>)}</select></label>{supplierPurchase&&<><label>{uiText("نوع المرتجع")}<select value={supplierMode} onChange={e=>{setSupplierMode(e.target.value);setSupplierSelected([])}}><option value="full">{uiText("الدفعة/الفاتورة كاملة (المتوفر القابل للإرجاع)")}</option><option value="count_1">{uiText("منتج واحد")}</option><option value="count_2">{uiText("منتجان")}</option><option value="count_3">{uiText("ثلاثة منتجات")}</option><option value="selected">{uiText("منتجات محددة")}</option></select></label>{supplierMode!=='full'&&<div className="returnProductPicker">{purchaseItems.map(item=>{const chosen=supplierSelected.find(x=>x.batch_id===item.batch_id);return <div className={`returnProductOption ${chosen?'selected':''}`} key={item.batch_id}><button type="button" onClick={()=>toggleItem(item)}><b>{item.product_name}</b><small>{uiText("المتوفر: ")}{money(item.available_quantity)}{uiText(" • سعر النت: ")}{money(item.purchase_price)}{uiText(" ل.س • الصلاحية: ")}{item.expiry_date||'—'}</small></button>{chosen&&<input type="number" min="0.01" max={item.available_quantity} value={chosen.quantity} onChange={e=>setSupplierSelected(cur=>cur.map(x=>x.batch_id===item.batch_id?{...x,quantity:e.target.value}:x))}/>}</div>})}</div>}<label>{uiText("السبب")}<textarea value={supplierReason} onChange={e=>setSupplierReason(e.target.value)}/></label><button className="primary full" onClick={supplierReturn} disabled={savingCustomerReturn||savingSupplierReturn}>{uiText("تسجيل المرتجع")}</button></>}</Modal>}</>}
function AuditDetailsModal({log,close,actionLabel}){
 if(!log)return null;
 const [tab,setTab]=useState('summary');
 const d=log.details&&typeof log.details==='object'?log.details:{};
 const items=Array.isArray(d.items)?d.items:[];
 const labels={
  supplier_name:'اسم المورد',supplier_id:'معرّف المورد',invoice_number:'رقم الفاتورة',invoice_date:'تاريخ الفاتورة',total:'الإجمالي',items_count:'عدد الأصناف',notes:'ملاحظات',reason:'السبب',quantity:'الكمية',purchase_price:'سعر الشراء',sale_price:'سعر البيع',old_quantity:'الكمية السابقة',new_quantity:'الكمية الجديدة',net_difference:'صافي الفرق',amount:'القيمة',product_name:'اسم الدواء',batch_number:'رقم الدفعة',type:'نوع الحركة',signed_amount:'المبلغ بعد الإشارة',payment_method:'طريقة الدفع',previous_balance:'الرصيد السابق',new_balance:'الرصيد الجديد',mode:'نوع العملية',count_id:'معرّف الجرد',purchase_id:'معرّف الشراء',sale_id:'معرّف البيع',sale_item_id:'معرّف صنف البيع',debtor_name:'اسم المتدين',customer_name:'اسم العميل',cashbox_entry_id:'معرّف حركة الصندوق',supplier_payment_id:'معرّف دفعة المورد'
 };
 const action=actionLabel[log.action]||log.action||'تفاصيل العملية';
 const format=(k,v)=>{
  if(v==null||v==='')return '—';
  if(typeof v==='boolean')return v?'نعم':'لا';
  if(typeof v==='object')return JSON.stringify(v,null,2);
  if(['amount','total','purchase_price','sale_price','old_quantity','new_quantity','net_difference','quantity','signed_amount','previous_balance','new_balance'].includes(k)&&Number.isFinite(Number(v)))return `${money(v)} ل.س`;
  return String(v);
 };
 return <div className="modal" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div className="modalBox auditModal auditDetailsModal" dir="rtl">
  <button className="x" onClick={close}>×</button>
  <div className="auditModalHead"><div><span className="auditEyebrow">{uiText("سجل الأمان والتدقيق")}</span><h2>{action}</h2><p>{localDateTime(log.created_at)} • {log.entity_type||'—'}</p></div><FileText/></div>
  <div className="auditTabs" role="tablist"><button className={tab==='summary'?'active':''} onClick={()=>setTab('summary')}>{uiText("ملخص العملية")}</button><button className={tab==='items'?'active':''} onClick={()=>setTab('items')}>{uiText("الأصناف والدفعات ")}<b>{items.length}</b></button><button className={tab==='data'?'active':''} onClick={()=>setTab('data')}>{uiText("البيانات والتدقيق")}</button></div>
  {tab==='summary'&&<div className="auditSummaryPanel"><div className="auditHeroStat"><span>{uiText("نوع العملية")}</span><strong>{action}</strong></div><div className="auditHeroStat"><span>{uiText("التاريخ والوقت")}</span><strong>{localDateTime(log.created_at)}</strong></div><div className="auditHeroStat"><span>{uiText("نوع السجل")}</span><strong>{log.entity_type||'—'}</strong></div><div className="auditHeroStat"><span>{uiText("عدد الأصناف")}</span><strong>{items.length}</strong></div><div className="auditFieldGrid">{Object.entries(d).filter(([k])=>k!=='items').slice(0,8).map(([k,v])=><div className="auditField" key={k}><b>{labels[k]||k}</b><span>{format(k,v)}</span></div>)}</div></div>}
  {tab==='items'&&<div className="auditItemsPanel">{items.length?<div className="auditDetailCards">{items.map((it,i)=><div className="auditItemCard" key={i}><div className="auditItemTitle"><b>{it.product_name||'منتج غير معروف'}</b><span>#{i+1}</span></div><div className="auditItemGrid"><span><b>{uiText("رقم الدفعة")}</b>{it.batch_number||'—'}</span><span><b>{uiText("الكمية")}</b>{it.quantity??'—'}</span><span><b>{uiText("سعر الشراء")}</b>{it.purchase_price!=null?money(it.purchase_price)+' ل.س':'—'}</span><span><b>{uiText("سعر المبيع")}</b>{it.sale_price!=null?money(it.sale_price)+' ل.س':'—'}</span><span><b>{uiText("الصلاحية")}</b>{it.expiry_date||'—'}</span><span><b>{uiText("الباركود")}</b>{it.barcode||'—'}</span></div></div>)}</div>:<div className="auditEmptyState">{uiText("لا توجد أصناف أو دفعات مرتبطة بهذه العملية.")}</div>}</div>}
  {tab==='data'&&<div className="auditDataPanel"><div className="auditSectionTitle"><b>{uiText("البيانات المسجلة")}</b><span>{uiText("كل القيم كما سُجلت في سجل التدقيق")}</span></div>{Object.entries(d).filter(([k])=>k!=='items').map(([k,v])=><div className="auditField auditFieldWide" key={k}><b>{labels[k]||k}</b><span>{format(k,v)}</span></div>)}{!Object.keys(d).length&&<div className="auditEmptyState">{uiText("لا توجد تفاصيل إضافية لهذه العملية.")}</div>}</div>}
 </div></div>
}
function Security(){const [logs,setLogs]=useState([]),[err,setErr]=useState(''),[selected,setSelected]=useState(null),[health,setHealth]=useState(null),[integrity,setIntegrity]=useState(null),[healthBusy,setHealthBusy]=useState(false);const load=async()=>{setErr('');const {data,error}=await supabase.from('audit_logs').select('*').order('created_at',{ascending:false}).limit(150);if(error){setErr(error.message);throw error}
 const base=data||[];
 const ids=[...new Set(base.filter(r=>r.entity_type==='sale'&&r.entity_id).map(r=>r.entity_id))];
 let numbers={};
 if(ids.length){const result=await supabase.rpc('admin_sale_invoice_numbers_v1',{p_sale_ids:ids});if(!result.error)numbers=result.data||{};}
 setLogs(base.map(r=>({...r,sale_invoice_number:r.entity_type==='sale'?numbers[r.entity_id]||null:null})))};const checkHealth=async()=>{setHealthBusy(true);try{const [h,i]=await Promise.all([supabase.rpc('admin_system_healthcheck'),supabase.rpc('admin_financial_integrity_check')]);if(h.error)throw h.error;if(i.error)throw i.error;setHealth(h.data);setIntegrity(i.data)}catch(e){notify(e?.message||'تعذر إتمام فحص ترابط النظام')}finally{setHealthBusy(false)}};useEffect(()=>{load().catch(console.warn)},[]);const actionLabel={complete_sale:'إتمام بيع',admin_create_batch:'إضافة دفعة',admin_create_purchase:'إضافة فاتورة شراء',admin_delete_purchase:'حذف فاتورة شراء',create_public_order:'إنشاء طلب',admin_update_order_status:'تغيير حالة طلب',admin_delete_order:'حذف طلب',admin_delete_batch:'حذف دفعة',adjust_stock:'تعديل مخزون',admin_create_supplier:'إضافة مورد',admin_update_supplier:'تعديل مورد',admin_delete_supplier:'حذف مورد',inventory_count_complete:'اعتماد جرد',admin_dispose_stock:'إتلاف مخزون',customer_return:'مرتجع من الزبون',supplier_return:'مرتجع إلى المورد',admin_update_product_price:'تعديل أسعار منتج',supplier_payment:'دفعة لمورد',supplier_payment_currency_v2:'دفعة مورد بعملة مختارة',supplier_payment_advance_v3:'دفعة مورد ورصيد مقدم',supplier_advance_applied:'استخدام رصيد مقدم',purchase_with_supplier_advance:'شراء مع رصيد المورد',debtor_payment:'تحصيل دين',cashbox_entry:'حركة صندوق',cashbox_count:'جرد درج الكاشير',admin_create_debtor:'إضافة متدين'};return <><PageHead title={uiText("الأمان والتدقيق")} sub={uiText("صلاحيات الإدارة وسجل العمليات وفحص ترابط الحسابات")} refresh={load} actions={<button className="secondaryAction" onClick={checkHealth} disabled={healthBusy}><Activity/> {healthBusy?uiText("جارٍ الفحص…"):uiText("فحص ترابط النظام")}</button>}/>{health&&<div className="card securityHealthCard"><div className="cardHead"><div><h2>{uiText("حالة النظام")}</h2><p>{health.admin?uiText("جلسة الإدارة والصلاحيات سليمة"):uiText("تحقق من صلاحية الإدارة")}</p></div><span className={health.admin?'activePill':'mutedPill'}>{health.admin?uiText("سليم"):uiText("يحتاج تحقق")}</span></div><div className="detailGrid"><div><b>{uiText("الجداول الأساسية")}</b><span>{Object.values(health.tables||{}).filter(Boolean).length} / {Object.keys(health.tables||{}).length}</span></div><div><b>{uiText("الأعمدة الأساسية")}</b><span>{Object.values(health.columns||{}).filter(Boolean).length} / {Object.keys(health.columns||{}).length}</span></div><div><b>{uiText("الدوال الأساسية")}</b><span>{Object.values(health.functions||{}).filter(Boolean).length} / {Object.keys(health.functions||{}).length}</span></div></div>{integrity&&<div className="integrityChecksGrid">{[['مبيعات نقدية مرتبطة بالصندوق','missing_cash_sales'],['تحصيل ديون نقدي مرتبط بالصندوق','missing_cash_debtor_payments'],['دفعات موردين نقدية مرتبطة بالصندوق','missing_cash_supplier_payments'],['مرتجعات زبائن نقدية مرتبطة بالاسترداد','missing_customer_refunds'],['فواتير بيع بدون أصناف','sales_without_items'],['فواتير شراء بدون أصناف','purchases_without_items'],['دفعات موردين بدون توزيع على فاتورة','supplier_payments_without_allocations'],['مرتجعات بدون حركة مخزون','returns_without_stock_movement'],['تعارض أرصدة فواتير الموردين','purchase_balance_mismatches'],['تطابق دفعات الموردين مع الصندوق','supplier_payment_cash_mismatches'],['توزيع دفعات الموردين بالكامل','supplier_payment_allocation_mismatches'],['سلامة الدفعات المقدمة واستخدامها','supplier_advance_invalid_balances']].map(([label,key])=><div key={key}><span>{label}</span><b className={Number(integrity[key]||0)===0?'good':'bad'}>{Number(integrity[key]||0)===0?uiText("سليم"):integrity[key]}</b></div>)}</div>}</div>}
 <div className="card securityIntro"><h2>{uiText("حماية النظام")}</h2><p>{uiText("الوصول الإداري يعتمد على Supabase Auth ودور الإدارة. كل عملية مالية مهمة يجب أن ترتبط بالمخزون أو الصندوق أو الذمم وسجل التدقيق حسب نوعها.")}</p></div>{err&&<div className="error" style={{marginTop:12}}>{err}</div>}<div className="tableWrap"><table><thead><tr><th>{uiText("العملية")}</th><th>{uiText("نوع السجل")}</th><th>{uiText("التاريخ والوقت")}</th><th>{uiText("التفاصيل")}</th></tr></thead><tbody>{logs.map(r=><tr key={r.id}><td>{actionLabel[r.action]||r.action||'—'}{r.sale_invoice_number&&<div style={{fontWeight:700}}>{uiText("فاتورة بيع رقم ")}{r.sale_invoice_number}</div>}</td><td>{r.entity_type||'—'}</td><td>{localDateTime(r.created_at)}</td><td className="auditDetails"><button type="button" className="auditDocBtn" title={uiText("فتح تفاصيل العملية")} aria-label={uiText("فتح تفاصيل العملية")} onClick={(e)=>{e.stopPropagation();setSelected({...r,details:{...(r.details||{}),...(r.sale_invoice_number?{invoice_number:r.sale_invoice_number}:{})}})}}><FileText size={18}/><span>{uiText("التفاصيل")}</span></button></td></tr>)}</tbody></table>{!logs.length&&!err&&<div className="emptyCart">{uiText("لا توجد عمليات مسجلة بعد.")}</div>}</div>{selected&&<AuditDetailsModal log={selected} close={()=>setSelected(null)} actionLabel={actionLabel}/>}</>}

function Login({onSignIn}){
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[err,setErr]=useState('');
 const [recoveryMessage,setRecoveryMessage]=useState('');
 const [requestRecovery,recoveryBusy]=useSingleSubmission(async()=>{
   setRecoveryMessage('');
   if(!email.trim()){setRecoveryMessage(uiText('أدخل بريد الحساب أولاً.'));return;}
   try{
     const {error}=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo:window.location.origin+'/'});
     setRecoveryMessage(uiText(error?'تعذّر إرسال طلب الاسترداد. حاول مجدداً.':'إذا كان البريد مرتبطاً بحساب فستصلك رسالة الاسترداد.'));
   }catch{setRecoveryMessage(uiText('تعذّر الاتصال بخدمة الاسترداد.'));}
 });
 const [passwordVisible,setPasswordVisible]=useState(false);
 const [animationRun,setAnimationRun]=useState(0);
 const [submitLogin,busy]=useSingleSubmission(async()=>{
  setErr('');
  const {error}=await onSignIn({email,password});
  if(error)setErr(error.message);
 });
 return <main className="publicLogin publicEmeraldLogin publicCapsuleGateway" dir={getSystemDirection()}>
  <a href="#home" className="publicBack">{uiText("العودة للموقع ")}<ChevronLeft size={17} aria-hidden="true"/></a>
  <div className="publicLoginStage">
   <div className="gatewayLayout">
    <div className="publicLoginIdentity">
     <img src="/logo.png" alt={CFG.name} width="80" height="80"/>
     <strong>{CFG.name}</strong>
    </div>
   <div className="gatewayFormStage">
   <div className="gatewayFrame" aria-hidden="true"/>
   <form className="publicLoginCard" onSubmit={e=>{e.preventDefault();submitLogin()}} aria-labelledby="admin-login-title">
    <div className="publicLoginFields">
     <h1 id="admin-login-title">{uiText("دخول الإدارة")}</h1>
     <label htmlFor="admin-login-email">{uiText("البريد الإلكتروني")}<span className="publicLoginField"><Mail size={18} aria-hidden="true"/><input id="admin-login-email" type="email" dir="ltr" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} required/></span></label>
     <label htmlFor="admin-login-password">{uiText("كلمة المرور")}<span className="publicLoginField"><ShieldCheck size={18} aria-hidden="true"/><input id="admin-login-password" type={passwordVisible?'text':'password'} dir="ltr" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required/><button type="button" className="gatewayPasswordToggle" aria-controls="admin-login-password" aria-pressed={passwordVisible} onClick={()=>setPasswordVisible(value=>!value)}>{passwordVisible?uiText("إخفاء"):uiText("إظهار")}</button></span></label>
     <button type="button" onClick={requestRecovery} disabled={busy||recoveryBusy}>{uiText("نسيت كلمة المرور")}</button><a href="/?workspace=recover">{uiText("استرداد بالبريد الاحتياطي")}</a><a href="/?workspace=staff">{uiText("دخول الموظفين والدعم")}</a>
     {recoveryMessage&&<p role="status">{recoveryMessage}</p>}
     {err&&<div className="error" role="alert">{err}</div>}
     <button className="publicPrimary" type="submit" disabled={busy}><span>{busy?uiText("جارٍ الدخول…"):uiText("الدخول إلى لوحة الإدارة")}</span><ChevronLeft size={18} aria-hidden="true"/></button>
    </div>
   </form>
   <div key={animationRun} className="gatewayAnimation" aria-hidden="true">
   <div className="publicLoginParticles">
    {Array.from({length:24},(_,i)=>{
     const side=Math.floor(i/6), step=(i%6)/5;
     const x=side===0?step*100:side===1?100:side===2?(1-step)*100:0;
     const y=side===0?0:side===1?step*100:side===2?100:(1-step)*100;
     return <i key={i} style={{'--particle-x':`${x}%`,'--particle-y':`${y}%`,'--particle-delay':`${550+(i%6)*48}ms`}}/>;
    })}
   </div>
   <div className="publicLoginCapsule" aria-hidden="true">
    <span className="publicCapsuleHalf publicCapsuleRight"><span>{CFG.name}</span></span>
    <span className="publicCapsuleHalf publicCapsuleLeft"><img src="/logo.png" alt=""/></span>
   </div>
   </div>
   </div>
   </div>
   <button type="button" className="gatewayReplay" onClick={()=>setAnimationRun(value=>value+1)}><RefreshCw size={15} aria-hidden="true"/>{uiText(" إعادة حركة الدخول")}</button>
  </div>
 </main>;
}
function AdminWelcome({owner,onContinue,startup=false}){
 const duration=4200;
 useEffect(()=>{
  if(!onContinue)return;
  const timer=window.setTimeout(onContinue,window.matchMedia('(prefers-reduced-motion: reduce)').matches?1000:duration);
  return()=>window.clearTimeout(timer);
 },[onContinue]);
 const moveLight=event=>{
  if(event.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const screen=event.currentTarget;
  const bounds=screen.getBoundingClientRect();
  screen.style.setProperty('--welcome-light-x',`${event.clientX-bounds.left}px`);
  screen.style.setProperty('--welcome-light-y',`${event.clientY-bounds.top}px`);
 };
 return <main className={startup?"publicLogin pharmacyWelcome startupWelcome":"publicLogin pharmacyWelcome"} dir="rtl" onPointerMove={moveLight} style={{'--welcome-duration':`${duration}ms`}}>
  <div className="pharmacyWelcomeScenery" aria-hidden="true"><i/><i/><i/></div>
  <div className="pharmacyWelcomeContent">
   <div className="pharmacyWelcomeEmblem" aria-hidden="true">
    <span className="pharmacyWelcomeHalo"/>
    <span className="pharmacyWelcomeSeal"/>
    <div className="welcomeOpeningCapsule"><i/><i/></div>
    <div className="welcomePellets">
     {Array.from({length:12},(_,i)=><i key={i} style={{'--angle':`${i*30}deg`,'--delay':`${640+i*32}ms`}}/>)}
    </div>
    <img src="/logo.png" alt="" width="108" height="108"/>
   </div>
   <div className="pharmacyWelcomeMessage" role="status">
    <h1>{startup?uiText("أهلاً بك في صيدلية عبدالهادي"):owner?<><span>{uiText("أهلاً بك، مديرنا")}</span><strong>{uiText("دكتور نصر")}</strong></>:uiText("أهلاً بك في إدارة الصيدلية")}</h1>
    {startup&&<p className="startupStatus">{uiText("جاري تشغيل النظام…")}</p>}
   </div>
  </div>
 </main>;
}

const ownerEmail='drnaser@pharmahadi.com';
const isAdminSession=session=>session?.user?.email===ownerEmail||session?.user?.app_metadata?.role==='admin'||['system_owner','system_admin'].includes(session?.user?.app_metadata?.system_role);

function Root(){
 useSystemLanguage();
 const recovery=React.useSyncExternalStore(managerRecovery.subscribe,managerRecovery.getState,managerRecovery.getState);
 useEffect(()=>{
   if(recovery!=='pending')return;
   const timer=setTimeout(()=>managerRecovery.timeout(),12000);
   return ()=>clearTimeout(timer);
 },[recovery]);
 const finishRecovery=()=>{
   managerRecovery.reset();window.history.replaceState(null,'',window.location.pathname+'#admin');
 };
 const [session,setSession]=useState(null);
 const [checked,setChecked]=useState(false);
 const [opening,setOpening]=useState(true);
 useEffect(()=>{const timer=setTimeout(()=>setOpening(false),850);return()=>clearTimeout(timer);},[]);
 const [welcome,setWelcome]=useState(false);
 const signingIn=useRef(false);
 const continueToAdmin=React.useCallback(()=>setWelcome(false),[]);

 useEffect(()=>{
  let alive=true;
  if(!supabase){setChecked(true);return;}
  (async()=>{
   const {data}=await supabase.auth.getSession();
   let current=data?.session||null;
   if(current?.user?.email===ownerEmail&&current.user.app_metadata?.role!=='admin'){
    try{const result=await supabase.auth.refreshSession();current=result.data?.session||current}catch{}
   }
   if(alive){setSession(current);setChecked(true);}
  })();
  const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,current)=>{
   if(!signingIn.current)setSession(current);
   if(!current)setWelcome(false);
  });
  return()=>{alive=false;subscription.unsubscribe()};
 },[]);

 const signIn=async credentials=>{
  signingIn.current=true;
  try{
   const result=await supabase.auth.signInWithPassword(credentials);
   if(!result.error){
    setWelcome(isAdminSession(result.data?.session));
    setSession(result.data?.session||null);
   }
   return result;
  }finally{signingIn.current=false;}
 };
 if(recovery==='ready')return <RecoveryPasswordForm auth={supabase.auth} enabled recoveryState={recovery} onDone={finishRecovery} onRestart={finishRecovery}/>;
 if(recovery==='pending')return <Splash/>;
 if(recovery==='failed'||recovery==='invalid')return <main className="login"><p role="alert">{uiText("تعذّر التحقق من رابط الاسترداد.")}</p><button onClick={finishRecovery}>{uiText("العودة إلى الدخول")}</button></main>;
 if(!checked||(opening&&isAdminSession(session)))return <AdminWelcome startup/>;
 if(isAdminSession(session)){
  if(welcome)return <AdminWelcome owner={session.user.email===ownerEmail} onContinue={continueToAdmin}/>;
  return <Admin onLogout={()=>supabase.auth.signOut()}/>;
 }
 return <CustomerOrLogin onSignIn={signIn}/>;
}
function CustomerOrLogin({onSignIn}){
 const [login,setLogin]=useState(()=>location.hash==='#admin');
 useEffect(()=>{
  const sync=()=>{setLogin(location.hash==='#admin');if(location.hash==='#admin'||location.hash==='#home')window.scrollTo(0,0)};
  window.addEventListener('hashchange',sync);
  return()=>window.removeEventListener('hashchange',sync);
 },[]);
 return login?<Login onSignIn={onSignIn}/>:<Customer/>;
}
createRoot(document.getElementById('root')).render(<><AppErrorBoundary>{workspace==='staff'?<Staff Shell={Admin}/>:['recover','mail'].includes(workspace)?<Recovery/>:<Root/>}</AppErrorBoundary><SmartToastHost/></>);


:uiText("ل.س")}</span></div><div><b>{uiText("خصم الفاتورة")}</b><span>{money(detail.discount_amount||0)} {detail.currency==='USD'?'$':uiText("ل.س")}{detail.discount_type==='percent'&&Number(detail.discount_value)>0?` (${money(detail.discount_value)}٪)`:''}</span></div><div><b>{uiText("بعد الخصم")}</b><span><strong>{money(detail.total)} {detail.currency==='USD'?'$':uiText("ل.س")}</strong></span></div><div><b>{uiText("المدفوع")}</b><span>{money(detail.paid_amount||0)} {detail.currency==='USD'?'$':uiText("ل.س")}</span></div><div><b>{uiText("المتبقي")}</b><span className={Number(detail.due_amount)>0?'dangerText':''}>{money(detail.due_amount||0)} {detail.currency==='USD'?'$':uiText("ل.س")}</span></div><div><b>{uiText("حالة الدفع")}</b><span>{detail.payment_status==='paid'?uiText("مدفوعة بالكامل"):Number(detail.paid_amount||0)>0?uiText("مدفوعة جزئياً"):uiText("غير مدفوعة")}</span></div></div><h3>{uiText("الأصناف")}</h3><p className="muted">{uiText("تعديل عملة المبيع فقط، دون تغيير السعر الرقمي أو الكمية أو المدفوعات. تعتمد نقطة البيع سعر الصرف الحالي.")}</p><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الباركود")}</th><th>{uiText("المادة الفعالة")}</th><th>{uiText("الكمية")}</th><th>{uiText("البونص")}</th><th>{uiText("إجمالي الداخل")}</th><th>{uiText("سعر الشراء (")}{detail.currency==='USD'?'$':uiText("ل.س")})</th><th>{uiText("سعر المبيع")}</th><th>{uiText("عملة المبيع")}</th><th>{uiText("الصلاحية")}</th></tr></thead><tbody>{(detail.items||[]).map(x=><tr key={x.id}><td>{latinDigits(x.product_name)}</td><td>{latinDigits(x.barcode||'—')}</td><td>{x.active_ingredient||'—'}</td><td>{x.quantity}</td><td>{x.bonus_quantity||0}</td><td>{money(Number(x.quantity||0)+Number(x.bonus_quantity||0))}</td><td>{money(x.purchase_price)} {detail.currency==='USD'?' {x.sale_currency==='USD'?'$':uiText("ل.س")}</td><td><div className="purchaseDetailCurrencyEdit"><select aria-label={`عملة بيع ${x.product_name}`} disabled={detailCurrencySaving!==null} value={detailCurrencyDrafts[x.id]||x.sale_currency||'SYP'} onChange={e=>setDetailCurrencyDrafts(v=>({...v,[x.id]:e.target.value}))}><option value="SYP">{uiText("ليرة سورية")}</option><option value="USD">{uiText("دولار USD")}</option></select><button type="button" className="secondaryAction" disabled={detailCurrencySaving!==null||(detailCurrencyDrafts[x.id]||x.sale_currency||'SYP')===(x.sale_currency||'SYP')} onClick={()=>saveDetailSaleCurrency(x)}>{detailCurrencySaving===x.id?uiText("جارٍ الحفظ…"):uiText("حفظ العملة")}</button></div></td><td>{x.expiry_date||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("وصول استلام الدفعات")}</h3><div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ")}</th><th>{uiText("رقم وصل الاستلام")}</th></tr></thead><tbody>{(detail.payments||[]).map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{getReceipt(p.notes)||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("دفعات الفاتورة")}</h3>{(detail.payments||[]).length?<div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ والساعة")}</th><th>{uiText("المحسوم من الفاتورة")}</th><th>{uiText("إجمالي الدفعة الأصلية")}</th><th>{uiText("سعر الصرف")}</th><th>{uiText("طريقة الدفع")}</th><th>{uiText("ملاحظات")}</th></tr></thead><tbody>{detail.payments.map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{p.from_advance&&<small className="supplierCreditBadge">{uiText("مستخدم من دفعة مقدمة")}</small>}{Number(p.advance_created)>0&&<small className="supplierCreditBadge">{uiText("رصيد زائد ")}{supplierMoney(p.advance_created)}</small>}{supplierMoney(p.amount)} {detail.currency==='USD'?'$':uiText("ل.س")}</td><td>{supplierMoney(p.tender_amount??p.amount)} {(p.tender_currency||p.currency||detail.currency)==='USD'?'$':uiText("ل.س")}<small>{uiText("قد تكون موزعة على عدة فواتير")}</small></td><td>{supplierMoney(p.tender_fx_rate??p.fx_rate)}</td><td>{p.payment_method==='cash'?uiText("نقداً — خرج من الصندوق"):uiText("طريقة أخرى")}</td><td>{p.notes||'—'}</td></tr>)}</tbody></table></div>:<div className="emptyCart">{uiText("لم تسجل دفعة لهذه الفاتورة.")}</div>}<div className="purchaseAuditNote">{uiText("الدفع النقدي المسجل هنا مرتبط بحركة خروج من الصندوق وسجل التدقيق عبر نظام المحاسبة.")}</div></Modal>}
 </>}

function Customers(){
 const [rows,setRows]=useState([]),[selected,setSelected]=useState(null),[busy,setBusy]=useState(false),[q,setQ]=useState('');
 const load=async()=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_customer_profiles');if(error)throw error;setRows(data||[])}catch(e){notify(e.message||'تعذر تحميل العملاء')}finally{setBusy(false)}};
 useEffect(()=>{load()},[]);
 const open=async r=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_customer_history',{p_customer_id:r.id});if(error)throw error;setSelected(data)}catch(e){notify(e.message||'تعذر تحميل سجل العميل')}finally{setBusy(false)}};
 const filtered=rows.filter(r=>(`${r.name||''} ${r.phone||''} ${r.address||''}`).toLowerCase().includes(q.toLowerCase()));
 return <><PageHead title={uiText("العملاء")} sub={uiText("ملفات العملاء، الطلبات السابقة وإجمالي الإنفاق")} refresh={load}/><div className="toolbar"><div className="search"><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder={uiText("ابحث بالاسم أو الهاتف…")}/></div></div><div className="tableWrap"><table><thead><tr><th>{uiText("الاسم")}</th><th>{uiText("الهاتف")}</th><th>{uiText("الطلبات")}</th><th>{uiText("إجمالي المشتريات")}</th><th>{uiText("آخر طلب")}</th><th>{uiText("الملف")}</th></tr></thead><tbody>{filtered.map(r=><tr key={r.id}><td><b>{r.name||'—'}</b><small>{r.address||''}</small></td><td>{r.phone||'—'}</td><td>{r.orders_count||0}</td><td>{money(r.total_spent)}{uiText(" ل.س")}</td><td>{r.last_order_at?localDateTime(r.last_order_at):'—'}</td><td><button className="iconBtn" onClick={()=>open(r)}><FileText/></button></td></tr>)}</tbody></table>{!filtered.length&&<div className="emptyCart">{uiText("لا يوجد عملاء مطابقون.")}</div>}</div>{selected&&<Modal onClose={()=>setSelected(null)} title={`ملف العميل: ${selected.customer?.name||'—'}`}><div className="detailGrid"><div><b>{uiText("الهاتف")}</b><span>{selected.customer?.phone||'—'}</span></div><div><b>{uiText("العنوان")}</b><span>{selected.customer?.address||'—'}</span></div></div><h3>{uiText("الطلبات السابقة")}</h3>{(selected.orders||[]).length?<div className="tableWrap"><table><thead><tr><th>{uiText("الطلب")}</th><th>{uiText("التاريخ")}</th><th>{uiText("الحالة")}</th><th>{uiText("الإجمالي")}</th></tr></thead><tbody>{selected.orders.map(o=><tr key={o.id}><td>{o.public_code||String(o.id).slice(0,8)}</td><td>{localDateTime(o.created_at)}</td><td>{o.status}</td><td>{money(o.total)}{uiText(" ل.س")}</td></tr>)}</tbody></table></div>:<div className="emptyCart">{uiText("لا توجد طلبات سابقة.")}</div>}</Modal>}</>}

async function readPages(query){
 const pageSize=500;
 const rows=[];
 for(let offset=0;;offset+=pageSize){
  const {data,error}=await query(offset,offset+pageSize-1);
  if(error)throw error;
  const page=Array.isArray(data)?data:[];
  rows.push(...page);
  if(page.length<pageSize)return rows;
 }
}

function SmartInventory(){
 const [reorder,setReorder]=useState([]),[batches,setBatches]=useState([]),[loading,setLoading]=useState(false),[disposal,setDisposal]=useState(null),[countOpen,setCountOpen]=useState(false),[countId,setCountId]=useState(null),[items,setItems]=useState([]),[qtyDrafts,setQtyDrafts]=useState({}),[productQ,setProductQ]=useState(''),[productResults,setProductResults]=useState([]),[scanOpen,setScanOpen]=useState(false),[selectedProduct,setSelectedProduct]=useState(null),[lastCountResult,setLastCountResult]=useState(null);
 const [loadErrors,setLoadErrors]=useState([]),[searchState,setSearchState]=useState('idle');
 const searchInput=useRef(null);
 const [countProduct,setCountProduct]=useState(null);
 const countSession=useRef(null);
 const load=async()=>{
  setLoading(true);
  setLoadErrors([]);
  const today=new Date();
  const expiryLimit=new Date(today);
  expiryLimit.setDate(today.getDate()+30);
  const sections=[
   ['اقتراحات إعادة الطلب',()=>readPages((from,to)=>supabase.rpc('admin_reorder_recommendations')
    .gt('reorder_level',0).order('current_stock').order('product_name').order('product_id').range(from,to)),setReorder],
   ['الدفعات المنتهية والقريبة من الانتهاء',()=>readPages((from,to)=>supabase.rpc('admin_get_inventory')
    .gt('quantity',0).lte('expiry_date',localDateKey(expiryLimit)).order('expiry_date').order('batch_id').range(from,to)),setBatches],
   ['نتيجة آخر جرد',async()=>{
    const {data,error}=await supabase.rpc('admin_latest_inventory_count_result');
    if(error)throw error;
    return data;
   },setLastCountResult]
  ];
  const results=await Promise.allSettled(sections.map(async([,fetchSection,update])=>update(await fetchSection())));
  setLoadErrors(results.flatMap((result,i)=>result.status==='rejected'
   ? [sections[i][0]+' — '+(result.reason?.message||'تعذر التحميل')] : []));
  setLoading(false);
 };
 useEffect(()=>{load()},[]);

 const selectProduct=product=>{
  setSelectedProduct(product);
  setProductQ(product.barcode||product.name||'');
  setProductResults([]);
  setSearchState('idle');
 };
 const changeProductQuery=value=>{
  setSelectedProduct(null);
  setProductQ(value);
  setProductResults([]);
  setSearchState(value.trim()?'loading':'idle');
 };
 useEffect(()=>{
  const q=productQ.trim();
  if(!q||selectedProduct)return;
  let current=true;
  const timer=setTimeout(async()=>{
   try{
    const {data,error}=await supabase.rpc('admin_search_inventory_products',{p_query:q});
    if(error)throw error;
    if(!current)return;
    const rows=Array.isArray(data)?data:[];
    setProductResults(rows);
    setSearchState(rows.length?'ready':'empty');
    const barcodeCandidate=q.length>=4&&/^[0-9A-Za-z_-]+$/.test(q);
    if(barcodeCandidate&&rows.length){
     const exact=rows.find(row=>row.barcode===q);
     if(exact){selectProduct(exact);return;}
     const {data:id}=await supabase.rpc('admin_resolve_product_barcode',{p_barcode:q});
     if(current&&id){
      const match=rows.find(row=>row.id===id);
      if(match)selectProduct(match);
     }
    }
   }catch(error){
    if(current)setSearchState('error');
   }
  },150);
  return()=>{current=false;clearTimeout(timer)};
 },[productQ,selectedProduct]);
 const handleProductSearchKeyDown=e=>{
  if(e.key==='Enter'){
   e.preventDefault();
   if(productResults.length)selectProduct(productResults[0]);
  }
 };
 const startScan=async()=>{if(!('BarcodeDetector' in window))return notify('المتصفح لا يدعم تصوير الباركود. أدخل الباركود في البحث أو استخدم قارئ باركود USB.');setScanOpen(true);try{const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});const video=document.getElementById('smartBarcodeVideo');video.srcObject=stream;await video.play();const detector=new BarcodeDetector({formats:['ean_13','ean_8','code_128','upc_a','upc_e']});const id=setInterval(async()=>{if(!document.getElementById('smartBarcodeVideo')){stream.getTracks().forEach(t=>t.stop());clearInterval(id);return}try{const codes=await detector.detect(video);if(codes[0]?.rawValue){clearInterval(id);stream.getTracks().forEach(t=>t.stop());setScanOpen(false);changeProductQuery(codes[0].rawValue)}}catch{}},450)}catch{setScanOpen(false);notify('تعذر تشغيل الكاميرا. تحقق من صلاحيتها.')}};
 const startingCountLock=useRef(false);
 const startCount=async product=>{
  if(startingCountLock.current)return;
  startingCountLock.current=true;
  try{
   await openCount(product);
  }finally{
   startingCountLock.current=false;
  }
 };
 const openCount=async product=>{
  const productId=product?.id??null;
  if(!countSession.current||countSession.current.productId!==productId){
   const rpc=product?'admin_start_product_inventory_count':'admin_start_inventory_count';
   const args=product
    ? {p_product_id:product.id,p_notes:`جرد منفرد: ${product.name}`}
    : {p_notes:'جرد شامل'};
   const {data,error}=await supabase.rpc(rpc,args);
   if(error)throw error;
   if(!data)throw new Error('تعذر إنشاء جلسة الجرد');
   countSession.current={id:data,productId};
  }
  const id=countSession.current.id;
  const rows=await readPages((from,to)=>supabase.rpc('admin_inventory_count_items',{p_count_id:id})
   .order('product_name').order('id').range(from,to));
  if(!rows.length)throw new Error('لا توجد مواد ضمن جلسة الجرد');
  setCountId(id);
  setCountProduct(product);
  setItems(rows);
  setQtyDrafts(Object.fromEntries(rows.map(row=>[row.id,row.actual_quantity==null?'':String(row.actual_quantity)])));
  setCountOpen(true);
 };
 const [startProductCount,startingProductCount]=useSingleSubmission(async()=>{
  if(selectedProduct)await startCount(selectedProduct);
 });
 const [startFullCount,startingFullCount]=useSingleSubmission(async()=>{
  await startCount(null);
 });
 const startingCount=startingProductCount||startingFullCount;
 const setActualDraft=(it,v)=>{if(!/^\d*(?:\.\d*)?$/.test(v))return;setQtyDrafts(d=>({...d,[it.id]:v}));setItems(x=>x.map(i=>i.id===it.id?{...i,actual_quantity:v===''?null:Number(v),difference:v===''?null:Number(v)-Number(i.expected_quantity||0)}:i))};
 const saveActual=async(it)=>{const raw=qtyDrafts[it.id]??'';if(raw==='')return false;const n=Number(raw);if(!Number.isFinite(n)||n<0)return false;const {error}=await supabase.rpc('admin_set_inventory_count_actual',{p_item_id:it.id,p_actual:n});if(error){notify(error.message);return false}return true};
 const [complete,completingCount]=useSingleSubmission(async()=>{if(items.some(x=>{const value=qtyDrafts[x.id]??'';return value===''||!Number.isFinite(Number(value))||Number(value)<0}))return notify('أدخل الكمية الفعلية لكل منتج. الصفر مسموح.');try{for(let i=0;i<items.length;i+=8){const saved=await Promise.all(items.slice(i,i+8).map(saveActual));if(saved.includes(false))throw new Error('تعذر حفظ إحدى كميات الجرد');}const {data,error}=await supabase.rpc('admin_complete_inventory_count',{p_count_id:countId});if(error)throw error;countSession.current=null;setCountOpen(false);const readResult=async(name)=>{try{return await supabase.rpc(name,{p_count_id:countId})}catch(error){return {error}}};const [result,salesSnap]=await Promise.all([readResult('admin_inventory_count_result'),readResult('admin_inventory_count_sales_summary')]);const salesRows=Array.isArray(salesSnap.data)?salesSnap.data:[];const salesMap=new Map(salesRows.map(x=>[x.product_id,x]));if(result.error){console.warn('تعذر جلب نتيجة الجرد المحفوظة:',result.error.message);const fallbackRows=items.reduce((acc,it)=>{const key=it.product_id||it.batch_id||it.id;const before=Number(it.expected_quantity||0);const after=Number(it.actual_quantity||0);const existing=acc.find(x=>x.product_id===key);if(existing){existing.before_quantity+=before;existing.after_quantity+=after;existing.expected_after_sales=Math.max(0,existing.before_quantity-Number(existing.sold_quantity||0));existing.difference=existing.after_quantity-existing.expected_after_sales;existing.result=existing.difference===0?'matched':existing.difference<0?'shortage':'surplus';existing.batch_count+=1}else{const snap=salesMap.get(key)||{};const sold=Number(snap.sold_quantity||0);const expected=Math.max(0,before-sold);const difference=after-expected;acc.push({product_id:key,product_name:it.product_name,barcode:it.barcode||'',before_quantity:before,sold_quantity:sold,sales_value:Number(snap.sales_value||0),invoice_count:Number(snap.invoice_count||0),expected_after_sales:expected,after_quantity:after,difference,result:difference===0?'matched':difference<0?'shortage':'surplus',batch_count:1})}return acc},[]);setLastCountResult({count_id:countId,mode:countProduct?'single_product':'full',completed_at:new Date().toISOString(),summary:{total:fallbackRows.length,matched:fallbackRows.filter(x=>x.result==='matched').length,shortage:fallbackRows.filter(x=>x.result==='shortage').length,surplus:fallbackRows.filter(x=>x.result==='surplus').length,net_difference:fallbackRows.reduce((a,x)=>a+x.difference,0),sales_value:fallbackRows.reduce((a,x)=>a+Number(x.sales_value||0),0)},rows:fallbackRows})}else{const payload=result.data||null;if(payload?.rows){payload.rows=payload.rows.map(x=>({...x,sales_value:Number(salesMap.get(x.product_id)?.sales_value||0),invoice_count:Number(salesMap.get(x.product_id)?.invoice_count||0)}));payload.summary={...(payload.summary||{}),sales_value:payload.rows.reduce((a,x)=>a+Number(x.sales_value||0),0)}}setLastCountResult(payload)}setCountOpen(false);setSelectedProduct(null);setProductQ('');setItems([]);setQtyDrafts({});await load();notify('تم اعتماد الجرد');window.scrollTo({top:0,behavior:'smooth'});}catch(e){notify(e.message||'تعذر اعتماد الجرد')}});
 const [disposeStock,disposingStock]=useSingleSubmission(async()=>{if(!disposal)return;const {error}=await supabase.rpc('admin_dispose_stock',{p_batch_id:disposal.id,p_quantity:Number(disposal.quantity),p_reason:disposal.reason||'تالف/منتهي الصلاحية'});if(error)return notify(error.message);setDisposal(null);await load()});
 const today=localDateKey(new Date());
 const exp=batches.filter(x=>x.expiry_date>=today);
 const expired=batches.filter(x=>x.expiry_date<today);
 const resultRows=lastCountResult?.rows||[], resultSummary=lastCountResult?.summary||{};
 const resultLabel=(r)=>r==='matched'?'مطابق':r==='shortage'?'نقص':'زيادة';
 const resultClass=(r)=>r==='matched'?'good':r==='shortage'?'bad':'warn';
 return <><PageHead title={uiText("المخزون الذكي")} sub={uiText("إعادة الطلب + جرد كامل أو جرد منتج واحد بالاسم أو الباركود")} refresh={load} actions={<><button className="secondaryAction" onClick={()=>searchInput.current?.focus()}>{uiText("جرد منتج محدد")}</button><button className="primary" onClick={startFullCount} disabled={startingCount||completingCount}><Sparkles/> {startingFullCount?uiText("جارٍ بدء الجرد…"):uiText("جرد شامل")}</button></>}/><div className="card singleCountBox"><div className="cardHead"><div><h2>{uiText("🔎 جرد منتج محدد")}</h2><p>{uiText("ابحث باسم الدواء أو المادة الفعالة أو امسح الباركود ثم اعمل جرد لهذا المنتج فقط.")}</p></div><ScanLine/></div><div className="search"><Search/><input ref={searchInput} value={productQ} onChange={e=>changeProductQuery(e.target.value)} disabled={startingCount||completingCount} onKeyDown={handleProductSearchKeyDown} placeholder={uiText("اسم الدواء أو المادة الفعالة أو الباركود…")} autoComplete="off"/><button className="scanBtn" onClick={startScan}><ScanLine/>{uiText(" باركود")}</button></div>{searchState==='loading'&&<p role="status">{uiText("جارٍ البحث…")}</p>}{searchState==='empty'&&<p>{uiText("ما في منتج مطابق للبحث.")}</p>}{searchState==='error'&&<p role="alert">{uiText("تعذر البحث. أعد إدخال الاسم أو الباركود.")}</p>}{productResults.length&&!selectedProduct?<div className="smartSearchResults">{productResults.map(p=><button key={p.id} disabled={startingCount||completingCount} onClick={()=>selectProduct(p)}><b>{p.name}</b><span>{p.active_ingredient||'—'} • {p.barcode||'بدون باركود'}{uiText(" • الرصيد ")}{money(p.stock)}</span></button>)}</div>:null}{selectedProduct&&<div className="selectedProduct"><div><b>{selectedProduct.name}</b><span>{selectedProduct.barcode||'—'}{uiText(" • الرصيد الحالي ")}{money(selectedProduct.stock)}{uiText(" • إجمالي الداخل ")}{money(selectedProduct.total_received||0)}{uiText(" • إجمالي المبيع ")}{money(selectedProduct.total_sold||0)}</span></div><button className="primary" onClick={startProductCount} disabled={startingCount||completingCount}>{startingProductCount?uiText("جارٍ بدء الجرد…"):uiText("بدء جرد هذا المنتج")}</button><button className="secondaryAction" disabled={startingCount||completingCount} onClick={()=>changeProductQuery('')}>{uiText("إلغاء")}</button></div>}</div>{loadErrors.length>0&&<div className="error" role="alert">{loadErrors.join(" | ")}</div>}{lastCountResult&&<div className="card smartCountResultCard"><div className="cardHead"><div><h2>{uiText("📋 نتيجة آخر جرد")}</h2><p>{lastCountResult.mode==='single_product'?uiText("جرد منتج محدد"):uiText("جرد شامل")}{uiText(" • المباع = إجمالي ما بيع من جميع دفعات المنتج خلال فترة الجرد • بدأ ")}{localDateTime(lastCountResult.started_at)}{uiText(" • اعتمد ")}{localDateTime(lastCountResult.completed_at)}</p></div><span className="activePill">{uiText("تم الاعتماد")}</span></div><div className="smartCountSummary"><div><span>{uiText("المواد المجردة")}</span><b>{resultSummary.total||0}</b></div><div><span>{uiText("مطابق")}</span><b className="good">{resultSummary.matched||0}</b></div><div><span>{uiText("نقص")}</span><b className="bad">{resultSummary.shortage||0}</b></div><div><span>{uiText("زيادة")}</span><b className="warn">{resultSummary.surplus||0}</b></div><div><span>{uiText("صافي الفرق")}</span><b className={Number(resultSummary.net_difference||0)===0?'good':Number(resultSummary.net_difference||0)<0?'bad':'warn'}>{money(resultSummary.net_difference||0)}</b></div><div><span>{uiText("إجمالي قيمة المبيعات")}</span><b>{money(resultSummary.sales_value||0)}{uiText(" ل.س")}</b></div></div><div className="tableWrap smartCountResultTable"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("قبل الجرد")}</th><th>{uiText("إجمالي المباع أثناء الجرد")}</th><th>{uiText("قيمة المبيعات")}</th><th>{uiText("المتوقع بعد البيع")}</th><th>{uiText("الفعلي بعد الجرد")}</th><th>{uiText("الفرق")}</th><th>{uiText("النتيجة")}</th></tr></thead><tbody>{resultRows.map(r=><tr key={r.product_id}><td><b>{r.product_name}</b><small>{r.barcode||'بدون باركود'}{Number(r.batch_count)>1?` • ${r.batch_count} دفعات`:''}</small></td><td>{money(r.before_quantity)}</td><td><b className="soldCount">{money(r.sold_quantity||0)}</b></td><td><b>{money(r.sales_value||0)}{uiText(" ل.س")}</b><small>{Number(r.invoice_count||0)}{uiText(" فاتورة")}</small></td><td>{money(r.expected_after_sales||0)}</td><td>{money(r.after_quantity)}</td><td className={Number(r.difference)===0?'':Number(r.difference)<0?'bad':'warn'}>{Number(r.difference)>0?'+':''}{money(r.difference)}</td><td><span className={`resultPill ${resultClass(r.result)}`}>{resultLabel(r.result)}</span></td></tr>)}</tbody></table>{!resultRows.length&&<div className="emptyCart">{uiText("لا توجد مواد ضمن نتيجة هذا الجرد.")}</div>}</div></div>}<div className="kpis"><Card title={uiText("بحاجة لإعادة طلب")} value={reorder.length} icon={AlertTriangle} alert/><Card title={uiText("تنتهي خلال 30 يوم")} value={exp.length} icon={CalendarClock} alert/><Card title={uiText("دفعات منتهية")} value={expired.length} icon={AlertCircle} alert/><Card title={uiText("اقتراحات شراء")} value={`${money(reorder.reduce((a,x)=>a+Number(x.estimated_cost||0),0))} ل.س`} icon={Truck}/></div><div className="dashboardGrid"><div className="card"><div className="cardHead"><h2>{uiText("🛒 اقتراحات إعادة الطلب")}</h2></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("المتوفر")}</th><th>{uiText("الحد")}</th><th>{uiText("اقترح")}</th><th>{uiText("التكلفة")}</th><th>{uiText("المورد")}</th></tr></thead><tbody>{reorder.map(x=><tr key={x.product_id}><td><b>{x.product_name}</b><small>{x.barcode||''}</small></td><td>{money(x.current_stock)}</td><td>{money(x.reorder_level)}</td><td>{money(x.suggested_quantity)}</td><td>{money(x.estimated_cost)}{uiText(" ل.س")}</td><td>{x.suggested_supplier||'—'}</td></tr>)}</tbody></table></div></div><div className="card"><div className="cardHead"><h2>{uiText("♻️ منتهٍ / تالف")}</h2></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الصلاحية")}</th><th>{uiText("الكمية")}</th><th></th></tr></thead><tbody>{expired.slice(0,30).map(x=><tr key={x.batch_id}><td>{x.name||'—'}</td><td>{x.expiry_date}</td><td>{money(x.quantity)}</td><td><button className="dangerBtn" onClick={()=>setDisposal({id:x.batch_id,quantity:1,reason:'منتهي الصلاحية'})}>{uiText("إتلاف")}</button></td></tr>)}</tbody></table></div></div></div>{scanOpen&&<div className="modal"><div className="modalBox"><button className="x" onClick={()=>setScanOpen(false)}>×</button><h2>{uiText("تصوير باركود الجرد")}</h2><video id="smartBarcodeVideo" className="barcodeVideo" playsInline/><p className="muted">{uiText("وجّه الكاميرا نحو باركود المنتج.")}</p></div></div>}{countOpen&&<Modal onClose={()=>{if(!completingCount)setCountOpen(false)}} title={countProduct?`جرد: ${countProduct.name}`:uiText("جرد المخزون")}><p className="muted">{uiText("أدخل الكمية الفعلية لكل منتج. النظام يجمع رصيد دفعات المنتج تلقائياً.")}</p><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الرصيد بالنظام")}</th><th>{uiText("الموجود الفعلي على الرف")}</th><th>{uiText("الفرق")}</th><th>{uiText("إجمالي المبيع")}</th><th>{uiText("قيمة المبيعات")}</th></tr></thead><tbody>{items.map(it=><tr key={it.id}><td><b>{it.product_name}</b><small>{it.barcode||''}</small></td><td>{money(it.expected_quantity)}</td><td><input className="qtyInput smartCountQty" inputMode="decimal" type="text" min="0" value={qtyDrafts[it.id]??''} onChange={e=>setActualDraft(it,e.target.value)} disabled={completingCount} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();e.currentTarget.blur()}}} placeholder="0" aria-label={`الكمية الفعلية لـ ${it.product_name}`}/></td><td>{it.actual_quantity==null?'—':money(it.difference)}</td><td>{countProduct?money(countProduct.total_sold||0):'—'}</td><td>{countProduct?money(countProduct.total_sold_value||0)+' ل.س':'—'}</td></tr>)}</tbody></table></div><button className="primary full" onClick={complete} disabled={completingCount}>{completingCount?uiText("جارٍ اعتماد الجرد…"):uiText("اعتماد الجرد")}</button></Modal>}{disposal&&<Modal onClose={()=>setDisposal(null)} title={uiText("تسجيل إتلاف")}><label>{uiText("الكمية")}<input type="number" min="0.01" value={disposal.quantity} onChange={e=>setDisposal({...disposal,quantity:e.target.value})}/></label><label>{uiText("السبب")}<textarea value={disposal.reason} onChange={e=>setDisposal({...disposal,reason:e.target.value})}/></label><button className="primary full" onClick={disposeStock} disabled={disposingStock||loading}>{uiText("حفظ الإتلاف")}</button></Modal>}</>}

function Returns(){
 const [rows,setRows]=useState([]),[saleItemId,setSaleItemId]=useState(''),[qty,setQty]=useState(1),[reason,setReason]=useState('مرتجع من الزبون'),[showCustomer,setShowCustomer]=useState(false),[showSupplier,setShowSupplier]=useState(false),[saleItems,setSaleItems]=useState([]),[returnOptions,setReturnOptions]=useState([]),[supplierPurchase,setSupplierPurchase]=useState(''),[supplierMode,setSupplierMode]=useState('count_1'),[supplierSelected,setSupplierSelected]=useState([]),[supplierReason,setSupplierReason]=useState('مرتجع إلى المورد');
 const load=async()=>{const [r,s,o]=await Promise.all([supabase.rpc('admin_return_list'),supabase.rpc('admin_list_sale_items'),supabase.rpc('admin_supplier_return_options')]);if(r.error)throw r.error;if(s.error)throw s.error;if(o.error)throw o.error;setRows(r.data||[]);setSaleItems(s.data||[]);setReturnOptions(o.data||[])};useEffect(()=>{load().catch(e=>notify(e.message))},[]);
 const [customerReturn,savingCustomerReturn]=useSingleSubmission(async()=>{const n=Number(qty);if(!saleItemId)return notify('اختر صنف البيع');if(!Number.isFinite(n)||n<=0)return notify('أدخل كمية موجبة');try{const {error}=await supabase.rpc('admin_customer_return',{p_sale_item_id:saleItemId,p_quantity:n,p_reason:reason});if(error)throw error;setShowCustomer(false);setSaleItemId('');setQty(1);await load();notify('تم تسجيل مرتجع الزبون وإعادة الكمية للدفعة')}catch(e){notify(e.message||'تعذر تسجيل المرتجع')}});
 const purchases=[...new Map(returnOptions.map(x=>[x.purchase_id,x])).values()];
 const purchaseItems=returnOptions.filter(x=>x.purchase_id===supplierPurchase);
 const toggleItem=(item)=>{setSupplierSelected(cur=>{const exists=cur.find(x=>x.batch_id===item.batch_id);if(exists)return cur.filter(x=>x.batch_id!==item.batch_id);return [...cur,{batch_id:item.batch_id,quantity:1}]})};
 const selectedCount=supplierSelected.length;
 const [supplierReturn,savingSupplierReturn]=useSingleSubmission(async()=>{if(!supplierPurchase)return notify('اختر فاتورة الشراء');if(supplierMode!=='full'&&selectedCount===0)return notify('حدد منتجاً واحداً على الأقل');if(['count_1','count_2','count_3'].includes(supplierMode)&&selectedCount!==Number(supplierMode.split('_')[1]))return notify(`يجب تحديد ${Number(supplierMode.split('_')[1])} منتج`);const items=supplierSelected.map(x=>({...x,quantity:Number(x.quantity)}));if(items.some(x=>!Number.isFinite(x.quantity)||x.quantity<=0))return notify('كل كمية مرتجع يجب أن تكون موجبة');try{const {error}=await supabase.rpc('admin_supplier_return_bundle',{p_purchase_id:supplierPurchase,p_mode:supplierMode,p_items:items,p_reason:supplierReason});if(error)throw error;setShowSupplier(false);setSupplierPurchase('');setSupplierSelected([]);setSupplierMode('count_1');await load();notify('تم تسجيل مرتجع المورد وتحديث المخزون')}catch(e){notify(e.message||'تعذر تسجيل مرتجع المورد')}});
 return <><PageHead title={uiText("المرتجعات")} sub={uiText("مرتجع من الزبون أو مرتجع إلى المورد مع تحديث المخزون والتدقيق")} refresh={load} actions={<><button className="primary" onClick={()=>setShowCustomer(true)}>{uiText("مرتجع زبون")}</button><button className="secondaryAction" onClick={()=>setShowSupplier(true)}>{uiText("مرتجع للمورد")}</button></>}/><div className="tableWrap"><table><thead><tr><th>{uiText("النوع")}</th><th>{uiText("الدواء")}</th><th>{uiText("الكمية")}</th><th>{uiText("القيمة")}</th><th>{uiText("السبب")}</th><th>{uiText("التاريخ")}</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td>{r.return_type==='customer'?uiText("من الزبون"):uiText("إلى المورد")}</td><td>{r.product_name}</td><td>{money(r.quantity)}</td><td>{money(r.amount)}{uiText(" ل.س")}</td><td>{r.reason||'—'}</td><td>{localDateTime(r.created_at)}</td></tr>)}</tbody></table>{!rows.length&&<div className="emptyCart">{uiText("لا توجد مرتجعات.")}</div>}</div>{showCustomer&&<Modal onClose={()=>setShowCustomer(false)} title={uiText("مرتجع من الزبون")}><label>{uiText("صنف البيع")}<select value={saleItemId} onChange={e=>setSaleItemId(e.target.value)}><option value="">{uiText("اختر صنف البيع")}</option>{saleItems.map(x=><option key={x.id} value={x.id}>{x.product_name}{uiText(" — كمية ")}{x.quantity} — {localDateTime(x.created_at)}</option>)}</select></label><label>{uiText("الكمية")}<input type="number" min="0.01" value={qty} onChange={e=>setQty(e.target.value)}/></label><label>{uiText("السبب")}<textarea value={reason} onChange={e=>setReason(e.target.value)}/></label><button className="primary full" onClick={customerReturn} disabled={savingCustomerReturn||savingSupplierReturn}>{uiText("تسجيل المرتجع")}</button></Modal>}{showSupplier&&<Modal onClose={()=>setShowSupplier(false)} title={uiText("مرتجع إلى المورد")}><label>{uiText("فاتورة الشراء")}<select value={supplierPurchase} onChange={e=>{setSupplierPurchase(e.target.value);setSupplierSelected([])}}><option value="">{uiText("اختر فاتورة الشراء")}</option>{purchases.map(p=><option key={p.purchase_id} value={p.purchase_id}>{p.invoice_number||'بدون رقم'} — {p.supplier_name||'بدون مورد'} — {p.purchase_date||'—'}</option>)}</select></label>{supplierPurchase&&<><label>{uiText("نوع المرتجع")}<select value={supplierMode} onChange={e=>{setSupplierMode(e.target.value);setSupplierSelected([])}}><option value="full">{uiText("الدفعة/الفاتورة كاملة (المتوفر القابل للإرجاع)")}</option><option value="count_1">{uiText("منتج واحد")}</option><option value="count_2">{uiText("منتجان")}</option><option value="count_3">{uiText("ثلاثة منتجات")}</option><option value="selected">{uiText("منتجات محددة")}</option></select></label>{supplierMode!=='full'&&<div className="returnProductPicker">{purchaseItems.map(item=>{const chosen=supplierSelected.find(x=>x.batch_id===item.batch_id);return <div className={`returnProductOption ${chosen?'selected':''}`} key={item.batch_id}><button type="button" onClick={()=>toggleItem(item)}><b>{item.product_name}</b><small>{uiText("المتوفر: ")}{money(item.available_quantity)}{uiText(" • سعر النت: ")}{money(item.purchase_price)}{uiText(" ل.س • الصلاحية: ")}{item.expiry_date||'—'}</small></button>{chosen&&<input type="number" min="0.01" max={item.available_quantity} value={chosen.quantity} onChange={e=>setSupplierSelected(cur=>cur.map(x=>x.batch_id===item.batch_id?{...x,quantity:e.target.value}:x))}/>}</div>})}</div>}<label>{uiText("السبب")}<textarea value={supplierReason} onChange={e=>setSupplierReason(e.target.value)}/></label><button className="primary full" onClick={supplierReturn} disabled={savingCustomerReturn||savingSupplierReturn}>{uiText("تسجيل المرتجع")}</button></>}</Modal>}</>}
function AuditDetailsModal({log,close,actionLabel}){
 if(!log)return null;
 const [tab,setTab]=useState('summary');
 const d=log.details&&typeof log.details==='object'?log.details:{};
 const items=Array.isArray(d.items)?d.items:[];
 const labels={
  supplier_name:'اسم المورد',supplier_id:'معرّف المورد',invoice_number:'رقم الفاتورة',invoice_date:'تاريخ الفاتورة',total:'الإجمالي',items_count:'عدد الأصناف',notes:'ملاحظات',reason:'السبب',quantity:'الكمية',purchase_price:'سعر الشراء',sale_price:'سعر البيع',old_quantity:'الكمية السابقة',new_quantity:'الكمية الجديدة',net_difference:'صافي الفرق',amount:'القيمة',product_name:'اسم الدواء',batch_number:'رقم الدفعة',type:'نوع الحركة',signed_amount:'المبلغ بعد الإشارة',payment_method:'طريقة الدفع',previous_balance:'الرصيد السابق',new_balance:'الرصيد الجديد',mode:'نوع العملية',count_id:'معرّف الجرد',purchase_id:'معرّف الشراء',sale_id:'معرّف البيع',sale_item_id:'معرّف صنف البيع',debtor_name:'اسم المتدين',customer_name:'اسم العميل',cashbox_entry_id:'معرّف حركة الصندوق',supplier_payment_id:'معرّف دفعة المورد'
 };
 const action=actionLabel[log.action]||log.action||'تفاصيل العملية';
 const format=(k,v)=>{
  if(v==null||v==='')return '—';
  if(typeof v==='boolean')return v?'نعم':'لا';
  if(typeof v==='object')return JSON.stringify(v,null,2);
  if(['amount','total','purchase_price','sale_price','old_quantity','new_quantity','net_difference','quantity','signed_amount','previous_balance','new_balance'].includes(k)&&Number.isFinite(Number(v)))return `${money(v)} ل.س`;
  return String(v);
 };
 return <div className="modal" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div className="modalBox auditModal auditDetailsModal" dir="rtl">
  <button className="x" onClick={close}>×</button>
  <div className="auditModalHead"><div><span className="auditEyebrow">{uiText("سجل الأمان والتدقيق")}</span><h2>{action}</h2><p>{localDateTime(log.created_at)} • {log.entity_type||'—'}</p></div><FileText/></div>
  <div className="auditTabs" role="tablist"><button className={tab==='summary'?'active':''} onClick={()=>setTab('summary')}>{uiText("ملخص العملية")}</button><button className={tab==='items'?'active':''} onClick={()=>setTab('items')}>{uiText("الأصناف والدفعات ")}<b>{items.length}</b></button><button className={tab==='data'?'active':''} onClick={()=>setTab('data')}>{uiText("البيانات والتدقيق")}</button></div>
  {tab==='summary'&&<div className="auditSummaryPanel"><div className="auditHeroStat"><span>{uiText("نوع العملية")}</span><strong>{action}</strong></div><div className="auditHeroStat"><span>{uiText("التاريخ والوقت")}</span><strong>{localDateTime(log.created_at)}</strong></div><div className="auditHeroStat"><span>{uiText("نوع السجل")}</span><strong>{log.entity_type||'—'}</strong></div><div className="auditHeroStat"><span>{uiText("عدد الأصناف")}</span><strong>{items.length}</strong></div><div className="auditFieldGrid">{Object.entries(d).filter(([k])=>k!=='items').slice(0,8).map(([k,v])=><div className="auditField" key={k}><b>{labels[k]||k}</b><span>{format(k,v)}</span></div>)}</div></div>}
  {tab==='items'&&<div className="auditItemsPanel">{items.length?<div className="auditDetailCards">{items.map((it,i)=><div className="auditItemCard" key={i}><div className="auditItemTitle"><b>{it.product_name||'منتج غير معروف'}</b><span>#{i+1}</span></div><div className="auditItemGrid"><span><b>{uiText("رقم الدفعة")}</b>{it.batch_number||'—'}</span><span><b>{uiText("الكمية")}</b>{it.quantity??'—'}</span><span><b>{uiText("سعر الشراء")}</b>{it.purchase_price!=null?money(it.purchase_price)+' ل.س':'—'}</span><span><b>{uiText("سعر المبيع")}</b>{it.sale_price!=null?money(it.sale_price)+' ل.س':'—'}</span><span><b>{uiText("الصلاحية")}</b>{it.expiry_date||'—'}</span><span><b>{uiText("الباركود")}</b>{it.barcode||'—'}</span></div></div>)}</div>:<div className="auditEmptyState">{uiText("لا توجد أصناف أو دفعات مرتبطة بهذه العملية.")}</div>}</div>}
  {tab==='data'&&<div className="auditDataPanel"><div className="auditSectionTitle"><b>{uiText("البيانات المسجلة")}</b><span>{uiText("كل القيم كما سُجلت في سجل التدقيق")}</span></div>{Object.entries(d).filter(([k])=>k!=='items').map(([k,v])=><div className="auditField auditFieldWide" key={k}><b>{labels[k]||k}</b><span>{format(k,v)}</span></div>)}{!Object.keys(d).length&&<div className="auditEmptyState">{uiText("لا توجد تفاصيل إضافية لهذه العملية.")}</div>}</div>}
 </div></div>
}
function Security(){const [logs,setLogs]=useState([]),[err,setErr]=useState(''),[selected,setSelected]=useState(null),[health,setHealth]=useState(null),[integrity,setIntegrity]=useState(null),[healthBusy,setHealthBusy]=useState(false);const load=async()=>{setErr('');const {data,error}=await supabase.from('audit_logs').select('*').order('created_at',{ascending:false}).limit(150);if(error){setErr(error.message);throw error}
 const base=data||[];
 const ids=[...new Set(base.filter(r=>r.entity_type==='sale'&&r.entity_id).map(r=>r.entity_id))];
 let numbers={};
 if(ids.length){const result=await supabase.rpc('admin_sale_invoice_numbers_v1',{p_sale_ids:ids});if(!result.error)numbers=result.data||{};}
 setLogs(base.map(r=>({...r,sale_invoice_number:r.entity_type==='sale'?numbers[r.entity_id]||null:null})))};const checkHealth=async()=>{setHealthBusy(true);try{const [h,i]=await Promise.all([supabase.rpc('admin_system_healthcheck'),supabase.rpc('admin_financial_integrity_check')]);if(h.error)throw h.error;if(i.error)throw i.error;setHealth(h.data);setIntegrity(i.data)}catch(e){notify(e?.message||'تعذر إتمام فحص ترابط النظام')}finally{setHealthBusy(false)}};useEffect(()=>{load().catch(console.warn)},[]);const actionLabel={complete_sale:'إتمام بيع',admin_create_batch:'إضافة دفعة',admin_create_purchase:'إضافة فاتورة شراء',admin_delete_purchase:'حذف فاتورة شراء',create_public_order:'إنشاء طلب',admin_update_order_status:'تغيير حالة طلب',admin_delete_order:'حذف طلب',admin_delete_batch:'حذف دفعة',adjust_stock:'تعديل مخزون',admin_create_supplier:'إضافة مورد',admin_update_supplier:'تعديل مورد',admin_delete_supplier:'حذف مورد',inventory_count_complete:'اعتماد جرد',admin_dispose_stock:'إتلاف مخزون',customer_return:'مرتجع من الزبون',supplier_return:'مرتجع إلى المورد',admin_update_product_price:'تعديل أسعار منتج',supplier_payment:'دفعة لمورد',supplier_payment_currency_v2:'دفعة مورد بعملة مختارة',supplier_payment_advance_v3:'دفعة مورد ورصيد مقدم',supplier_advance_applied:'استخدام رصيد مقدم',purchase_with_supplier_advance:'شراء مع رصيد المورد',debtor_payment:'تحصيل دين',cashbox_entry:'حركة صندوق',cashbox_count:'جرد درج الكاشير',admin_create_debtor:'إضافة متدين'};return <><PageHead title={uiText("الأمان والتدقيق")} sub={uiText("صلاحيات الإدارة وسجل العمليات وفحص ترابط الحسابات")} refresh={load} actions={<button className="secondaryAction" onClick={checkHealth} disabled={healthBusy}><Activity/> {healthBusy?uiText("جارٍ الفحص…"):uiText("فحص ترابط النظام")}</button>}/>{health&&<div className="card securityHealthCard"><div className="cardHead"><div><h2>{uiText("حالة النظام")}</h2><p>{health.admin?uiText("جلسة الإدارة والصلاحيات سليمة"):uiText("تحقق من صلاحية الإدارة")}</p></div><span className={health.admin?'activePill':'mutedPill'}>{health.admin?uiText("سليم"):uiText("يحتاج تحقق")}</span></div><div className="detailGrid"><div><b>{uiText("الجداول الأساسية")}</b><span>{Object.values(health.tables||{}).filter(Boolean).length} / {Object.keys(health.tables||{}).length}</span></div><div><b>{uiText("الأعمدة الأساسية")}</b><span>{Object.values(health.columns||{}).filter(Boolean).length} / {Object.keys(health.columns||{}).length}</span></div><div><b>{uiText("الدوال الأساسية")}</b><span>{Object.values(health.functions||{}).filter(Boolean).length} / {Object.keys(health.functions||{}).length}</span></div></div>{integrity&&<div className="integrityChecksGrid">{[['مبيعات نقدية مرتبطة بالصندوق','missing_cash_sales'],['تحصيل ديون نقدي مرتبط بالصندوق','missing_cash_debtor_payments'],['دفعات موردين نقدية مرتبطة بالصندوق','missing_cash_supplier_payments'],['مرتجعات زبائن نقدية مرتبطة بالاسترداد','missing_customer_refunds'],['فواتير بيع بدون أصناف','sales_without_items'],['فواتير شراء بدون أصناف','purchases_without_items'],['دفعات موردين بدون توزيع على فاتورة','supplier_payments_without_allocations'],['مرتجعات بدون حركة مخزون','returns_without_stock_movement'],['تعارض أرصدة فواتير الموردين','purchase_balance_mismatches'],['تطابق دفعات الموردين مع الصندوق','supplier_payment_cash_mismatches'],['توزيع دفعات الموردين بالكامل','supplier_payment_allocation_mismatches'],['سلامة الدفعات المقدمة واستخدامها','supplier_advance_invalid_balances']].map(([label,key])=><div key={key}><span>{label}</span><b className={Number(integrity[key]||0)===0?'good':'bad'}>{Number(integrity[key]||0)===0?uiText("سليم"):integrity[key]}</b></div>)}</div>}</div>}
 <div className="card securityIntro"><h2>{uiText("حماية النظام")}</h2><p>{uiText("الوصول الإداري يعتمد على Supabase Auth ودور الإدارة. كل عملية مالية مهمة يجب أن ترتبط بالمخزون أو الصندوق أو الذمم وسجل التدقيق حسب نوعها.")}</p></div>{err&&<div className="error" style={{marginTop:12}}>{err}</div>}<div className="tableWrap"><table><thead><tr><th>{uiText("العملية")}</th><th>{uiText("نوع السجل")}</th><th>{uiText("التاريخ والوقت")}</th><th>{uiText("التفاصيل")}</th></tr></thead><tbody>{logs.map(r=><tr key={r.id}><td>{actionLabel[r.action]||r.action||'—'}{r.sale_invoice_number&&<div style={{fontWeight:700}}>{uiText("فاتورة بيع رقم ")}{r.sale_invoice_number}</div>}</td><td>{r.entity_type||'—'}</td><td>{localDateTime(r.created_at)}</td><td className="auditDetails"><button type="button" className="auditDocBtn" title={uiText("فتح تفاصيل العملية")} aria-label={uiText("فتح تفاصيل العملية")} onClick={(e)=>{e.stopPropagation();setSelected({...r,details:{...(r.details||{}),...(r.sale_invoice_number?{invoice_number:r.sale_invoice_number}:{})}})}}><FileText size={18}/><span>{uiText("التفاصيل")}</span></button></td></tr>)}</tbody></table>{!logs.length&&!err&&<div className="emptyCart">{uiText("لا توجد عمليات مسجلة بعد.")}</div>}</div>{selected&&<AuditDetailsModal log={selected} close={()=>setSelected(null)} actionLabel={actionLabel}/>}</>}

function Login({onSignIn}){
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[err,setErr]=useState('');
 const [recoveryMessage,setRecoveryMessage]=useState('');
 const [requestRecovery,recoveryBusy]=useSingleSubmission(async()=>{
   setRecoveryMessage('');
   if(!email.trim()){setRecoveryMessage(uiText('أدخل بريد الحساب أولاً.'));return;}
   try{
     const {error}=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo:window.location.origin+'/'});
     setRecoveryMessage(uiText(error?'تعذّر إرسال طلب الاسترداد. حاول مجدداً.':'إذا كان البريد مرتبطاً بحساب فستصلك رسالة الاسترداد.'));
   }catch{setRecoveryMessage(uiText('تعذّر الاتصال بخدمة الاسترداد.'));}
 });
 const [passwordVisible,setPasswordVisible]=useState(false);
 const [animationRun,setAnimationRun]=useState(0);
 const [submitLogin,busy]=useSingleSubmission(async()=>{
  setErr('');
  const {error}=await onSignIn({email,password});
  if(error)setErr(error.message);
 });
 return <main className="publicLogin publicEmeraldLogin publicCapsuleGateway" dir={getSystemDirection()}>
  <a href="#home" className="publicBack">{uiText("العودة للموقع ")}<ChevronLeft size={17} aria-hidden="true"/></a>
  <div className="publicLoginStage">
   <div className="gatewayLayout">
    <div className="publicLoginIdentity">
     <img src="/logo.png" alt={CFG.name} width="80" height="80"/>
     <strong>{CFG.name}</strong>
    </div>
   <div className="gatewayFormStage">
   <div className="gatewayFrame" aria-hidden="true"/>
   <form className="publicLoginCard" onSubmit={e=>{e.preventDefault();submitLogin()}} aria-labelledby="admin-login-title">
    <div className="publicLoginFields">
     <h1 id="admin-login-title">{uiText("دخول الإدارة")}</h1>
     <label htmlFor="admin-login-email">{uiText("البريد الإلكتروني")}<span className="publicLoginField"><Mail size={18} aria-hidden="true"/><input id="admin-login-email" type="email" dir="ltr" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} required/></span></label>
     <label htmlFor="admin-login-password">{uiText("كلمة المرور")}<span className="publicLoginField"><ShieldCheck size={18} aria-hidden="true"/><input id="admin-login-password" type={passwordVisible?'text':'password'} dir="ltr" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required/><button type="button" className="gatewayPasswordToggle" aria-controls="admin-login-password" aria-pressed={passwordVisible} onClick={()=>setPasswordVisible(value=>!value)}>{passwordVisible?uiText("إخفاء"):uiText("إظهار")}</button></span></label>
     <button type="button" onClick={requestRecovery} disabled={busy||recoveryBusy}>{uiText("نسيت كلمة المرور")}</button><a href="/?workspace=recover">{uiText("استرداد بالبريد الاحتياطي")}</a><a href="/?workspace=staff">{uiText("دخول الموظفين والدعم")}</a>
     {recoveryMessage&&<p role="status">{recoveryMessage}</p>}
     {err&&<div className="error" role="alert">{err}</div>}
     <button className="publicPrimary" type="submit" disabled={busy}><span>{busy?uiText("جارٍ الدخول…"):uiText("الدخول إلى لوحة الإدارة")}</span><ChevronLeft size={18} aria-hidden="true"/></button>
    </div>
   </form>
   <div key={animationRun} className="gatewayAnimation" aria-hidden="true">
   <div className="publicLoginParticles">
    {Array.from({length:24},(_,i)=>{
     const side=Math.floor(i/6), step=(i%6)/5;
     const x=side===0?step*100:side===1?100:side===2?(1-step)*100:0;
     const y=side===0?0:side===1?step*100:side===2?100:(1-step)*100;
     return <i key={i} style={{'--particle-x':`${x}%`,'--particle-y':`${y}%`,'--particle-delay':`${550+(i%6)*48}ms`}}/>;
    })}
   </div>
   <div className="publicLoginCapsule" aria-hidden="true">
    <span className="publicCapsuleHalf publicCapsuleRight"><span>{CFG.name}</span></span>
    <span className="publicCapsuleHalf publicCapsuleLeft"><img src="/logo.png" alt=""/></span>
   </div>
   </div>
   </div>
   </div>
   <button type="button" className="gatewayReplay" onClick={()=>setAnimationRun(value=>value+1)}><RefreshCw size={15} aria-hidden="true"/>{uiText(" إعادة حركة الدخول")}</button>
  </div>
 </main>;
}
function AdminWelcome({owner,onContinue,startup=false}){
 const duration=4200;
 useEffect(()=>{
  if(!onContinue)return;
  const timer=window.setTimeout(onContinue,window.matchMedia('(prefers-reduced-motion: reduce)').matches?1000:duration);
  return()=>window.clearTimeout(timer);
 },[onContinue]);
 const moveLight=event=>{
  if(event.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const screen=event.currentTarget;
  const bounds=screen.getBoundingClientRect();
  screen.style.setProperty('--welcome-light-x',`${event.clientX-bounds.left}px`);
  screen.style.setProperty('--welcome-light-y',`${event.clientY-bounds.top}px`);
 };
 return <main className={startup?"publicLogin pharmacyWelcome startupWelcome":"publicLogin pharmacyWelcome"} dir="rtl" onPointerMove={moveLight} style={{'--welcome-duration':`${duration}ms`}}>
  <div className="pharmacyWelcomeScenery" aria-hidden="true"><i/><i/><i/></div>
  <div className="pharmacyWelcomeContent">
   <div className="pharmacyWelcomeEmblem" aria-hidden="true">
    <span className="pharmacyWelcomeHalo"/>
    <span className="pharmacyWelcomeSeal"/>
    <div className="welcomeOpeningCapsule"><i/><i/></div>
    <div className="welcomePellets">
     {Array.from({length:12},(_,i)=><i key={i} style={{'--angle':`${i*30}deg`,'--delay':`${640+i*32}ms`}}/>)}
    </div>
    <img src="/logo.png" alt="" width="108" height="108"/>
   </div>
   <div className="pharmacyWelcomeMessage" role="status">
    <h1>{startup?uiText("أهلاً بك في صيدلية عبدالهادي"):owner?<><span>{uiText("أهلاً بك، مديرنا")}</span><strong>{uiText("دكتور نصر")}</strong></>:uiText("أهلاً بك في إدارة الصيدلية")}</h1>
    {startup&&<p className="startupStatus">{uiText("جاري تشغيل النظام…")}</p>}
   </div>
  </div>
 </main>;
}

const ownerEmail='drnaser@pharmahadi.com';
const isAdminSession=session=>session?.user?.email===ownerEmail||session?.user?.app_metadata?.role==='admin'||['system_owner','system_admin'].includes(session?.user?.app_metadata?.system_role);

function Root(){
 useSystemLanguage();
 const recovery=React.useSyncExternalStore(managerRecovery.subscribe,managerRecovery.getState,managerRecovery.getState);
 useEffect(()=>{
   if(recovery!=='pending')return;
   const timer=setTimeout(()=>managerRecovery.timeout(),12000);
   return ()=>clearTimeout(timer);
 },[recovery]);
 const finishRecovery=()=>{
   managerRecovery.reset();window.history.replaceState(null,'',window.location.pathname+'#admin');
 };
 const [session,setSession]=useState(null);
 const [checked,setChecked]=useState(false);
 const [opening,setOpening]=useState(true);
 useEffect(()=>{const timer=setTimeout(()=>setOpening(false),850);return()=>clearTimeout(timer);},[]);
 const [welcome,setWelcome]=useState(false);
 const signingIn=useRef(false);
 const continueToAdmin=React.useCallback(()=>setWelcome(false),[]);

 useEffect(()=>{
  let alive=true;
  if(!supabase){setChecked(true);return;}
  (async()=>{
   const {data}=await supabase.auth.getSession();
   let current=data?.session||null;
   if(current?.user?.email===ownerEmail&&current.user.app_metadata?.role!=='admin'){
    try{const result=await supabase.auth.refreshSession();current=result.data?.session||current}catch{}
   }
   if(alive){setSession(current);setChecked(true);}
  })();
  const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,current)=>{
   if(!signingIn.current)setSession(current);
   if(!current)setWelcome(false);
  });
  return()=>{alive=false;subscription.unsubscribe()};
 },[]);

 const signIn=async credentials=>{
  signingIn.current=true;
  try{
   const result=await supabase.auth.signInWithPassword(credentials);
   if(!result.error){
    setWelcome(isAdminSession(result.data?.session));
    setSession(result.data?.session||null);
   }
   return result;
  }finally{signingIn.current=false;}
 };
 if(recovery==='ready')return <RecoveryPasswordForm auth={supabase.auth} enabled recoveryState={recovery} onDone={finishRecovery} onRestart={finishRecovery}/>;
 if(recovery==='pending')return <Splash/>;
 if(recovery==='failed'||recovery==='invalid')return <main className="login"><p role="alert">{uiText("تعذّر التحقق من رابط الاسترداد.")}</p><button onClick={finishRecovery}>{uiText("العودة إلى الدخول")}</button></main>;
 if(!checked||(opening&&isAdminSession(session)))return <AdminWelcome startup/>;
 if(isAdminSession(session)){
  if(welcome)return <AdminWelcome owner={session.user.email===ownerEmail} onContinue={continueToAdmin}/>;
  return <Admin onLogout={()=>supabase.auth.signOut()}/>;
 }
 return <CustomerOrLogin onSignIn={signIn}/>;
}
function CustomerOrLogin({onSignIn}){
 const [login,setLogin]=useState(()=>location.hash==='#admin');
 useEffect(()=>{
  const sync=()=>{setLogin(location.hash==='#admin');if(location.hash==='#admin'||location.hash==='#home')window.scrollTo(0,0)};
  window.addEventListener('hashchange',sync);
  return()=>window.removeEventListener('hashchange',sync);
 },[]);
 return login?<Login onSignIn={onSignIn}/>:<Customer/>;
}
createRoot(document.getElementById('root')).render(<><AppErrorBoundary>{workspace==='staff'?<Staff Shell={Admin}/>:['recover','mail'].includes(workspace)?<Recovery/>:<Root/>}</AppErrorBoundary><SmartToastHost/></>);


:uiText("ل.س")}{Number(x.line_discount_percent)>0&&<small className="muted">{`حسم ${money(x.line_discount_percent)}٪ — الصافي ${money(Number(x.purchase_price)*(1-Number(x.line_discount_percent)/100))}`}</small>}</td><td>{money(x.sale_price)} {x.sale_currency==='USD'?'$':uiText("ل.س")}</td><td><div className="purchaseDetailCurrencyEdit"><select aria-label={`عملة بيع ${x.product_name}`} disabled={detailCurrencySaving!==null} value={detailCurrencyDrafts[x.id]||x.sale_currency||'SYP'} onChange={e=>setDetailCurrencyDrafts(v=>({...v,[x.id]:e.target.value}))}><option value="SYP">{uiText("ليرة سورية")}</option><option value="USD">{uiText("دولار USD")}</option></select><button type="button" className="secondaryAction" disabled={detailCurrencySaving!==null||(detailCurrencyDrafts[x.id]||x.sale_currency||'SYP')===(x.sale_currency||'SYP')} onClick={()=>saveDetailSaleCurrency(x)}>{detailCurrencySaving===x.id?uiText("جارٍ الحفظ…"):uiText("حفظ العملة")}</button></div></td><td>{x.expiry_date||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("وصول استلام الدفعات")}</h3><div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ")}</th><th>{uiText("رقم وصل الاستلام")}</th></tr></thead><tbody>{(detail.payments||[]).map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{getReceipt(p.notes)||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("دفعات الفاتورة")}</h3>{(detail.payments||[]).length?<div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ والساعة")}</th><th>{uiText("المحسوم من الفاتورة")}</th><th>{uiText("إجمالي الدفعة الأصلية")}</th><th>{uiText("سعر الصرف")}</th><th>{uiText("طريقة الدفع")}</th><th>{uiText("ملاحظات")}</th></tr></thead><tbody>{detail.payments.map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{p.from_advance&&<small className="supplierCreditBadge">{uiText("مستخدم من دفعة مقدمة")}</small>}{Number(p.advance_created)>0&&<small className="supplierCreditBadge">{uiText("رصيد زائد ")}{supplierMoney(p.advance_created)}</small>}{supplierMoney(p.amount)} {detail.currency==='USD'?'$':uiText("ل.س")}</td><td>{supplierMoney(p.tender_amount??p.amount)} {(p.tender_currency||p.currency||detail.currency)==='USD'?'$':uiText("ل.س")}<small>{uiText("قد تكون موزعة على عدة فواتير")}</small></td><td>{supplierMoney(p.tender_fx_rate??p.fx_rate)}</td><td>{p.payment_method==='cash'?uiText("نقداً — خرج من الصندوق"):uiText("طريقة أخرى")}</td><td>{p.notes||'—'}</td></tr>)}</tbody></table></div>:<div className="emptyCart">{uiText("لم تسجل دفعة لهذه الفاتورة.")}</div>}<div className="purchaseAuditNote">{uiText("الدفع النقدي المسجل هنا مرتبط بحركة خروج من الصندوق وسجل التدقيق عبر نظام المحاسبة.")}</div></Modal>}
 </>}

function Customers(){
 const [rows,setRows]=useState([]),[selected,setSelected]=useState(null),[busy,setBusy]=useState(false),[q,setQ]=useState('');
 const load=async()=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_customer_profiles');if(error)throw error;setRows(data||[])}catch(e){notify(e.message||'تعذر تحميل العملاء')}finally{setBusy(false)}};
 useEffect(()=>{load()},[]);
 const open=async r=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_customer_history',{p_customer_id:r.id});if(error)throw error;setSelected(data)}catch(e){notify(e.message||'تعذر تحميل سجل العميل')}finally{setBusy(false)}};
 const filtered=rows.filter(r=>(`${r.name||''} ${r.phone||''} ${r.address||''}`).toLowerCase().includes(q.toLowerCase()));
 return <><PageHead title={uiText("العملاء")} sub={uiText("ملفات العملاء، الطلبات السابقة وإجمالي الإنفاق")} refresh={load}/><div className="toolbar"><div className="search"><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder={uiText("ابحث بالاسم أو الهاتف…")}/></div></div><div className="tableWrap"><table><thead><tr><th>{uiText("الاسم")}</th><th>{uiText("الهاتف")}</th><th>{uiText("الطلبات")}</th><th>{uiText("إجمالي المشتريات")}</th><th>{uiText("آخر طلب")}</th><th>{uiText("الملف")}</th></tr></thead><tbody>{filtered.map(r=><tr key={r.id}><td><b>{r.name||'—'}</b><small>{r.address||''}</small></td><td>{r.phone||'—'}</td><td>{r.orders_count||0}</td><td>{money(r.total_spent)}{uiText(" ل.س")}</td><td>{r.last_order_at?localDateTime(r.last_order_at):'—'}</td><td><button className="iconBtn" onClick={()=>open(r)}><FileText/></button></td></tr>)}</tbody></table>{!filtered.length&&<div className="emptyCart">{uiText("لا يوجد عملاء مطابقون.")}</div>}</div>{selected&&<Modal onClose={()=>setSelected(null)} title={`ملف العميل: ${selected.customer?.name||'—'}`}><div className="detailGrid"><div><b>{uiText("الهاتف")}</b><span>{selected.customer?.phone||'—'}</span></div><div><b>{uiText("العنوان")}</b><span>{selected.customer?.address||'—'}</span></div></div><h3>{uiText("الطلبات السابقة")}</h3>{(selected.orders||[]).length?<div className="tableWrap"><table><thead><tr><th>{uiText("الطلب")}</th><th>{uiText("التاريخ")}</th><th>{uiText("الحالة")}</th><th>{uiText("الإجمالي")}</th></tr></thead><tbody>{selected.orders.map(o=><tr key={o.id}><td>{o.public_code||String(o.id).slice(0,8)}</td><td>{localDateTime(o.created_at)}</td><td>{o.status}</td><td>{money(o.total)}{uiText(" ل.س")}</td></tr>)}</tbody></table></div>:<div className="emptyCart">{uiText("لا توجد طلبات سابقة.")}</div>}</Modal>}</>}

async function readPages(query){
 const pageSize=500;
 const rows=[];
 for(let offset=0;;offset+=pageSize){
  const {data,error}=await query(offset,offset+pageSize-1);
  if(error)throw error;
  const page=Array.isArray(data)?data:[];
  rows.push(...page);
  if(page.length<pageSize)return rows;
 }
}

function SmartInventory(){
 const [reorder,setReorder]=useState([]),[batches,setBatches]=useState([]),[loading,setLoading]=useState(false),[disposal,setDisposal]=useState(null),[countOpen,setCountOpen]=useState(false),[countId,setCountId]=useState(null),[items,setItems]=useState([]),[qtyDrafts,setQtyDrafts]=useState({}),[productQ,setProductQ]=useState(''),[productResults,setProductResults]=useState([]),[scanOpen,setScanOpen]=useState(false),[selectedProduct,setSelectedProduct]=useState(null),[lastCountResult,setLastCountResult]=useState(null);
 const [loadErrors,setLoadErrors]=useState([]),[searchState,setSearchState]=useState('idle');
 const searchInput=useRef(null);
 const [countProduct,setCountProduct]=useState(null);
 const countSession=useRef(null);
 const load=async()=>{
  setLoading(true);
  setLoadErrors([]);
  const today=new Date();
  const expiryLimit=new Date(today);
  expiryLimit.setDate(today.getDate()+30);
  const sections=[
   ['اقتراحات إعادة الطلب',()=>readPages((from,to)=>supabase.rpc('admin_reorder_recommendations')
    .gt('reorder_level',0).order('current_stock').order('product_name').order('product_id').range(from,to)),setReorder],
   ['الدفعات المنتهية والقريبة من الانتهاء',()=>readPages((from,to)=>supabase.rpc('admin_get_inventory')
    .gt('quantity',0).lte('expiry_date',localDateKey(expiryLimit)).order('expiry_date').order('batch_id').range(from,to)),setBatches],
   ['نتيجة آخر جرد',async()=>{
    const {data,error}=await supabase.rpc('admin_latest_inventory_count_result');
    if(error)throw error;
    return data;
   },setLastCountResult]
  ];
  const results=await Promise.allSettled(sections.map(async([,fetchSection,update])=>update(await fetchSection())));
  setLoadErrors(results.flatMap((result,i)=>result.status==='rejected'
   ? [sections[i][0]+' — '+(result.reason?.message||'تعذر التحميل')] : []));
  setLoading(false);
 };
 useEffect(()=>{load()},[]);

 const selectProduct=product=>{
  setSelectedProduct(product);
  setProductQ(product.barcode||product.name||'');
  setProductResults([]);
  setSearchState('idle');
 };
 const changeProductQuery=value=>{
  setSelectedProduct(null);
  setProductQ(value);
  setProductResults([]);
  setSearchState(value.trim()?'loading':'idle');
 };
 useEffect(()=>{
  const q=productQ.trim();
  if(!q||selectedProduct)return;
  let current=true;
  const timer=setTimeout(async()=>{
   try{
    const {data,error}=await supabase.rpc('admin_search_inventory_products',{p_query:q});
    if(error)throw error;
    if(!current)return;
    const rows=Array.isArray(data)?data:[];
    setProductResults(rows);
    setSearchState(rows.length?'ready':'empty');
    const barcodeCandidate=q.length>=4&&/^[0-9A-Za-z_-]+$/.test(q);
    if(barcodeCandidate&&rows.length){
     const exact=rows.find(row=>row.barcode===q);
     if(exact){selectProduct(exact);return;}
     const {data:id}=await supabase.rpc('admin_resolve_product_barcode',{p_barcode:q});
     if(current&&id){
      const match=rows.find(row=>row.id===id);
      if(match)selectProduct(match);
     }
    }
   }catch(error){
    if(current)setSearchState('error');
   }
  },150);
  return()=>{current=false;clearTimeout(timer)};
 },[productQ,selectedProduct]);
 const handleProductSearchKeyDown=e=>{
  if(e.key==='Enter'){
   e.preventDefault();
   if(productResults.length)selectProduct(productResults[0]);
  }
 };
 const startScan=async()=>{if(!('BarcodeDetector' in window))return notify('المتصفح لا يدعم تصوير الباركود. أدخل الباركود في البحث أو استخدم قارئ باركود USB.');setScanOpen(true);try{const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});const video=document.getElementById('smartBarcodeVideo');video.srcObject=stream;await video.play();const detector=new BarcodeDetector({formats:['ean_13','ean_8','code_128','upc_a','upc_e']});const id=setInterval(async()=>{if(!document.getElementById('smartBarcodeVideo')){stream.getTracks().forEach(t=>t.stop());clearInterval(id);return}try{const codes=await detector.detect(video);if(codes[0]?.rawValue){clearInterval(id);stream.getTracks().forEach(t=>t.stop());setScanOpen(false);changeProductQuery(codes[0].rawValue)}}catch{}},450)}catch{setScanOpen(false);notify('تعذر تشغيل الكاميرا. تحقق من صلاحيتها.')}};
 const startingCountLock=useRef(false);
 const startCount=async product=>{
  if(startingCountLock.current)return;
  startingCountLock.current=true;
  try{
   await openCount(product);
  }finally{
   startingCountLock.current=false;
  }
 };
 const openCount=async product=>{
  const productId=product?.id??null;
  if(!countSession.current||countSession.current.productId!==productId){
   const rpc=product?'admin_start_product_inventory_count':'admin_start_inventory_count';
   const args=product
    ? {p_product_id:product.id,p_notes:`جرد منفرد: ${product.name}`}
    : {p_notes:'جرد شامل'};
   const {data,error}=await supabase.rpc(rpc,args);
   if(error)throw error;
   if(!data)throw new Error('تعذر إنشاء جلسة الجرد');
   countSession.current={id:data,productId};
  }
  const id=countSession.current.id;
  const rows=await readPages((from,to)=>supabase.rpc('admin_inventory_count_items',{p_count_id:id})
   .order('product_name').order('id').range(from,to));
  if(!rows.length)throw new Error('لا توجد مواد ضمن جلسة الجرد');
  setCountId(id);
  setCountProduct(product);
  setItems(rows);
  setQtyDrafts(Object.fromEntries(rows.map(row=>[row.id,row.actual_quantity==null?'':String(row.actual_quantity)])));
  setCountOpen(true);
 };
 const [startProductCount,startingProductCount]=useSingleSubmission(async()=>{
  if(selectedProduct)await startCount(selectedProduct);
 });
 const [startFullCount,startingFullCount]=useSingleSubmission(async()=>{
  await startCount(null);
 });
 const startingCount=startingProductCount||startingFullCount;
 const setActualDraft=(it,v)=>{if(!/^\d*(?:\.\d*)?$/.test(v))return;setQtyDrafts(d=>({...d,[it.id]:v}));setItems(x=>x.map(i=>i.id===it.id?{...i,actual_quantity:v===''?null:Number(v),difference:v===''?null:Number(v)-Number(i.expected_quantity||0)}:i))};
 const saveActual=async(it)=>{const raw=qtyDrafts[it.id]??'';if(raw==='')return false;const n=Number(raw);if(!Number.isFinite(n)||n<0)return false;const {error}=await supabase.rpc('admin_set_inventory_count_actual',{p_item_id:it.id,p_actual:n});if(error){notify(error.message);return false}return true};
 const [complete,completingCount]=useSingleSubmission(async()=>{if(items.some(x=>{const value=qtyDrafts[x.id]??'';return value===''||!Number.isFinite(Number(value))||Number(value)<0}))return notify('أدخل الكمية الفعلية لكل منتج. الصفر مسموح.');try{for(let i=0;i<items.length;i+=8){const saved=await Promise.all(items.slice(i,i+8).map(saveActual));if(saved.includes(false))throw new Error('تعذر حفظ إحدى كميات الجرد');}const {data,error}=await supabase.rpc('admin_complete_inventory_count',{p_count_id:countId});if(error)throw error;countSession.current=null;setCountOpen(false);const readResult=async(name)=>{try{return await supabase.rpc(name,{p_count_id:countId})}catch(error){return {error}}};const [result,salesSnap]=await Promise.all([readResult('admin_inventory_count_result'),readResult('admin_inventory_count_sales_summary')]);const salesRows=Array.isArray(salesSnap.data)?salesSnap.data:[];const salesMap=new Map(salesRows.map(x=>[x.product_id,x]));if(result.error){console.warn('تعذر جلب نتيجة الجرد المحفوظة:',result.error.message);const fallbackRows=items.reduce((acc,it)=>{const key=it.product_id||it.batch_id||it.id;const before=Number(it.expected_quantity||0);const after=Number(it.actual_quantity||0);const existing=acc.find(x=>x.product_id===key);if(existing){existing.before_quantity+=before;existing.after_quantity+=after;existing.expected_after_sales=Math.max(0,existing.before_quantity-Number(existing.sold_quantity||0));existing.difference=existing.after_quantity-existing.expected_after_sales;existing.result=existing.difference===0?'matched':existing.difference<0?'shortage':'surplus';existing.batch_count+=1}else{const snap=salesMap.get(key)||{};const sold=Number(snap.sold_quantity||0);const expected=Math.max(0,before-sold);const difference=after-expected;acc.push({product_id:key,product_name:it.product_name,barcode:it.barcode||'',before_quantity:before,sold_quantity:sold,sales_value:Number(snap.sales_value||0),invoice_count:Number(snap.invoice_count||0),expected_after_sales:expected,after_quantity:after,difference,result:difference===0?'matched':difference<0?'shortage':'surplus',batch_count:1})}return acc},[]);setLastCountResult({count_id:countId,mode:countProduct?'single_product':'full',completed_at:new Date().toISOString(),summary:{total:fallbackRows.length,matched:fallbackRows.filter(x=>x.result==='matched').length,shortage:fallbackRows.filter(x=>x.result==='shortage').length,surplus:fallbackRows.filter(x=>x.result==='surplus').length,net_difference:fallbackRows.reduce((a,x)=>a+x.difference,0),sales_value:fallbackRows.reduce((a,x)=>a+Number(x.sales_value||0),0)},rows:fallbackRows})}else{const payload=result.data||null;if(payload?.rows){payload.rows=payload.rows.map(x=>({...x,sales_value:Number(salesMap.get(x.product_id)?.sales_value||0),invoice_count:Number(salesMap.get(x.product_id)?.invoice_count||0)}));payload.summary={...(payload.summary||{}),sales_value:payload.rows.reduce((a,x)=>a+Number(x.sales_value||0),0)}}setLastCountResult(payload)}setCountOpen(false);setSelectedProduct(null);setProductQ('');setItems([]);setQtyDrafts({});await load();notify('تم اعتماد الجرد');window.scrollTo({top:0,behavior:'smooth'});}catch(e){notify(e.message||'تعذر اعتماد الجرد')}});
 const [disposeStock,disposingStock]=useSingleSubmission(async()=>{if(!disposal)return;const {error}=await supabase.rpc('admin_dispose_stock',{p_batch_id:disposal.id,p_quantity:Number(disposal.quantity),p_reason:disposal.reason||'تالف/منتهي الصلاحية'});if(error)return notify(error.message);setDisposal(null);await load()});
 const today=localDateKey(new Date());
 const exp=batches.filter(x=>x.expiry_date>=today);
 const expired=batches.filter(x=>x.expiry_date<today);
 const resultRows=lastCountResult?.rows||[], resultSummary=lastCountResult?.summary||{};
 const resultLabel=(r)=>r==='matched'?'مطابق':r==='shortage'?'نقص':'زيادة';
 const resultClass=(r)=>r==='matched'?'good':r==='shortage'?'bad':'warn';
 return <><PageHead title={uiText("المخزون الذكي")} sub={uiText("إعادة الطلب + جرد كامل أو جرد منتج واحد بالاسم أو الباركود")} refresh={load} actions={<><button className="secondaryAction" onClick={()=>searchInput.current?.focus()}>{uiText("جرد منتج محدد")}</button><button className="primary" onClick={startFullCount} disabled={startingCount||completingCount}><Sparkles/> {startingFullCount?uiText("جارٍ بدء الجرد…"):uiText("جرد شامل")}</button></>}/><div className="card singleCountBox"><div className="cardHead"><div><h2>{uiText("🔎 جرد منتج محدد")}</h2><p>{uiText("ابحث باسم الدواء أو المادة الفعالة أو امسح الباركود ثم اعمل جرد لهذا المنتج فقط.")}</p></div><ScanLine/></div><div className="search"><Search/><input ref={searchInput} value={productQ} onChange={e=>changeProductQuery(e.target.value)} disabled={startingCount||completingCount} onKeyDown={handleProductSearchKeyDown} placeholder={uiText("اسم الدواء أو المادة الفعالة أو الباركود…")} autoComplete="off"/><button className="scanBtn" onClick={startScan}><ScanLine/>{uiText(" باركود")}</button></div>{searchState==='loading'&&<p role="status">{uiText("جارٍ البحث…")}</p>}{searchState==='empty'&&<p>{uiText("ما في منتج مطابق للبحث.")}</p>}{searchState==='error'&&<p role="alert">{uiText("تعذر البحث. أعد إدخال الاسم أو الباركود.")}</p>}{productResults.length&&!selectedProduct?<div className="smartSearchResults">{productResults.map(p=><button key={p.id} disabled={startingCount||completingCount} onClick={()=>selectProduct(p)}><b>{p.name}</b><span>{p.active_ingredient||'—'} • {p.barcode||'بدون باركود'}{uiText(" • الرصيد ")}{money(p.stock)}</span></button>)}</div>:null}{selectedProduct&&<div className="selectedProduct"><div><b>{selectedProduct.name}</b><span>{selectedProduct.barcode||'—'}{uiText(" • الرصيد الحالي ")}{money(selectedProduct.stock)}{uiText(" • إجمالي الداخل ")}{money(selectedProduct.total_received||0)}{uiText(" • إجمالي المبيع ")}{money(selectedProduct.total_sold||0)}</span></div><button className="primary" onClick={startProductCount} disabled={startingCount||completingCount}>{startingProductCount?uiText("جارٍ بدء الجرد…"):uiText("بدء جرد هذا المنتج")}</button><button className="secondaryAction" disabled={startingCount||completingCount} onClick={()=>changeProductQuery('')}>{uiText("إلغاء")}</button></div>}</div>{loadErrors.length>0&&<div className="error" role="alert">{loadErrors.join(" | ")}</div>}{lastCountResult&&<div className="card smartCountResultCard"><div className="cardHead"><div><h2>{uiText("📋 نتيجة آخر جرد")}</h2><p>{lastCountResult.mode==='single_product'?uiText("جرد منتج محدد"):uiText("جرد شامل")}{uiText(" • المباع = إجمالي ما بيع من جميع دفعات المنتج خلال فترة الجرد • بدأ ")}{localDateTime(lastCountResult.started_at)}{uiText(" • اعتمد ")}{localDateTime(lastCountResult.completed_at)}</p></div><span className="activePill">{uiText("تم الاعتماد")}</span></div><div className="smartCountSummary"><div><span>{uiText("المواد المجردة")}</span><b>{resultSummary.total||0}</b></div><div><span>{uiText("مطابق")}</span><b className="good">{resultSummary.matched||0}</b></div><div><span>{uiText("نقص")}</span><b className="bad">{resultSummary.shortage||0}</b></div><div><span>{uiText("زيادة")}</span><b className="warn">{resultSummary.surplus||0}</b></div><div><span>{uiText("صافي الفرق")}</span><b className={Number(resultSummary.net_difference||0)===0?'good':Number(resultSummary.net_difference||0)<0?'bad':'warn'}>{money(resultSummary.net_difference||0)}</b></div><div><span>{uiText("إجمالي قيمة المبيعات")}</span><b>{money(resultSummary.sales_value||0)}{uiText(" ل.س")}</b></div></div><div className="tableWrap smartCountResultTable"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("قبل الجرد")}</th><th>{uiText("إجمالي المباع أثناء الجرد")}</th><th>{uiText("قيمة المبيعات")}</th><th>{uiText("المتوقع بعد البيع")}</th><th>{uiText("الفعلي بعد الجرد")}</th><th>{uiText("الفرق")}</th><th>{uiText("النتيجة")}</th></tr></thead><tbody>{resultRows.map(r=><tr key={r.product_id}><td><b>{r.product_name}</b><small>{r.barcode||'بدون باركود'}{Number(r.batch_count)>1?` • ${r.batch_count} دفعات`:''}</small></td><td>{money(r.before_quantity)}</td><td><b className="soldCount">{money(r.sold_quantity||0)}</b></td><td><b>{money(r.sales_value||0)}{uiText(" ل.س")}</b><small>{Number(r.invoice_count||0)}{uiText(" فاتورة")}</small></td><td>{money(r.expected_after_sales||0)}</td><td>{money(r.after_quantity)}</td><td className={Number(r.difference)===0?'':Number(r.difference)<0?'bad':'warn'}>{Number(r.difference)>0?'+':''}{money(r.difference)}</td><td><span className={`resultPill ${resultClass(r.result)}`}>{resultLabel(r.result)}</span></td></tr>)}</tbody></table>{!resultRows.length&&<div className="emptyCart">{uiText("لا توجد مواد ضمن نتيجة هذا الجرد.")}</div>}</div></div>}<div className="kpis"><Card title={uiText("بحاجة لإعادة طلب")} value={reorder.length} icon={AlertTriangle} alert/><Card title={uiText("تنتهي خلال 30 يوم")} value={exp.length} icon={CalendarClock} alert/><Card title={uiText("دفعات منتهية")} value={expired.length} icon={AlertCircle} alert/><Card title={uiText("اقتراحات شراء")} value={`${money(reorder.reduce((a,x)=>a+Number(x.estimated_cost||0),0))} ل.س`} icon={Truck}/></div><div className="dashboardGrid"><div className="card"><div className="cardHead"><h2>{uiText("🛒 اقتراحات إعادة الطلب")}</h2></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("المتوفر")}</th><th>{uiText("الحد")}</th><th>{uiText("اقترح")}</th><th>{uiText("التكلفة")}</th><th>{uiText("المورد")}</th></tr></thead><tbody>{reorder.map(x=><tr key={x.product_id}><td><b>{x.product_name}</b><small>{x.barcode||''}</small></td><td>{money(x.current_stock)}</td><td>{money(x.reorder_level)}</td><td>{money(x.suggested_quantity)}</td><td>{money(x.estimated_cost)}{uiText(" ل.س")}</td><td>{x.suggested_supplier||'—'}</td></tr>)}</tbody></table></div></div><div className="card"><div className="cardHead"><h2>{uiText("♻️ منتهٍ / تالف")}</h2></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الصلاحية")}</th><th>{uiText("الكمية")}</th><th></th></tr></thead><tbody>{expired.slice(0,30).map(x=><tr key={x.batch_id}><td>{x.name||'—'}</td><td>{x.expiry_date}</td><td>{money(x.quantity)}</td><td><button className="dangerBtn" onClick={()=>setDisposal({id:x.batch_id,quantity:1,reason:'منتهي الصلاحية'})}>{uiText("إتلاف")}</button></td></tr>)}</tbody></table></div></div></div>{scanOpen&&<div className="modal"><div className="modalBox"><button className="x" onClick={()=>setScanOpen(false)}>×</button><h2>{uiText("تصوير باركود الجرد")}</h2><video id="smartBarcodeVideo" className="barcodeVideo" playsInline/><p className="muted">{uiText("وجّه الكاميرا نحو باركود المنتج.")}</p></div></div>}{countOpen&&<Modal onClose={()=>{if(!completingCount)setCountOpen(false)}} title={countProduct?`جرد: ${countProduct.name}`:uiText("جرد المخزون")}><p className="muted">{uiText("أدخل الكمية الفعلية لكل منتج. النظام يجمع رصيد دفعات المنتج تلقائياً.")}</p><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الرصيد بالنظام")}</th><th>{uiText("الموجود الفعلي على الرف")}</th><th>{uiText("الفرق")}</th><th>{uiText("إجمالي المبيع")}</th><th>{uiText("قيمة المبيعات")}</th></tr></thead><tbody>{items.map(it=><tr key={it.id}><td><b>{it.product_name}</b><small>{it.barcode||''}</small></td><td>{money(it.expected_quantity)}</td><td><input className="qtyInput smartCountQty" inputMode="decimal" type="text" min="0" value={qtyDrafts[it.id]??''} onChange={e=>setActualDraft(it,e.target.value)} disabled={completingCount} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();e.currentTarget.blur()}}} placeholder="0" aria-label={`الكمية الفعلية لـ ${it.product_name}`}/></td><td>{it.actual_quantity==null?'—':money(it.difference)}</td><td>{countProduct?money(countProduct.total_sold||0):'—'}</td><td>{countProduct?money(countProduct.total_sold_value||0)+' ل.س':'—'}</td></tr>)}</tbody></table></div><button className="primary full" onClick={complete} disabled={completingCount}>{completingCount?uiText("جارٍ اعتماد الجرد…"):uiText("اعتماد الجرد")}</button></Modal>}{disposal&&<Modal onClose={()=>setDisposal(null)} title={uiText("تسجيل إتلاف")}><label>{uiText("الكمية")}<input type="number" min="0.01" value={disposal.quantity} onChange={e=>setDisposal({...disposal,quantity:e.target.value})}/></label><label>{uiText("السبب")}<textarea value={disposal.reason} onChange={e=>setDisposal({...disposal,reason:e.target.value})}/></label><button className="primary full" onClick={disposeStock} disabled={disposingStock||loading}>{uiText("حفظ الإتلاف")}</button></Modal>}</>}

function Returns(){
 const [rows,setRows]=useState([]),[saleItemId,setSaleItemId]=useState(''),[qty,setQty]=useState(1),[reason,setReason]=useState('مرتجع من الزبون'),[showCustomer,setShowCustomer]=useState(false),[showSupplier,setShowSupplier]=useState(false),[saleItems,setSaleItems]=useState([]),[returnOptions,setReturnOptions]=useState([]),[supplierPurchase,setSupplierPurchase]=useState(''),[supplierMode,setSupplierMode]=useState('count_1'),[supplierSelected,setSupplierSelected]=useState([]),[supplierReason,setSupplierReason]=useState('مرتجع إلى المورد');
 const load=async()=>{const [r,s,o]=await Promise.all([supabase.rpc('admin_return_list'),supabase.rpc('admin_list_sale_items'),supabase.rpc('admin_supplier_return_options')]);if(r.error)throw r.error;if(s.error)throw s.error;if(o.error)throw o.error;setRows(r.data||[]);setSaleItems(s.data||[]);setReturnOptions(o.data||[])};useEffect(()=>{load().catch(e=>notify(e.message))},[]);
 const [customerReturn,savingCustomerReturn]=useSingleSubmission(async()=>{const n=Number(qty);if(!saleItemId)return notify('اختر صنف البيع');if(!Number.isFinite(n)||n<=0)return notify('أدخل كمية موجبة');try{const {error}=await supabase.rpc('admin_customer_return',{p_sale_item_id:saleItemId,p_quantity:n,p_reason:reason});if(error)throw error;setShowCustomer(false);setSaleItemId('');setQty(1);await load();notify('تم تسجيل مرتجع الزبون وإعادة الكمية للدفعة')}catch(e){notify(e.message||'تعذر تسجيل المرتجع')}});
 const purchases=[...new Map(returnOptions.map(x=>[x.purchase_id,x])).values()];
 const purchaseItems=returnOptions.filter(x=>x.purchase_id===supplierPurchase);
 const toggleItem=(item)=>{setSupplierSelected(cur=>{const exists=cur.find(x=>x.batch_id===item.batch_id);if(exists)return cur.filter(x=>x.batch_id!==item.batch_id);return [...cur,{batch_id:item.batch_id,quantity:1}]})};
 const selectedCount=supplierSelected.length;
 const [supplierReturn,savingSupplierReturn]=useSingleSubmission(async()=>{if(!supplierPurchase)return notify('اختر فاتورة الشراء');if(supplierMode!=='full'&&selectedCount===0)return notify('حدد منتجاً واحداً على الأقل');if(['count_1','count_2','count_3'].includes(supplierMode)&&selectedCount!==Number(supplierMode.split('_')[1]))return notify(`يجب تحديد ${Number(supplierMode.split('_')[1])} منتج`);const items=supplierSelected.map(x=>({...x,quantity:Number(x.quantity)}));if(items.some(x=>!Number.isFinite(x.quantity)||x.quantity<=0))return notify('كل كمية مرتجع يجب أن تكون موجبة');try{const {error}=await supabase.rpc('admin_supplier_return_bundle',{p_purchase_id:supplierPurchase,p_mode:supplierMode,p_items:items,p_reason:supplierReason});if(error)throw error;setShowSupplier(false);setSupplierPurchase('');setSupplierSelected([]);setSupplierMode('count_1');await load();notify('تم تسجيل مرتجع المورد وتحديث المخزون')}catch(e){notify(e.message||'تعذر تسجيل مرتجع المورد')}});
 return <><PageHead title={uiText("المرتجعات")} sub={uiText("مرتجع من الزبون أو مرتجع إلى المورد مع تحديث المخزون والتدقيق")} refresh={load} actions={<><button className="primary" onClick={()=>setShowCustomer(true)}>{uiText("مرتجع زبون")}</button><button className="secondaryAction" onClick={()=>setShowSupplier(true)}>{uiText("مرتجع للمورد")}</button></>}/><div className="tableWrap"><table><thead><tr><th>{uiText("النوع")}</th><th>{uiText("الدواء")}</th><th>{uiText("الكمية")}</th><th>{uiText("القيمة")}</th><th>{uiText("السبب")}</th><th>{uiText("التاريخ")}</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td>{r.return_type==='customer'?uiText("من الزبون"):uiText("إلى المورد")}</td><td>{r.product_name}</td><td>{money(r.quantity)}</td><td>{money(r.amount)}{uiText(" ل.س")}</td><td>{r.reason||'—'}</td><td>{localDateTime(r.created_at)}</td></tr>)}</tbody></table>{!rows.length&&<div className="emptyCart">{uiText("لا توجد مرتجعات.")}</div>}</div>{showCustomer&&<Modal onClose={()=>setShowCustomer(false)} title={uiText("مرتجع من الزبون")}><label>{uiText("صنف البيع")}<select value={saleItemId} onChange={e=>setSaleItemId(e.target.value)}><option value="">{uiText("اختر صنف البيع")}</option>{saleItems.map(x=><option key={x.id} value={x.id}>{x.product_name}{uiText(" — كمية ")}{x.quantity} — {localDateTime(x.created_at)}</option>)}</select></label><label>{uiText("الكمية")}<input type="number" min="0.01" value={qty} onChange={e=>setQty(e.target.value)}/></label><label>{uiText("السبب")}<textarea value={reason} onChange={e=>setReason(e.target.value)}/></label><button className="primary full" onClick={customerReturn} disabled={savingCustomerReturn||savingSupplierReturn}>{uiText("تسجيل المرتجع")}</button></Modal>}{showSupplier&&<Modal onClose={()=>setShowSupplier(false)} title={uiText("مرتجع إلى المورد")}><label>{uiText("فاتورة الشراء")}<select value={supplierPurchase} onChange={e=>{setSupplierPurchase(e.target.value);setSupplierSelected([])}}><option value="">{uiText("اختر فاتورة الشراء")}</option>{purchases.map(p=><option key={p.purchase_id} value={p.purchase_id}>{p.invoice_number||'بدون رقم'} — {p.supplier_name||'بدون مورد'} — {p.purchase_date||'—'}</option>)}</select></label>{supplierPurchase&&<><label>{uiText("نوع المرتجع")}<select value={supplierMode} onChange={e=>{setSupplierMode(e.target.value);setSupplierSelected([])}}><option value="full">{uiText("الدفعة/الفاتورة كاملة (المتوفر القابل للإرجاع)")}</option><option value="count_1">{uiText("منتج واحد")}</option><option value="count_2">{uiText("منتجان")}</option><option value="count_3">{uiText("ثلاثة منتجات")}</option><option value="selected">{uiText("منتجات محددة")}</option></select></label>{supplierMode!=='full'&&<div className="returnProductPicker">{purchaseItems.map(item=>{const chosen=supplierSelected.find(x=>x.batch_id===item.batch_id);return <div className={`returnProductOption ${chosen?'selected':''}`} key={item.batch_id}><button type="button" onClick={()=>toggleItem(item)}><b>{item.product_name}</b><small>{uiText("المتوفر: ")}{money(item.available_quantity)}{uiText(" • سعر النت: ")}{money(item.purchase_price)}{uiText(" ل.س • الصلاحية: ")}{item.expiry_date||'—'}</small></button>{chosen&&<input type="number" min="0.01" max={item.available_quantity} value={chosen.quantity} onChange={e=>setSupplierSelected(cur=>cur.map(x=>x.batch_id===item.batch_id?{...x,quantity:e.target.value}:x))}/>}</div>})}</div>}<label>{uiText("السبب")}<textarea value={supplierReason} onChange={e=>setSupplierReason(e.target.value)}/></label><button className="primary full" onClick={supplierReturn} disabled={savingCustomerReturn||savingSupplierReturn}>{uiText("تسجيل المرتجع")}</button></>}</Modal>}</>}
function AuditDetailsModal({log,close,actionLabel}){
 if(!log)return null;
 const [tab,setTab]=useState('summary');
 const d=log.details&&typeof log.details==='object'?log.details:{};
 const items=Array.isArray(d.items)?d.items:[];
 const labels={
  supplier_name:'اسم المورد',supplier_id:'معرّف المورد',invoice_number:'رقم الفاتورة',invoice_date:'تاريخ الفاتورة',total:'الإجمالي',items_count:'عدد الأصناف',notes:'ملاحظات',reason:'السبب',quantity:'الكمية',purchase_price:'سعر الشراء',sale_price:'سعر البيع',old_quantity:'الكمية السابقة',new_quantity:'الكمية الجديدة',net_difference:'صافي الفرق',amount:'القيمة',product_name:'اسم الدواء',batch_number:'رقم الدفعة',type:'نوع الحركة',signed_amount:'المبلغ بعد الإشارة',payment_method:'طريقة الدفع',previous_balance:'الرصيد السابق',new_balance:'الرصيد الجديد',mode:'نوع العملية',count_id:'معرّف الجرد',purchase_id:'معرّف الشراء',sale_id:'معرّف البيع',sale_item_id:'معرّف صنف البيع',debtor_name:'اسم المتدين',customer_name:'اسم العميل',cashbox_entry_id:'معرّف حركة الصندوق',supplier_payment_id:'معرّف دفعة المورد'
 };
 const action=actionLabel[log.action]||log.action||'تفاصيل العملية';
 const format=(k,v)=>{
  if(v==null||v==='')return '—';
  if(typeof v==='boolean')return v?'نعم':'لا';
  if(typeof v==='object')return JSON.stringify(v,null,2);
  if(['amount','total','purchase_price','sale_price','old_quantity','new_quantity','net_difference','quantity','signed_amount','previous_balance','new_balance'].includes(k)&&Number.isFinite(Number(v)))return `${money(v)} ل.س`;
  return String(v);
 };
 return <div className="modal" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div className="modalBox auditModal auditDetailsModal" dir="rtl">
  <button className="x" onClick={close}>×</button>
  <div className="auditModalHead"><div><span className="auditEyebrow">{uiText("سجل الأمان والتدقيق")}</span><h2>{action}</h2><p>{localDateTime(log.created_at)} • {log.entity_type||'—'}</p></div><FileText/></div>
  <div className="auditTabs" role="tablist"><button className={tab==='summary'?'active':''} onClick={()=>setTab('summary')}>{uiText("ملخص العملية")}</button><button className={tab==='items'?'active':''} onClick={()=>setTab('items')}>{uiText("الأصناف والدفعات ")}<b>{items.length}</b></button><button className={tab==='data'?'active':''} onClick={()=>setTab('data')}>{uiText("البيانات والتدقيق")}</button></div>
  {tab==='summary'&&<div className="auditSummaryPanel"><div className="auditHeroStat"><span>{uiText("نوع العملية")}</span><strong>{action}</strong></div><div className="auditHeroStat"><span>{uiText("التاريخ والوقت")}</span><strong>{localDateTime(log.created_at)}</strong></div><div className="auditHeroStat"><span>{uiText("نوع السجل")}</span><strong>{log.entity_type||'—'}</strong></div><div className="auditHeroStat"><span>{uiText("عدد الأصناف")}</span><strong>{items.length}</strong></div><div className="auditFieldGrid">{Object.entries(d).filter(([k])=>k!=='items').slice(0,8).map(([k,v])=><div className="auditField" key={k}><b>{labels[k]||k}</b><span>{format(k,v)}</span></div>)}</div></div>}
  {tab==='items'&&<div className="auditItemsPanel">{items.length?<div className="auditDetailCards">{items.map((it,i)=><div className="auditItemCard" key={i}><div className="auditItemTitle"><b>{it.product_name||'منتج غير معروف'}</b><span>#{i+1}</span></div><div className="auditItemGrid"><span><b>{uiText("رقم الدفعة")}</b>{it.batch_number||'—'}</span><span><b>{uiText("الكمية")}</b>{it.quantity??'—'}</span><span><b>{uiText("سعر الشراء")}</b>{it.purchase_price!=null?money(it.purchase_price)+' ل.س':'—'}</span><span><b>{uiText("سعر المبيع")}</b>{it.sale_price!=null?money(it.sale_price)+' ل.س':'—'}</span><span><b>{uiText("الصلاحية")}</b>{it.expiry_date||'—'}</span><span><b>{uiText("الباركود")}</b>{it.barcode||'—'}</span></div></div>)}</div>:<div className="auditEmptyState">{uiText("لا توجد أصناف أو دفعات مرتبطة بهذه العملية.")}</div>}</div>}
  {tab==='data'&&<div className="auditDataPanel"><div className="auditSectionTitle"><b>{uiText("البيانات المسجلة")}</b><span>{uiText("كل القيم كما سُجلت في سجل التدقيق")}</span></div>{Object.entries(d).filter(([k])=>k!=='items').map(([k,v])=><div className="auditField auditFieldWide" key={k}><b>{labels[k]||k}</b><span>{format(k,v)}</span></div>)}{!Object.keys(d).length&&<div className="auditEmptyState">{uiText("لا توجد تفاصيل إضافية لهذه العملية.")}</div>}</div>}
 </div></div>
}
function Security(){const [logs,setLogs]=useState([]),[err,setErr]=useState(''),[selected,setSelected]=useState(null),[health,setHealth]=useState(null),[integrity,setIntegrity]=useState(null),[healthBusy,setHealthBusy]=useState(false);const load=async()=>{setErr('');const {data,error}=await supabase.from('audit_logs').select('*').order('created_at',{ascending:false}).limit(150);if(error){setErr(error.message);throw error}
 const base=data||[];
 const ids=[...new Set(base.filter(r=>r.entity_type==='sale'&&r.entity_id).map(r=>r.entity_id))];
 let numbers={};
 if(ids.length){const result=await supabase.rpc('admin_sale_invoice_numbers_v1',{p_sale_ids:ids});if(!result.error)numbers=result.data||{};}
 setLogs(base.map(r=>({...r,sale_invoice_number:r.entity_type==='sale'?numbers[r.entity_id]||null:null})))};const checkHealth=async()=>{setHealthBusy(true);try{const [h,i]=await Promise.all([supabase.rpc('admin_system_healthcheck'),supabase.rpc('admin_financial_integrity_check')]);if(h.error)throw h.error;if(i.error)throw i.error;setHealth(h.data);setIntegrity(i.data)}catch(e){notify(e?.message||'تعذر إتمام فحص ترابط النظام')}finally{setHealthBusy(false)}};useEffect(()=>{load().catch(console.warn)},[]);const actionLabel={complete_sale:'إتمام بيع',admin_create_batch:'إضافة دفعة',admin_create_purchase:'إضافة فاتورة شراء',admin_delete_purchase:'حذف فاتورة شراء',create_public_order:'إنشاء طلب',admin_update_order_status:'تغيير حالة طلب',admin_delete_order:'حذف طلب',admin_delete_batch:'حذف دفعة',adjust_stock:'تعديل مخزون',admin_create_supplier:'إضافة مورد',admin_update_supplier:'تعديل مورد',admin_delete_supplier:'حذف مورد',inventory_count_complete:'اعتماد جرد',admin_dispose_stock:'إتلاف مخزون',customer_return:'مرتجع من الزبون',supplier_return:'مرتجع إلى المورد',admin_update_product_price:'تعديل أسعار منتج',supplier_payment:'دفعة لمورد',supplier_payment_currency_v2:'دفعة مورد بعملة مختارة',supplier_payment_advance_v3:'دفعة مورد ورصيد مقدم',supplier_advance_applied:'استخدام رصيد مقدم',purchase_with_supplier_advance:'شراء مع رصيد المورد',debtor_payment:'تحصيل دين',cashbox_entry:'حركة صندوق',cashbox_count:'جرد درج الكاشير',admin_create_debtor:'إضافة متدين'};return <><PageHead title={uiText("الأمان والتدقيق")} sub={uiText("صلاحيات الإدارة وسجل العمليات وفحص ترابط الحسابات")} refresh={load} actions={<button className="secondaryAction" onClick={checkHealth} disabled={healthBusy}><Activity/> {healthBusy?uiText("جارٍ الفحص…"):uiText("فحص ترابط النظام")}</button>}/>{health&&<div className="card securityHealthCard"><div className="cardHead"><div><h2>{uiText("حالة النظام")}</h2><p>{health.admin?uiText("جلسة الإدارة والصلاحيات سليمة"):uiText("تحقق من صلاحية الإدارة")}</p></div><span className={health.admin?'activePill':'mutedPill'}>{health.admin?uiText("سليم"):uiText("يحتاج تحقق")}</span></div><div className="detailGrid"><div><b>{uiText("الجداول الأساسية")}</b><span>{Object.values(health.tables||{}).filter(Boolean).length} / {Object.keys(health.tables||{}).length}</span></div><div><b>{uiText("الأعمدة الأساسية")}</b><span>{Object.values(health.columns||{}).filter(Boolean).length} / {Object.keys(health.columns||{}).length}</span></div><div><b>{uiText("الدوال الأساسية")}</b><span>{Object.values(health.functions||{}).filter(Boolean).length} / {Object.keys(health.functions||{}).length}</span></div></div>{integrity&&<div className="integrityChecksGrid">{[['مبيعات نقدية مرتبطة بالصندوق','missing_cash_sales'],['تحصيل ديون نقدي مرتبط بالصندوق','missing_cash_debtor_payments'],['دفعات موردين نقدية مرتبطة بالصندوق','missing_cash_supplier_payments'],['مرتجعات زبائن نقدية مرتبطة بالاسترداد','missing_customer_refunds'],['فواتير بيع بدون أصناف','sales_without_items'],['فواتير شراء بدون أصناف','purchases_without_items'],['دفعات موردين بدون توزيع على فاتورة','supplier_payments_without_allocations'],['مرتجعات بدون حركة مخزون','returns_without_stock_movement'],['تعارض أرصدة فواتير الموردين','purchase_balance_mismatches'],['تطابق دفعات الموردين مع الصندوق','supplier_payment_cash_mismatches'],['توزيع دفعات الموردين بالكامل','supplier_payment_allocation_mismatches'],['سلامة الدفعات المقدمة واستخدامها','supplier_advance_invalid_balances']].map(([label,key])=><div key={key}><span>{label}</span><b className={Number(integrity[key]||0)===0?'good':'bad'}>{Number(integrity[key]||0)===0?uiText("سليم"):integrity[key]}</b></div>)}</div>}</div>}
 <div className="card securityIntro"><h2>{uiText("حماية النظام")}</h2><p>{uiText("الوصول الإداري يعتمد على Supabase Auth ودور الإدارة. كل عملية مالية مهمة يجب أن ترتبط بالمخزون أو الصندوق أو الذمم وسجل التدقيق حسب نوعها.")}</p></div>{err&&<div className="error" style={{marginTop:12}}>{err}</div>}<div className="tableWrap"><table><thead><tr><th>{uiText("العملية")}</th><th>{uiText("نوع السجل")}</th><th>{uiText("التاريخ والوقت")}</th><th>{uiText("التفاصيل")}</th></tr></thead><tbody>{logs.map(r=><tr key={r.id}><td>{actionLabel[r.action]||r.action||'—'}{r.sale_invoice_number&&<div style={{fontWeight:700}}>{uiText("فاتورة بيع رقم ")}{r.sale_invoice_number}</div>}</td><td>{r.entity_type||'—'}</td><td>{localDateTime(r.created_at)}</td><td className="auditDetails"><button type="button" className="auditDocBtn" title={uiText("فتح تفاصيل العملية")} aria-label={uiText("فتح تفاصيل العملية")} onClick={(e)=>{e.stopPropagation();setSelected({...r,details:{...(r.details||{}),...(r.sale_invoice_number?{invoice_number:r.sale_invoice_number}:{})}})}}><FileText size={18}/><span>{uiText("التفاصيل")}</span></button></td></tr>)}</tbody></table>{!logs.length&&!err&&<div className="emptyCart">{uiText("لا توجد عمليات مسجلة بعد.")}</div>}</div>{selected&&<AuditDetailsModal log={selected} close={()=>setSelected(null)} actionLabel={actionLabel}/>}</>}

function Login({onSignIn}){
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[err,setErr]=useState('');
 const [recoveryMessage,setRecoveryMessage]=useState('');
 const [requestRecovery,recoveryBusy]=useSingleSubmission(async()=>{
   setRecoveryMessage('');
   if(!email.trim()){setRecoveryMessage(uiText('أدخل بريد الحساب أولاً.'));return;}
   try{
     const {error}=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo:window.location.origin+'/'});
     setRecoveryMessage(uiText(error?'تعذّر إرسال طلب الاسترداد. حاول مجدداً.':'إذا كان البريد مرتبطاً بحساب فستصلك رسالة الاسترداد.'));
   }catch{setRecoveryMessage(uiText('تعذّر الاتصال بخدمة الاسترداد.'));}
 });
 const [passwordVisible,setPasswordVisible]=useState(false);
 const [animationRun,setAnimationRun]=useState(0);
 const [submitLogin,busy]=useSingleSubmission(async()=>{
  setErr('');
  const {error}=await onSignIn({email,password});
  if(error)setErr(error.message);
 });
 return <main className="publicLogin publicEmeraldLogin publicCapsuleGateway" dir={getSystemDirection()}>
  <a href="#home" className="publicBack">{uiText("العودة للموقع ")}<ChevronLeft size={17} aria-hidden="true"/></a>
  <div className="publicLoginStage">
   <div className="gatewayLayout">
    <div className="publicLoginIdentity">
     <img src="/logo.png" alt={CFG.name} width="80" height="80"/>
     <strong>{CFG.name}</strong>
    </div>
   <div className="gatewayFormStage">
   <div className="gatewayFrame" aria-hidden="true"/>
   <form className="publicLoginCard" onSubmit={e=>{e.preventDefault();submitLogin()}} aria-labelledby="admin-login-title">
    <div className="publicLoginFields">
     <h1 id="admin-login-title">{uiText("دخول الإدارة")}</h1>
     <label htmlFor="admin-login-email">{uiText("البريد الإلكتروني")}<span className="publicLoginField"><Mail size={18} aria-hidden="true"/><input id="admin-login-email" type="email" dir="ltr" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} required/></span></label>
     <label htmlFor="admin-login-password">{uiText("كلمة المرور")}<span className="publicLoginField"><ShieldCheck size={18} aria-hidden="true"/><input id="admin-login-password" type={passwordVisible?'text':'password'} dir="ltr" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required/><button type="button" className="gatewayPasswordToggle" aria-controls="admin-login-password" aria-pressed={passwordVisible} onClick={()=>setPasswordVisible(value=>!value)}>{passwordVisible?uiText("إخفاء"):uiText("إظهار")}</button></span></label>
     <button type="button" onClick={requestRecovery} disabled={busy||recoveryBusy}>{uiText("نسيت كلمة المرور")}</button><a href="/?workspace=recover">{uiText("استرداد بالبريد الاحتياطي")}</a><a href="/?workspace=staff">{uiText("دخول الموظفين والدعم")}</a>
     {recoveryMessage&&<p role="status">{recoveryMessage}</p>}
     {err&&<div className="error" role="alert">{err}</div>}
     <button className="publicPrimary" type="submit" disabled={busy}><span>{busy?uiText("جارٍ الدخول…"):uiText("الدخول إلى لوحة الإدارة")}</span><ChevronLeft size={18} aria-hidden="true"/></button>
    </div>
   </form>
   <div key={animationRun} className="gatewayAnimation" aria-hidden="true">
   <div className="publicLoginParticles">
    {Array.from({length:24},(_,i)=>{
     const side=Math.floor(i/6), step=(i%6)/5;
     const x=side===0?step*100:side===1?100:side===2?(1-step)*100:0;
     const y=side===0?0:side===1?step*100:side===2?100:(1-step)*100;
     return <i key={i} style={{'--particle-x':`${x}%`,'--particle-y':`${y}%`,'--particle-delay':`${550+(i%6)*48}ms`}}/>;
    })}
   </div>
   <div className="publicLoginCapsule" aria-hidden="true">
    <span className="publicCapsuleHalf publicCapsuleRight"><span>{CFG.name}</span></span>
    <span className="publicCapsuleHalf publicCapsuleLeft"><img src="/logo.png" alt=""/></span>
   </div>
   </div>
   </div>
   </div>
   <button type="button" className="gatewayReplay" onClick={()=>setAnimationRun(value=>value+1)}><RefreshCw size={15} aria-hidden="true"/>{uiText(" إعادة حركة الدخول")}</button>
  </div>
 </main>;
}
function AdminWelcome({owner,onContinue,startup=false}){
 const duration=4200;
 useEffect(()=>{
  if(!onContinue)return;
  const timer=window.setTimeout(onContinue,window.matchMedia('(prefers-reduced-motion: reduce)').matches?1000:duration);
  return()=>window.clearTimeout(timer);
 },[onContinue]);
 const moveLight=event=>{
  if(event.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const screen=event.currentTarget;
  const bounds=screen.getBoundingClientRect();
  screen.style.setProperty('--welcome-light-x',`${event.clientX-bounds.left}px`);
  screen.style.setProperty('--welcome-light-y',`${event.clientY-bounds.top}px`);
 };
 return <main className={startup?"publicLogin pharmacyWelcome startupWelcome":"publicLogin pharmacyWelcome"} dir="rtl" onPointerMove={moveLight} style={{'--welcome-duration':`${duration}ms`}}>
  <div className="pharmacyWelcomeScenery" aria-hidden="true"><i/><i/><i/></div>
  <div className="pharmacyWelcomeContent">
   <div className="pharmacyWelcomeEmblem" aria-hidden="true">
    <span className="pharmacyWelcomeHalo"/>
    <span className="pharmacyWelcomeSeal"/>
    <div className="welcomeOpeningCapsule"><i/><i/></div>
    <div className="welcomePellets">
     {Array.from({length:12},(_,i)=><i key={i} style={{'--angle':`${i*30}deg`,'--delay':`${640+i*32}ms`}}/>)}
    </div>
    <img src="/logo.png" alt="" width="108" height="108"/>
   </div>
   <div className="pharmacyWelcomeMessage" role="status">
    <h1>{startup?uiText("أهلاً بك في صيدلية عبدالهادي"):owner?<><span>{uiText("أهلاً بك، مديرنا")}</span><strong>{uiText("دكتور نصر")}</strong></>:uiText("أهلاً بك في إدارة الصيدلية")}</h1>
    {startup&&<p className="startupStatus">{uiText("جاري تشغيل النظام…")}</p>}
   </div>
  </div>
 </main>;
}

const ownerEmail='drnaser@pharmahadi.com';
const isAdminSession=session=>session?.user?.email===ownerEmail||session?.user?.app_metadata?.role==='admin'||['system_owner','system_admin'].includes(session?.user?.app_metadata?.system_role);

function Root(){
 useSystemLanguage();
 const recovery=React.useSyncExternalStore(managerRecovery.subscribe,managerRecovery.getState,managerRecovery.getState);
 useEffect(()=>{
   if(recovery!=='pending')return;
   const timer=setTimeout(()=>managerRecovery.timeout(),12000);
   return ()=>clearTimeout(timer);
 },[recovery]);
 const finishRecovery=()=>{
   managerRecovery.reset();window.history.replaceState(null,'',window.location.pathname+'#admin');
 };
 const [session,setSession]=useState(null);
 const [checked,setChecked]=useState(false);
 const [opening,setOpening]=useState(true);
 useEffect(()=>{const timer=setTimeout(()=>setOpening(false),850);return()=>clearTimeout(timer);},[]);
 const [welcome,setWelcome]=useState(false);
 const signingIn=useRef(false);
 const continueToAdmin=React.useCallback(()=>setWelcome(false),[]);

 useEffect(()=>{
  let alive=true;
  if(!supabase){setChecked(true);return;}
  (async()=>{
   const {data}=await supabase.auth.getSession();
   let current=data?.session||null;
   if(current?.user?.email===ownerEmail&&current.user.app_metadata?.role!=='admin'){
    try{const result=await supabase.auth.refreshSession();current=result.data?.session||current}catch{}
   }
   if(alive){setSession(current);setChecked(true);}
  })();
  const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,current)=>{
   if(!signingIn.current)setSession(current);
   if(!current)setWelcome(false);
  });
  return()=>{alive=false;subscription.unsubscribe()};
 },[]);

 const signIn=async credentials=>{
  signingIn.current=true;
  try{
   const result=await supabase.auth.signInWithPassword(credentials);
   if(!result.error){
    setWelcome(isAdminSession(result.data?.session));
    setSession(result.data?.session||null);
   }
   return result;
  }finally{signingIn.current=false;}
 };
 if(recovery==='ready')return <RecoveryPasswordForm auth={supabase.auth} enabled recoveryState={recovery} onDone={finishRecovery} onRestart={finishRecovery}/>;
 if(recovery==='pending')return <Splash/>;
 if(recovery==='failed'||recovery==='invalid')return <main className="login"><p role="alert">{uiText("تعذّر التحقق من رابط الاسترداد.")}</p><button onClick={finishRecovery}>{uiText("العودة إلى الدخول")}</button></main>;
 if(!checked||(opening&&isAdminSession(session)))return <AdminWelcome startup/>;
 if(isAdminSession(session)){
  if(welcome)return <AdminWelcome owner={session.user.email===ownerEmail} onContinue={continueToAdmin}/>;
  return <Admin onLogout={()=>supabase.auth.signOut()}/>;
 }
 return <CustomerOrLogin onSignIn={signIn}/>;
}
function CustomerOrLogin({onSignIn}){
 const [login,setLogin]=useState(()=>location.hash==='#admin');
 useEffect(()=>{
  const sync=()=>{setLogin(location.hash==='#admin');if(location.hash==='#admin'||location.hash==='#home')window.scrollTo(0,0)};
  window.addEventListener('hashchange',sync);
  return()=>window.removeEventListener('hashchange',sync);
 },[]);
 return login?<Login onSignIn={onSignIn}/>:<Customer/>;
}
createRoot(document.getElementById('root')).render(<><AppErrorBoundary>{workspace==='staff'?<Staff Shell={Admin}/>:['recover','mail'].includes(workspace)?<Recovery/>:<Root/>}</AppErrorBoundary><SmartToastHost/></>);


:uiText("ل.س")} — ${money(x.line_discount_percent)}٪ — الصافي ${money(Number(x.purchase_price)*(1-Number(x.line_discount_percent)/100))}`}</small>}</td><td>{money(x.sale_price)} {x.sale_currency==='USD'?'$':uiText("ل.س")}</td><td><div className="purchaseDetailCurrencyEdit"><select aria-label={`عملة بيع ${x.product_name}`} disabled={detailCurrencySaving!==null} value={detailCurrencyDrafts[x.id]||x.sale_currency||'SYP'} onChange={e=>setDetailCurrencyDrafts(v=>({...v,[x.id]:e.target.value}))}><option value="SYP">{uiText("ليرة سورية")}</option><option value="USD">{uiText("دولار USD")}</option></select><button type="button" className="secondaryAction" disabled={detailCurrencySaving!==null||(detailCurrencyDrafts[x.id]||x.sale_currency||'SYP')===(x.sale_currency||'SYP')} onClick={()=>saveDetailSaleCurrency(x)}>{detailCurrencySaving===x.id?uiText("جارٍ الحفظ…"):uiText("حفظ العملة")}</button></div></td><td>{x.expiry_date||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("وصول استلام الدفعات")}</h3><div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ")}</th><th>{uiText("رقم وصل الاستلام")}</th></tr></thead><tbody>{(detail.payments||[]).map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{getReceipt(p.notes)||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("دفعات الفاتورة")}</h3>{(detail.payments||[]).length?<div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ والساعة")}</th><th>{uiText("المحسوم من الفاتورة")}</th><th>{uiText("إجمالي الدفعة الأصلية")}</th><th>{uiText("سعر الصرف")}</th><th>{uiText("طريقة الدفع")}</th><th>{uiText("ملاحظات")}</th></tr></thead><tbody>{detail.payments.map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{p.from_advance&&<small className="supplierCreditBadge">{uiText("مستخدم من دفعة مقدمة")}</small>}{Number(p.advance_created)>0&&<small className="supplierCreditBadge">{uiText("رصيد زائد ")}{supplierMoney(p.advance_created)}</small>}{supplierMoney(p.amount)} {detail.currency==='USD'?'$':uiText("ل.س")}</td><td>{supplierMoney(p.tender_amount??p.amount)} {(p.tender_currency||p.currency||detail.currency)==='USD'?'$':uiText("ل.س")}<small>{uiText("قد تكون موزعة على عدة فواتير")}</small></td><td>{supplierMoney(p.tender_fx_rate??p.fx_rate)}</td><td>{p.payment_method==='cash'?uiText("نقداً — خرج من الصندوق"):uiText("طريقة أخرى")}</td><td>{p.notes||'—'}</td></tr>)}</tbody></table></div>:<div className="emptyCart">{uiText("لم تسجل دفعة لهذه الفاتورة.")}</div>}<div className="purchaseAuditNote">{uiText("الدفع النقدي المسجل هنا مرتبط بحركة خروج من الصندوق وسجل التدقيق عبر نظام المحاسبة.")}</div></Modal>}
 </>}

function Customers(){
 const [rows,setRows]=useState([]),[selected,setSelected]=useState(null),[busy,setBusy]=useState(false),[q,setQ]=useState('');
 const load=async()=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_customer_profiles');if(error)throw error;setRows(data||[])}catch(e){notify(e.message||'تعذر تحميل العملاء')}finally{setBusy(false)}};
 useEffect(()=>{load()},[]);
 const open=async r=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_customer_history',{p_customer_id:r.id});if(error)throw error;setSelected(data)}catch(e){notify(e.message||'تعذر تحميل سجل العميل')}finally{setBusy(false)}};
 const filtered=rows.filter(r=>(`${r.name||''} ${r.phone||''} ${r.address||''}`).toLowerCase().includes(q.toLowerCase()));
 return <><PageHead title={uiText("العملاء")} sub={uiText("ملفات العملاء، الطلبات السابقة وإجمالي الإنفاق")} refresh={load}/><div className="toolbar"><div className="search"><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder={uiText("ابحث بالاسم أو الهاتف…")}/></div></div><div className="tableWrap"><table><thead><tr><th>{uiText("الاسم")}</th><th>{uiText("الهاتف")}</th><th>{uiText("الطلبات")}</th><th>{uiText("إجمالي المشتريات")}</th><th>{uiText("آخر طلب")}</th><th>{uiText("الملف")}</th></tr></thead><tbody>{filtered.map(r=><tr key={r.id}><td><b>{r.name||'—'}</b><small>{r.address||''}</small></td><td>{r.phone||'—'}</td><td>{r.orders_count||0}</td><td>{money(r.total_spent)}{uiText(" ل.س")}</td><td>{r.last_order_at?localDateTime(r.last_order_at):'—'}</td><td><button className="iconBtn" onClick={()=>open(r)}><FileText/></button></td></tr>)}</tbody></table>{!filtered.length&&<div className="emptyCart">{uiText("لا يوجد عملاء مطابقون.")}</div>}</div>{selected&&<Modal onClose={()=>setSelected(null)} title={`ملف العميل: ${selected.customer?.name||'—'}`}><div className="detailGrid"><div><b>{uiText("الهاتف")}</b><span>{selected.customer?.phone||'—'}</span></div><div><b>{uiText("العنوان")}</b><span>{selected.customer?.address||'—'}</span></div></div><h3>{uiText("الطلبات السابقة")}</h3>{(selected.orders||[]).length?<div className="tableWrap"><table><thead><tr><th>{uiText("الطلب")}</th><th>{uiText("التاريخ")}</th><th>{uiText("الحالة")}</th><th>{uiText("الإجمالي")}</th></tr></thead><tbody>{selected.orders.map(o=><tr key={o.id}><td>{o.public_code||String(o.id).slice(0,8)}</td><td>{localDateTime(o.created_at)}</td><td>{o.status}</td><td>{money(o.total)}{uiText(" ل.س")}</td></tr>)}</tbody></table></div>:<div className="emptyCart">{uiText("لا توجد طلبات سابقة.")}</div>}</Modal>}</>}

async function readPages(query){
 const pageSize=500;
 const rows=[];
 for(let offset=0;;offset+=pageSize){
  const {data,error}=await query(offset,offset+pageSize-1);
  if(error)throw error;
  const page=Array.isArray(data)?data:[];
  rows.push(...page);
  if(page.length<pageSize)return rows;
 }
}

function SmartInventory(){
 const [reorder,setReorder]=useState([]),[batches,setBatches]=useState([]),[loading,setLoading]=useState(false),[disposal,setDisposal]=useState(null),[countOpen,setCountOpen]=useState(false),[countId,setCountId]=useState(null),[items,setItems]=useState([]),[qtyDrafts,setQtyDrafts]=useState({}),[productQ,setProductQ]=useState(''),[productResults,setProductResults]=useState([]),[scanOpen,setScanOpen]=useState(false),[selectedProduct,setSelectedProduct]=useState(null),[lastCountResult,setLastCountResult]=useState(null);
 const [loadErrors,setLoadErrors]=useState([]),[searchState,setSearchState]=useState('idle');
 const searchInput=useRef(null);
 const [countProduct,setCountProduct]=useState(null);
 const countSession=useRef(null);
 const load=async()=>{
  setLoading(true);
  setLoadErrors([]);
  const today=new Date();
  const expiryLimit=new Date(today);
  expiryLimit.setDate(today.getDate()+30);
  const sections=[
   ['اقتراحات إعادة الطلب',()=>readPages((from,to)=>supabase.rpc('admin_reorder_recommendations')
    .gt('reorder_level',0).order('current_stock').order('product_name').order('product_id').range(from,to)),setReorder],
   ['الدفعات المنتهية والقريبة من الانتهاء',()=>readPages((from,to)=>supabase.rpc('admin_get_inventory')
    .gt('quantity',0).lte('expiry_date',localDateKey(expiryLimit)).order('expiry_date').order('batch_id').range(from,to)),setBatches],
   ['نتيجة آخر جرد',async()=>{
    const {data,error}=await supabase.rpc('admin_latest_inventory_count_result');
    if(error)throw error;
    return data;
   },setLastCountResult]
  ];
  const results=await Promise.allSettled(sections.map(async([,fetchSection,update])=>update(await fetchSection())));
  setLoadErrors(results.flatMap((result,i)=>result.status==='rejected'
   ? [sections[i][0]+' — '+(result.reason?.message||'تعذر التحميل')] : []));
  setLoading(false);
 };
 useEffect(()=>{load()},[]);

 const selectProduct=product=>{
  setSelectedProduct(product);
  setProductQ(product.barcode||product.name||'');
  setProductResults([]);
  setSearchState('idle');
 };
 const changeProductQuery=value=>{
  setSelectedProduct(null);
  setProductQ(value);
  setProductResults([]);
  setSearchState(value.trim()?'loading':'idle');
 };
 useEffect(()=>{
  const q=productQ.trim();
  if(!q||selectedProduct)return;
  let current=true;
  const timer=setTimeout(async()=>{
   try{
    const {data,error}=await supabase.rpc('admin_search_inventory_products',{p_query:q});
    if(error)throw error;
    if(!current)return;
    const rows=Array.isArray(data)?data:[];
    setProductResults(rows);
    setSearchState(rows.length?'ready':'empty');
    const barcodeCandidate=q.length>=4&&/^[0-9A-Za-z_-]+$/.test(q);
    if(barcodeCandidate&&rows.length){
     const exact=rows.find(row=>row.barcode===q);
     if(exact){selectProduct(exact);return;}
     const {data:id}=await supabase.rpc('admin_resolve_product_barcode',{p_barcode:q});
     if(current&&id){
      const match=rows.find(row=>row.id===id);
      if(match)selectProduct(match);
     }
    }
   }catch(error){
    if(current)setSearchState('error');
   }
  },150);
  return()=>{current=false;clearTimeout(timer)};
 },[productQ,selectedProduct]);
 const handleProductSearchKeyDown=e=>{
  if(e.key==='Enter'){
   e.preventDefault();
   if(productResults.length)selectProduct(productResults[0]);
  }
 };
 const startScan=async()=>{if(!('BarcodeDetector' in window))return notify('المتصفح لا يدعم تصوير الباركود. أدخل الباركود في البحث أو استخدم قارئ باركود USB.');setScanOpen(true);try{const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});const video=document.getElementById('smartBarcodeVideo');video.srcObject=stream;await video.play();const detector=new BarcodeDetector({formats:['ean_13','ean_8','code_128','upc_a','upc_e']});const id=setInterval(async()=>{if(!document.getElementById('smartBarcodeVideo')){stream.getTracks().forEach(t=>t.stop());clearInterval(id);return}try{const codes=await detector.detect(video);if(codes[0]?.rawValue){clearInterval(id);stream.getTracks().forEach(t=>t.stop());setScanOpen(false);changeProductQuery(codes[0].rawValue)}}catch{}},450)}catch{setScanOpen(false);notify('تعذر تشغيل الكاميرا. تحقق من صلاحيتها.')}};
 const startingCountLock=useRef(false);
 const startCount=async product=>{
  if(startingCountLock.current)return;
  startingCountLock.current=true;
  try{
   await openCount(product);
  }finally{
   startingCountLock.current=false;
  }
 };
 const openCount=async product=>{
  const productId=product?.id??null;
  if(!countSession.current||countSession.current.productId!==productId){
   const rpc=product?'admin_start_product_inventory_count':'admin_start_inventory_count';
   const args=product
    ? {p_product_id:product.id,p_notes:`جرد منفرد: ${product.name}`}
    : {p_notes:'جرد شامل'};
   const {data,error}=await supabase.rpc(rpc,args);
   if(error)throw error;
   if(!data)throw new Error('تعذر إنشاء جلسة الجرد');
   countSession.current={id:data,productId};
  }
  const id=countSession.current.id;
  const rows=await readPages((from,to)=>supabase.rpc('admin_inventory_count_items',{p_count_id:id})
   .order('product_name').order('id').range(from,to));
  if(!rows.length)throw new Error('لا توجد مواد ضمن جلسة الجرد');
  setCountId(id);
  setCountProduct(product);
  setItems(rows);
  setQtyDrafts(Object.fromEntries(rows.map(row=>[row.id,row.actual_quantity==null?'':String(row.actual_quantity)])));
  setCountOpen(true);
 };
 const [startProductCount,startingProductCount]=useSingleSubmission(async()=>{
  if(selectedProduct)await startCount(selectedProduct);
 });
 const [startFullCount,startingFullCount]=useSingleSubmission(async()=>{
  await startCount(null);
 });
 const startingCount=startingProductCount||startingFullCount;
 const setActualDraft=(it,v)=>{if(!/^\d*(?:\.\d*)?$/.test(v))return;setQtyDrafts(d=>({...d,[it.id]:v}));setItems(x=>x.map(i=>i.id===it.id?{...i,actual_quantity:v===''?null:Number(v),difference:v===''?null:Number(v)-Number(i.expected_quantity||0)}:i))};
 const saveActual=async(it)=>{const raw=qtyDrafts[it.id]??'';if(raw==='')return false;const n=Number(raw);if(!Number.isFinite(n)||n<0)return false;const {error}=await supabase.rpc('admin_set_inventory_count_actual',{p_item_id:it.id,p_actual:n});if(error){notify(error.message);return false}return true};
 const [complete,completingCount]=useSingleSubmission(async()=>{if(items.some(x=>{const value=qtyDrafts[x.id]??'';return value===''||!Number.isFinite(Number(value))||Number(value)<0}))return notify('أدخل الكمية الفعلية لكل منتج. الصفر مسموح.');try{for(let i=0;i<items.length;i+=8){const saved=await Promise.all(items.slice(i,i+8).map(saveActual));if(saved.includes(false))throw new Error('تعذر حفظ إحدى كميات الجرد');}const {data,error}=await supabase.rpc('admin_complete_inventory_count',{p_count_id:countId});if(error)throw error;countSession.current=null;setCountOpen(false);const readResult=async(name)=>{try{return await supabase.rpc(name,{p_count_id:countId})}catch(error){return {error}}};const [result,salesSnap]=await Promise.all([readResult('admin_inventory_count_result'),readResult('admin_inventory_count_sales_summary')]);const salesRows=Array.isArray(salesSnap.data)?salesSnap.data:[];const salesMap=new Map(salesRows.map(x=>[x.product_id,x]));if(result.error){console.warn('تعذر جلب نتيجة الجرد المحفوظة:',result.error.message);const fallbackRows=items.reduce((acc,it)=>{const key=it.product_id||it.batch_id||it.id;const before=Number(it.expected_quantity||0);const after=Number(it.actual_quantity||0);const existing=acc.find(x=>x.product_id===key);if(existing){existing.before_quantity+=before;existing.after_quantity+=after;existing.expected_after_sales=Math.max(0,existing.before_quantity-Number(existing.sold_quantity||0));existing.difference=existing.after_quantity-existing.expected_after_sales;existing.result=existing.difference===0?'matched':existing.difference<0?'shortage':'surplus';existing.batch_count+=1}else{const snap=salesMap.get(key)||{};const sold=Number(snap.sold_quantity||0);const expected=Math.max(0,before-sold);const difference=after-expected;acc.push({product_id:key,product_name:it.product_name,barcode:it.barcode||'',before_quantity:before,sold_quantity:sold,sales_value:Number(snap.sales_value||0),invoice_count:Number(snap.invoice_count||0),expected_after_sales:expected,after_quantity:after,difference,result:difference===0?'matched':difference<0?'shortage':'surplus',batch_count:1})}return acc},[]);setLastCountResult({count_id:countId,mode:countProduct?'single_product':'full',completed_at:new Date().toISOString(),summary:{total:fallbackRows.length,matched:fallbackRows.filter(x=>x.result==='matched').length,shortage:fallbackRows.filter(x=>x.result==='shortage').length,surplus:fallbackRows.filter(x=>x.result==='surplus').length,net_difference:fallbackRows.reduce((a,x)=>a+x.difference,0),sales_value:fallbackRows.reduce((a,x)=>a+Number(x.sales_value||0),0)},rows:fallbackRows})}else{const payload=result.data||null;if(payload?.rows){payload.rows=payload.rows.map(x=>({...x,sales_value:Number(salesMap.get(x.product_id)?.sales_value||0),invoice_count:Number(salesMap.get(x.product_id)?.invoice_count||0)}));payload.summary={...(payload.summary||{}),sales_value:payload.rows.reduce((a,x)=>a+Number(x.sales_value||0),0)}}setLastCountResult(payload)}setCountOpen(false);setSelectedProduct(null);setProductQ('');setItems([]);setQtyDrafts({});await load();notify('تم اعتماد الجرد');window.scrollTo({top:0,behavior:'smooth'});}catch(e){notify(e.message||'تعذر اعتماد الجرد')}});
 const [disposeStock,disposingStock]=useSingleSubmission(async()=>{if(!disposal)return;const {error}=await supabase.rpc('admin_dispose_stock',{p_batch_id:disposal.id,p_quantity:Number(disposal.quantity),p_reason:disposal.reason||'تالف/منتهي الصلاحية'});if(error)return notify(error.message);setDisposal(null);await load()});
 const today=localDateKey(new Date());
 const exp=batches.filter(x=>x.expiry_date>=today);
 const expired=batches.filter(x=>x.expiry_date<today);
 const resultRows=lastCountResult?.rows||[], resultSummary=lastCountResult?.summary||{};
 const resultLabel=(r)=>r==='matched'?'مطابق':r==='shortage'?'نقص':'زيادة';
 const resultClass=(r)=>r==='matched'?'good':r==='shortage'?'bad':'warn';
 return <><PageHead title={uiText("المخزون الذكي")} sub={uiText("إعادة الطلب + جرد كامل أو جرد منتج واحد بالاسم أو الباركود")} refresh={load} actions={<><button className="secondaryAction" onClick={()=>searchInput.current?.focus()}>{uiText("جرد منتج محدد")}</button><button className="primary" onClick={startFullCount} disabled={startingCount||completingCount}><Sparkles/> {startingFullCount?uiText("جارٍ بدء الجرد…"):uiText("جرد شامل")}</button></>}/><div className="card singleCountBox"><div className="cardHead"><div><h2>{uiText("🔎 جرد منتج محدد")}</h2><p>{uiText("ابحث باسم الدواء أو المادة الفعالة أو امسح الباركود ثم اعمل جرد لهذا المنتج فقط.")}</p></div><ScanLine/></div><div className="search"><Search/><input ref={searchInput} value={productQ} onChange={e=>changeProductQuery(e.target.value)} disabled={startingCount||completingCount} onKeyDown={handleProductSearchKeyDown} placeholder={uiText("اسم الدواء أو المادة الفعالة أو الباركود…")} autoComplete="off"/><button className="scanBtn" onClick={startScan}><ScanLine/>{uiText(" باركود")}</button></div>{searchState==='loading'&&<p role="status">{uiText("جارٍ البحث…")}</p>}{searchState==='empty'&&<p>{uiText("ما في منتج مطابق للبحث.")}</p>}{searchState==='error'&&<p role="alert">{uiText("تعذر البحث. أعد إدخال الاسم أو الباركود.")}</p>}{productResults.length&&!selectedProduct?<div className="smartSearchResults">{productResults.map(p=><button key={p.id} disabled={startingCount||completingCount} onClick={()=>selectProduct(p)}><b>{p.name}</b><span>{p.active_ingredient||'—'} • {p.barcode||'بدون باركود'}{uiText(" • الرصيد ")}{money(p.stock)}</span></button>)}</div>:null}{selectedProduct&&<div className="selectedProduct"><div><b>{selectedProduct.name}</b><span>{selectedProduct.barcode||'—'}{uiText(" • الرصيد الحالي ")}{money(selectedProduct.stock)}{uiText(" • إجمالي الداخل ")}{money(selectedProduct.total_received||0)}{uiText(" • إجمالي المبيع ")}{money(selectedProduct.total_sold||0)}</span></div><button className="primary" onClick={startProductCount} disabled={startingCount||completingCount}>{startingProductCount?uiText("جارٍ بدء الجرد…"):uiText("بدء جرد هذا المنتج")}</button><button className="secondaryAction" disabled={startingCount||completingCount} onClick={()=>changeProductQuery('')}>{uiText("إلغاء")}</button></div>}</div>{loadErrors.length>0&&<div className="error" role="alert">{loadErrors.join(" | ")}</div>}{lastCountResult&&<div className="card smartCountResultCard"><div className="cardHead"><div><h2>{uiText("📋 نتيجة آخر جرد")}</h2><p>{lastCountResult.mode==='single_product'?uiText("جرد منتج محدد"):uiText("جرد شامل")}{uiText(" • المباع = إجمالي ما بيع من جميع دفعات المنتج خلال فترة الجرد • بدأ ")}{localDateTime(lastCountResult.started_at)}{uiText(" • اعتمد ")}{localDateTime(lastCountResult.completed_at)}</p></div><span className="activePill">{uiText("تم الاعتماد")}</span></div><div className="smartCountSummary"><div><span>{uiText("المواد المجردة")}</span><b>{resultSummary.total||0}</b></div><div><span>{uiText("مطابق")}</span><b className="good">{resultSummary.matched||0}</b></div><div><span>{uiText("نقص")}</span><b className="bad">{resultSummary.shortage||0}</b></div><div><span>{uiText("زيادة")}</span><b className="warn">{resultSummary.surplus||0}</b></div><div><span>{uiText("صافي الفرق")}</span><b className={Number(resultSummary.net_difference||0)===0?'good':Number(resultSummary.net_difference||0)<0?'bad':'warn'}>{money(resultSummary.net_difference||0)}</b></div><div><span>{uiText("إجمالي قيمة المبيعات")}</span><b>{money(resultSummary.sales_value||0)}{uiText(" ل.س")}</b></div></div><div className="tableWrap smartCountResultTable"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("قبل الجرد")}</th><th>{uiText("إجمالي المباع أثناء الجرد")}</th><th>{uiText("قيمة المبيعات")}</th><th>{uiText("المتوقع بعد البيع")}</th><th>{uiText("الفعلي بعد الجرد")}</th><th>{uiText("الفرق")}</th><th>{uiText("النتيجة")}</th></tr></thead><tbody>{resultRows.map(r=><tr key={r.product_id}><td><b>{r.product_name}</b><small>{r.barcode||'بدون باركود'}{Number(r.batch_count)>1?` • ${r.batch_count} دفعات`:''}</small></td><td>{money(r.before_quantity)}</td><td><b className="soldCount">{money(r.sold_quantity||0)}</b></td><td><b>{money(r.sales_value||0)}{uiText(" ل.س")}</b><small>{Number(r.invoice_count||0)}{uiText(" فاتورة")}</small></td><td>{money(r.expected_after_sales||0)}</td><td>{money(r.after_quantity)}</td><td className={Number(r.difference)===0?'':Number(r.difference)<0?'bad':'warn'}>{Number(r.difference)>0?'+':''}{money(r.difference)}</td><td><span className={`resultPill ${resultClass(r.result)}`}>{resultLabel(r.result)}</span></td></tr>)}</tbody></table>{!resultRows.length&&<div className="emptyCart">{uiText("لا توجد مواد ضمن نتيجة هذا الجرد.")}</div>}</div></div>}<div className="kpis"><Card title={uiText("بحاجة لإعادة طلب")} value={reorder.length} icon={AlertTriangle} alert/><Card title={uiText("تنتهي خلال 30 يوم")} value={exp.length} icon={CalendarClock} alert/><Card title={uiText("دفعات منتهية")} value={expired.length} icon={AlertCircle} alert/><Card title={uiText("اقتراحات شراء")} value={`${money(reorder.reduce((a,x)=>a+Number(x.estimated_cost||0),0))} ل.س`} icon={Truck}/></div><div className="dashboardGrid"><div className="card"><div className="cardHead"><h2>{uiText("🛒 اقتراحات إعادة الطلب")}</h2></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("المتوفر")}</th><th>{uiText("الحد")}</th><th>{uiText("اقترح")}</th><th>{uiText("التكلفة")}</th><th>{uiText("المورد")}</th></tr></thead><tbody>{reorder.map(x=><tr key={x.product_id}><td><b>{x.product_name}</b><small>{x.barcode||''}</small></td><td>{money(x.current_stock)}</td><td>{money(x.reorder_level)}</td><td>{money(x.suggested_quantity)}</td><td>{money(x.estimated_cost)}{uiText(" ل.س")}</td><td>{x.suggested_supplier||'—'}</td></tr>)}</tbody></table></div></div><div className="card"><div className="cardHead"><h2>{uiText("♻️ منتهٍ / تالف")}</h2></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الصلاحية")}</th><th>{uiText("الكمية")}</th><th></th></tr></thead><tbody>{expired.slice(0,30).map(x=><tr key={x.batch_id}><td>{x.name||'—'}</td><td>{x.expiry_date}</td><td>{money(x.quantity)}</td><td><button className="dangerBtn" onClick={()=>setDisposal({id:x.batch_id,quantity:1,reason:'منتهي الصلاحية'})}>{uiText("إتلاف")}</button></td></tr>)}</tbody></table></div></div></div>{scanOpen&&<div className="modal"><div className="modalBox"><button className="x" onClick={()=>setScanOpen(false)}>×</button><h2>{uiText("تصوير باركود الجرد")}</h2><video id="smartBarcodeVideo" className="barcodeVideo" playsInline/><p className="muted">{uiText("وجّه الكاميرا نحو باركود المنتج.")}</p></div></div>}{countOpen&&<Modal onClose={()=>{if(!completingCount)setCountOpen(false)}} title={countProduct?`جرد: ${countProduct.name}`:uiText("جرد المخزون")}><p className="muted">{uiText("أدخل الكمية الفعلية لكل منتج. النظام يجمع رصيد دفعات المنتج تلقائياً.")}</p><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الرصيد بالنظام")}</th><th>{uiText("الموجود الفعلي على الرف")}</th><th>{uiText("الفرق")}</th><th>{uiText("إجمالي المبيع")}</th><th>{uiText("قيمة المبيعات")}</th></tr></thead><tbody>{items.map(it=><tr key={it.id}><td><b>{it.product_name}</b><small>{it.barcode||''}</small></td><td>{money(it.expected_quantity)}</td><td><input className="qtyInput smartCountQty" inputMode="decimal" type="text" min="0" value={qtyDrafts[it.id]??''} onChange={e=>setActualDraft(it,e.target.value)} disabled={completingCount} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();e.currentTarget.blur()}}} placeholder="0" aria-label={`الكمية الفعلية لـ ${it.product_name}`}/></td><td>{it.actual_quantity==null?'—':money(it.difference)}</td><td>{countProduct?money(countProduct.total_sold||0):'—'}</td><td>{countProduct?money(countProduct.total_sold_value||0)+' ل.س':'—'}</td></tr>)}</tbody></table></div><button className="primary full" onClick={complete} disabled={completingCount}>{completingCount?uiText("جارٍ اعتماد الجرد…"):uiText("اعتماد الجرد")}</button></Modal>}{disposal&&<Modal onClose={()=>setDisposal(null)} title={uiText("تسجيل إتلاف")}><label>{uiText("الكمية")}<input type="number" min="0.01" value={disposal.quantity} onChange={e=>setDisposal({...disposal,quantity:e.target.value})}/></label><label>{uiText("السبب")}<textarea value={disposal.reason} onChange={e=>setDisposal({...disposal,reason:e.target.value})}/></label><button className="primary full" onClick={disposeStock} disabled={disposingStock||loading}>{uiText("حفظ الإتلاف")}</button></Modal>}</>}

function Returns(){
 const [rows,setRows]=useState([]),[saleItemId,setSaleItemId]=useState(''),[qty,setQty]=useState(1),[reason,setReason]=useState('مرتجع من الزبون'),[showCustomer,setShowCustomer]=useState(false),[showSupplier,setShowSupplier]=useState(false),[saleItems,setSaleItems]=useState([]),[returnOptions,setReturnOptions]=useState([]),[supplierPurchase,setSupplierPurchase]=useState(''),[supplierMode,setSupplierMode]=useState('count_1'),[supplierSelected,setSupplierSelected]=useState([]),[supplierReason,setSupplierReason]=useState('مرتجع إلى المورد');
 const load=async()=>{const [r,s,o]=await Promise.all([supabase.rpc('admin_return_list'),supabase.rpc('admin_list_sale_items'),supabase.rpc('admin_supplier_return_options')]);if(r.error)throw r.error;if(s.error)throw s.error;if(o.error)throw o.error;setRows(r.data||[]);setSaleItems(s.data||[]);setReturnOptions(o.data||[])};useEffect(()=>{load().catch(e=>notify(e.message))},[]);
 const [customerReturn,savingCustomerReturn]=useSingleSubmission(async()=>{const n=Number(qty);if(!saleItemId)return notify('اختر صنف البيع');if(!Number.isFinite(n)||n<=0)return notify('أدخل كمية موجبة');try{const {error}=await supabase.rpc('admin_customer_return',{p_sale_item_id:saleItemId,p_quantity:n,p_reason:reason});if(error)throw error;setShowCustomer(false);setSaleItemId('');setQty(1);await load();notify('تم تسجيل مرتجع الزبون وإعادة الكمية للدفعة')}catch(e){notify(e.message||'تعذر تسجيل المرتجع')}});
 const purchases=[...new Map(returnOptions.map(x=>[x.purchase_id,x])).values()];
 const purchaseItems=returnOptions.filter(x=>x.purchase_id===supplierPurchase);
 const toggleItem=(item)=>{setSupplierSelected(cur=>{const exists=cur.find(x=>x.batch_id===item.batch_id);if(exists)return cur.filter(x=>x.batch_id!==item.batch_id);return [...cur,{batch_id:item.batch_id,quantity:1}]})};
 const selectedCount=supplierSelected.length;
 const [supplierReturn,savingSupplierReturn]=useSingleSubmission(async()=>{if(!supplierPurchase)return notify('اختر فاتورة الشراء');if(supplierMode!=='full'&&selectedCount===0)return notify('حدد منتجاً واحداً على الأقل');if(['count_1','count_2','count_3'].includes(supplierMode)&&selectedCount!==Number(supplierMode.split('_')[1]))return notify(`يجب تحديد ${Number(supplierMode.split('_')[1])} منتج`);const items=supplierSelected.map(x=>({...x,quantity:Number(x.quantity)}));if(items.some(x=>!Number.isFinite(x.quantity)||x.quantity<=0))return notify('كل كمية مرتجع يجب أن تكون موجبة');try{const {error}=await supabase.rpc('admin_supplier_return_bundle',{p_purchase_id:supplierPurchase,p_mode:supplierMode,p_items:items,p_reason:supplierReason});if(error)throw error;setShowSupplier(false);setSupplierPurchase('');setSupplierSelected([]);setSupplierMode('count_1');await load();notify('تم تسجيل مرتجع المورد وتحديث المخزون')}catch(e){notify(e.message||'تعذر تسجيل مرتجع المورد')}});
 return <><PageHead title={uiText("المرتجعات")} sub={uiText("مرتجع من الزبون أو مرتجع إلى المورد مع تحديث المخزون والتدقيق")} refresh={load} actions={<><button className="primary" onClick={()=>setShowCustomer(true)}>{uiText("مرتجع زبون")}</button><button className="secondaryAction" onClick={()=>setShowSupplier(true)}>{uiText("مرتجع للمورد")}</button></>}/><div className="tableWrap"><table><thead><tr><th>{uiText("النوع")}</th><th>{uiText("الدواء")}</th><th>{uiText("الكمية")}</th><th>{uiText("القيمة")}</th><th>{uiText("السبب")}</th><th>{uiText("التاريخ")}</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td>{r.return_type==='customer'?uiText("من الزبون"):uiText("إلى المورد")}</td><td>{r.product_name}</td><td>{money(r.quantity)}</td><td>{money(r.amount)}{uiText(" ل.س")}</td><td>{r.reason||'—'}</td><td>{localDateTime(r.created_at)}</td></tr>)}</tbody></table>{!rows.length&&<div className="emptyCart">{uiText("لا توجد مرتجعات.")}</div>}</div>{showCustomer&&<Modal onClose={()=>setShowCustomer(false)} title={uiText("مرتجع من الزبون")}><label>{uiText("صنف البيع")}<select value={saleItemId} onChange={e=>setSaleItemId(e.target.value)}><option value="">{uiText("اختر صنف البيع")}</option>{saleItems.map(x=><option key={x.id} value={x.id}>{x.product_name}{uiText(" — كمية ")}{x.quantity} — {localDateTime(x.created_at)}</option>)}</select></label><label>{uiText("الكمية")}<input type="number" min="0.01" value={qty} onChange={e=>setQty(e.target.value)}/></label><label>{uiText("السبب")}<textarea value={reason} onChange={e=>setReason(e.target.value)}/></label><button className="primary full" onClick={customerReturn} disabled={savingCustomerReturn||savingSupplierReturn}>{uiText("تسجيل المرتجع")}</button></Modal>}{showSupplier&&<Modal onClose={()=>setShowSupplier(false)} title={uiText("مرتجع إلى المورد")}><label>{uiText("فاتورة الشراء")}<select value={supplierPurchase} onChange={e=>{setSupplierPurchase(e.target.value);setSupplierSelected([])}}><option value="">{uiText("اختر فاتورة الشراء")}</option>{purchases.map(p=><option key={p.purchase_id} value={p.purchase_id}>{p.invoice_number||'بدون رقم'} — {p.supplier_name||'بدون مورد'} — {p.purchase_date||'—'}</option>)}</select></label>{supplierPurchase&&<><label>{uiText("نوع المرتجع")}<select value={supplierMode} onChange={e=>{setSupplierMode(e.target.value);setSupplierSelected([])}}><option value="full">{uiText("الدفعة/الفاتورة كاملة (المتوفر القابل للإرجاع)")}</option><option value="count_1">{uiText("منتج واحد")}</option><option value="count_2">{uiText("منتجان")}</option><option value="count_3">{uiText("ثلاثة منتجات")}</option><option value="selected">{uiText("منتجات محددة")}</option></select></label>{supplierMode!=='full'&&<div className="returnProductPicker">{purchaseItems.map(item=>{const chosen=supplierSelected.find(x=>x.batch_id===item.batch_id);return <div className={`returnProductOption ${chosen?'selected':''}`} key={item.batch_id}><button type="button" onClick={()=>toggleItem(item)}><b>{item.product_name}</b><small>{uiText("المتوفر: ")}{money(item.available_quantity)}{uiText(" • سعر النت: ")}{money(item.purchase_price)}{uiText(" ل.س • الصلاحية: ")}{item.expiry_date||'—'}</small></button>{chosen&&<input type="number" min="0.01" max={item.available_quantity} value={chosen.quantity} onChange={e=>setSupplierSelected(cur=>cur.map(x=>x.batch_id===item.batch_id?{...x,quantity:e.target.value}:x))}/>}</div>})}</div>}<label>{uiText("السبب")}<textarea value={supplierReason} onChange={e=>setSupplierReason(e.target.value)}/></label><button className="primary full" onClick={supplierReturn} disabled={savingCustomerReturn||savingSupplierReturn}>{uiText("تسجيل المرتجع")}</button></>}</Modal>}</>}
function AuditDetailsModal({log,close,actionLabel}){
 if(!log)return null;
 const [tab,setTab]=useState('summary');
 const d=log.details&&typeof log.details==='object'?log.details:{};
 const items=Array.isArray(d.items)?d.items:[];
 const labels={
  supplier_name:'اسم المورد',supplier_id:'معرّف المورد',invoice_number:'رقم الفاتورة',invoice_date:'تاريخ الفاتورة',total:'الإجمالي',items_count:'عدد الأصناف',notes:'ملاحظات',reason:'السبب',quantity:'الكمية',purchase_price:'سعر الشراء',sale_price:'سعر البيع',old_quantity:'الكمية السابقة',new_quantity:'الكمية الجديدة',net_difference:'صافي الفرق',amount:'القيمة',product_name:'اسم الدواء',batch_number:'رقم الدفعة',type:'نوع الحركة',signed_amount:'المبلغ بعد الإشارة',payment_method:'طريقة الدفع',previous_balance:'الرصيد السابق',new_balance:'الرصيد الجديد',mode:'نوع العملية',count_id:'معرّف الجرد',purchase_id:'معرّف الشراء',sale_id:'معرّف البيع',sale_item_id:'معرّف صنف البيع',debtor_name:'اسم المتدين',customer_name:'اسم العميل',cashbox_entry_id:'معرّف حركة الصندوق',supplier_payment_id:'معرّف دفعة المورد'
 };
 const action=actionLabel[log.action]||log.action||'تفاصيل العملية';
 const format=(k,v)=>{
  if(v==null||v==='')return '—';
  if(typeof v==='boolean')return v?'نعم':'لا';
  if(typeof v==='object')return JSON.stringify(v,null,2);
  if(['amount','total','purchase_price','sale_price','old_quantity','new_quantity','net_difference','quantity','signed_amount','previous_balance','new_balance'].includes(k)&&Number.isFinite(Number(v)))return `${money(v)} ل.س`;
  return String(v);
 };
 return <div className="modal" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div className="modalBox auditModal auditDetailsModal" dir="rtl">
  <button className="x" onClick={close}>×</button>
  <div className="auditModalHead"><div><span className="auditEyebrow">{uiText("سجل الأمان والتدقيق")}</span><h2>{action}</h2><p>{localDateTime(log.created_at)} • {log.entity_type||'—'}</p></div><FileText/></div>
  <div className="auditTabs" role="tablist"><button className={tab==='summary'?'active':''} onClick={()=>setTab('summary')}>{uiText("ملخص العملية")}</button><button className={tab==='items'?'active':''} onClick={()=>setTab('items')}>{uiText("الأصناف والدفعات ")}<b>{items.length}</b></button><button className={tab==='data'?'active':''} onClick={()=>setTab('data')}>{uiText("البيانات والتدقيق")}</button></div>
  {tab==='summary'&&<div className="auditSummaryPanel"><div className="auditHeroStat"><span>{uiText("نوع العملية")}</span><strong>{action}</strong></div><div className="auditHeroStat"><span>{uiText("التاريخ والوقت")}</span><strong>{localDateTime(log.created_at)}</strong></div><div className="auditHeroStat"><span>{uiText("نوع السجل")}</span><strong>{log.entity_type||'—'}</strong></div><div className="auditHeroStat"><span>{uiText("عدد الأصناف")}</span><strong>{items.length}</strong></div><div className="auditFieldGrid">{Object.entries(d).filter(([k])=>k!=='items').slice(0,8).map(([k,v])=><div className="auditField" key={k}><b>{labels[k]||k}</b><span>{format(k,v)}</span></div>)}</div></div>}
  {tab==='items'&&<div className="auditItemsPanel">{items.length?<div className="auditDetailCards">{items.map((it,i)=><div className="auditItemCard" key={i}><div className="auditItemTitle"><b>{it.product_name||'منتج غير معروف'}</b><span>#{i+1}</span></div><div className="auditItemGrid"><span><b>{uiText("رقم الدفعة")}</b>{it.batch_number||'—'}</span><span><b>{uiText("الكمية")}</b>{it.quantity??'—'}</span><span><b>{uiText("سعر الشراء")}</b>{it.purchase_price!=null?money(it.purchase_price)+' ل.س':'—'}</span><span><b>{uiText("سعر المبيع")}</b>{it.sale_price!=null?money(it.sale_price)+' ل.س':'—'}</span><span><b>{uiText("الصلاحية")}</b>{it.expiry_date||'—'}</span><span><b>{uiText("الباركود")}</b>{it.barcode||'—'}</span></div></div>)}</div>:<div className="auditEmptyState">{uiText("لا توجد أصناف أو دفعات مرتبطة بهذه العملية.")}</div>}</div>}
  {tab==='data'&&<div className="auditDataPanel"><div className="auditSectionTitle"><b>{uiText("البيانات المسجلة")}</b><span>{uiText("كل القيم كما سُجلت في سجل التدقيق")}</span></div>{Object.entries(d).filter(([k])=>k!=='items').map(([k,v])=><div className="auditField auditFieldWide" key={k}><b>{labels[k]||k}</b><span>{format(k,v)}</span></div>)}{!Object.keys(d).length&&<div className="auditEmptyState">{uiText("لا توجد تفاصيل إضافية لهذه العملية.")}</div>}</div>}
 </div></div>
}
function Security(){const [logs,setLogs]=useState([]),[err,setErr]=useState(''),[selected,setSelected]=useState(null),[health,setHealth]=useState(null),[integrity,setIntegrity]=useState(null),[healthBusy,setHealthBusy]=useState(false);const load=async()=>{setErr('');const {data,error}=await supabase.from('audit_logs').select('*').order('created_at',{ascending:false}).limit(150);if(error){setErr(error.message);throw error}
 const base=data||[];
 const ids=[...new Set(base.filter(r=>r.entity_type==='sale'&&r.entity_id).map(r=>r.entity_id))];
 let numbers={};
 if(ids.length){const result=await supabase.rpc('admin_sale_invoice_numbers_v1',{p_sale_ids:ids});if(!result.error)numbers=result.data||{};}
 setLogs(base.map(r=>({...r,sale_invoice_number:r.entity_type==='sale'?numbers[r.entity_id]||null:null})))};const checkHealth=async()=>{setHealthBusy(true);try{const [h,i]=await Promise.all([supabase.rpc('admin_system_healthcheck'),supabase.rpc('admin_financial_integrity_check')]);if(h.error)throw h.error;if(i.error)throw i.error;setHealth(h.data);setIntegrity(i.data)}catch(e){notify(e?.message||'تعذر إتمام فحص ترابط النظام')}finally{setHealthBusy(false)}};useEffect(()=>{load().catch(console.warn)},[]);const actionLabel={complete_sale:'إتمام بيع',admin_create_batch:'إضافة دفعة',admin_create_purchase:'إضافة فاتورة شراء',admin_delete_purchase:'حذف فاتورة شراء',create_public_order:'إنشاء طلب',admin_update_order_status:'تغيير حالة طلب',admin_delete_order:'حذف طلب',admin_delete_batch:'حذف دفعة',adjust_stock:'تعديل مخزون',admin_create_supplier:'إضافة مورد',admin_update_supplier:'تعديل مورد',admin_delete_supplier:'حذف مورد',inventory_count_complete:'اعتماد جرد',admin_dispose_stock:'إتلاف مخزون',customer_return:'مرتجع من الزبون',supplier_return:'مرتجع إلى المورد',admin_update_product_price:'تعديل أسعار منتج',supplier_payment:'دفعة لمورد',supplier_payment_currency_v2:'دفعة مورد بعملة مختارة',supplier_payment_advance_v3:'دفعة مورد ورصيد مقدم',supplier_advance_applied:'استخدام رصيد مقدم',purchase_with_supplier_advance:'شراء مع رصيد المورد',debtor_payment:'تحصيل دين',cashbox_entry:'حركة صندوق',cashbox_count:'جرد درج الكاشير',admin_create_debtor:'إضافة متدين'};return <><PageHead title={uiText("الأمان والتدقيق")} sub={uiText("صلاحيات الإدارة وسجل العمليات وفحص ترابط الحسابات")} refresh={load} actions={<button className="secondaryAction" onClick={checkHealth} disabled={healthBusy}><Activity/> {healthBusy?uiText("جارٍ الفحص…"):uiText("فحص ترابط النظام")}</button>}/>{health&&<div className="card securityHealthCard"><div className="cardHead"><div><h2>{uiText("حالة النظام")}</h2><p>{health.admin?uiText("جلسة الإدارة والصلاحيات سليمة"):uiText("تحقق من صلاحية الإدارة")}</p></div><span className={health.admin?'activePill':'mutedPill'}>{health.admin?uiText("سليم"):uiText("يحتاج تحقق")}</span></div><div className="detailGrid"><div><b>{uiText("الجداول الأساسية")}</b><span>{Object.values(health.tables||{}).filter(Boolean).length} / {Object.keys(health.tables||{}).length}</span></div><div><b>{uiText("الأعمدة الأساسية")}</b><span>{Object.values(health.columns||{}).filter(Boolean).length} / {Object.keys(health.columns||{}).length}</span></div><div><b>{uiText("الدوال الأساسية")}</b><span>{Object.values(health.functions||{}).filter(Boolean).length} / {Object.keys(health.functions||{}).length}</span></div></div>{integrity&&<div className="integrityChecksGrid">{[['مبيعات نقدية مرتبطة بالصندوق','missing_cash_sales'],['تحصيل ديون نقدي مرتبط بالصندوق','missing_cash_debtor_payments'],['دفعات موردين نقدية مرتبطة بالصندوق','missing_cash_supplier_payments'],['مرتجعات زبائن نقدية مرتبطة بالاسترداد','missing_customer_refunds'],['فواتير بيع بدون أصناف','sales_without_items'],['فواتير شراء بدون أصناف','purchases_without_items'],['دفعات موردين بدون توزيع على فاتورة','supplier_payments_without_allocations'],['مرتجعات بدون حركة مخزون','returns_without_stock_movement'],['تعارض أرصدة فواتير الموردين','purchase_balance_mismatches'],['تطابق دفعات الموردين مع الصندوق','supplier_payment_cash_mismatches'],['توزيع دفعات الموردين بالكامل','supplier_payment_allocation_mismatches'],['سلامة الدفعات المقدمة واستخدامها','supplier_advance_invalid_balances']].map(([label,key])=><div key={key}><span>{label}</span><b className={Number(integrity[key]||0)===0?'good':'bad'}>{Number(integrity[key]||0)===0?uiText("سليم"):integrity[key]}</b></div>)}</div>}</div>}
 <div className="card securityIntro"><h2>{uiText("حماية النظام")}</h2><p>{uiText("الوصول الإداري يعتمد على Supabase Auth ودور الإدارة. كل عملية مالية مهمة يجب أن ترتبط بالمخزون أو الصندوق أو الذمم وسجل التدقيق حسب نوعها.")}</p></div>{err&&<div className="error" style={{marginTop:12}}>{err}</div>}<div className="tableWrap"><table><thead><tr><th>{uiText("العملية")}</th><th>{uiText("نوع السجل")}</th><th>{uiText("التاريخ والوقت")}</th><th>{uiText("التفاصيل")}</th></tr></thead><tbody>{logs.map(r=><tr key={r.id}><td>{actionLabel[r.action]||r.action||'—'}{r.sale_invoice_number&&<div style={{fontWeight:700}}>{uiText("فاتورة بيع رقم ")}{r.sale_invoice_number}</div>}</td><td>{r.entity_type||'—'}</td><td>{localDateTime(r.created_at)}</td><td className="auditDetails"><button type="button" className="auditDocBtn" title={uiText("فتح تفاصيل العملية")} aria-label={uiText("فتح تفاصيل العملية")} onClick={(e)=>{e.stopPropagation();setSelected({...r,details:{...(r.details||{}),...(r.sale_invoice_number?{invoice_number:r.sale_invoice_number}:{})}})}}><FileText size={18}/><span>{uiText("التفاصيل")}</span></button></td></tr>)}</tbody></table>{!logs.length&&!err&&<div className="emptyCart">{uiText("لا توجد عمليات مسجلة بعد.")}</div>}</div>{selected&&<AuditDetailsModal log={selected} close={()=>setSelected(null)} actionLabel={actionLabel}/>}</>}

function Login({onSignIn}){
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[err,setErr]=useState('');
 const [recoveryMessage,setRecoveryMessage]=useState('');
 const [requestRecovery,recoveryBusy]=useSingleSubmission(async()=>{
   setRecoveryMessage('');
   if(!email.trim()){setRecoveryMessage(uiText('أدخل بريد الحساب أولاً.'));return;}
   try{
     const {error}=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo:window.location.origin+'/'});
     setRecoveryMessage(uiText(error?'تعذّر إرسال طلب الاسترداد. حاول مجدداً.':'إذا كان البريد مرتبطاً بحساب فستصلك رسالة الاسترداد.'));
   }catch{setRecoveryMessage(uiText('تعذّر الاتصال بخدمة الاسترداد.'));}
 });
 const [passwordVisible,setPasswordVisible]=useState(false);
 const [animationRun,setAnimationRun]=useState(0);
 const [submitLogin,busy]=useSingleSubmission(async()=>{
  setErr('');
  const {error}=await onSignIn({email,password});
  if(error)setErr(error.message);
 });
 return <main className="publicLogin publicEmeraldLogin publicCapsuleGateway" dir={getSystemDirection()}>
  <a href="#home" className="publicBack">{uiText("العودة للموقع ")}<ChevronLeft size={17} aria-hidden="true"/></a>
  <div className="publicLoginStage">
   <div className="gatewayLayout">
    <div className="publicLoginIdentity">
     <img src="/logo.png" alt={CFG.name} width="80" height="80"/>
     <strong>{CFG.name}</strong>
    </div>
   <div className="gatewayFormStage">
   <div className="gatewayFrame" aria-hidden="true"/>
   <form className="publicLoginCard" onSubmit={e=>{e.preventDefault();submitLogin()}} aria-labelledby="admin-login-title">
    <div className="publicLoginFields">
     <h1 id="admin-login-title">{uiText("دخول الإدارة")}</h1>
     <label htmlFor="admin-login-email">{uiText("البريد الإلكتروني")}<span className="publicLoginField"><Mail size={18} aria-hidden="true"/><input id="admin-login-email" type="email" dir="ltr" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} required/></span></label>
     <label htmlFor="admin-login-password">{uiText("كلمة المرور")}<span className="publicLoginField"><ShieldCheck size={18} aria-hidden="true"/><input id="admin-login-password" type={passwordVisible?'text':'password'} dir="ltr" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required/><button type="button" className="gatewayPasswordToggle" aria-controls="admin-login-password" aria-pressed={passwordVisible} onClick={()=>setPasswordVisible(value=>!value)}>{passwordVisible?uiText("إخفاء"):uiText("إظهار")}</button></span></label>
     <button type="button" onClick={requestRecovery} disabled={busy||recoveryBusy}>{uiText("نسيت كلمة المرور")}</button><a href="/?workspace=recover">{uiText("استرداد بالبريد الاحتياطي")}</a><a href="/?workspace=staff">{uiText("دخول الموظفين والدعم")}</a>
     {recoveryMessage&&<p role="status">{recoveryMessage}</p>}
     {err&&<div className="error" role="alert">{err}</div>}
     <button className="publicPrimary" type="submit" disabled={busy}><span>{busy?uiText("جارٍ الدخول…"):uiText("الدخول إلى لوحة الإدارة")}</span><ChevronLeft size={18} aria-hidden="true"/></button>
    </div>
   </form>
   <div key={animationRun} className="gatewayAnimation" aria-hidden="true">
   <div className="publicLoginParticles">
    {Array.from({length:24},(_,i)=>{
     const side=Math.floor(i/6), step=(i%6)/5;
     const x=side===0?step*100:side===1?100:side===2?(1-step)*100:0;
     const y=side===0?0:side===1?step*100:side===2?100:(1-step)*100;
     return <i key={i} style={{'--particle-x':`${x}%`,'--particle-y':`${y}%`,'--particle-delay':`${550+(i%6)*48}ms`}}/>;
    })}
   </div>
   <div className="publicLoginCapsule" aria-hidden="true">
    <span className="publicCapsuleHalf publicCapsuleRight"><span>{CFG.name}</span></span>
    <span className="publicCapsuleHalf publicCapsuleLeft"><img src="/logo.png" alt=""/></span>
   </div>
   </div>
   </div>
   </div>
   <button type="button" className="gatewayReplay" onClick={()=>setAnimationRun(value=>value+1)}><RefreshCw size={15} aria-hidden="true"/>{uiText(" إعادة حركة الدخول")}</button>
  </div>
 </main>;
}
function AdminWelcome({owner,onContinue,startup=false}){
 const duration=4200;
 useEffect(()=>{
  if(!onContinue)return;
  const timer=window.setTimeout(onContinue,window.matchMedia('(prefers-reduced-motion: reduce)').matches?1000:duration);
  return()=>window.clearTimeout(timer);
 },[onContinue]);
 const moveLight=event=>{
  if(event.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const screen=event.currentTarget;
  const bounds=screen.getBoundingClientRect();
  screen.style.setProperty('--welcome-light-x',`${event.clientX-bounds.left}px`);
  screen.style.setProperty('--welcome-light-y',`${event.clientY-bounds.top}px`);
 };
 return <main className={startup?"publicLogin pharmacyWelcome startupWelcome":"publicLogin pharmacyWelcome"} dir="rtl" onPointerMove={moveLight} style={{'--welcome-duration':`${duration}ms`}}>
  <div className="pharmacyWelcomeScenery" aria-hidden="true"><i/><i/><i/></div>
  <div className="pharmacyWelcomeContent">
   <div className="pharmacyWelcomeEmblem" aria-hidden="true">
    <span className="pharmacyWelcomeHalo"/>
    <span className="pharmacyWelcomeSeal"/>
    <div className="welcomeOpeningCapsule"><i/><i/></div>
    <div className="welcomePellets">
     {Array.from({length:12},(_,i)=><i key={i} style={{'--angle':`${i*30}deg`,'--delay':`${640+i*32}ms`}}/>)}
    </div>
    <img src="/logo.png" alt="" width="108" height="108"/>
   </div>
   <div className="pharmacyWelcomeMessage" role="status">
    <h1>{startup?uiText("أهلاً بك في صيدلية عبدالهادي"):owner?<><span>{uiText("أهلاً بك، مديرنا")}</span><strong>{uiText("دكتور نصر")}</strong></>:uiText("أهلاً بك في إدارة الصيدلية")}</h1>
    {startup&&<p className="startupStatus">{uiText("جاري تشغيل النظام…")}</p>}
   </div>
  </div>
 </main>;
}

const ownerEmail='drnaser@pharmahadi.com';
const isAdminSession=session=>session?.user?.email===ownerEmail||session?.user?.app_metadata?.role==='admin'||['system_owner','system_admin'].includes(session?.user?.app_metadata?.system_role);

function Root(){
 useSystemLanguage();
 const recovery=React.useSyncExternalStore(managerRecovery.subscribe,managerRecovery.getState,managerRecovery.getState);
 useEffect(()=>{
   if(recovery!=='pending')return;
   const timer=setTimeout(()=>managerRecovery.timeout(),12000);
   return ()=>clearTimeout(timer);
 },[recovery]);
 const finishRecovery=()=>{
   managerRecovery.reset();window.history.replaceState(null,'',window.location.pathname+'#admin');
 };
 const [session,setSession]=useState(null);
 const [checked,setChecked]=useState(false);
 const [opening,setOpening]=useState(true);
 useEffect(()=>{const timer=setTimeout(()=>setOpening(false),850);return()=>clearTimeout(timer);},[]);
 const [welcome,setWelcome]=useState(false);
 const signingIn=useRef(false);
 const continueToAdmin=React.useCallback(()=>setWelcome(false),[]);

 useEffect(()=>{
  let alive=true;
  if(!supabase){setChecked(true);return;}
  (async()=>{
   const {data}=await supabase.auth.getSession();
   let current=data?.session||null;
   if(current?.user?.email===ownerEmail&&current.user.app_metadata?.role!=='admin'){
    try{const result=await supabase.auth.refreshSession();current=result.data?.session||current}catch{}
   }
   if(alive){setSession(current);setChecked(true);}
  })();
  const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,current)=>{
   if(!signingIn.current)setSession(current);
   if(!current)setWelcome(false);
  });
  return()=>{alive=false;subscription.unsubscribe()};
 },[]);

 const signIn=async credentials=>{
  signingIn.current=true;
  try{
   const result=await supabase.auth.signInWithPassword(credentials);
   if(!result.error){
    setWelcome(isAdminSession(result.data?.session));
    setSession(result.data?.session||null);
   }
   return result;
  }finally{signingIn.current=false;}
 };
 if(recovery==='ready')return <RecoveryPasswordForm auth={supabase.auth} enabled recoveryState={recovery} onDone={finishRecovery} onRestart={finishRecovery}/>;
 if(recovery==='pending')return <Splash/>;
 if(recovery==='failed'||recovery==='invalid')return <main className="login"><p role="alert">{uiText("تعذّر التحقق من رابط الاسترداد.")}</p><button onClick={finishRecovery}>{uiText("العودة إلى الدخول")}</button></main>;
 if(!checked||(opening&&isAdminSession(session)))return <AdminWelcome startup/>;
 if(isAdminSession(session)){
  if(welcome)return <AdminWelcome owner={session.user.email===ownerEmail} onContinue={continueToAdmin}/>;
  return <Admin onLogout={()=>supabase.auth.signOut()}/>;
 }
 return <CustomerOrLogin onSignIn={signIn}/>;
}
function CustomerOrLogin({onSignIn}){
 const [login,setLogin]=useState(()=>location.hash==='#admin');
 useEffect(()=>{
  const sync=()=>{setLogin(location.hash==='#admin');if(location.hash==='#admin'||location.hash==='#home')window.scrollTo(0,0)};
  window.addEventListener('hashchange',sync);
  return()=>window.removeEventListener('hashchange',sync);
 },[]);
 return login?<Login onSignIn={onSignIn}/>:<Customer/>;
}
createRoot(document.getElementById('root')).render(<><AppErrorBoundary>{workspace==='staff'?<Staff Shell={Admin}/>:['recover','mail'].includes(workspace)?<Recovery/>:<Root/>}</AppErrorBoundary><SmartToastHost/></>);


:uiText("ل.س")}</span></div><div><b>{uiText("حسم الأصناف المستقل")}</b><span>{money((detail.items||[]).reduce((a,x)=>a+Number(x.line_discount_amount||0),0))} {detail.currency==='USD'?'<span>{money(detail.discount_amount||0)} {detail.currency==='USD'?'$':uiText("ل.س")}{detail.discount_type==='percent'&&Number(detail.discount_value)>0?` (${money(detail.discount_value)}٪)`:''}</span></div><div><b>{uiText("بعد الخصم")}</b><span><strong>{money(detail.total)} {detail.currency==='USD'?'$':uiText("ل.س")}</strong></span></div><div><b>{uiText("المدفوع")}</b><span>{money(detail.paid_amount||0)} {detail.currency==='USD'?'$':uiText("ل.س")}</span></div><div><b>{uiText("المتبقي")}</b><span className={Number(detail.due_amount)>0?'dangerText':''}>{money(detail.due_amount||0)} {detail.currency==='USD'?'$':uiText("ل.س")}</span></div><div><b>{uiText("حالة الدفع")}</b><span>{detail.payment_status==='paid'?uiText("مدفوعة بالكامل"):Number(detail.paid_amount||0)>0?uiText("مدفوعة جزئياً"):uiText("غير مدفوعة")}</span></div></div><h3>{uiText("الأصناف")}</h3><p className="muted">{uiText("تعديل عملة المبيع فقط، دون تغيير السعر الرقمي أو الكمية أو المدفوعات. تعتمد نقطة البيع سعر الصرف الحالي.")}</p><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الباركود")}</th><th>{uiText("المادة الفعالة")}</th><th>{uiText("الكمية")}</th><th>{uiText("البونص")}</th><th>{uiText("إجمالي الداخل")}</th><th>{uiText("سعر الشراء (")}{detail.currency==='USD'?'$':uiText("ل.س")})</th><th>{uiText("سعر المبيع")}</th><th>{uiText("عملة المبيع")}</th><th>{uiText("الصلاحية")}</th></tr></thead><tbody>{(detail.items||[]).map(x=><tr key={x.id}><td>{latinDigits(x.product_name)}</td><td>{latinDigits(x.barcode||'—')}</td><td>{x.active_ingredient||'—'}</td><td>{x.quantity}</td><td>{x.bonus_quantity||0}</td><td>{money(Number(x.quantity||0)+Number(x.bonus_quantity||0))}</td><td>{money(x.purchase_price)} {detail.currency==='USD'?' {x.sale_currency==='USD'?'$':uiText("ل.س")}</td><td><div className="purchaseDetailCurrencyEdit"><select aria-label={`عملة بيع ${x.product_name}`} disabled={detailCurrencySaving!==null} value={detailCurrencyDrafts[x.id]||x.sale_currency||'SYP'} onChange={e=>setDetailCurrencyDrafts(v=>({...v,[x.id]:e.target.value}))}><option value="SYP">{uiText("ليرة سورية")}</option><option value="USD">{uiText("دولار USD")}</option></select><button type="button" className="secondaryAction" disabled={detailCurrencySaving!==null||(detailCurrencyDrafts[x.id]||x.sale_currency||'SYP')===(x.sale_currency||'SYP')} onClick={()=>saveDetailSaleCurrency(x)}>{detailCurrencySaving===x.id?uiText("جارٍ الحفظ…"):uiText("حفظ العملة")}</button></div></td><td>{x.expiry_date||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("وصول استلام الدفعات")}</h3><div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ")}</th><th>{uiText("رقم وصل الاستلام")}</th></tr></thead><tbody>{(detail.payments||[]).map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{getReceipt(p.notes)||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("دفعات الفاتورة")}</h3>{(detail.payments||[]).length?<div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ والساعة")}</th><th>{uiText("المحسوم من الفاتورة")}</th><th>{uiText("إجمالي الدفعة الأصلية")}</th><th>{uiText("سعر الصرف")}</th><th>{uiText("طريقة الدفع")}</th><th>{uiText("ملاحظات")}</th></tr></thead><tbody>{detail.payments.map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{p.from_advance&&<small className="supplierCreditBadge">{uiText("مستخدم من دفعة مقدمة")}</small>}{Number(p.advance_created)>0&&<small className="supplierCreditBadge">{uiText("رصيد زائد ")}{supplierMoney(p.advance_created)}</small>}{supplierMoney(p.amount)} {detail.currency==='USD'?'$':uiText("ل.س")}</td><td>{supplierMoney(p.tender_amount??p.amount)} {(p.tender_currency||p.currency||detail.currency)==='USD'?'$':uiText("ل.س")}<small>{uiText("قد تكون موزعة على عدة فواتير")}</small></td><td>{supplierMoney(p.tender_fx_rate??p.fx_rate)}</td><td>{p.payment_method==='cash'?uiText("نقداً — خرج من الصندوق"):uiText("طريقة أخرى")}</td><td>{p.notes||'—'}</td></tr>)}</tbody></table></div>:<div className="emptyCart">{uiText("لم تسجل دفعة لهذه الفاتورة.")}</div>}<div className="purchaseAuditNote">{uiText("الدفع النقدي المسجل هنا مرتبط بحركة خروج من الصندوق وسجل التدقيق عبر نظام المحاسبة.")}</div></Modal>}
 </>}

function Customers(){
 const [rows,setRows]=useState([]),[selected,setSelected]=useState(null),[busy,setBusy]=useState(false),[q,setQ]=useState('');
 const load=async()=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_customer_profiles');if(error)throw error;setRows(data||[])}catch(e){notify(e.message||'تعذر تحميل العملاء')}finally{setBusy(false)}};
 useEffect(()=>{load()},[]);
 const open=async r=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_customer_history',{p_customer_id:r.id});if(error)throw error;setSelected(data)}catch(e){notify(e.message||'تعذر تحميل سجل العميل')}finally{setBusy(false)}};
 const filtered=rows.filter(r=>(`${r.name||''} ${r.phone||''} ${r.address||''}`).toLowerCase().includes(q.toLowerCase()));
 return <><PageHead title={uiText("العملاء")} sub={uiText("ملفات العملاء، الطلبات السابقة وإجمالي الإنفاق")} refresh={load}/><div className="toolbar"><div className="search"><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder={uiText("ابحث بالاسم أو الهاتف…")}/></div></div><div className="tableWrap"><table><thead><tr><th>{uiText("الاسم")}</th><th>{uiText("الهاتف")}</th><th>{uiText("الطلبات")}</th><th>{uiText("إجمالي المشتريات")}</th><th>{uiText("آخر طلب")}</th><th>{uiText("الملف")}</th></tr></thead><tbody>{filtered.map(r=><tr key={r.id}><td><b>{r.name||'—'}</b><small>{r.address||''}</small></td><td>{r.phone||'—'}</td><td>{r.orders_count||0}</td><td>{money(r.total_spent)}{uiText(" ل.س")}</td><td>{r.last_order_at?localDateTime(r.last_order_at):'—'}</td><td><button className="iconBtn" onClick={()=>open(r)}><FileText/></button></td></tr>)}</tbody></table>{!filtered.length&&<div className="emptyCart">{uiText("لا يوجد عملاء مطابقون.")}</div>}</div>{selected&&<Modal onClose={()=>setSelected(null)} title={`ملف العميل: ${selected.customer?.name||'—'}`}><div className="detailGrid"><div><b>{uiText("الهاتف")}</b><span>{selected.customer?.phone||'—'}</span></div><div><b>{uiText("العنوان")}</b><span>{selected.customer?.address||'—'}</span></div></div><h3>{uiText("الطلبات السابقة")}</h3>{(selected.orders||[]).length?<div className="tableWrap"><table><thead><tr><th>{uiText("الطلب")}</th><th>{uiText("التاريخ")}</th><th>{uiText("الحالة")}</th><th>{uiText("الإجمالي")}</th></tr></thead><tbody>{selected.orders.map(o=><tr key={o.id}><td>{o.public_code||String(o.id).slice(0,8)}</td><td>{localDateTime(o.created_at)}</td><td>{o.status}</td><td>{money(o.total)}{uiText(" ل.س")}</td></tr>)}</tbody></table></div>:<div className="emptyCart">{uiText("لا توجد طلبات سابقة.")}</div>}</Modal>}</>}

async function readPages(query){
 const pageSize=500;
 const rows=[];
 for(let offset=0;;offset+=pageSize){
  const {data,error}=await query(offset,offset+pageSize-1);
  if(error)throw error;
  const page=Array.isArray(data)?data:[];
  rows.push(...page);
  if(page.length<pageSize)return rows;
 }
}

function SmartInventory(){
 const [reorder,setReorder]=useState([]),[batches,setBatches]=useState([]),[loading,setLoading]=useState(false),[disposal,setDisposal]=useState(null),[countOpen,setCountOpen]=useState(false),[countId,setCountId]=useState(null),[items,setItems]=useState([]),[qtyDrafts,setQtyDrafts]=useState({}),[productQ,setProductQ]=useState(''),[productResults,setProductResults]=useState([]),[scanOpen,setScanOpen]=useState(false),[selectedProduct,setSelectedProduct]=useState(null),[lastCountResult,setLastCountResult]=useState(null);
 const [loadErrors,setLoadErrors]=useState([]),[searchState,setSearchState]=useState('idle');
 const searchInput=useRef(null);
 const [countProduct,setCountProduct]=useState(null);
 const countSession=useRef(null);
 const load=async()=>{
  setLoading(true);
  setLoadErrors([]);
  const today=new Date();
  const expiryLimit=new Date(today);
  expiryLimit.setDate(today.getDate()+30);
  const sections=[
   ['اقتراحات إعادة الطلب',()=>readPages((from,to)=>supabase.rpc('admin_reorder_recommendations')
    .gt('reorder_level',0).order('current_stock').order('product_name').order('product_id').range(from,to)),setReorder],
   ['الدفعات المنتهية والقريبة من الانتهاء',()=>readPages((from,to)=>supabase.rpc('admin_get_inventory')
    .gt('quantity',0).lte('expiry_date',localDateKey(expiryLimit)).order('expiry_date').order('batch_id').range(from,to)),setBatches],
   ['نتيجة آخر جرد',async()=>{
    const {data,error}=await supabase.rpc('admin_latest_inventory_count_result');
    if(error)throw error;
    return data;
   },setLastCountResult]
  ];
  const results=await Promise.allSettled(sections.map(async([,fetchSection,update])=>update(await fetchSection())));
  setLoadErrors(results.flatMap((result,i)=>result.status==='rejected'
   ? [sections[i][0]+' — '+(result.reason?.message||'تعذر التحميل')] : []));
  setLoading(false);
 };
 useEffect(()=>{load()},[]);

 const selectProduct=product=>{
  setSelectedProduct(product);
  setProductQ(product.barcode||product.name||'');
  setProductResults([]);
  setSearchState('idle');
 };
 const changeProductQuery=value=>{
  setSelectedProduct(null);
  setProductQ(value);
  setProductResults([]);
  setSearchState(value.trim()?'loading':'idle');
 };
 useEffect(()=>{
  const q=productQ.trim();
  if(!q||selectedProduct)return;
  let current=true;
  const timer=setTimeout(async()=>{
   try{
    const {data,error}=await supabase.rpc('admin_search_inventory_products',{p_query:q});
    if(error)throw error;
    if(!current)return;
    const rows=Array.isArray(data)?data:[];
    setProductResults(rows);
    setSearchState(rows.length?'ready':'empty');
    const barcodeCandidate=q.length>=4&&/^[0-9A-Za-z_-]+$/.test(q);
    if(barcodeCandidate&&rows.length){
     const exact=rows.find(row=>row.barcode===q);
     if(exact){selectProduct(exact);return;}
     const {data:id}=await supabase.rpc('admin_resolve_product_barcode',{p_barcode:q});
     if(current&&id){
      const match=rows.find(row=>row.id===id);
      if(match)selectProduct(match);
     }
    }
   }catch(error){
    if(current)setSearchState('error');
   }
  },150);
  return()=>{current=false;clearTimeout(timer)};
 },[productQ,selectedProduct]);
 const handleProductSearchKeyDown=e=>{
  if(e.key==='Enter'){
   e.preventDefault();
   if(productResults.length)selectProduct(productResults[0]);
  }
 };
 const startScan=async()=>{if(!('BarcodeDetector' in window))return notify('المتصفح لا يدعم تصوير الباركود. أدخل الباركود في البحث أو استخدم قارئ باركود USB.');setScanOpen(true);try{const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});const video=document.getElementById('smartBarcodeVideo');video.srcObject=stream;await video.play();const detector=new BarcodeDetector({formats:['ean_13','ean_8','code_128','upc_a','upc_e']});const id=setInterval(async()=>{if(!document.getElementById('smartBarcodeVideo')){stream.getTracks().forEach(t=>t.stop());clearInterval(id);return}try{const codes=await detector.detect(video);if(codes[0]?.rawValue){clearInterval(id);stream.getTracks().forEach(t=>t.stop());setScanOpen(false);changeProductQuery(codes[0].rawValue)}}catch{}},450)}catch{setScanOpen(false);notify('تعذر تشغيل الكاميرا. تحقق من صلاحيتها.')}};
 const startingCountLock=useRef(false);
 const startCount=async product=>{
  if(startingCountLock.current)return;
  startingCountLock.current=true;
  try{
   await openCount(product);
  }finally{
   startingCountLock.current=false;
  }
 };
 const openCount=async product=>{
  const productId=product?.id??null;
  if(!countSession.current||countSession.current.productId!==productId){
   const rpc=product?'admin_start_product_inventory_count':'admin_start_inventory_count';
   const args=product
    ? {p_product_id:product.id,p_notes:`جرد منفرد: ${product.name}`}
    : {p_notes:'جرد شامل'};
   const {data,error}=await supabase.rpc(rpc,args);
   if(error)throw error;
   if(!data)throw new Error('تعذر إنشاء جلسة الجرد');
   countSession.current={id:data,productId};
  }
  const id=countSession.current.id;
  const rows=await readPages((from,to)=>supabase.rpc('admin_inventory_count_items',{p_count_id:id})
   .order('product_name').order('id').range(from,to));
  if(!rows.length)throw new Error('لا توجد مواد ضمن جلسة الجرد');
  setCountId(id);
  setCountProduct(product);
  setItems(rows);
  setQtyDrafts(Object.fromEntries(rows.map(row=>[row.id,row.actual_quantity==null?'':String(row.actual_quantity)])));
  setCountOpen(true);
 };
 const [startProductCount,startingProductCount]=useSingleSubmission(async()=>{
  if(selectedProduct)await startCount(selectedProduct);
 });
 const [startFullCount,startingFullCount]=useSingleSubmission(async()=>{
  await startCount(null);
 });
 const startingCount=startingProductCount||startingFullCount;
 const setActualDraft=(it,v)=>{if(!/^\d*(?:\.\d*)?$/.test(v))return;setQtyDrafts(d=>({...d,[it.id]:v}));setItems(x=>x.map(i=>i.id===it.id?{...i,actual_quantity:v===''?null:Number(v),difference:v===''?null:Number(v)-Number(i.expected_quantity||0)}:i))};
 const saveActual=async(it)=>{const raw=qtyDrafts[it.id]??'';if(raw==='')return false;const n=Number(raw);if(!Number.isFinite(n)||n<0)return false;const {error}=await supabase.rpc('admin_set_inventory_count_actual',{p_item_id:it.id,p_actual:n});if(error){notify(error.message);return false}return true};
 const [complete,completingCount]=useSingleSubmission(async()=>{if(items.some(x=>{const value=qtyDrafts[x.id]??'';return value===''||!Number.isFinite(Number(value))||Number(value)<0}))return notify('أدخل الكمية الفعلية لكل منتج. الصفر مسموح.');try{for(let i=0;i<items.length;i+=8){const saved=await Promise.all(items.slice(i,i+8).map(saveActual));if(saved.includes(false))throw new Error('تعذر حفظ إحدى كميات الجرد');}const {data,error}=await supabase.rpc('admin_complete_inventory_count',{p_count_id:countId});if(error)throw error;countSession.current=null;setCountOpen(false);const readResult=async(name)=>{try{return await supabase.rpc(name,{p_count_id:countId})}catch(error){return {error}}};const [result,salesSnap]=await Promise.all([readResult('admin_inventory_count_result'),readResult('admin_inventory_count_sales_summary')]);const salesRows=Array.isArray(salesSnap.data)?salesSnap.data:[];const salesMap=new Map(salesRows.map(x=>[x.product_id,x]));if(result.error){console.warn('تعذر جلب نتيجة الجرد المحفوظة:',result.error.message);const fallbackRows=items.reduce((acc,it)=>{const key=it.product_id||it.batch_id||it.id;const before=Number(it.expected_quantity||0);const after=Number(it.actual_quantity||0);const existing=acc.find(x=>x.product_id===key);if(existing){existing.before_quantity+=before;existing.after_quantity+=after;existing.expected_after_sales=Math.max(0,existing.before_quantity-Number(existing.sold_quantity||0));existing.difference=existing.after_quantity-existing.expected_after_sales;existing.result=existing.difference===0?'matched':existing.difference<0?'shortage':'surplus';existing.batch_count+=1}else{const snap=salesMap.get(key)||{};const sold=Number(snap.sold_quantity||0);const expected=Math.max(0,before-sold);const difference=after-expected;acc.push({product_id:key,product_name:it.product_name,barcode:it.barcode||'',before_quantity:before,sold_quantity:sold,sales_value:Number(snap.sales_value||0),invoice_count:Number(snap.invoice_count||0),expected_after_sales:expected,after_quantity:after,difference,result:difference===0?'matched':difference<0?'shortage':'surplus',batch_count:1})}return acc},[]);setLastCountResult({count_id:countId,mode:countProduct?'single_product':'full',completed_at:new Date().toISOString(),summary:{total:fallbackRows.length,matched:fallbackRows.filter(x=>x.result==='matched').length,shortage:fallbackRows.filter(x=>x.result==='shortage').length,surplus:fallbackRows.filter(x=>x.result==='surplus').length,net_difference:fallbackRows.reduce((a,x)=>a+x.difference,0),sales_value:fallbackRows.reduce((a,x)=>a+Number(x.sales_value||0),0)},rows:fallbackRows})}else{const payload=result.data||null;if(payload?.rows){payload.rows=payload.rows.map(x=>({...x,sales_value:Number(salesMap.get(x.product_id)?.sales_value||0),invoice_count:Number(salesMap.get(x.product_id)?.invoice_count||0)}));payload.summary={...(payload.summary||{}),sales_value:payload.rows.reduce((a,x)=>a+Number(x.sales_value||0),0)}}setLastCountResult(payload)}setCountOpen(false);setSelectedProduct(null);setProductQ('');setItems([]);setQtyDrafts({});await load();notify('تم اعتماد الجرد');window.scrollTo({top:0,behavior:'smooth'});}catch(e){notify(e.message||'تعذر اعتماد الجرد')}});
 const [disposeStock,disposingStock]=useSingleSubmission(async()=>{if(!disposal)return;const {error}=await supabase.rpc('admin_dispose_stock',{p_batch_id:disposal.id,p_quantity:Number(disposal.quantity),p_reason:disposal.reason||'تالف/منتهي الصلاحية'});if(error)return notify(error.message);setDisposal(null);await load()});
 const today=localDateKey(new Date());
 const exp=batches.filter(x=>x.expiry_date>=today);
 const expired=batches.filter(x=>x.expiry_date<today);
 const resultRows=lastCountResult?.rows||[], resultSummary=lastCountResult?.summary||{};
 const resultLabel=(r)=>r==='matched'?'مطابق':r==='shortage'?'نقص':'زيادة';
 const resultClass=(r)=>r==='matched'?'good':r==='shortage'?'bad':'warn';
 return <><PageHead title={uiText("المخزون الذكي")} sub={uiText("إعادة الطلب + جرد كامل أو جرد منتج واحد بالاسم أو الباركود")} refresh={load} actions={<><button className="secondaryAction" onClick={()=>searchInput.current?.focus()}>{uiText("جرد منتج محدد")}</button><button className="primary" onClick={startFullCount} disabled={startingCount||completingCount}><Sparkles/> {startingFullCount?uiText("جارٍ بدء الجرد…"):uiText("جرد شامل")}</button></>}/><div className="card singleCountBox"><div className="cardHead"><div><h2>{uiText("🔎 جرد منتج محدد")}</h2><p>{uiText("ابحث باسم الدواء أو المادة الفعالة أو امسح الباركود ثم اعمل جرد لهذا المنتج فقط.")}</p></div><ScanLine/></div><div className="search"><Search/><input ref={searchInput} value={productQ} onChange={e=>changeProductQuery(e.target.value)} disabled={startingCount||completingCount} onKeyDown={handleProductSearchKeyDown} placeholder={uiText("اسم الدواء أو المادة الفعالة أو الباركود…")} autoComplete="off"/><button className="scanBtn" onClick={startScan}><ScanLine/>{uiText(" باركود")}</button></div>{searchState==='loading'&&<p role="status">{uiText("جارٍ البحث…")}</p>}{searchState==='empty'&&<p>{uiText("ما في منتج مطابق للبحث.")}</p>}{searchState==='error'&&<p role="alert">{uiText("تعذر البحث. أعد إدخال الاسم أو الباركود.")}</p>}{productResults.length&&!selectedProduct?<div className="smartSearchResults">{productResults.map(p=><button key={p.id} disabled={startingCount||completingCount} onClick={()=>selectProduct(p)}><b>{p.name}</b><span>{p.active_ingredient||'—'} • {p.barcode||'بدون باركود'}{uiText(" • الرصيد ")}{money(p.stock)}</span></button>)}</div>:null}{selectedProduct&&<div className="selectedProduct"><div><b>{selectedProduct.name}</b><span>{selectedProduct.barcode||'—'}{uiText(" • الرصيد الحالي ")}{money(selectedProduct.stock)}{uiText(" • إجمالي الداخل ")}{money(selectedProduct.total_received||0)}{uiText(" • إجمالي المبيع ")}{money(selectedProduct.total_sold||0)}</span></div><button className="primary" onClick={startProductCount} disabled={startingCount||completingCount}>{startingProductCount?uiText("جارٍ بدء الجرد…"):uiText("بدء جرد هذا المنتج")}</button><button className="secondaryAction" disabled={startingCount||completingCount} onClick={()=>changeProductQuery('')}>{uiText("إلغاء")}</button></div>}</div>{loadErrors.length>0&&<div className="error" role="alert">{loadErrors.join(" | ")}</div>}{lastCountResult&&<div className="card smartCountResultCard"><div className="cardHead"><div><h2>{uiText("📋 نتيجة آخر جرد")}</h2><p>{lastCountResult.mode==='single_product'?uiText("جرد منتج محدد"):uiText("جرد شامل")}{uiText(" • المباع = إجمالي ما بيع من جميع دفعات المنتج خلال فترة الجرد • بدأ ")}{localDateTime(lastCountResult.started_at)}{uiText(" • اعتمد ")}{localDateTime(lastCountResult.completed_at)}</p></div><span className="activePill">{uiText("تم الاعتماد")}</span></div><div className="smartCountSummary"><div><span>{uiText("المواد المجردة")}</span><b>{resultSummary.total||0}</b></div><div><span>{uiText("مطابق")}</span><b className="good">{resultSummary.matched||0}</b></div><div><span>{uiText("نقص")}</span><b className="bad">{resultSummary.shortage||0}</b></div><div><span>{uiText("زيادة")}</span><b className="warn">{resultSummary.surplus||0}</b></div><div><span>{uiText("صافي الفرق")}</span><b className={Number(resultSummary.net_difference||0)===0?'good':Number(resultSummary.net_difference||0)<0?'bad':'warn'}>{money(resultSummary.net_difference||0)}</b></div><div><span>{uiText("إجمالي قيمة المبيعات")}</span><b>{money(resultSummary.sales_value||0)}{uiText(" ل.س")}</b></div></div><div className="tableWrap smartCountResultTable"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("قبل الجرد")}</th><th>{uiText("إجمالي المباع أثناء الجرد")}</th><th>{uiText("قيمة المبيعات")}</th><th>{uiText("المتوقع بعد البيع")}</th><th>{uiText("الفعلي بعد الجرد")}</th><th>{uiText("الفرق")}</th><th>{uiText("النتيجة")}</th></tr></thead><tbody>{resultRows.map(r=><tr key={r.product_id}><td><b>{r.product_name}</b><small>{r.barcode||'بدون باركود'}{Number(r.batch_count)>1?` • ${r.batch_count} دفعات`:''}</small></td><td>{money(r.before_quantity)}</td><td><b className="soldCount">{money(r.sold_quantity||0)}</b></td><td><b>{money(r.sales_value||0)}{uiText(" ل.س")}</b><small>{Number(r.invoice_count||0)}{uiText(" فاتورة")}</small></td><td>{money(r.expected_after_sales||0)}</td><td>{money(r.after_quantity)}</td><td className={Number(r.difference)===0?'':Number(r.difference)<0?'bad':'warn'}>{Number(r.difference)>0?'+':''}{money(r.difference)}</td><td><span className={`resultPill ${resultClass(r.result)}`}>{resultLabel(r.result)}</span></td></tr>)}</tbody></table>{!resultRows.length&&<div className="emptyCart">{uiText("لا توجد مواد ضمن نتيجة هذا الجرد.")}</div>}</div></div>}<div className="kpis"><Card title={uiText("بحاجة لإعادة طلب")} value={reorder.length} icon={AlertTriangle} alert/><Card title={uiText("تنتهي خلال 30 يوم")} value={exp.length} icon={CalendarClock} alert/><Card title={uiText("دفعات منتهية")} value={expired.length} icon={AlertCircle} alert/><Card title={uiText("اقتراحات شراء")} value={`${money(reorder.reduce((a,x)=>a+Number(x.estimated_cost||0),0))} ل.س`} icon={Truck}/></div><div className="dashboardGrid"><div className="card"><div className="cardHead"><h2>{uiText("🛒 اقتراحات إعادة الطلب")}</h2></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("المتوفر")}</th><th>{uiText("الحد")}</th><th>{uiText("اقترح")}</th><th>{uiText("التكلفة")}</th><th>{uiText("المورد")}</th></tr></thead><tbody>{reorder.map(x=><tr key={x.product_id}><td><b>{x.product_name}</b><small>{x.barcode||''}</small></td><td>{money(x.current_stock)}</td><td>{money(x.reorder_level)}</td><td>{money(x.suggested_quantity)}</td><td>{money(x.estimated_cost)}{uiText(" ل.س")}</td><td>{x.suggested_supplier||'—'}</td></tr>)}</tbody></table></div></div><div className="card"><div className="cardHead"><h2>{uiText("♻️ منتهٍ / تالف")}</h2></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الصلاحية")}</th><th>{uiText("الكمية")}</th><th></th></tr></thead><tbody>{expired.slice(0,30).map(x=><tr key={x.batch_id}><td>{x.name||'—'}</td><td>{x.expiry_date}</td><td>{money(x.quantity)}</td><td><button className="dangerBtn" onClick={()=>setDisposal({id:x.batch_id,quantity:1,reason:'منتهي الصلاحية'})}>{uiText("إتلاف")}</button></td></tr>)}</tbody></table></div></div></div>{scanOpen&&<div className="modal"><div className="modalBox"><button className="x" onClick={()=>setScanOpen(false)}>×</button><h2>{uiText("تصوير باركود الجرد")}</h2><video id="smartBarcodeVideo" className="barcodeVideo" playsInline/><p className="muted">{uiText("وجّه الكاميرا نحو باركود المنتج.")}</p></div></div>}{countOpen&&<Modal onClose={()=>{if(!completingCount)setCountOpen(false)}} title={countProduct?`جرد: ${countProduct.name}`:uiText("جرد المخزون")}><p className="muted">{uiText("أدخل الكمية الفعلية لكل منتج. النظام يجمع رصيد دفعات المنتج تلقائياً.")}</p><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الرصيد بالنظام")}</th><th>{uiText("الموجود الفعلي على الرف")}</th><th>{uiText("الفرق")}</th><th>{uiText("إجمالي المبيع")}</th><th>{uiText("قيمة المبيعات")}</th></tr></thead><tbody>{items.map(it=><tr key={it.id}><td><b>{it.product_name}</b><small>{it.barcode||''}</small></td><td>{money(it.expected_quantity)}</td><td><input className="qtyInput smartCountQty" inputMode="decimal" type="text" min="0" value={qtyDrafts[it.id]??''} onChange={e=>setActualDraft(it,e.target.value)} disabled={completingCount} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();e.currentTarget.blur()}}} placeholder="0" aria-label={`الكمية الفعلية لـ ${it.product_name}`}/></td><td>{it.actual_quantity==null?'—':money(it.difference)}</td><td>{countProduct?money(countProduct.total_sold||0):'—'}</td><td>{countProduct?money(countProduct.total_sold_value||0)+' ل.س':'—'}</td></tr>)}</tbody></table></div><button className="primary full" onClick={complete} disabled={completingCount}>{completingCount?uiText("جارٍ اعتماد الجرد…"):uiText("اعتماد الجرد")}</button></Modal>}{disposal&&<Modal onClose={()=>setDisposal(null)} title={uiText("تسجيل إتلاف")}><label>{uiText("الكمية")}<input type="number" min="0.01" value={disposal.quantity} onChange={e=>setDisposal({...disposal,quantity:e.target.value})}/></label><label>{uiText("السبب")}<textarea value={disposal.reason} onChange={e=>setDisposal({...disposal,reason:e.target.value})}/></label><button className="primary full" onClick={disposeStock} disabled={disposingStock||loading}>{uiText("حفظ الإتلاف")}</button></Modal>}</>}

function Returns(){
 const [rows,setRows]=useState([]),[saleItemId,setSaleItemId]=useState(''),[qty,setQty]=useState(1),[reason,setReason]=useState('مرتجع من الزبون'),[showCustomer,setShowCustomer]=useState(false),[showSupplier,setShowSupplier]=useState(false),[saleItems,setSaleItems]=useState([]),[returnOptions,setReturnOptions]=useState([]),[supplierPurchase,setSupplierPurchase]=useState(''),[supplierMode,setSupplierMode]=useState('count_1'),[supplierSelected,setSupplierSelected]=useState([]),[supplierReason,setSupplierReason]=useState('مرتجع إلى المورد');
 const load=async()=>{const [r,s,o]=await Promise.all([supabase.rpc('admin_return_list'),supabase.rpc('admin_list_sale_items'),supabase.rpc('admin_supplier_return_options')]);if(r.error)throw r.error;if(s.error)throw s.error;if(o.error)throw o.error;setRows(r.data||[]);setSaleItems(s.data||[]);setReturnOptions(o.data||[])};useEffect(()=>{load().catch(e=>notify(e.message))},[]);
 const [customerReturn,savingCustomerReturn]=useSingleSubmission(async()=>{const n=Number(qty);if(!saleItemId)return notify('اختر صنف البيع');if(!Number.isFinite(n)||n<=0)return notify('أدخل كمية موجبة');try{const {error}=await supabase.rpc('admin_customer_return',{p_sale_item_id:saleItemId,p_quantity:n,p_reason:reason});if(error)throw error;setShowCustomer(false);setSaleItemId('');setQty(1);await load();notify('تم تسجيل مرتجع الزبون وإعادة الكمية للدفعة')}catch(e){notify(e.message||'تعذر تسجيل المرتجع')}});
 const purchases=[...new Map(returnOptions.map(x=>[x.purchase_id,x])).values()];
 const purchaseItems=returnOptions.filter(x=>x.purchase_id===supplierPurchase);
 const toggleItem=(item)=>{setSupplierSelected(cur=>{const exists=cur.find(x=>x.batch_id===item.batch_id);if(exists)return cur.filter(x=>x.batch_id!==item.batch_id);return [...cur,{batch_id:item.batch_id,quantity:1}]})};
 const selectedCount=supplierSelected.length;
 const [supplierReturn,savingSupplierReturn]=useSingleSubmission(async()=>{if(!supplierPurchase)return notify('اختر فاتورة الشراء');if(supplierMode!=='full'&&selectedCount===0)return notify('حدد منتجاً واحداً على الأقل');if(['count_1','count_2','count_3'].includes(supplierMode)&&selectedCount!==Number(supplierMode.split('_')[1]))return notify(`يجب تحديد ${Number(supplierMode.split('_')[1])} منتج`);const items=supplierSelected.map(x=>({...x,quantity:Number(x.quantity)}));if(items.some(x=>!Number.isFinite(x.quantity)||x.quantity<=0))return notify('كل كمية مرتجع يجب أن تكون موجبة');try{const {error}=await supabase.rpc('admin_supplier_return_bundle',{p_purchase_id:supplierPurchase,p_mode:supplierMode,p_items:items,p_reason:supplierReason});if(error)throw error;setShowSupplier(false);setSupplierPurchase('');setSupplierSelected([]);setSupplierMode('count_1');await load();notify('تم تسجيل مرتجع المورد وتحديث المخزون')}catch(e){notify(e.message||'تعذر تسجيل مرتجع المورد')}});
 return <><PageHead title={uiText("المرتجعات")} sub={uiText("مرتجع من الزبون أو مرتجع إلى المورد مع تحديث المخزون والتدقيق")} refresh={load} actions={<><button className="primary" onClick={()=>setShowCustomer(true)}>{uiText("مرتجع زبون")}</button><button className="secondaryAction" onClick={()=>setShowSupplier(true)}>{uiText("مرتجع للمورد")}</button></>}/><div className="tableWrap"><table><thead><tr><th>{uiText("النوع")}</th><th>{uiText("الدواء")}</th><th>{uiText("الكمية")}</th><th>{uiText("القيمة")}</th><th>{uiText("السبب")}</th><th>{uiText("التاريخ")}</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td>{r.return_type==='customer'?uiText("من الزبون"):uiText("إلى المورد")}</td><td>{r.product_name}</td><td>{money(r.quantity)}</td><td>{money(r.amount)}{uiText(" ل.س")}</td><td>{r.reason||'—'}</td><td>{localDateTime(r.created_at)}</td></tr>)}</tbody></table>{!rows.length&&<div className="emptyCart">{uiText("لا توجد مرتجعات.")}</div>}</div>{showCustomer&&<Modal onClose={()=>setShowCustomer(false)} title={uiText("مرتجع من الزبون")}><label>{uiText("صنف البيع")}<select value={saleItemId} onChange={e=>setSaleItemId(e.target.value)}><option value="">{uiText("اختر صنف البيع")}</option>{saleItems.map(x=><option key={x.id} value={x.id}>{x.product_name}{uiText(" — كمية ")}{x.quantity} — {localDateTime(x.created_at)}</option>)}</select></label><label>{uiText("الكمية")}<input type="number" min="0.01" value={qty} onChange={e=>setQty(e.target.value)}/></label><label>{uiText("السبب")}<textarea value={reason} onChange={e=>setReason(e.target.value)}/></label><button className="primary full" onClick={customerReturn} disabled={savingCustomerReturn||savingSupplierReturn}>{uiText("تسجيل المرتجع")}</button></Modal>}{showSupplier&&<Modal onClose={()=>setShowSupplier(false)} title={uiText("مرتجع إلى المورد")}><label>{uiText("فاتورة الشراء")}<select value={supplierPurchase} onChange={e=>{setSupplierPurchase(e.target.value);setSupplierSelected([])}}><option value="">{uiText("اختر فاتورة الشراء")}</option>{purchases.map(p=><option key={p.purchase_id} value={p.purchase_id}>{p.invoice_number||'بدون رقم'} — {p.supplier_name||'بدون مورد'} — {p.purchase_date||'—'}</option>)}</select></label>{supplierPurchase&&<><label>{uiText("نوع المرتجع")}<select value={supplierMode} onChange={e=>{setSupplierMode(e.target.value);setSupplierSelected([])}}><option value="full">{uiText("الدفعة/الفاتورة كاملة (المتوفر القابل للإرجاع)")}</option><option value="count_1">{uiText("منتج واحد")}</option><option value="count_2">{uiText("منتجان")}</option><option value="count_3">{uiText("ثلاثة منتجات")}</option><option value="selected">{uiText("منتجات محددة")}</option></select></label>{supplierMode!=='full'&&<div className="returnProductPicker">{purchaseItems.map(item=>{const chosen=supplierSelected.find(x=>x.batch_id===item.batch_id);return <div className={`returnProductOption ${chosen?'selected':''}`} key={item.batch_id}><button type="button" onClick={()=>toggleItem(item)}><b>{item.product_name}</b><small>{uiText("المتوفر: ")}{money(item.available_quantity)}{uiText(" • سعر النت: ")}{money(item.purchase_price)}{uiText(" ل.س • الصلاحية: ")}{item.expiry_date||'—'}</small></button>{chosen&&<input type="number" min="0.01" max={item.available_quantity} value={chosen.quantity} onChange={e=>setSupplierSelected(cur=>cur.map(x=>x.batch_id===item.batch_id?{...x,quantity:e.target.value}:x))}/>}</div>})}</div>}<label>{uiText("السبب")}<textarea value={supplierReason} onChange={e=>setSupplierReason(e.target.value)}/></label><button className="primary full" onClick={supplierReturn} disabled={savingCustomerReturn||savingSupplierReturn}>{uiText("تسجيل المرتجع")}</button></>}</Modal>}</>}
function AuditDetailsModal({log,close,actionLabel}){
 if(!log)return null;
 const [tab,setTab]=useState('summary');
 const d=log.details&&typeof log.details==='object'?log.details:{};
 const items=Array.isArray(d.items)?d.items:[];
 const labels={
  supplier_name:'اسم المورد',supplier_id:'معرّف المورد',invoice_number:'رقم الفاتورة',invoice_date:'تاريخ الفاتورة',total:'الإجمالي',items_count:'عدد الأصناف',notes:'ملاحظات',reason:'السبب',quantity:'الكمية',purchase_price:'سعر الشراء',sale_price:'سعر البيع',old_quantity:'الكمية السابقة',new_quantity:'الكمية الجديدة',net_difference:'صافي الفرق',amount:'القيمة',product_name:'اسم الدواء',batch_number:'رقم الدفعة',type:'نوع الحركة',signed_amount:'المبلغ بعد الإشارة',payment_method:'طريقة الدفع',previous_balance:'الرصيد السابق',new_balance:'الرصيد الجديد',mode:'نوع العملية',count_id:'معرّف الجرد',purchase_id:'معرّف الشراء',sale_id:'معرّف البيع',sale_item_id:'معرّف صنف البيع',debtor_name:'اسم المتدين',customer_name:'اسم العميل',cashbox_entry_id:'معرّف حركة الصندوق',supplier_payment_id:'معرّف دفعة المورد'
 };
 const action=actionLabel[log.action]||log.action||'تفاصيل العملية';
 const format=(k,v)=>{
  if(v==null||v==='')return '—';
  if(typeof v==='boolean')return v?'نعم':'لا';
  if(typeof v==='object')return JSON.stringify(v,null,2);
  if(['amount','total','purchase_price','sale_price','old_quantity','new_quantity','net_difference','quantity','signed_amount','previous_balance','new_balance'].includes(k)&&Number.isFinite(Number(v)))return `${money(v)} ل.س`;
  return String(v);
 };
 return <div className="modal" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div className="modalBox auditModal auditDetailsModal" dir="rtl">
  <button className="x" onClick={close}>×</button>
  <div className="auditModalHead"><div><span className="auditEyebrow">{uiText("سجل الأمان والتدقيق")}</span><h2>{action}</h2><p>{localDateTime(log.created_at)} • {log.entity_type||'—'}</p></div><FileText/></div>
  <div className="auditTabs" role="tablist"><button className={tab==='summary'?'active':''} onClick={()=>setTab('summary')}>{uiText("ملخص العملية")}</button><button className={tab==='items'?'active':''} onClick={()=>setTab('items')}>{uiText("الأصناف والدفعات ")}<b>{items.length}</b></button><button className={tab==='data'?'active':''} onClick={()=>setTab('data')}>{uiText("البيانات والتدقيق")}</button></div>
  {tab==='summary'&&<div className="auditSummaryPanel"><div className="auditHeroStat"><span>{uiText("نوع العملية")}</span><strong>{action}</strong></div><div className="auditHeroStat"><span>{uiText("التاريخ والوقت")}</span><strong>{localDateTime(log.created_at)}</strong></div><div className="auditHeroStat"><span>{uiText("نوع السجل")}</span><strong>{log.entity_type||'—'}</strong></div><div className="auditHeroStat"><span>{uiText("عدد الأصناف")}</span><strong>{items.length}</strong></div><div className="auditFieldGrid">{Object.entries(d).filter(([k])=>k!=='items').slice(0,8).map(([k,v])=><div className="auditField" key={k}><b>{labels[k]||k}</b><span>{format(k,v)}</span></div>)}</div></div>}
  {tab==='items'&&<div className="auditItemsPanel">{items.length?<div className="auditDetailCards">{items.map((it,i)=><div className="auditItemCard" key={i}><div className="auditItemTitle"><b>{it.product_name||'منتج غير معروف'}</b><span>#{i+1}</span></div><div className="auditItemGrid"><span><b>{uiText("رقم الدفعة")}</b>{it.batch_number||'—'}</span><span><b>{uiText("الكمية")}</b>{it.quantity??'—'}</span><span><b>{uiText("سعر الشراء")}</b>{it.purchase_price!=null?money(it.purchase_price)+' ل.س':'—'}</span><span><b>{uiText("سعر المبيع")}</b>{it.sale_price!=null?money(it.sale_price)+' ل.س':'—'}</span><span><b>{uiText("الصلاحية")}</b>{it.expiry_date||'—'}</span><span><b>{uiText("الباركود")}</b>{it.barcode||'—'}</span></div></div>)}</div>:<div className="auditEmptyState">{uiText("لا توجد أصناف أو دفعات مرتبطة بهذه العملية.")}</div>}</div>}
  {tab==='data'&&<div className="auditDataPanel"><div className="auditSectionTitle"><b>{uiText("البيانات المسجلة")}</b><span>{uiText("كل القيم كما سُجلت في سجل التدقيق")}</span></div>{Object.entries(d).filter(([k])=>k!=='items').map(([k,v])=><div className="auditField auditFieldWide" key={k}><b>{labels[k]||k}</b><span>{format(k,v)}</span></div>)}{!Object.keys(d).length&&<div className="auditEmptyState">{uiText("لا توجد تفاصيل إضافية لهذه العملية.")}</div>}</div>}
 </div></div>
}
function Security(){const [logs,setLogs]=useState([]),[err,setErr]=useState(''),[selected,setSelected]=useState(null),[health,setHealth]=useState(null),[integrity,setIntegrity]=useState(null),[healthBusy,setHealthBusy]=useState(false);const load=async()=>{setErr('');const {data,error}=await supabase.from('audit_logs').select('*').order('created_at',{ascending:false}).limit(150);if(error){setErr(error.message);throw error}
 const base=data||[];
 const ids=[...new Set(base.filter(r=>r.entity_type==='sale'&&r.entity_id).map(r=>r.entity_id))];
 let numbers={};
 if(ids.length){const result=await supabase.rpc('admin_sale_invoice_numbers_v1',{p_sale_ids:ids});if(!result.error)numbers=result.data||{};}
 setLogs(base.map(r=>({...r,sale_invoice_number:r.entity_type==='sale'?numbers[r.entity_id]||null:null})))};const checkHealth=async()=>{setHealthBusy(true);try{const [h,i]=await Promise.all([supabase.rpc('admin_system_healthcheck'),supabase.rpc('admin_financial_integrity_check')]);if(h.error)throw h.error;if(i.error)throw i.error;setHealth(h.data);setIntegrity(i.data)}catch(e){notify(e?.message||'تعذر إتمام فحص ترابط النظام')}finally{setHealthBusy(false)}};useEffect(()=>{load().catch(console.warn)},[]);const actionLabel={complete_sale:'إتمام بيع',admin_create_batch:'إضافة دفعة',admin_create_purchase:'إضافة فاتورة شراء',admin_delete_purchase:'حذف فاتورة شراء',create_public_order:'إنشاء طلب',admin_update_order_status:'تغيير حالة طلب',admin_delete_order:'حذف طلب',admin_delete_batch:'حذف دفعة',adjust_stock:'تعديل مخزون',admin_create_supplier:'إضافة مورد',admin_update_supplier:'تعديل مورد',admin_delete_supplier:'حذف مورد',inventory_count_complete:'اعتماد جرد',admin_dispose_stock:'إتلاف مخزون',customer_return:'مرتجع من الزبون',supplier_return:'مرتجع إلى المورد',admin_update_product_price:'تعديل أسعار منتج',supplier_payment:'دفعة لمورد',supplier_payment_currency_v2:'دفعة مورد بعملة مختارة',supplier_payment_advance_v3:'دفعة مورد ورصيد مقدم',supplier_advance_applied:'استخدام رصيد مقدم',purchase_with_supplier_advance:'شراء مع رصيد المورد',debtor_payment:'تحصيل دين',cashbox_entry:'حركة صندوق',cashbox_count:'جرد درج الكاشير',admin_create_debtor:'إضافة متدين'};return <><PageHead title={uiText("الأمان والتدقيق")} sub={uiText("صلاحيات الإدارة وسجل العمليات وفحص ترابط الحسابات")} refresh={load} actions={<button className="secondaryAction" onClick={checkHealth} disabled={healthBusy}><Activity/> {healthBusy?uiText("جارٍ الفحص…"):uiText("فحص ترابط النظام")}</button>}/>{health&&<div className="card securityHealthCard"><div className="cardHead"><div><h2>{uiText("حالة النظام")}</h2><p>{health.admin?uiText("جلسة الإدارة والصلاحيات سليمة"):uiText("تحقق من صلاحية الإدارة")}</p></div><span className={health.admin?'activePill':'mutedPill'}>{health.admin?uiText("سليم"):uiText("يحتاج تحقق")}</span></div><div className="detailGrid"><div><b>{uiText("الجداول الأساسية")}</b><span>{Object.values(health.tables||{}).filter(Boolean).length} / {Object.keys(health.tables||{}).length}</span></div><div><b>{uiText("الأعمدة الأساسية")}</b><span>{Object.values(health.columns||{}).filter(Boolean).length} / {Object.keys(health.columns||{}).length}</span></div><div><b>{uiText("الدوال الأساسية")}</b><span>{Object.values(health.functions||{}).filter(Boolean).length} / {Object.keys(health.functions||{}).length}</span></div></div>{integrity&&<div className="integrityChecksGrid">{[['مبيعات نقدية مرتبطة بالصندوق','missing_cash_sales'],['تحصيل ديون نقدي مرتبط بالصندوق','missing_cash_debtor_payments'],['دفعات موردين نقدية مرتبطة بالصندوق','missing_cash_supplier_payments'],['مرتجعات زبائن نقدية مرتبطة بالاسترداد','missing_customer_refunds'],['فواتير بيع بدون أصناف','sales_without_items'],['فواتير شراء بدون أصناف','purchases_without_items'],['دفعات موردين بدون توزيع على فاتورة','supplier_payments_without_allocations'],['مرتجعات بدون حركة مخزون','returns_without_stock_movement'],['تعارض أرصدة فواتير الموردين','purchase_balance_mismatches'],['تطابق دفعات الموردين مع الصندوق','supplier_payment_cash_mismatches'],['توزيع دفعات الموردين بالكامل','supplier_payment_allocation_mismatches'],['سلامة الدفعات المقدمة واستخدامها','supplier_advance_invalid_balances']].map(([label,key])=><div key={key}><span>{label}</span><b className={Number(integrity[key]||0)===0?'good':'bad'}>{Number(integrity[key]||0)===0?uiText("سليم"):integrity[key]}</b></div>)}</div>}</div>}
 <div className="card securityIntro"><h2>{uiText("حماية النظام")}</h2><p>{uiText("الوصول الإداري يعتمد على Supabase Auth ودور الإدارة. كل عملية مالية مهمة يجب أن ترتبط بالمخزون أو الصندوق أو الذمم وسجل التدقيق حسب نوعها.")}</p></div>{err&&<div className="error" style={{marginTop:12}}>{err}</div>}<div className="tableWrap"><table><thead><tr><th>{uiText("العملية")}</th><th>{uiText("نوع السجل")}</th><th>{uiText("التاريخ والوقت")}</th><th>{uiText("التفاصيل")}</th></tr></thead><tbody>{logs.map(r=><tr key={r.id}><td>{actionLabel[r.action]||r.action||'—'}{r.sale_invoice_number&&<div style={{fontWeight:700}}>{uiText("فاتورة بيع رقم ")}{r.sale_invoice_number}</div>}</td><td>{r.entity_type||'—'}</td><td>{localDateTime(r.created_at)}</td><td className="auditDetails"><button type="button" className="auditDocBtn" title={uiText("فتح تفاصيل العملية")} aria-label={uiText("فتح تفاصيل العملية")} onClick={(e)=>{e.stopPropagation();setSelected({...r,details:{...(r.details||{}),...(r.sale_invoice_number?{invoice_number:r.sale_invoice_number}:{})}})}}><FileText size={18}/><span>{uiText("التفاصيل")}</span></button></td></tr>)}</tbody></table>{!logs.length&&!err&&<div className="emptyCart">{uiText("لا توجد عمليات مسجلة بعد.")}</div>}</div>{selected&&<AuditDetailsModal log={selected} close={()=>setSelected(null)} actionLabel={actionLabel}/>}</>}

function Login({onSignIn}){
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[err,setErr]=useState('');
 const [recoveryMessage,setRecoveryMessage]=useState('');
 const [requestRecovery,recoveryBusy]=useSingleSubmission(async()=>{
   setRecoveryMessage('');
   if(!email.trim()){setRecoveryMessage(uiText('أدخل بريد الحساب أولاً.'));return;}
   try{
     const {error}=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo:window.location.origin+'/'});
     setRecoveryMessage(uiText(error?'تعذّر إرسال طلب الاسترداد. حاول مجدداً.':'إذا كان البريد مرتبطاً بحساب فستصلك رسالة الاسترداد.'));
   }catch{setRecoveryMessage(uiText('تعذّر الاتصال بخدمة الاسترداد.'));}
 });
 const [passwordVisible,setPasswordVisible]=useState(false);
 const [animationRun,setAnimationRun]=useState(0);
 const [submitLogin,busy]=useSingleSubmission(async()=>{
  setErr('');
  const {error}=await onSignIn({email,password});
  if(error)setErr(error.message);
 });
 return <main className="publicLogin publicEmeraldLogin publicCapsuleGateway" dir={getSystemDirection()}>
  <a href="#home" className="publicBack">{uiText("العودة للموقع ")}<ChevronLeft size={17} aria-hidden="true"/></a>
  <div className="publicLoginStage">
   <div className="gatewayLayout">
    <div className="publicLoginIdentity">
     <img src="/logo.png" alt={CFG.name} width="80" height="80"/>
     <strong>{CFG.name}</strong>
    </div>
   <div className="gatewayFormStage">
   <div className="gatewayFrame" aria-hidden="true"/>
   <form className="publicLoginCard" onSubmit={e=>{e.preventDefault();submitLogin()}} aria-labelledby="admin-login-title">
    <div className="publicLoginFields">
     <h1 id="admin-login-title">{uiText("دخول الإدارة")}</h1>
     <label htmlFor="admin-login-email">{uiText("البريد الإلكتروني")}<span className="publicLoginField"><Mail size={18} aria-hidden="true"/><input id="admin-login-email" type="email" dir="ltr" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} required/></span></label>
     <label htmlFor="admin-login-password">{uiText("كلمة المرور")}<span className="publicLoginField"><ShieldCheck size={18} aria-hidden="true"/><input id="admin-login-password" type={passwordVisible?'text':'password'} dir="ltr" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required/><button type="button" className="gatewayPasswordToggle" aria-controls="admin-login-password" aria-pressed={passwordVisible} onClick={()=>setPasswordVisible(value=>!value)}>{passwordVisible?uiText("إخفاء"):uiText("إظهار")}</button></span></label>
     <button type="button" onClick={requestRecovery} disabled={busy||recoveryBusy}>{uiText("نسيت كلمة المرور")}</button><a href="/?workspace=recover">{uiText("استرداد بالبريد الاحتياطي")}</a><a href="/?workspace=staff">{uiText("دخول الموظفين والدعم")}</a>
     {recoveryMessage&&<p role="status">{recoveryMessage}</p>}
     {err&&<div className="error" role="alert">{err}</div>}
     <button className="publicPrimary" type="submit" disabled={busy}><span>{busy?uiText("جارٍ الدخول…"):uiText("الدخول إلى لوحة الإدارة")}</span><ChevronLeft size={18} aria-hidden="true"/></button>
    </div>
   </form>
   <div key={animationRun} className="gatewayAnimation" aria-hidden="true">
   <div className="publicLoginParticles">
    {Array.from({length:24},(_,i)=>{
     const side=Math.floor(i/6), step=(i%6)/5;
     const x=side===0?step*100:side===1?100:side===2?(1-step)*100:0;
     const y=side===0?0:side===1?step*100:side===2?100:(1-step)*100;
     return <i key={i} style={{'--particle-x':`${x}%`,'--particle-y':`${y}%`,'--particle-delay':`${550+(i%6)*48}ms`}}/>;
    })}
   </div>
   <div className="publicLoginCapsule" aria-hidden="true">
    <span className="publicCapsuleHalf publicCapsuleRight"><span>{CFG.name}</span></span>
    <span className="publicCapsuleHalf publicCapsuleLeft"><img src="/logo.png" alt=""/></span>
   </div>
   </div>
   </div>
   </div>
   <button type="button" className="gatewayReplay" onClick={()=>setAnimationRun(value=>value+1)}><RefreshCw size={15} aria-hidden="true"/>{uiText(" إعادة حركة الدخول")}</button>
  </div>
 </main>;
}
function AdminWelcome({owner,onContinue,startup=false}){
 const duration=4200;
 useEffect(()=>{
  if(!onContinue)return;
  const timer=window.setTimeout(onContinue,window.matchMedia('(prefers-reduced-motion: reduce)').matches?1000:duration);
  return()=>window.clearTimeout(timer);
 },[onContinue]);
 const moveLight=event=>{
  if(event.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const screen=event.currentTarget;
  const bounds=screen.getBoundingClientRect();
  screen.style.setProperty('--welcome-light-x',`${event.clientX-bounds.left}px`);
  screen.style.setProperty('--welcome-light-y',`${event.clientY-bounds.top}px`);
 };
 return <main className={startup?"publicLogin pharmacyWelcome startupWelcome":"publicLogin pharmacyWelcome"} dir="rtl" onPointerMove={moveLight} style={{'--welcome-duration':`${duration}ms`}}>
  <div className="pharmacyWelcomeScenery" aria-hidden="true"><i/><i/><i/></div>
  <div className="pharmacyWelcomeContent">
   <div className="pharmacyWelcomeEmblem" aria-hidden="true">
    <span className="pharmacyWelcomeHalo"/>
    <span className="pharmacyWelcomeSeal"/>
    <div className="welcomeOpeningCapsule"><i/><i/></div>
    <div className="welcomePellets">
     {Array.from({length:12},(_,i)=><i key={i} style={{'--angle':`${i*30}deg`,'--delay':`${640+i*32}ms`}}/>)}
    </div>
    <img src="/logo.png" alt="" width="108" height="108"/>
   </div>
   <div className="pharmacyWelcomeMessage" role="status">
    <h1>{startup?uiText("أهلاً بك في صيدلية عبدالهادي"):owner?<><span>{uiText("أهلاً بك، مديرنا")}</span><strong>{uiText("دكتور نصر")}</strong></>:uiText("أهلاً بك في إدارة الصيدلية")}</h1>
    {startup&&<p className="startupStatus">{uiText("جاري تشغيل النظام…")}</p>}
   </div>
  </div>
 </main>;
}

const ownerEmail='drnaser@pharmahadi.com';
const isAdminSession=session=>session?.user?.email===ownerEmail||session?.user?.app_metadata?.role==='admin'||['system_owner','system_admin'].includes(session?.user?.app_metadata?.system_role);

function Root(){
 useSystemLanguage();
 const recovery=React.useSyncExternalStore(managerRecovery.subscribe,managerRecovery.getState,managerRecovery.getState);
 useEffect(()=>{
   if(recovery!=='pending')return;
   const timer=setTimeout(()=>managerRecovery.timeout(),12000);
   return ()=>clearTimeout(timer);
 },[recovery]);
 const finishRecovery=()=>{
   managerRecovery.reset();window.history.replaceState(null,'',window.location.pathname+'#admin');
 };
 const [session,setSession]=useState(null);
 const [checked,setChecked]=useState(false);
 const [opening,setOpening]=useState(true);
 useEffect(()=>{const timer=setTimeout(()=>setOpening(false),850);return()=>clearTimeout(timer);},[]);
 const [welcome,setWelcome]=useState(false);
 const signingIn=useRef(false);
 const continueToAdmin=React.useCallback(()=>setWelcome(false),[]);

 useEffect(()=>{
  let alive=true;
  if(!supabase){setChecked(true);return;}
  (async()=>{
   const {data}=await supabase.auth.getSession();
   let current=data?.session||null;
   if(current?.user?.email===ownerEmail&&current.user.app_metadata?.role!=='admin'){
    try{const result=await supabase.auth.refreshSession();current=result.data?.session||current}catch{}
   }
   if(alive){setSession(current);setChecked(true);}
  })();
  const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,current)=>{
   if(!signingIn.current)setSession(current);
   if(!current)setWelcome(false);
  });
  return()=>{alive=false;subscription.unsubscribe()};
 },[]);

 const signIn=async credentials=>{
  signingIn.current=true;
  try{
   const result=await supabase.auth.signInWithPassword(credentials);
   if(!result.error){
    setWelcome(isAdminSession(result.data?.session));
    setSession(result.data?.session||null);
   }
   return result;
  }finally{signingIn.current=false;}
 };
 if(recovery==='ready')return <RecoveryPasswordForm auth={supabase.auth} enabled recoveryState={recovery} onDone={finishRecovery} onRestart={finishRecovery}/>;
 if(recovery==='pending')return <Splash/>;
 if(recovery==='failed'||recovery==='invalid')return <main className="login"><p role="alert">{uiText("تعذّر التحقق من رابط الاسترداد.")}</p><button onClick={finishRecovery}>{uiText("العودة إلى الدخول")}</button></main>;
 if(!checked||(opening&&isAdminSession(session)))return <AdminWelcome startup/>;
 if(isAdminSession(session)){
  if(welcome)return <AdminWelcome owner={session.user.email===ownerEmail} onContinue={continueToAdmin}/>;
  return <Admin onLogout={()=>supabase.auth.signOut()}/>;
 }
 return <CustomerOrLogin onSignIn={signIn}/>;
}
function CustomerOrLogin({onSignIn}){
 const [login,setLogin]=useState(()=>location.hash==='#admin');
 useEffect(()=>{
  const sync=()=>{setLogin(location.hash==='#admin');if(location.hash==='#admin'||location.hash==='#home')window.scrollTo(0,0)};
  window.addEventListener('hashchange',sync);
  return()=>window.removeEventListener('hashchange',sync);
 },[]);
 return login?<Login onSignIn={onSignIn}/>:<Customer/>;
}
createRoot(document.getElementById('root')).render(<><AppErrorBoundary>{workspace==='staff'?<Staff Shell={Admin}/>:['recover','mail'].includes(workspace)?<Recovery/>:<Root/>}</AppErrorBoundary><SmartToastHost/></>);


:uiText("ل.س")}{Number(x.line_discount_percent)>0&&<small className="muted">{`حسم ${money(x.line_discount_percent)}٪ — الصافي ${money(Number(x.purchase_price)*(1-Number(x.line_discount_percent)/100))}`}</small>}</td><td>{money(x.sale_price)} {x.sale_currency==='USD'?'$':uiText("ل.س")}</td><td><div className="purchaseDetailCurrencyEdit"><select aria-label={`عملة بيع ${x.product_name}`} disabled={detailCurrencySaving!==null} value={detailCurrencyDrafts[x.id]||x.sale_currency||'SYP'} onChange={e=>setDetailCurrencyDrafts(v=>({...v,[x.id]:e.target.value}))}><option value="SYP">{uiText("ليرة سورية")}</option><option value="USD">{uiText("دولار USD")}</option></select><button type="button" className="secondaryAction" disabled={detailCurrencySaving!==null||(detailCurrencyDrafts[x.id]||x.sale_currency||'SYP')===(x.sale_currency||'SYP')} onClick={()=>saveDetailSaleCurrency(x)}>{detailCurrencySaving===x.id?uiText("جارٍ الحفظ…"):uiText("حفظ العملة")}</button></div></td><td>{x.expiry_date||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("وصول استلام الدفعات")}</h3><div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ")}</th><th>{uiText("رقم وصل الاستلام")}</th></tr></thead><tbody>{(detail.payments||[]).map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{getReceipt(p.notes)||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("دفعات الفاتورة")}</h3>{(detail.payments||[]).length?<div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ والساعة")}</th><th>{uiText("المحسوم من الفاتورة")}</th><th>{uiText("إجمالي الدفعة الأصلية")}</th><th>{uiText("سعر الصرف")}</th><th>{uiText("طريقة الدفع")}</th><th>{uiText("ملاحظات")}</th></tr></thead><tbody>{detail.payments.map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{p.from_advance&&<small className="supplierCreditBadge">{uiText("مستخدم من دفعة مقدمة")}</small>}{Number(p.advance_created)>0&&<small className="supplierCreditBadge">{uiText("رصيد زائد ")}{supplierMoney(p.advance_created)}</small>}{supplierMoney(p.amount)} {detail.currency==='USD'?'$':uiText("ل.س")}</td><td>{supplierMoney(p.tender_amount??p.amount)} {(p.tender_currency||p.currency||detail.currency)==='USD'?'$':uiText("ل.س")}<small>{uiText("قد تكون موزعة على عدة فواتير")}</small></td><td>{supplierMoney(p.tender_fx_rate??p.fx_rate)}</td><td>{p.payment_method==='cash'?uiText("نقداً — خرج من الصندوق"):uiText("طريقة أخرى")}</td><td>{p.notes||'—'}</td></tr>)}</tbody></table></div>:<div className="emptyCart">{uiText("لم تسجل دفعة لهذه الفاتورة.")}</div>}<div className="purchaseAuditNote">{uiText("الدفع النقدي المسجل هنا مرتبط بحركة خروج من الصندوق وسجل التدقيق عبر نظام المحاسبة.")}</div></Modal>}
 </>}

function Customers(){
 const [rows,setRows]=useState([]),[selected,setSelected]=useState(null),[busy,setBusy]=useState(false),[q,setQ]=useState('');
 const load=async()=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_customer_profiles');if(error)throw error;setRows(data||[])}catch(e){notify(e.message||'تعذر تحميل العملاء')}finally{setBusy(false)}};
 useEffect(()=>{load()},[]);
 const open=async r=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_customer_history',{p_customer_id:r.id});if(error)throw error;setSelected(data)}catch(e){notify(e.message||'تعذر تحميل سجل العميل')}finally{setBusy(false)}};
 const filtered=rows.filter(r=>(`${r.name||''} ${r.phone||''} ${r.address||''}`).toLowerCase().includes(q.toLowerCase()));
 return <><PageHead title={uiText("العملاء")} sub={uiText("ملفات العملاء، الطلبات السابقة وإجمالي الإنفاق")} refresh={load}/><div className="toolbar"><div className="search"><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder={uiText("ابحث بالاسم أو الهاتف…")}/></div></div><div className="tableWrap"><table><thead><tr><th>{uiText("الاسم")}</th><th>{uiText("الهاتف")}</th><th>{uiText("الطلبات")}</th><th>{uiText("إجمالي المشتريات")}</th><th>{uiText("آخر طلب")}</th><th>{uiText("الملف")}</th></tr></thead><tbody>{filtered.map(r=><tr key={r.id}><td><b>{r.name||'—'}</b><small>{r.address||''}</small></td><td>{r.phone||'—'}</td><td>{r.orders_count||0}</td><td>{money(r.total_spent)}{uiText(" ل.س")}</td><td>{r.last_order_at?localDateTime(r.last_order_at):'—'}</td><td><button className="iconBtn" onClick={()=>open(r)}><FileText/></button></td></tr>)}</tbody></table>{!filtered.length&&<div className="emptyCart">{uiText("لا يوجد عملاء مطابقون.")}</div>}</div>{selected&&<Modal onClose={()=>setSelected(null)} title={`ملف العميل: ${selected.customer?.name||'—'}`}><div className="detailGrid"><div><b>{uiText("الهاتف")}</b><span>{selected.customer?.phone||'—'}</span></div><div><b>{uiText("العنوان")}</b><span>{selected.customer?.address||'—'}</span></div></div><h3>{uiText("الطلبات السابقة")}</h3>{(selected.orders||[]).length?<div className="tableWrap"><table><thead><tr><th>{uiText("الطلب")}</th><th>{uiText("التاريخ")}</th><th>{uiText("الحالة")}</th><th>{uiText("الإجمالي")}</th></tr></thead><tbody>{selected.orders.map(o=><tr key={o.id}><td>{o.public_code||String(o.id).slice(0,8)}</td><td>{localDateTime(o.created_at)}</td><td>{o.status}</td><td>{money(o.total)}{uiText(" ل.س")}</td></tr>)}</tbody></table></div>:<div className="emptyCart">{uiText("لا توجد طلبات سابقة.")}</div>}</Modal>}</>}

async function readPages(query){
 const pageSize=500;
 const rows=[];
 for(let offset=0;;offset+=pageSize){
  const {data,error}=await query(offset,offset+pageSize-1);
  if(error)throw error;
  const page=Array.isArray(data)?data:[];
  rows.push(...page);
  if(page.length<pageSize)return rows;
 }
}

function SmartInventory(){
 const [reorder,setReorder]=useState([]),[batches,setBatches]=useState([]),[loading,setLoading]=useState(false),[disposal,setDisposal]=useState(null),[countOpen,setCountOpen]=useState(false),[countId,setCountId]=useState(null),[items,setItems]=useState([]),[qtyDrafts,setQtyDrafts]=useState({}),[productQ,setProductQ]=useState(''),[productResults,setProductResults]=useState([]),[scanOpen,setScanOpen]=useState(false),[selectedProduct,setSelectedProduct]=useState(null),[lastCountResult,setLastCountResult]=useState(null);
 const [loadErrors,setLoadErrors]=useState([]),[searchState,setSearchState]=useState('idle');
 const searchInput=useRef(null);
 const [countProduct,setCountProduct]=useState(null);
 const countSession=useRef(null);
 const load=async()=>{
  setLoading(true);
  setLoadErrors([]);
  const today=new Date();
  const expiryLimit=new Date(today);
  expiryLimit.setDate(today.getDate()+30);
  const sections=[
   ['اقتراحات إعادة الطلب',()=>readPages((from,to)=>supabase.rpc('admin_reorder_recommendations')
    .gt('reorder_level',0).order('current_stock').order('product_name').order('product_id').range(from,to)),setReorder],
   ['الدفعات المنتهية والقريبة من الانتهاء',()=>readPages((from,to)=>supabase.rpc('admin_get_inventory')
    .gt('quantity',0).lte('expiry_date',localDateKey(expiryLimit)).order('expiry_date').order('batch_id').range(from,to)),setBatches],
   ['نتيجة آخر جرد',async()=>{
    const {data,error}=await supabase.rpc('admin_latest_inventory_count_result');
    if(error)throw error;
    return data;
   },setLastCountResult]
  ];
  const results=await Promise.allSettled(sections.map(async([,fetchSection,update])=>update(await fetchSection())));
  setLoadErrors(results.flatMap((result,i)=>result.status==='rejected'
   ? [sections[i][0]+' — '+(result.reason?.message||'تعذر التحميل')] : []));
  setLoading(false);
 };
 useEffect(()=>{load()},[]);

 const selectProduct=product=>{
  setSelectedProduct(product);
  setProductQ(product.barcode||product.name||'');
  setProductResults([]);
  setSearchState('idle');
 };
 const changeProductQuery=value=>{
  setSelectedProduct(null);
  setProductQ(value);
  setProductResults([]);
  setSearchState(value.trim()?'loading':'idle');
 };
 useEffect(()=>{
  const q=productQ.trim();
  if(!q||selectedProduct)return;
  let current=true;
  const timer=setTimeout(async()=>{
   try{
    const {data,error}=await supabase.rpc('admin_search_inventory_products',{p_query:q});
    if(error)throw error;
    if(!current)return;
    const rows=Array.isArray(data)?data:[];
    setProductResults(rows);
    setSearchState(rows.length?'ready':'empty');
    const barcodeCandidate=q.length>=4&&/^[0-9A-Za-z_-]+$/.test(q);
    if(barcodeCandidate&&rows.length){
     const exact=rows.find(row=>row.barcode===q);
     if(exact){selectProduct(exact);return;}
     const {data:id}=await supabase.rpc('admin_resolve_product_barcode',{p_barcode:q});
     if(current&&id){
      const match=rows.find(row=>row.id===id);
      if(match)selectProduct(match);
     }
    }
   }catch(error){
    if(current)setSearchState('error');
   }
  },150);
  return()=>{current=false;clearTimeout(timer)};
 },[productQ,selectedProduct]);
 const handleProductSearchKeyDown=e=>{
  if(e.key==='Enter'){
   e.preventDefault();
   if(productResults.length)selectProduct(productResults[0]);
  }
 };
 const startScan=async()=>{if(!('BarcodeDetector' in window))return notify('المتصفح لا يدعم تصوير الباركود. أدخل الباركود في البحث أو استخدم قارئ باركود USB.');setScanOpen(true);try{const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});const video=document.getElementById('smartBarcodeVideo');video.srcObject=stream;await video.play();const detector=new BarcodeDetector({formats:['ean_13','ean_8','code_128','upc_a','upc_e']});const id=setInterval(async()=>{if(!document.getElementById('smartBarcodeVideo')){stream.getTracks().forEach(t=>t.stop());clearInterval(id);return}try{const codes=await detector.detect(video);if(codes[0]?.rawValue){clearInterval(id);stream.getTracks().forEach(t=>t.stop());setScanOpen(false);changeProductQuery(codes[0].rawValue)}}catch{}},450)}catch{setScanOpen(false);notify('تعذر تشغيل الكاميرا. تحقق من صلاحيتها.')}};
 const startingCountLock=useRef(false);
 const startCount=async product=>{
  if(startingCountLock.current)return;
  startingCountLock.current=true;
  try{
   await openCount(product);
  }finally{
   startingCountLock.current=false;
  }
 };
 const openCount=async product=>{
  const productId=product?.id??null;
  if(!countSession.current||countSession.current.productId!==productId){
   const rpc=product?'admin_start_product_inventory_count':'admin_start_inventory_count';
   const args=product
    ? {p_product_id:product.id,p_notes:`جرد منفرد: ${product.name}`}
    : {p_notes:'جرد شامل'};
   const {data,error}=await supabase.rpc(rpc,args);
   if(error)throw error;
   if(!data)throw new Error('تعذر إنشاء جلسة الجرد');
   countSession.current={id:data,productId};
  }
  const id=countSession.current.id;
  const rows=await readPages((from,to)=>supabase.rpc('admin_inventory_count_items',{p_count_id:id})
   .order('product_name').order('id').range(from,to));
  if(!rows.length)throw new Error('لا توجد مواد ضمن جلسة الجرد');
  setCountId(id);
  setCountProduct(product);
  setItems(rows);
  setQtyDrafts(Object.fromEntries(rows.map(row=>[row.id,row.actual_quantity==null?'':String(row.actual_quantity)])));
  setCountOpen(true);
 };
 const [startProductCount,startingProductCount]=useSingleSubmission(async()=>{
  if(selectedProduct)await startCount(selectedProduct);
 });
 const [startFullCount,startingFullCount]=useSingleSubmission(async()=>{
  await startCount(null);
 });
 const startingCount=startingProductCount||startingFullCount;
 const setActualDraft=(it,v)=>{if(!/^\d*(?:\.\d*)?$/.test(v))return;setQtyDrafts(d=>({...d,[it.id]:v}));setItems(x=>x.map(i=>i.id===it.id?{...i,actual_quantity:v===''?null:Number(v),difference:v===''?null:Number(v)-Number(i.expected_quantity||0)}:i))};
 const saveActual=async(it)=>{const raw=qtyDrafts[it.id]??'';if(raw==='')return false;const n=Number(raw);if(!Number.isFinite(n)||n<0)return false;const {error}=await supabase.rpc('admin_set_inventory_count_actual',{p_item_id:it.id,p_actual:n});if(error){notify(error.message);return false}return true};
 const [complete,completingCount]=useSingleSubmission(async()=>{if(items.some(x=>{const value=qtyDrafts[x.id]??'';return value===''||!Number.isFinite(Number(value))||Number(value)<0}))return notify('أدخل الكمية الفعلية لكل منتج. الصفر مسموح.');try{for(let i=0;i<items.length;i+=8){const saved=await Promise.all(items.slice(i,i+8).map(saveActual));if(saved.includes(false))throw new Error('تعذر حفظ إحدى كميات الجرد');}const {data,error}=await supabase.rpc('admin_complete_inventory_count',{p_count_id:countId});if(error)throw error;countSession.current=null;setCountOpen(false);const readResult=async(name)=>{try{return await supabase.rpc(name,{p_count_id:countId})}catch(error){return {error}}};const [result,salesSnap]=await Promise.all([readResult('admin_inventory_count_result'),readResult('admin_inventory_count_sales_summary')]);const salesRows=Array.isArray(salesSnap.data)?salesSnap.data:[];const salesMap=new Map(salesRows.map(x=>[x.product_id,x]));if(result.error){console.warn('تعذر جلب نتيجة الجرد المحفوظة:',result.error.message);const fallbackRows=items.reduce((acc,it)=>{const key=it.product_id||it.batch_id||it.id;const before=Number(it.expected_quantity||0);const after=Number(it.actual_quantity||0);const existing=acc.find(x=>x.product_id===key);if(existing){existing.before_quantity+=before;existing.after_quantity+=after;existing.expected_after_sales=Math.max(0,existing.before_quantity-Number(existing.sold_quantity||0));existing.difference=existing.after_quantity-existing.expected_after_sales;existing.result=existing.difference===0?'matched':existing.difference<0?'shortage':'surplus';existing.batch_count+=1}else{const snap=salesMap.get(key)||{};const sold=Number(snap.sold_quantity||0);const expected=Math.max(0,before-sold);const difference=after-expected;acc.push({product_id:key,product_name:it.product_name,barcode:it.barcode||'',before_quantity:before,sold_quantity:sold,sales_value:Number(snap.sales_value||0),invoice_count:Number(snap.invoice_count||0),expected_after_sales:expected,after_quantity:after,difference,result:difference===0?'matched':difference<0?'shortage':'surplus',batch_count:1})}return acc},[]);setLastCountResult({count_id:countId,mode:countProduct?'single_product':'full',completed_at:new Date().toISOString(),summary:{total:fallbackRows.length,matched:fallbackRows.filter(x=>x.result==='matched').length,shortage:fallbackRows.filter(x=>x.result==='shortage').length,surplus:fallbackRows.filter(x=>x.result==='surplus').length,net_difference:fallbackRows.reduce((a,x)=>a+x.difference,0),sales_value:fallbackRows.reduce((a,x)=>a+Number(x.sales_value||0),0)},rows:fallbackRows})}else{const payload=result.data||null;if(payload?.rows){payload.rows=payload.rows.map(x=>({...x,sales_value:Number(salesMap.get(x.product_id)?.sales_value||0),invoice_count:Number(salesMap.get(x.product_id)?.invoice_count||0)}));payload.summary={...(payload.summary||{}),sales_value:payload.rows.reduce((a,x)=>a+Number(x.sales_value||0),0)}}setLastCountResult(payload)}setCountOpen(false);setSelectedProduct(null);setProductQ('');setItems([]);setQtyDrafts({});await load();notify('تم اعتماد الجرد');window.scrollTo({top:0,behavior:'smooth'});}catch(e){notify(e.message||'تعذر اعتماد الجرد')}});
 const [disposeStock,disposingStock]=useSingleSubmission(async()=>{if(!disposal)return;const {error}=await supabase.rpc('admin_dispose_stock',{p_batch_id:disposal.id,p_quantity:Number(disposal.quantity),p_reason:disposal.reason||'تالف/منتهي الصلاحية'});if(error)return notify(error.message);setDisposal(null);await load()});
 const today=localDateKey(new Date());
 const exp=batches.filter(x=>x.expiry_date>=today);
 const expired=batches.filter(x=>x.expiry_date<today);
 const resultRows=lastCountResult?.rows||[], resultSummary=lastCountResult?.summary||{};
 const resultLabel=(r)=>r==='matched'?'مطابق':r==='shortage'?'نقص':'زيادة';
 const resultClass=(r)=>r==='matched'?'good':r==='shortage'?'bad':'warn';
 return <><PageHead title={uiText("المخزون الذكي")} sub={uiText("إعادة الطلب + جرد كامل أو جرد منتج واحد بالاسم أو الباركود")} refresh={load} actions={<><button className="secondaryAction" onClick={()=>searchInput.current?.focus()}>{uiText("جرد منتج محدد")}</button><button className="primary" onClick={startFullCount} disabled={startingCount||completingCount}><Sparkles/> {startingFullCount?uiText("جارٍ بدء الجرد…"):uiText("جرد شامل")}</button></>}/><div className="card singleCountBox"><div className="cardHead"><div><h2>{uiText("🔎 جرد منتج محدد")}</h2><p>{uiText("ابحث باسم الدواء أو المادة الفعالة أو امسح الباركود ثم اعمل جرد لهذا المنتج فقط.")}</p></div><ScanLine/></div><div className="search"><Search/><input ref={searchInput} value={productQ} onChange={e=>changeProductQuery(e.target.value)} disabled={startingCount||completingCount} onKeyDown={handleProductSearchKeyDown} placeholder={uiText("اسم الدواء أو المادة الفعالة أو الباركود…")} autoComplete="off"/><button className="scanBtn" onClick={startScan}><ScanLine/>{uiText(" باركود")}</button></div>{searchState==='loading'&&<p role="status">{uiText("جارٍ البحث…")}</p>}{searchState==='empty'&&<p>{uiText("ما في منتج مطابق للبحث.")}</p>}{searchState==='error'&&<p role="alert">{uiText("تعذر البحث. أعد إدخال الاسم أو الباركود.")}</p>}{productResults.length&&!selectedProduct?<div className="smartSearchResults">{productResults.map(p=><button key={p.id} disabled={startingCount||completingCount} onClick={()=>selectProduct(p)}><b>{p.name}</b><span>{p.active_ingredient||'—'} • {p.barcode||'بدون باركود'}{uiText(" • الرصيد ")}{money(p.stock)}</span></button>)}</div>:null}{selectedProduct&&<div className="selectedProduct"><div><b>{selectedProduct.name}</b><span>{selectedProduct.barcode||'—'}{uiText(" • الرصيد الحالي ")}{money(selectedProduct.stock)}{uiText(" • إجمالي الداخل ")}{money(selectedProduct.total_received||0)}{uiText(" • إجمالي المبيع ")}{money(selectedProduct.total_sold||0)}</span></div><button className="primary" onClick={startProductCount} disabled={startingCount||completingCount}>{startingProductCount?uiText("جارٍ بدء الجرد…"):uiText("بدء جرد هذا المنتج")}</button><button className="secondaryAction" disabled={startingCount||completingCount} onClick={()=>changeProductQuery('')}>{uiText("إلغاء")}</button></div>}</div>{loadErrors.length>0&&<div className="error" role="alert">{loadErrors.join(" | ")}</div>}{lastCountResult&&<div className="card smartCountResultCard"><div className="cardHead"><div><h2>{uiText("📋 نتيجة آخر جرد")}</h2><p>{lastCountResult.mode==='single_product'?uiText("جرد منتج محدد"):uiText("جرد شامل")}{uiText(" • المباع = إجمالي ما بيع من جميع دفعات المنتج خلال فترة الجرد • بدأ ")}{localDateTime(lastCountResult.started_at)}{uiText(" • اعتمد ")}{localDateTime(lastCountResult.completed_at)}</p></div><span className="activePill">{uiText("تم الاعتماد")}</span></div><div className="smartCountSummary"><div><span>{uiText("المواد المجردة")}</span><b>{resultSummary.total||0}</b></div><div><span>{uiText("مطابق")}</span><b className="good">{resultSummary.matched||0}</b></div><div><span>{uiText("نقص")}</span><b className="bad">{resultSummary.shortage||0}</b></div><div><span>{uiText("زيادة")}</span><b className="warn">{resultSummary.surplus||0}</b></div><div><span>{uiText("صافي الفرق")}</span><b className={Number(resultSummary.net_difference||0)===0?'good':Number(resultSummary.net_difference||0)<0?'bad':'warn'}>{money(resultSummary.net_difference||0)}</b></div><div><span>{uiText("إجمالي قيمة المبيعات")}</span><b>{money(resultSummary.sales_value||0)}{uiText(" ل.س")}</b></div></div><div className="tableWrap smartCountResultTable"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("قبل الجرد")}</th><th>{uiText("إجمالي المباع أثناء الجرد")}</th><th>{uiText("قيمة المبيعات")}</th><th>{uiText("المتوقع بعد البيع")}</th><th>{uiText("الفعلي بعد الجرد")}</th><th>{uiText("الفرق")}</th><th>{uiText("النتيجة")}</th></tr></thead><tbody>{resultRows.map(r=><tr key={r.product_id}><td><b>{r.product_name}</b><small>{r.barcode||'بدون باركود'}{Number(r.batch_count)>1?` • ${r.batch_count} دفعات`:''}</small></td><td>{money(r.before_quantity)}</td><td><b className="soldCount">{money(r.sold_quantity||0)}</b></td><td><b>{money(r.sales_value||0)}{uiText(" ل.س")}</b><small>{Number(r.invoice_count||0)}{uiText(" فاتورة")}</small></td><td>{money(r.expected_after_sales||0)}</td><td>{money(r.after_quantity)}</td><td className={Number(r.difference)===0?'':Number(r.difference)<0?'bad':'warn'}>{Number(r.difference)>0?'+':''}{money(r.difference)}</td><td><span className={`resultPill ${resultClass(r.result)}`}>{resultLabel(r.result)}</span></td></tr>)}</tbody></table>{!resultRows.length&&<div className="emptyCart">{uiText("لا توجد مواد ضمن نتيجة هذا الجرد.")}</div>}</div></div>}<div className="kpis"><Card title={uiText("بحاجة لإعادة طلب")} value={reorder.length} icon={AlertTriangle} alert/><Card title={uiText("تنتهي خلال 30 يوم")} value={exp.length} icon={CalendarClock} alert/><Card title={uiText("دفعات منتهية")} value={expired.length} icon={AlertCircle} alert/><Card title={uiText("اقتراحات شراء")} value={`${money(reorder.reduce((a,x)=>a+Number(x.estimated_cost||0),0))} ل.س`} icon={Truck}/></div><div className="dashboardGrid"><div className="card"><div className="cardHead"><h2>{uiText("🛒 اقتراحات إعادة الطلب")}</h2></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("المتوفر")}</th><th>{uiText("الحد")}</th><th>{uiText("اقترح")}</th><th>{uiText("التكلفة")}</th><th>{uiText("المورد")}</th></tr></thead><tbody>{reorder.map(x=><tr key={x.product_id}><td><b>{x.product_name}</b><small>{x.barcode||''}</small></td><td>{money(x.current_stock)}</td><td>{money(x.reorder_level)}</td><td>{money(x.suggested_quantity)}</td><td>{money(x.estimated_cost)}{uiText(" ل.س")}</td><td>{x.suggested_supplier||'—'}</td></tr>)}</tbody></table></div></div><div className="card"><div className="cardHead"><h2>{uiText("♻️ منتهٍ / تالف")}</h2></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الصلاحية")}</th><th>{uiText("الكمية")}</th><th></th></tr></thead><tbody>{expired.slice(0,30).map(x=><tr key={x.batch_id}><td>{x.name||'—'}</td><td>{x.expiry_date}</td><td>{money(x.quantity)}</td><td><button className="dangerBtn" onClick={()=>setDisposal({id:x.batch_id,quantity:1,reason:'منتهي الصلاحية'})}>{uiText("إتلاف")}</button></td></tr>)}</tbody></table></div></div></div>{scanOpen&&<div className="modal"><div className="modalBox"><button className="x" onClick={()=>setScanOpen(false)}>×</button><h2>{uiText("تصوير باركود الجرد")}</h2><video id="smartBarcodeVideo" className="barcodeVideo" playsInline/><p className="muted">{uiText("وجّه الكاميرا نحو باركود المنتج.")}</p></div></div>}{countOpen&&<Modal onClose={()=>{if(!completingCount)setCountOpen(false)}} title={countProduct?`جرد: ${countProduct.name}`:uiText("جرد المخزون")}><p className="muted">{uiText("أدخل الكمية الفعلية لكل منتج. النظام يجمع رصيد دفعات المنتج تلقائياً.")}</p><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الرصيد بالنظام")}</th><th>{uiText("الموجود الفعلي على الرف")}</th><th>{uiText("الفرق")}</th><th>{uiText("إجمالي المبيع")}</th><th>{uiText("قيمة المبيعات")}</th></tr></thead><tbody>{items.map(it=><tr key={it.id}><td><b>{it.product_name}</b><small>{it.barcode||''}</small></td><td>{money(it.expected_quantity)}</td><td><input className="qtyInput smartCountQty" inputMode="decimal" type="text" min="0" value={qtyDrafts[it.id]??''} onChange={e=>setActualDraft(it,e.target.value)} disabled={completingCount} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();e.currentTarget.blur()}}} placeholder="0" aria-label={`الكمية الفعلية لـ ${it.product_name}`}/></td><td>{it.actual_quantity==null?'—':money(it.difference)}</td><td>{countProduct?money(countProduct.total_sold||0):'—'}</td><td>{countProduct?money(countProduct.total_sold_value||0)+' ل.س':'—'}</td></tr>)}</tbody></table></div><button className="primary full" onClick={complete} disabled={completingCount}>{completingCount?uiText("جارٍ اعتماد الجرد…"):uiText("اعتماد الجرد")}</button></Modal>}{disposal&&<Modal onClose={()=>setDisposal(null)} title={uiText("تسجيل إتلاف")}><label>{uiText("الكمية")}<input type="number" min="0.01" value={disposal.quantity} onChange={e=>setDisposal({...disposal,quantity:e.target.value})}/></label><label>{uiText("السبب")}<textarea value={disposal.reason} onChange={e=>setDisposal({...disposal,reason:e.target.value})}/></label><button className="primary full" onClick={disposeStock} disabled={disposingStock||loading}>{uiText("حفظ الإتلاف")}</button></Modal>}</>}

function Returns(){
 const [rows,setRows]=useState([]),[saleItemId,setSaleItemId]=useState(''),[qty,setQty]=useState(1),[reason,setReason]=useState('مرتجع من الزبون'),[showCustomer,setShowCustomer]=useState(false),[showSupplier,setShowSupplier]=useState(false),[saleItems,setSaleItems]=useState([]),[returnOptions,setReturnOptions]=useState([]),[supplierPurchase,setSupplierPurchase]=useState(''),[supplierMode,setSupplierMode]=useState('count_1'),[supplierSelected,setSupplierSelected]=useState([]),[supplierReason,setSupplierReason]=useState('مرتجع إلى المورد');
 const load=async()=>{const [r,s,o]=await Promise.all([supabase.rpc('admin_return_list'),supabase.rpc('admin_list_sale_items'),supabase.rpc('admin_supplier_return_options')]);if(r.error)throw r.error;if(s.error)throw s.error;if(o.error)throw o.error;setRows(r.data||[]);setSaleItems(s.data||[]);setReturnOptions(o.data||[])};useEffect(()=>{load().catch(e=>notify(e.message))},[]);
 const [customerReturn,savingCustomerReturn]=useSingleSubmission(async()=>{const n=Number(qty);if(!saleItemId)return notify('اختر صنف البيع');if(!Number.isFinite(n)||n<=0)return notify('أدخل كمية موجبة');try{const {error}=await supabase.rpc('admin_customer_return',{p_sale_item_id:saleItemId,p_quantity:n,p_reason:reason});if(error)throw error;setShowCustomer(false);setSaleItemId('');setQty(1);await load();notify('تم تسجيل مرتجع الزبون وإعادة الكمية للدفعة')}catch(e){notify(e.message||'تعذر تسجيل المرتجع')}});
 const purchases=[...new Map(returnOptions.map(x=>[x.purchase_id,x])).values()];
 const purchaseItems=returnOptions.filter(x=>x.purchase_id===supplierPurchase);
 const toggleItem=(item)=>{setSupplierSelected(cur=>{const exists=cur.find(x=>x.batch_id===item.batch_id);if(exists)return cur.filter(x=>x.batch_id!==item.batch_id);return [...cur,{batch_id:item.batch_id,quantity:1}]})};
 const selectedCount=supplierSelected.length;
 const [supplierReturn,savingSupplierReturn]=useSingleSubmission(async()=>{if(!supplierPurchase)return notify('اختر فاتورة الشراء');if(supplierMode!=='full'&&selectedCount===0)return notify('حدد منتجاً واحداً على الأقل');if(['count_1','count_2','count_3'].includes(supplierMode)&&selectedCount!==Number(supplierMode.split('_')[1]))return notify(`يجب تحديد ${Number(supplierMode.split('_')[1])} منتج`);const items=supplierSelected.map(x=>({...x,quantity:Number(x.quantity)}));if(items.some(x=>!Number.isFinite(x.quantity)||x.quantity<=0))return notify('كل كمية مرتجع يجب أن تكون موجبة');try{const {error}=await supabase.rpc('admin_supplier_return_bundle',{p_purchase_id:supplierPurchase,p_mode:supplierMode,p_items:items,p_reason:supplierReason});if(error)throw error;setShowSupplier(false);setSupplierPurchase('');setSupplierSelected([]);setSupplierMode('count_1');await load();notify('تم تسجيل مرتجع المورد وتحديث المخزون')}catch(e){notify(e.message||'تعذر تسجيل مرتجع المورد')}});
 return <><PageHead title={uiText("المرتجعات")} sub={uiText("مرتجع من الزبون أو مرتجع إلى المورد مع تحديث المخزون والتدقيق")} refresh={load} actions={<><button className="primary" onClick={()=>setShowCustomer(true)}>{uiText("مرتجع زبون")}</button><button className="secondaryAction" onClick={()=>setShowSupplier(true)}>{uiText("مرتجع للمورد")}</button></>}/><div className="tableWrap"><table><thead><tr><th>{uiText("النوع")}</th><th>{uiText("الدواء")}</th><th>{uiText("الكمية")}</th><th>{uiText("القيمة")}</th><th>{uiText("السبب")}</th><th>{uiText("التاريخ")}</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td>{r.return_type==='customer'?uiText("من الزبون"):uiText("إلى المورد")}</td><td>{r.product_name}</td><td>{money(r.quantity)}</td><td>{money(r.amount)}{uiText(" ل.س")}</td><td>{r.reason||'—'}</td><td>{localDateTime(r.created_at)}</td></tr>)}</tbody></table>{!rows.length&&<div className="emptyCart">{uiText("لا توجد مرتجعات.")}</div>}</div>{showCustomer&&<Modal onClose={()=>setShowCustomer(false)} title={uiText("مرتجع من الزبون")}><label>{uiText("صنف البيع")}<select value={saleItemId} onChange={e=>setSaleItemId(e.target.value)}><option value="">{uiText("اختر صنف البيع")}</option>{saleItems.map(x=><option key={x.id} value={x.id}>{x.product_name}{uiText(" — كمية ")}{x.quantity} — {localDateTime(x.created_at)}</option>)}</select></label><label>{uiText("الكمية")}<input type="number" min="0.01" value={qty} onChange={e=>setQty(e.target.value)}/></label><label>{uiText("السبب")}<textarea value={reason} onChange={e=>setReason(e.target.value)}/></label><button className="primary full" onClick={customerReturn} disabled={savingCustomerReturn||savingSupplierReturn}>{uiText("تسجيل المرتجع")}</button></Modal>}{showSupplier&&<Modal onClose={()=>setShowSupplier(false)} title={uiText("مرتجع إلى المورد")}><label>{uiText("فاتورة الشراء")}<select value={supplierPurchase} onChange={e=>{setSupplierPurchase(e.target.value);setSupplierSelected([])}}><option value="">{uiText("اختر فاتورة الشراء")}</option>{purchases.map(p=><option key={p.purchase_id} value={p.purchase_id}>{p.invoice_number||'بدون رقم'} — {p.supplier_name||'بدون مورد'} — {p.purchase_date||'—'}</option>)}</select></label>{supplierPurchase&&<><label>{uiText("نوع المرتجع")}<select value={supplierMode} onChange={e=>{setSupplierMode(e.target.value);setSupplierSelected([])}}><option value="full">{uiText("الدفعة/الفاتورة كاملة (المتوفر القابل للإرجاع)")}</option><option value="count_1">{uiText("منتج واحد")}</option><option value="count_2">{uiText("منتجان")}</option><option value="count_3">{uiText("ثلاثة منتجات")}</option><option value="selected">{uiText("منتجات محددة")}</option></select></label>{supplierMode!=='full'&&<div className="returnProductPicker">{purchaseItems.map(item=>{const chosen=supplierSelected.find(x=>x.batch_id===item.batch_id);return <div className={`returnProductOption ${chosen?'selected':''}`} key={item.batch_id}><button type="button" onClick={()=>toggleItem(item)}><b>{item.product_name}</b><small>{uiText("المتوفر: ")}{money(item.available_quantity)}{uiText(" • سعر النت: ")}{money(item.purchase_price)}{uiText(" ل.س • الصلاحية: ")}{item.expiry_date||'—'}</small></button>{chosen&&<input type="number" min="0.01" max={item.available_quantity} value={chosen.quantity} onChange={e=>setSupplierSelected(cur=>cur.map(x=>x.batch_id===item.batch_id?{...x,quantity:e.target.value}:x))}/>}</div>})}</div>}<label>{uiText("السبب")}<textarea value={supplierReason} onChange={e=>setSupplierReason(e.target.value)}/></label><button className="primary full" onClick={supplierReturn} disabled={savingCustomerReturn||savingSupplierReturn}>{uiText("تسجيل المرتجع")}</button></>}</Modal>}</>}
function AuditDetailsModal({log,close,actionLabel}){
 if(!log)return null;
 const [tab,setTab]=useState('summary');
 const d=log.details&&typeof log.details==='object'?log.details:{};
 const items=Array.isArray(d.items)?d.items:[];
 const labels={
  supplier_name:'اسم المورد',supplier_id:'معرّف المورد',invoice_number:'رقم الفاتورة',invoice_date:'تاريخ الفاتورة',total:'الإجمالي',items_count:'عدد الأصناف',notes:'ملاحظات',reason:'السبب',quantity:'الكمية',purchase_price:'سعر الشراء',sale_price:'سعر البيع',old_quantity:'الكمية السابقة',new_quantity:'الكمية الجديدة',net_difference:'صافي الفرق',amount:'القيمة',product_name:'اسم الدواء',batch_number:'رقم الدفعة',type:'نوع الحركة',signed_amount:'المبلغ بعد الإشارة',payment_method:'طريقة الدفع',previous_balance:'الرصيد السابق',new_balance:'الرصيد الجديد',mode:'نوع العملية',count_id:'معرّف الجرد',purchase_id:'معرّف الشراء',sale_id:'معرّف البيع',sale_item_id:'معرّف صنف البيع',debtor_name:'اسم المتدين',customer_name:'اسم العميل',cashbox_entry_id:'معرّف حركة الصندوق',supplier_payment_id:'معرّف دفعة المورد'
 };
 const action=actionLabel[log.action]||log.action||'تفاصيل العملية';
 const format=(k,v)=>{
  if(v==null||v==='')return '—';
  if(typeof v==='boolean')return v?'نعم':'لا';
  if(typeof v==='object')return JSON.stringify(v,null,2);
  if(['amount','total','purchase_price','sale_price','old_quantity','new_quantity','net_difference','quantity','signed_amount','previous_balance','new_balance'].includes(k)&&Number.isFinite(Number(v)))return `${money(v)} ل.س`;
  return String(v);
 };
 return <div className="modal" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div className="modalBox auditModal auditDetailsModal" dir="rtl">
  <button className="x" onClick={close}>×</button>
  <div className="auditModalHead"><div><span className="auditEyebrow">{uiText("سجل الأمان والتدقيق")}</span><h2>{action}</h2><p>{localDateTime(log.created_at)} • {log.entity_type||'—'}</p></div><FileText/></div>
  <div className="auditTabs" role="tablist"><button className={tab==='summary'?'active':''} onClick={()=>setTab('summary')}>{uiText("ملخص العملية")}</button><button className={tab==='items'?'active':''} onClick={()=>setTab('items')}>{uiText("الأصناف والدفعات ")}<b>{items.length}</b></button><button className={tab==='data'?'active':''} onClick={()=>setTab('data')}>{uiText("البيانات والتدقيق")}</button></div>
  {tab==='summary'&&<div className="auditSummaryPanel"><div className="auditHeroStat"><span>{uiText("نوع العملية")}</span><strong>{action}</strong></div><div className="auditHeroStat"><span>{uiText("التاريخ والوقت")}</span><strong>{localDateTime(log.created_at)}</strong></div><div className="auditHeroStat"><span>{uiText("نوع السجل")}</span><strong>{log.entity_type||'—'}</strong></div><div className="auditHeroStat"><span>{uiText("عدد الأصناف")}</span><strong>{items.length}</strong></div><div className="auditFieldGrid">{Object.entries(d).filter(([k])=>k!=='items').slice(0,8).map(([k,v])=><div className="auditField" key={k}><b>{labels[k]||k}</b><span>{format(k,v)}</span></div>)}</div></div>}
  {tab==='items'&&<div className="auditItemsPanel">{items.length?<div className="auditDetailCards">{items.map((it,i)=><div className="auditItemCard" key={i}><div className="auditItemTitle"><b>{it.product_name||'منتج غير معروف'}</b><span>#{i+1}</span></div><div className="auditItemGrid"><span><b>{uiText("رقم الدفعة")}</b>{it.batch_number||'—'}</span><span><b>{uiText("الكمية")}</b>{it.quantity??'—'}</span><span><b>{uiText("سعر الشراء")}</b>{it.purchase_price!=null?money(it.purchase_price)+' ل.س':'—'}</span><span><b>{uiText("سعر المبيع")}</b>{it.sale_price!=null?money(it.sale_price)+' ل.س':'—'}</span><span><b>{uiText("الصلاحية")}</b>{it.expiry_date||'—'}</span><span><b>{uiText("الباركود")}</b>{it.barcode||'—'}</span></div></div>)}</div>:<div className="auditEmptyState">{uiText("لا توجد أصناف أو دفعات مرتبطة بهذه العملية.")}</div>}</div>}
  {tab==='data'&&<div className="auditDataPanel"><div className="auditSectionTitle"><b>{uiText("البيانات المسجلة")}</b><span>{uiText("كل القيم كما سُجلت في سجل التدقيق")}</span></div>{Object.entries(d).filter(([k])=>k!=='items').map(([k,v])=><div className="auditField auditFieldWide" key={k}><b>{labels[k]||k}</b><span>{format(k,v)}</span></div>)}{!Object.keys(d).length&&<div className="auditEmptyState">{uiText("لا توجد تفاصيل إضافية لهذه العملية.")}</div>}</div>}
 </div></div>
}
function Security(){const [logs,setLogs]=useState([]),[err,setErr]=useState(''),[selected,setSelected]=useState(null),[health,setHealth]=useState(null),[integrity,setIntegrity]=useState(null),[healthBusy,setHealthBusy]=useState(false);const load=async()=>{setErr('');const {data,error}=await supabase.from('audit_logs').select('*').order('created_at',{ascending:false}).limit(150);if(error){setErr(error.message);throw error}
 const base=data||[];
 const ids=[...new Set(base.filter(r=>r.entity_type==='sale'&&r.entity_id).map(r=>r.entity_id))];
 let numbers={};
 if(ids.length){const result=await supabase.rpc('admin_sale_invoice_numbers_v1',{p_sale_ids:ids});if(!result.error)numbers=result.data||{};}
 setLogs(base.map(r=>({...r,sale_invoice_number:r.entity_type==='sale'?numbers[r.entity_id]||null:null})))};const checkHealth=async()=>{setHealthBusy(true);try{const [h,i]=await Promise.all([supabase.rpc('admin_system_healthcheck'),supabase.rpc('admin_financial_integrity_check')]);if(h.error)throw h.error;if(i.error)throw i.error;setHealth(h.data);setIntegrity(i.data)}catch(e){notify(e?.message||'تعذر إتمام فحص ترابط النظام')}finally{setHealthBusy(false)}};useEffect(()=>{load().catch(console.warn)},[]);const actionLabel={complete_sale:'إتمام بيع',admin_create_batch:'إضافة دفعة',admin_create_purchase:'إضافة فاتورة شراء',admin_delete_purchase:'حذف فاتورة شراء',create_public_order:'إنشاء طلب',admin_update_order_status:'تغيير حالة طلب',admin_delete_order:'حذف طلب',admin_delete_batch:'حذف دفعة',adjust_stock:'تعديل مخزون',admin_create_supplier:'إضافة مورد',admin_update_supplier:'تعديل مورد',admin_delete_supplier:'حذف مورد',inventory_count_complete:'اعتماد جرد',admin_dispose_stock:'إتلاف مخزون',customer_return:'مرتجع من الزبون',supplier_return:'مرتجع إلى المورد',admin_update_product_price:'تعديل أسعار منتج',supplier_payment:'دفعة لمورد',supplier_payment_currency_v2:'دفعة مورد بعملة مختارة',supplier_payment_advance_v3:'دفعة مورد ورصيد مقدم',supplier_advance_applied:'استخدام رصيد مقدم',purchase_with_supplier_advance:'شراء مع رصيد المورد',debtor_payment:'تحصيل دين',cashbox_entry:'حركة صندوق',cashbox_count:'جرد درج الكاشير',admin_create_debtor:'إضافة متدين'};return <><PageHead title={uiText("الأمان والتدقيق")} sub={uiText("صلاحيات الإدارة وسجل العمليات وفحص ترابط الحسابات")} refresh={load} actions={<button className="secondaryAction" onClick={checkHealth} disabled={healthBusy}><Activity/> {healthBusy?uiText("جارٍ الفحص…"):uiText("فحص ترابط النظام")}</button>}/>{health&&<div className="card securityHealthCard"><div className="cardHead"><div><h2>{uiText("حالة النظام")}</h2><p>{health.admin?uiText("جلسة الإدارة والصلاحيات سليمة"):uiText("تحقق من صلاحية الإدارة")}</p></div><span className={health.admin?'activePill':'mutedPill'}>{health.admin?uiText("سليم"):uiText("يحتاج تحقق")}</span></div><div className="detailGrid"><div><b>{uiText("الجداول الأساسية")}</b><span>{Object.values(health.tables||{}).filter(Boolean).length} / {Object.keys(health.tables||{}).length}</span></div><div><b>{uiText("الأعمدة الأساسية")}</b><span>{Object.values(health.columns||{}).filter(Boolean).length} / {Object.keys(health.columns||{}).length}</span></div><div><b>{uiText("الدوال الأساسية")}</b><span>{Object.values(health.functions||{}).filter(Boolean).length} / {Object.keys(health.functions||{}).length}</span></div></div>{integrity&&<div className="integrityChecksGrid">{[['مبيعات نقدية مرتبطة بالصندوق','missing_cash_sales'],['تحصيل ديون نقدي مرتبط بالصندوق','missing_cash_debtor_payments'],['دفعات موردين نقدية مرتبطة بالصندوق','missing_cash_supplier_payments'],['مرتجعات زبائن نقدية مرتبطة بالاسترداد','missing_customer_refunds'],['فواتير بيع بدون أصناف','sales_without_items'],['فواتير شراء بدون أصناف','purchases_without_items'],['دفعات موردين بدون توزيع على فاتورة','supplier_payments_without_allocations'],['مرتجعات بدون حركة مخزون','returns_without_stock_movement'],['تعارض أرصدة فواتير الموردين','purchase_balance_mismatches'],['تطابق دفعات الموردين مع الصندوق','supplier_payment_cash_mismatches'],['توزيع دفعات الموردين بالكامل','supplier_payment_allocation_mismatches'],['سلامة الدفعات المقدمة واستخدامها','supplier_advance_invalid_balances']].map(([label,key])=><div key={key}><span>{label}</span><b className={Number(integrity[key]||0)===0?'good':'bad'}>{Number(integrity[key]||0)===0?uiText("سليم"):integrity[key]}</b></div>)}</div>}</div>}
 <div className="card securityIntro"><h2>{uiText("حماية النظام")}</h2><p>{uiText("الوصول الإداري يعتمد على Supabase Auth ودور الإدارة. كل عملية مالية مهمة يجب أن ترتبط بالمخزون أو الصندوق أو الذمم وسجل التدقيق حسب نوعها.")}</p></div>{err&&<div className="error" style={{marginTop:12}}>{err}</div>}<div className="tableWrap"><table><thead><tr><th>{uiText("العملية")}</th><th>{uiText("نوع السجل")}</th><th>{uiText("التاريخ والوقت")}</th><th>{uiText("التفاصيل")}</th></tr></thead><tbody>{logs.map(r=><tr key={r.id}><td>{actionLabel[r.action]||r.action||'—'}{r.sale_invoice_number&&<div style={{fontWeight:700}}>{uiText("فاتورة بيع رقم ")}{r.sale_invoice_number}</div>}</td><td>{r.entity_type||'—'}</td><td>{localDateTime(r.created_at)}</td><td className="auditDetails"><button type="button" className="auditDocBtn" title={uiText("فتح تفاصيل العملية")} aria-label={uiText("فتح تفاصيل العملية")} onClick={(e)=>{e.stopPropagation();setSelected({...r,details:{...(r.details||{}),...(r.sale_invoice_number?{invoice_number:r.sale_invoice_number}:{})}})}}><FileText size={18}/><span>{uiText("التفاصيل")}</span></button></td></tr>)}</tbody></table>{!logs.length&&!err&&<div className="emptyCart">{uiText("لا توجد عمليات مسجلة بعد.")}</div>}</div>{selected&&<AuditDetailsModal log={selected} close={()=>setSelected(null)} actionLabel={actionLabel}/>}</>}

function Login({onSignIn}){
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[err,setErr]=useState('');
 const [recoveryMessage,setRecoveryMessage]=useState('');
 const [requestRecovery,recoveryBusy]=useSingleSubmission(async()=>{
   setRecoveryMessage('');
   if(!email.trim()){setRecoveryMessage(uiText('أدخل بريد الحساب أولاً.'));return;}
   try{
     const {error}=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo:window.location.origin+'/'});
     setRecoveryMessage(uiText(error?'تعذّر إرسال طلب الاسترداد. حاول مجدداً.':'إذا كان البريد مرتبطاً بحساب فستصلك رسالة الاسترداد.'));
   }catch{setRecoveryMessage(uiText('تعذّر الاتصال بخدمة الاسترداد.'));}
 });
 const [passwordVisible,setPasswordVisible]=useState(false);
 const [animationRun,setAnimationRun]=useState(0);
 const [submitLogin,busy]=useSingleSubmission(async()=>{
  setErr('');
  const {error}=await onSignIn({email,password});
  if(error)setErr(error.message);
 });
 return <main className="publicLogin publicEmeraldLogin publicCapsuleGateway" dir={getSystemDirection()}>
  <a href="#home" className="publicBack">{uiText("العودة للموقع ")}<ChevronLeft size={17} aria-hidden="true"/></a>
  <div className="publicLoginStage">
   <div className="gatewayLayout">
    <div className="publicLoginIdentity">
     <img src="/logo.png" alt={CFG.name} width="80" height="80"/>
     <strong>{CFG.name}</strong>
    </div>
   <div className="gatewayFormStage">
   <div className="gatewayFrame" aria-hidden="true"/>
   <form className="publicLoginCard" onSubmit={e=>{e.preventDefault();submitLogin()}} aria-labelledby="admin-login-title">
    <div className="publicLoginFields">
     <h1 id="admin-login-title">{uiText("دخول الإدارة")}</h1>
     <label htmlFor="admin-login-email">{uiText("البريد الإلكتروني")}<span className="publicLoginField"><Mail size={18} aria-hidden="true"/><input id="admin-login-email" type="email" dir="ltr" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} required/></span></label>
     <label htmlFor="admin-login-password">{uiText("كلمة المرور")}<span className="publicLoginField"><ShieldCheck size={18} aria-hidden="true"/><input id="admin-login-password" type={passwordVisible?'text':'password'} dir="ltr" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required/><button type="button" className="gatewayPasswordToggle" aria-controls="admin-login-password" aria-pressed={passwordVisible} onClick={()=>setPasswordVisible(value=>!value)}>{passwordVisible?uiText("إخفاء"):uiText("إظهار")}</button></span></label>
     <button type="button" onClick={requestRecovery} disabled={busy||recoveryBusy}>{uiText("نسيت كلمة المرور")}</button><a href="/?workspace=recover">{uiText("استرداد بالبريد الاحتياطي")}</a><a href="/?workspace=staff">{uiText("دخول الموظفين والدعم")}</a>
     {recoveryMessage&&<p role="status">{recoveryMessage}</p>}
     {err&&<div className="error" role="alert">{err}</div>}
     <button className="publicPrimary" type="submit" disabled={busy}><span>{busy?uiText("جارٍ الدخول…"):uiText("الدخول إلى لوحة الإدارة")}</span><ChevronLeft size={18} aria-hidden="true"/></button>
    </div>
   </form>
   <div key={animationRun} className="gatewayAnimation" aria-hidden="true">
   <div className="publicLoginParticles">
    {Array.from({length:24},(_,i)=>{
     const side=Math.floor(i/6), step=(i%6)/5;
     const x=side===0?step*100:side===1?100:side===2?(1-step)*100:0;
     const y=side===0?0:side===1?step*100:side===2?100:(1-step)*100;
     return <i key={i} style={{'--particle-x':`${x}%`,'--particle-y':`${y}%`,'--particle-delay':`${550+(i%6)*48}ms`}}/>;
    })}
   </div>
   <div className="publicLoginCapsule" aria-hidden="true">
    <span className="publicCapsuleHalf publicCapsuleRight"><span>{CFG.name}</span></span>
    <span className="publicCapsuleHalf publicCapsuleLeft"><img src="/logo.png" alt=""/></span>
   </div>
   </div>
   </div>
   </div>
   <button type="button" className="gatewayReplay" onClick={()=>setAnimationRun(value=>value+1)}><RefreshCw size={15} aria-hidden="true"/>{uiText(" إعادة حركة الدخول")}</button>
  </div>
 </main>;
}
function AdminWelcome({owner,onContinue,startup=false}){
 const duration=4200;
 useEffect(()=>{
  if(!onContinue)return;
  const timer=window.setTimeout(onContinue,window.matchMedia('(prefers-reduced-motion: reduce)').matches?1000:duration);
  return()=>window.clearTimeout(timer);
 },[onContinue]);
 const moveLight=event=>{
  if(event.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const screen=event.currentTarget;
  const bounds=screen.getBoundingClientRect();
  screen.style.setProperty('--welcome-light-x',`${event.clientX-bounds.left}px`);
  screen.style.setProperty('--welcome-light-y',`${event.clientY-bounds.top}px`);
 };
 return <main className={startup?"publicLogin pharmacyWelcome startupWelcome":"publicLogin pharmacyWelcome"} dir="rtl" onPointerMove={moveLight} style={{'--welcome-duration':`${duration}ms`}}>
  <div className="pharmacyWelcomeScenery" aria-hidden="true"><i/><i/><i/></div>
  <div className="pharmacyWelcomeContent">
   <div className="pharmacyWelcomeEmblem" aria-hidden="true">
    <span className="pharmacyWelcomeHalo"/>
    <span className="pharmacyWelcomeSeal"/>
    <div className="welcomeOpeningCapsule"><i/><i/></div>
    <div className="welcomePellets">
     {Array.from({length:12},(_,i)=><i key={i} style={{'--angle':`${i*30}deg`,'--delay':`${640+i*32}ms`}}/>)}
    </div>
    <img src="/logo.png" alt="" width="108" height="108"/>
   </div>
   <div className="pharmacyWelcomeMessage" role="status">
    <h1>{startup?uiText("أهلاً بك في صيدلية عبدالهادي"):owner?<><span>{uiText("أهلاً بك، مديرنا")}</span><strong>{uiText("دكتور نصر")}</strong></>:uiText("أهلاً بك في إدارة الصيدلية")}</h1>
    {startup&&<p className="startupStatus">{uiText("جاري تشغيل النظام…")}</p>}
   </div>
  </div>
 </main>;
}

const ownerEmail='drnaser@pharmahadi.com';
const isAdminSession=session=>session?.user?.email===ownerEmail||session?.user?.app_metadata?.role==='admin'||['system_owner','system_admin'].includes(session?.user?.app_metadata?.system_role);

function Root(){
 useSystemLanguage();
 const recovery=React.useSyncExternalStore(managerRecovery.subscribe,managerRecovery.getState,managerRecovery.getState);
 useEffect(()=>{
   if(recovery!=='pending')return;
   const timer=setTimeout(()=>managerRecovery.timeout(),12000);
   return ()=>clearTimeout(timer);
 },[recovery]);
 const finishRecovery=()=>{
   managerRecovery.reset();window.history.replaceState(null,'',window.location.pathname+'#admin');
 };
 const [session,setSession]=useState(null);
 const [checked,setChecked]=useState(false);
 const [opening,setOpening]=useState(true);
 useEffect(()=>{const timer=setTimeout(()=>setOpening(false),850);return()=>clearTimeout(timer);},[]);
 const [welcome,setWelcome]=useState(false);
 const signingIn=useRef(false);
 const continueToAdmin=React.useCallback(()=>setWelcome(false),[]);

 useEffect(()=>{
  let alive=true;
  if(!supabase){setChecked(true);return;}
  (async()=>{
   const {data}=await supabase.auth.getSession();
   let current=data?.session||null;
   if(current?.user?.email===ownerEmail&&current.user.app_metadata?.role!=='admin'){
    try{const result=await supabase.auth.refreshSession();current=result.data?.session||current}catch{}
   }
   if(alive){setSession(current);setChecked(true);}
  })();
  const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,current)=>{
   if(!signingIn.current)setSession(current);
   if(!current)setWelcome(false);
  });
  return()=>{alive=false;subscription.unsubscribe()};
 },[]);

 const signIn=async credentials=>{
  signingIn.current=true;
  try{
   const result=await supabase.auth.signInWithPassword(credentials);
   if(!result.error){
    setWelcome(isAdminSession(result.data?.session));
    setSession(result.data?.session||null);
   }
   return result;
  }finally{signingIn.current=false;}
 };
 if(recovery==='ready')return <RecoveryPasswordForm auth={supabase.auth} enabled recoveryState={recovery} onDone={finishRecovery} onRestart={finishRecovery}/>;
 if(recovery==='pending')return <Splash/>;
 if(recovery==='failed'||recovery==='invalid')return <main className="login"><p role="alert">{uiText("تعذّر التحقق من رابط الاسترداد.")}</p><button onClick={finishRecovery}>{uiText("العودة إلى الدخول")}</button></main>;
 if(!checked||(opening&&isAdminSession(session)))return <AdminWelcome startup/>;
 if(isAdminSession(session)){
  if(welcome)return <AdminWelcome owner={session.user.email===ownerEmail} onContinue={continueToAdmin}/>;
  return <Admin onLogout={()=>supabase.auth.signOut()}/>;
 }
 return <CustomerOrLogin onSignIn={signIn}/>;
}
function CustomerOrLogin({onSignIn}){
 const [login,setLogin]=useState(()=>location.hash==='#admin');
 useEffect(()=>{
  const sync=()=>{setLogin(location.hash==='#admin');if(location.hash==='#admin'||location.hash==='#home')window.scrollTo(0,0)};
  window.addEventListener('hashchange',sync);
  return()=>window.removeEventListener('hashchange',sync);
 },[]);
 return login?<Login onSignIn={onSignIn}/>:<Customer/>;
}
createRoot(document.getElementById('root')).render(<><AppErrorBoundary>{workspace==='staff'?<Staff Shell={Admin}/>:['recover','mail'].includes(workspace)?<Recovery/>:<Root/>}</AppErrorBoundary><SmartToastHost/></>);


:uiText("ل.س")}</span></div><div><b>{uiText("خصم الفاتورة")}</b><span>{money(detail.discount_amount||0)} {detail.currency==='USD'?'$':uiText("ل.س")}{detail.discount_type==='percent'&&Number(detail.discount_value)>0?` (${money(detail.discount_value)}٪)`:''}</span></div><div><b>{uiText("بعد الخصم")}</b><span><strong>{money(detail.total)} {detail.currency==='USD'?'$':uiText("ل.س")}</strong></span></div><div><b>{uiText("المدفوع")}</b><span>{money(detail.paid_amount||0)} {detail.currency==='USD'?'$':uiText("ل.س")}</span></div><div><b>{uiText("المتبقي")}</b><span className={Number(detail.due_amount)>0?'dangerText':''}>{money(detail.due_amount||0)} {detail.currency==='USD'?'$':uiText("ل.س")}</span></div><div><b>{uiText("حالة الدفع")}</b><span>{detail.payment_status==='paid'?uiText("مدفوعة بالكامل"):Number(detail.paid_amount||0)>0?uiText("مدفوعة جزئياً"):uiText("غير مدفوعة")}</span></div></div><h3>{uiText("الأصناف")}</h3><p className="muted">{uiText("تعديل عملة المبيع فقط، دون تغيير السعر الرقمي أو الكمية أو المدفوعات. تعتمد نقطة البيع سعر الصرف الحالي.")}</p><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الباركود")}</th><th>{uiText("المادة الفعالة")}</th><th>{uiText("الكمية")}</th><th>{uiText("البونص")}</th><th>{uiText("إجمالي الداخل")}</th><th>{uiText("سعر الشراء (")}{detail.currency==='USD'?'$':uiText("ل.س")})</th><th>{uiText("سعر المبيع")}</th><th>{uiText("عملة المبيع")}</th><th>{uiText("الصلاحية")}</th></tr></thead><tbody>{(detail.items||[]).map(x=><tr key={x.id}><td>{latinDigits(x.product_name)}</td><td>{latinDigits(x.barcode||'—')}</td><td>{x.active_ingredient||'—'}</td><td>{x.quantity}</td><td>{x.bonus_quantity||0}</td><td>{money(Number(x.quantity||0)+Number(x.bonus_quantity||0))}</td><td>{money(x.purchase_price)} {detail.currency==='USD'?' {x.sale_currency==='USD'?'$':uiText("ل.س")}</td><td><div className="purchaseDetailCurrencyEdit"><select aria-label={`عملة بيع ${x.product_name}`} disabled={detailCurrencySaving!==null} value={detailCurrencyDrafts[x.id]||x.sale_currency||'SYP'} onChange={e=>setDetailCurrencyDrafts(v=>({...v,[x.id]:e.target.value}))}><option value="SYP">{uiText("ليرة سورية")}</option><option value="USD">{uiText("دولار USD")}</option></select><button type="button" className="secondaryAction" disabled={detailCurrencySaving!==null||(detailCurrencyDrafts[x.id]||x.sale_currency||'SYP')===(x.sale_currency||'SYP')} onClick={()=>saveDetailSaleCurrency(x)}>{detailCurrencySaving===x.id?uiText("جارٍ الحفظ…"):uiText("حفظ العملة")}</button></div></td><td>{x.expiry_date||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("وصول استلام الدفعات")}</h3><div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ")}</th><th>{uiText("رقم وصل الاستلام")}</th></tr></thead><tbody>{(detail.payments||[]).map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{getReceipt(p.notes)||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("دفعات الفاتورة")}</h3>{(detail.payments||[]).length?<div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ والساعة")}</th><th>{uiText("المحسوم من الفاتورة")}</th><th>{uiText("إجمالي الدفعة الأصلية")}</th><th>{uiText("سعر الصرف")}</th><th>{uiText("طريقة الدفع")}</th><th>{uiText("ملاحظات")}</th></tr></thead><tbody>{detail.payments.map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{p.from_advance&&<small className="supplierCreditBadge">{uiText("مستخدم من دفعة مقدمة")}</small>}{Number(p.advance_created)>0&&<small className="supplierCreditBadge">{uiText("رصيد زائد ")}{supplierMoney(p.advance_created)}</small>}{supplierMoney(p.amount)} {detail.currency==='USD'?'$':uiText("ل.س")}</td><td>{supplierMoney(p.tender_amount??p.amount)} {(p.tender_currency||p.currency||detail.currency)==='USD'?'$':uiText("ل.س")}<small>{uiText("قد تكون موزعة على عدة فواتير")}</small></td><td>{supplierMoney(p.tender_fx_rate??p.fx_rate)}</td><td>{p.payment_method==='cash'?uiText("نقداً — خرج من الصندوق"):uiText("طريقة أخرى")}</td><td>{p.notes||'—'}</td></tr>)}</tbody></table></div>:<div className="emptyCart">{uiText("لم تسجل دفعة لهذه الفاتورة.")}</div>}<div className="purchaseAuditNote">{uiText("الدفع النقدي المسجل هنا مرتبط بحركة خروج من الصندوق وسجل التدقيق عبر نظام المحاسبة.")}</div></Modal>}
 </>}

function Customers(){
 const [rows,setRows]=useState([]),[selected,setSelected]=useState(null),[busy,setBusy]=useState(false),[q,setQ]=useState('');
 const load=async()=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_customer_profiles');if(error)throw error;setRows(data||[])}catch(e){notify(e.message||'تعذر تحميل العملاء')}finally{setBusy(false)}};
 useEffect(()=>{load()},[]);
 const open=async r=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_customer_history',{p_customer_id:r.id});if(error)throw error;setSelected(data)}catch(e){notify(e.message||'تعذر تحميل سجل العميل')}finally{setBusy(false)}};
 const filtered=rows.filter(r=>(`${r.name||''} ${r.phone||''} ${r.address||''}`).toLowerCase().includes(q.toLowerCase()));
 return <><PageHead title={uiText("العملاء")} sub={uiText("ملفات العملاء، الطلبات السابقة وإجمالي الإنفاق")} refresh={load}/><div className="toolbar"><div className="search"><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder={uiText("ابحث بالاسم أو الهاتف…")}/></div></div><div className="tableWrap"><table><thead><tr><th>{uiText("الاسم")}</th><th>{uiText("الهاتف")}</th><th>{uiText("الطلبات")}</th><th>{uiText("إجمالي المشتريات")}</th><th>{uiText("آخر طلب")}</th><th>{uiText("الملف")}</th></tr></thead><tbody>{filtered.map(r=><tr key={r.id}><td><b>{r.name||'—'}</b><small>{r.address||''}</small></td><td>{r.phone||'—'}</td><td>{r.orders_count||0}</td><td>{money(r.total_spent)}{uiText(" ل.س")}</td><td>{r.last_order_at?localDateTime(r.last_order_at):'—'}</td><td><button className="iconBtn" onClick={()=>open(r)}><FileText/></button></td></tr>)}</tbody></table>{!filtered.length&&<div className="emptyCart">{uiText("لا يوجد عملاء مطابقون.")}</div>}</div>{selected&&<Modal onClose={()=>setSelected(null)} title={`ملف العميل: ${selected.customer?.name||'—'}`}><div className="detailGrid"><div><b>{uiText("الهاتف")}</b><span>{selected.customer?.phone||'—'}</span></div><div><b>{uiText("العنوان")}</b><span>{selected.customer?.address||'—'}</span></div></div><h3>{uiText("الطلبات السابقة")}</h3>{(selected.orders||[]).length?<div className="tableWrap"><table><thead><tr><th>{uiText("الطلب")}</th><th>{uiText("التاريخ")}</th><th>{uiText("الحالة")}</th><th>{uiText("الإجمالي")}</th></tr></thead><tbody>{selected.orders.map(o=><tr key={o.id}><td>{o.public_code||String(o.id).slice(0,8)}</td><td>{localDateTime(o.created_at)}</td><td>{o.status}</td><td>{money(o.total)}{uiText(" ل.س")}</td></tr>)}</tbody></table></div>:<div className="emptyCart">{uiText("لا توجد طلبات سابقة.")}</div>}</Modal>}</>}

async function readPages(query){
 const pageSize=500;
 const rows=[];
 for(let offset=0;;offset+=pageSize){
  const {data,error}=await query(offset,offset+pageSize-1);
  if(error)throw error;
  const page=Array.isArray(data)?data:[];
  rows.push(...page);
  if(page.length<pageSize)return rows;
 }
}

function SmartInventory(){
 const [reorder,setReorder]=useState([]),[batches,setBatches]=useState([]),[loading,setLoading]=useState(false),[disposal,setDisposal]=useState(null),[countOpen,setCountOpen]=useState(false),[countId,setCountId]=useState(null),[items,setItems]=useState([]),[qtyDrafts,setQtyDrafts]=useState({}),[productQ,setProductQ]=useState(''),[productResults,setProductResults]=useState([]),[scanOpen,setScanOpen]=useState(false),[selectedProduct,setSelectedProduct]=useState(null),[lastCountResult,setLastCountResult]=useState(null);
 const [loadErrors,setLoadErrors]=useState([]),[searchState,setSearchState]=useState('idle');
 const searchInput=useRef(null);
 const [countProduct,setCountProduct]=useState(null);
 const countSession=useRef(null);
 const load=async()=>{
  setLoading(true);
  setLoadErrors([]);
  const today=new Date();
  const expiryLimit=new Date(today);
  expiryLimit.setDate(today.getDate()+30);
  const sections=[
   ['اقتراحات إعادة الطلب',()=>readPages((from,to)=>supabase.rpc('admin_reorder_recommendations')
    .gt('reorder_level',0).order('current_stock').order('product_name').order('product_id').range(from,to)),setReorder],
   ['الدفعات المنتهية والقريبة من الانتهاء',()=>readPages((from,to)=>supabase.rpc('admin_get_inventory')
    .gt('quantity',0).lte('expiry_date',localDateKey(expiryLimit)).order('expiry_date').order('batch_id').range(from,to)),setBatches],
   ['نتيجة آخر جرد',async()=>{
    const {data,error}=await supabase.rpc('admin_latest_inventory_count_result');
    if(error)throw error;
    return data;
   },setLastCountResult]
  ];
  const results=await Promise.allSettled(sections.map(async([,fetchSection,update])=>update(await fetchSection())));
  setLoadErrors(results.flatMap((result,i)=>result.status==='rejected'
   ? [sections[i][0]+' — '+(result.reason?.message||'تعذر التحميل')] : []));
  setLoading(false);
 };
 useEffect(()=>{load()},[]);

 const selectProduct=product=>{
  setSelectedProduct(product);
  setProductQ(product.barcode||product.name||'');
  setProductResults([]);
  setSearchState('idle');
 };
 const changeProductQuery=value=>{
  setSelectedProduct(null);
  setProductQ(value);
  setProductResults([]);
  setSearchState(value.trim()?'loading':'idle');
 };
 useEffect(()=>{
  const q=productQ.trim();
  if(!q||selectedProduct)return;
  let current=true;
  const timer=setTimeout(async()=>{
   try{
    const {data,error}=await supabase.rpc('admin_search_inventory_products',{p_query:q});
    if(error)throw error;
    if(!current)return;
    const rows=Array.isArray(data)?data:[];
    setProductResults(rows);
    setSearchState(rows.length?'ready':'empty');
    const barcodeCandidate=q.length>=4&&/^[0-9A-Za-z_-]+$/.test(q);
    if(barcodeCandidate&&rows.length){
     const exact=rows.find(row=>row.barcode===q);
     if(exact){selectProduct(exact);return;}
     const {data:id}=await supabase.rpc('admin_resolve_product_barcode',{p_barcode:q});
     if(current&&id){
      const match=rows.find(row=>row.id===id);
      if(match)selectProduct(match);
     }
    }
   }catch(error){
    if(current)setSearchState('error');
   }
  },150);
  return()=>{current=false;clearTimeout(timer)};
 },[productQ,selectedProduct]);
 const handleProductSearchKeyDown=e=>{
  if(e.key==='Enter'){
   e.preventDefault();
   if(productResults.length)selectProduct(productResults[0]);
  }
 };
 const startScan=async()=>{if(!('BarcodeDetector' in window))return notify('المتصفح لا يدعم تصوير الباركود. أدخل الباركود في البحث أو استخدم قارئ باركود USB.');setScanOpen(true);try{const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});const video=document.getElementById('smartBarcodeVideo');video.srcObject=stream;await video.play();const detector=new BarcodeDetector({formats:['ean_13','ean_8','code_128','upc_a','upc_e']});const id=setInterval(async()=>{if(!document.getElementById('smartBarcodeVideo')){stream.getTracks().forEach(t=>t.stop());clearInterval(id);return}try{const codes=await detector.detect(video);if(codes[0]?.rawValue){clearInterval(id);stream.getTracks().forEach(t=>t.stop());setScanOpen(false);changeProductQuery(codes[0].rawValue)}}catch{}},450)}catch{setScanOpen(false);notify('تعذر تشغيل الكاميرا. تحقق من صلاحيتها.')}};
 const startingCountLock=useRef(false);
 const startCount=async product=>{
  if(startingCountLock.current)return;
  startingCountLock.current=true;
  try{
   await openCount(product);
  }finally{
   startingCountLock.current=false;
  }
 };
 const openCount=async product=>{
  const productId=product?.id??null;
  if(!countSession.current||countSession.current.productId!==productId){
   const rpc=product?'admin_start_product_inventory_count':'admin_start_inventory_count';
   const args=product
    ? {p_product_id:product.id,p_notes:`جرد منفرد: ${product.name}`}
    : {p_notes:'جرد شامل'};
   const {data,error}=await supabase.rpc(rpc,args);
   if(error)throw error;
   if(!data)throw new Error('تعذر إنشاء جلسة الجرد');
   countSession.current={id:data,productId};
  }
  const id=countSession.current.id;
  const rows=await readPages((from,to)=>supabase.rpc('admin_inventory_count_items',{p_count_id:id})
   .order('product_name').order('id').range(from,to));
  if(!rows.length)throw new Error('لا توجد مواد ضمن جلسة الجرد');
  setCountId(id);
  setCountProduct(product);
  setItems(rows);
  setQtyDrafts(Object.fromEntries(rows.map(row=>[row.id,row.actual_quantity==null?'':String(row.actual_quantity)])));
  setCountOpen(true);
 };
 const [startProductCount,startingProductCount]=useSingleSubmission(async()=>{
  if(selectedProduct)await startCount(selectedProduct);
 });
 const [startFullCount,startingFullCount]=useSingleSubmission(async()=>{
  await startCount(null);
 });
 const startingCount=startingProductCount||startingFullCount;
 const setActualDraft=(it,v)=>{if(!/^\d*(?:\.\d*)?$/.test(v))return;setQtyDrafts(d=>({...d,[it.id]:v}));setItems(x=>x.map(i=>i.id===it.id?{...i,actual_quantity:v===''?null:Number(v),difference:v===''?null:Number(v)-Number(i.expected_quantity||0)}:i))};
 const saveActual=async(it)=>{const raw=qtyDrafts[it.id]??'';if(raw==='')return false;const n=Number(raw);if(!Number.isFinite(n)||n<0)return false;const {error}=await supabase.rpc('admin_set_inventory_count_actual',{p_item_id:it.id,p_actual:n});if(error){notify(error.message);return false}return true};
 const [complete,completingCount]=useSingleSubmission(async()=>{if(items.some(x=>{const value=qtyDrafts[x.id]??'';return value===''||!Number.isFinite(Number(value))||Number(value)<0}))return notify('أدخل الكمية الفعلية لكل منتج. الصفر مسموح.');try{for(let i=0;i<items.length;i+=8){const saved=await Promise.all(items.slice(i,i+8).map(saveActual));if(saved.includes(false))throw new Error('تعذر حفظ إحدى كميات الجرد');}const {data,error}=await supabase.rpc('admin_complete_inventory_count',{p_count_id:countId});if(error)throw error;countSession.current=null;setCountOpen(false);const readResult=async(name)=>{try{return await supabase.rpc(name,{p_count_id:countId})}catch(error){return {error}}};const [result,salesSnap]=await Promise.all([readResult('admin_inventory_count_result'),readResult('admin_inventory_count_sales_summary')]);const salesRows=Array.isArray(salesSnap.data)?salesSnap.data:[];const salesMap=new Map(salesRows.map(x=>[x.product_id,x]));if(result.error){console.warn('تعذر جلب نتيجة الجرد المحفوظة:',result.error.message);const fallbackRows=items.reduce((acc,it)=>{const key=it.product_id||it.batch_id||it.id;const before=Number(it.expected_quantity||0);const after=Number(it.actual_quantity||0);const existing=acc.find(x=>x.product_id===key);if(existing){existing.before_quantity+=before;existing.after_quantity+=after;existing.expected_after_sales=Math.max(0,existing.before_quantity-Number(existing.sold_quantity||0));existing.difference=existing.after_quantity-existing.expected_after_sales;existing.result=existing.difference===0?'matched':existing.difference<0?'shortage':'surplus';existing.batch_count+=1}else{const snap=salesMap.get(key)||{};const sold=Number(snap.sold_quantity||0);const expected=Math.max(0,before-sold);const difference=after-expected;acc.push({product_id:key,product_name:it.product_name,barcode:it.barcode||'',before_quantity:before,sold_quantity:sold,sales_value:Number(snap.sales_value||0),invoice_count:Number(snap.invoice_count||0),expected_after_sales:expected,after_quantity:after,difference,result:difference===0?'matched':difference<0?'shortage':'surplus',batch_count:1})}return acc},[]);setLastCountResult({count_id:countId,mode:countProduct?'single_product':'full',completed_at:new Date().toISOString(),summary:{total:fallbackRows.length,matched:fallbackRows.filter(x=>x.result==='matched').length,shortage:fallbackRows.filter(x=>x.result==='shortage').length,surplus:fallbackRows.filter(x=>x.result==='surplus').length,net_difference:fallbackRows.reduce((a,x)=>a+x.difference,0),sales_value:fallbackRows.reduce((a,x)=>a+Number(x.sales_value||0),0)},rows:fallbackRows})}else{const payload=result.data||null;if(payload?.rows){payload.rows=payload.rows.map(x=>({...x,sales_value:Number(salesMap.get(x.product_id)?.sales_value||0),invoice_count:Number(salesMap.get(x.product_id)?.invoice_count||0)}));payload.summary={...(payload.summary||{}),sales_value:payload.rows.reduce((a,x)=>a+Number(x.sales_value||0),0)}}setLastCountResult(payload)}setCountOpen(false);setSelectedProduct(null);setProductQ('');setItems([]);setQtyDrafts({});await load();notify('تم اعتماد الجرد');window.scrollTo({top:0,behavior:'smooth'});}catch(e){notify(e.message||'تعذر اعتماد الجرد')}});
 const [disposeStock,disposingStock]=useSingleSubmission(async()=>{if(!disposal)return;const {error}=await supabase.rpc('admin_dispose_stock',{p_batch_id:disposal.id,p_quantity:Number(disposal.quantity),p_reason:disposal.reason||'تالف/منتهي الصلاحية'});if(error)return notify(error.message);setDisposal(null);await load()});
 const today=localDateKey(new Date());
 const exp=batches.filter(x=>x.expiry_date>=today);
 const expired=batches.filter(x=>x.expiry_date<today);
 const resultRows=lastCountResult?.rows||[], resultSummary=lastCountResult?.summary||{};
 const resultLabel=(r)=>r==='matched'?'مطابق':r==='shortage'?'نقص':'زيادة';
 const resultClass=(r)=>r==='matched'?'good':r==='shortage'?'bad':'warn';
 return <><PageHead title={uiText("المخزون الذكي")} sub={uiText("إعادة الطلب + جرد كامل أو جرد منتج واحد بالاسم أو الباركود")} refresh={load} actions={<><button className="secondaryAction" onClick={()=>searchInput.current?.focus()}>{uiText("جرد منتج محدد")}</button><button className="primary" onClick={startFullCount} disabled={startingCount||completingCount}><Sparkles/> {startingFullCount?uiText("جارٍ بدء الجرد…"):uiText("جرد شامل")}</button></>}/><div className="card singleCountBox"><div className="cardHead"><div><h2>{uiText("🔎 جرد منتج محدد")}</h2><p>{uiText("ابحث باسم الدواء أو المادة الفعالة أو امسح الباركود ثم اعمل جرد لهذا المنتج فقط.")}</p></div><ScanLine/></div><div className="search"><Search/><input ref={searchInput} value={productQ} onChange={e=>changeProductQuery(e.target.value)} disabled={startingCount||completingCount} onKeyDown={handleProductSearchKeyDown} placeholder={uiText("اسم الدواء أو المادة الفعالة أو الباركود…")} autoComplete="off"/><button className="scanBtn" onClick={startScan}><ScanLine/>{uiText(" باركود")}</button></div>{searchState==='loading'&&<p role="status">{uiText("جارٍ البحث…")}</p>}{searchState==='empty'&&<p>{uiText("ما في منتج مطابق للبحث.")}</p>}{searchState==='error'&&<p role="alert">{uiText("تعذر البحث. أعد إدخال الاسم أو الباركود.")}</p>}{productResults.length&&!selectedProduct?<div className="smartSearchResults">{productResults.map(p=><button key={p.id} disabled={startingCount||completingCount} onClick={()=>selectProduct(p)}><b>{p.name}</b><span>{p.active_ingredient||'—'} • {p.barcode||'بدون باركود'}{uiText(" • الرصيد ")}{money(p.stock)}</span></button>)}</div>:null}{selectedProduct&&<div className="selectedProduct"><div><b>{selectedProduct.name}</b><span>{selectedProduct.barcode||'—'}{uiText(" • الرصيد الحالي ")}{money(selectedProduct.stock)}{uiText(" • إجمالي الداخل ")}{money(selectedProduct.total_received||0)}{uiText(" • إجمالي المبيع ")}{money(selectedProduct.total_sold||0)}</span></div><button className="primary" onClick={startProductCount} disabled={startingCount||completingCount}>{startingProductCount?uiText("جارٍ بدء الجرد…"):uiText("بدء جرد هذا المنتج")}</button><button className="secondaryAction" disabled={startingCount||completingCount} onClick={()=>changeProductQuery('')}>{uiText("إلغاء")}</button></div>}</div>{loadErrors.length>0&&<div className="error" role="alert">{loadErrors.join(" | ")}</div>}{lastCountResult&&<div className="card smartCountResultCard"><div className="cardHead"><div><h2>{uiText("📋 نتيجة آخر جرد")}</h2><p>{lastCountResult.mode==='single_product'?uiText("جرد منتج محدد"):uiText("جرد شامل")}{uiText(" • المباع = إجمالي ما بيع من جميع دفعات المنتج خلال فترة الجرد • بدأ ")}{localDateTime(lastCountResult.started_at)}{uiText(" • اعتمد ")}{localDateTime(lastCountResult.completed_at)}</p></div><span className="activePill">{uiText("تم الاعتماد")}</span></div><div className="smartCountSummary"><div><span>{uiText("المواد المجردة")}</span><b>{resultSummary.total||0}</b></div><div><span>{uiText("مطابق")}</span><b className="good">{resultSummary.matched||0}</b></div><div><span>{uiText("نقص")}</span><b className="bad">{resultSummary.shortage||0}</b></div><div><span>{uiText("زيادة")}</span><b className="warn">{resultSummary.surplus||0}</b></div><div><span>{uiText("صافي الفرق")}</span><b className={Number(resultSummary.net_difference||0)===0?'good':Number(resultSummary.net_difference||0)<0?'bad':'warn'}>{money(resultSummary.net_difference||0)}</b></div><div><span>{uiText("إجمالي قيمة المبيعات")}</span><b>{money(resultSummary.sales_value||0)}{uiText(" ل.س")}</b></div></div><div className="tableWrap smartCountResultTable"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("قبل الجرد")}</th><th>{uiText("إجمالي المباع أثناء الجرد")}</th><th>{uiText("قيمة المبيعات")}</th><th>{uiText("المتوقع بعد البيع")}</th><th>{uiText("الفعلي بعد الجرد")}</th><th>{uiText("الفرق")}</th><th>{uiText("النتيجة")}</th></tr></thead><tbody>{resultRows.map(r=><tr key={r.product_id}><td><b>{r.product_name}</b><small>{r.barcode||'بدون باركود'}{Number(r.batch_count)>1?` • ${r.batch_count} دفعات`:''}</small></td><td>{money(r.before_quantity)}</td><td><b className="soldCount">{money(r.sold_quantity||0)}</b></td><td><b>{money(r.sales_value||0)}{uiText(" ل.س")}</b><small>{Number(r.invoice_count||0)}{uiText(" فاتورة")}</small></td><td>{money(r.expected_after_sales||0)}</td><td>{money(r.after_quantity)}</td><td className={Number(r.difference)===0?'':Number(r.difference)<0?'bad':'warn'}>{Number(r.difference)>0?'+':''}{money(r.difference)}</td><td><span className={`resultPill ${resultClass(r.result)}`}>{resultLabel(r.result)}</span></td></tr>)}</tbody></table>{!resultRows.length&&<div className="emptyCart">{uiText("لا توجد مواد ضمن نتيجة هذا الجرد.")}</div>}</div></div>}<div className="kpis"><Card title={uiText("بحاجة لإعادة طلب")} value={reorder.length} icon={AlertTriangle} alert/><Card title={uiText("تنتهي خلال 30 يوم")} value={exp.length} icon={CalendarClock} alert/><Card title={uiText("دفعات منتهية")} value={expired.length} icon={AlertCircle} alert/><Card title={uiText("اقتراحات شراء")} value={`${money(reorder.reduce((a,x)=>a+Number(x.estimated_cost||0),0))} ل.س`} icon={Truck}/></div><div className="dashboardGrid"><div className="card"><div className="cardHead"><h2>{uiText("🛒 اقتراحات إعادة الطلب")}</h2></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("المتوفر")}</th><th>{uiText("الحد")}</th><th>{uiText("اقترح")}</th><th>{uiText("التكلفة")}</th><th>{uiText("المورد")}</th></tr></thead><tbody>{reorder.map(x=><tr key={x.product_id}><td><b>{x.product_name}</b><small>{x.barcode||''}</small></td><td>{money(x.current_stock)}</td><td>{money(x.reorder_level)}</td><td>{money(x.suggested_quantity)}</td><td>{money(x.estimated_cost)}{uiText(" ل.س")}</td><td>{x.suggested_supplier||'—'}</td></tr>)}</tbody></table></div></div><div className="card"><div className="cardHead"><h2>{uiText("♻️ منتهٍ / تالف")}</h2></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الصلاحية")}</th><th>{uiText("الكمية")}</th><th></th></tr></thead><tbody>{expired.slice(0,30).map(x=><tr key={x.batch_id}><td>{x.name||'—'}</td><td>{x.expiry_date}</td><td>{money(x.quantity)}</td><td><button className="dangerBtn" onClick={()=>setDisposal({id:x.batch_id,quantity:1,reason:'منتهي الصلاحية'})}>{uiText("إتلاف")}</button></td></tr>)}</tbody></table></div></div></div>{scanOpen&&<div className="modal"><div className="modalBox"><button className="x" onClick={()=>setScanOpen(false)}>×</button><h2>{uiText("تصوير باركود الجرد")}</h2><video id="smartBarcodeVideo" className="barcodeVideo" playsInline/><p className="muted">{uiText("وجّه الكاميرا نحو باركود المنتج.")}</p></div></div>}{countOpen&&<Modal onClose={()=>{if(!completingCount)setCountOpen(false)}} title={countProduct?`جرد: ${countProduct.name}`:uiText("جرد المخزون")}><p className="muted">{uiText("أدخل الكمية الفعلية لكل منتج. النظام يجمع رصيد دفعات المنتج تلقائياً.")}</p><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الرصيد بالنظام")}</th><th>{uiText("الموجود الفعلي على الرف")}</th><th>{uiText("الفرق")}</th><th>{uiText("إجمالي المبيع")}</th><th>{uiText("قيمة المبيعات")}</th></tr></thead><tbody>{items.map(it=><tr key={it.id}><td><b>{it.product_name}</b><small>{it.barcode||''}</small></td><td>{money(it.expected_quantity)}</td><td><input className="qtyInput smartCountQty" inputMode="decimal" type="text" min="0" value={qtyDrafts[it.id]??''} onChange={e=>setActualDraft(it,e.target.value)} disabled={completingCount} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();e.currentTarget.blur()}}} placeholder="0" aria-label={`الكمية الفعلية لـ ${it.product_name}`}/></td><td>{it.actual_quantity==null?'—':money(it.difference)}</td><td>{countProduct?money(countProduct.total_sold||0):'—'}</td><td>{countProduct?money(countProduct.total_sold_value||0)+' ل.س':'—'}</td></tr>)}</tbody></table></div><button className="primary full" onClick={complete} disabled={completingCount}>{completingCount?uiText("جارٍ اعتماد الجرد…"):uiText("اعتماد الجرد")}</button></Modal>}{disposal&&<Modal onClose={()=>setDisposal(null)} title={uiText("تسجيل إتلاف")}><label>{uiText("الكمية")}<input type="number" min="0.01" value={disposal.quantity} onChange={e=>setDisposal({...disposal,quantity:e.target.value})}/></label><label>{uiText("السبب")}<textarea value={disposal.reason} onChange={e=>setDisposal({...disposal,reason:e.target.value})}/></label><button className="primary full" onClick={disposeStock} disabled={disposingStock||loading}>{uiText("حفظ الإتلاف")}</button></Modal>}</>}

function Returns(){
 const [rows,setRows]=useState([]),[saleItemId,setSaleItemId]=useState(''),[qty,setQty]=useState(1),[reason,setReason]=useState('مرتجع من الزبون'),[showCustomer,setShowCustomer]=useState(false),[showSupplier,setShowSupplier]=useState(false),[saleItems,setSaleItems]=useState([]),[returnOptions,setReturnOptions]=useState([]),[supplierPurchase,setSupplierPurchase]=useState(''),[supplierMode,setSupplierMode]=useState('count_1'),[supplierSelected,setSupplierSelected]=useState([]),[supplierReason,setSupplierReason]=useState('مرتجع إلى المورد');
 const load=async()=>{const [r,s,o]=await Promise.all([supabase.rpc('admin_return_list'),supabase.rpc('admin_list_sale_items'),supabase.rpc('admin_supplier_return_options')]);if(r.error)throw r.error;if(s.error)throw s.error;if(o.error)throw o.error;setRows(r.data||[]);setSaleItems(s.data||[]);setReturnOptions(o.data||[])};useEffect(()=>{load().catch(e=>notify(e.message))},[]);
 const [customerReturn,savingCustomerReturn]=useSingleSubmission(async()=>{const n=Number(qty);if(!saleItemId)return notify('اختر صنف البيع');if(!Number.isFinite(n)||n<=0)return notify('أدخل كمية موجبة');try{const {error}=await supabase.rpc('admin_customer_return',{p_sale_item_id:saleItemId,p_quantity:n,p_reason:reason});if(error)throw error;setShowCustomer(false);setSaleItemId('');setQty(1);await load();notify('تم تسجيل مرتجع الزبون وإعادة الكمية للدفعة')}catch(e){notify(e.message||'تعذر تسجيل المرتجع')}});
 const purchases=[...new Map(returnOptions.map(x=>[x.purchase_id,x])).values()];
 const purchaseItems=returnOptions.filter(x=>x.purchase_id===supplierPurchase);
 const toggleItem=(item)=>{setSupplierSelected(cur=>{const exists=cur.find(x=>x.batch_id===item.batch_id);if(exists)return cur.filter(x=>x.batch_id!==item.batch_id);return [...cur,{batch_id:item.batch_id,quantity:1}]})};
 const selectedCount=supplierSelected.length;
 const [supplierReturn,savingSupplierReturn]=useSingleSubmission(async()=>{if(!supplierPurchase)return notify('اختر فاتورة الشراء');if(supplierMode!=='full'&&selectedCount===0)return notify('حدد منتجاً واحداً على الأقل');if(['count_1','count_2','count_3'].includes(supplierMode)&&selectedCount!==Number(supplierMode.split('_')[1]))return notify(`يجب تحديد ${Number(supplierMode.split('_')[1])} منتج`);const items=supplierSelected.map(x=>({...x,quantity:Number(x.quantity)}));if(items.some(x=>!Number.isFinite(x.quantity)||x.quantity<=0))return notify('كل كمية مرتجع يجب أن تكون موجبة');try{const {error}=await supabase.rpc('admin_supplier_return_bundle',{p_purchase_id:supplierPurchase,p_mode:supplierMode,p_items:items,p_reason:supplierReason});if(error)throw error;setShowSupplier(false);setSupplierPurchase('');setSupplierSelected([]);setSupplierMode('count_1');await load();notify('تم تسجيل مرتجع المورد وتحديث المخزون')}catch(e){notify(e.message||'تعذر تسجيل مرتجع المورد')}});
 return <><PageHead title={uiText("المرتجعات")} sub={uiText("مرتجع من الزبون أو مرتجع إلى المورد مع تحديث المخزون والتدقيق")} refresh={load} actions={<><button className="primary" onClick={()=>setShowCustomer(true)}>{uiText("مرتجع زبون")}</button><button className="secondaryAction" onClick={()=>setShowSupplier(true)}>{uiText("مرتجع للمورد")}</button></>}/><div className="tableWrap"><table><thead><tr><th>{uiText("النوع")}</th><th>{uiText("الدواء")}</th><th>{uiText("الكمية")}</th><th>{uiText("القيمة")}</th><th>{uiText("السبب")}</th><th>{uiText("التاريخ")}</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td>{r.return_type==='customer'?uiText("من الزبون"):uiText("إلى المورد")}</td><td>{r.product_name}</td><td>{money(r.quantity)}</td><td>{money(r.amount)}{uiText(" ل.س")}</td><td>{r.reason||'—'}</td><td>{localDateTime(r.created_at)}</td></tr>)}</tbody></table>{!rows.length&&<div className="emptyCart">{uiText("لا توجد مرتجعات.")}</div>}</div>{showCustomer&&<Modal onClose={()=>setShowCustomer(false)} title={uiText("مرتجع من الزبون")}><label>{uiText("صنف البيع")}<select value={saleItemId} onChange={e=>setSaleItemId(e.target.value)}><option value="">{uiText("اختر صنف البيع")}</option>{saleItems.map(x=><option key={x.id} value={x.id}>{x.product_name}{uiText(" — كمية ")}{x.quantity} — {localDateTime(x.created_at)}</option>)}</select></label><label>{uiText("الكمية")}<input type="number" min="0.01" value={qty} onChange={e=>setQty(e.target.value)}/></label><label>{uiText("السبب")}<textarea value={reason} onChange={e=>setReason(e.target.value)}/></label><button className="primary full" onClick={customerReturn} disabled={savingCustomerReturn||savingSupplierReturn}>{uiText("تسجيل المرتجع")}</button></Modal>}{showSupplier&&<Modal onClose={()=>setShowSupplier(false)} title={uiText("مرتجع إلى المورد")}><label>{uiText("فاتورة الشراء")}<select value={supplierPurchase} onChange={e=>{setSupplierPurchase(e.target.value);setSupplierSelected([])}}><option value="">{uiText("اختر فاتورة الشراء")}</option>{purchases.map(p=><option key={p.purchase_id} value={p.purchase_id}>{p.invoice_number||'بدون رقم'} — {p.supplier_name||'بدون مورد'} — {p.purchase_date||'—'}</option>)}</select></label>{supplierPurchase&&<><label>{uiText("نوع المرتجع")}<select value={supplierMode} onChange={e=>{setSupplierMode(e.target.value);setSupplierSelected([])}}><option value="full">{uiText("الدفعة/الفاتورة كاملة (المتوفر القابل للإرجاع)")}</option><option value="count_1">{uiText("منتج واحد")}</option><option value="count_2">{uiText("منتجان")}</option><option value="count_3">{uiText("ثلاثة منتجات")}</option><option value="selected">{uiText("منتجات محددة")}</option></select></label>{supplierMode!=='full'&&<div className="returnProductPicker">{purchaseItems.map(item=>{const chosen=supplierSelected.find(x=>x.batch_id===item.batch_id);return <div className={`returnProductOption ${chosen?'selected':''}`} key={item.batch_id}><button type="button" onClick={()=>toggleItem(item)}><b>{item.product_name}</b><small>{uiText("المتوفر: ")}{money(item.available_quantity)}{uiText(" • سعر النت: ")}{money(item.purchase_price)}{uiText(" ل.س • الصلاحية: ")}{item.expiry_date||'—'}</small></button>{chosen&&<input type="number" min="0.01" max={item.available_quantity} value={chosen.quantity} onChange={e=>setSupplierSelected(cur=>cur.map(x=>x.batch_id===item.batch_id?{...x,quantity:e.target.value}:x))}/>}</div>})}</div>}<label>{uiText("السبب")}<textarea value={supplierReason} onChange={e=>setSupplierReason(e.target.value)}/></label><button className="primary full" onClick={supplierReturn} disabled={savingCustomerReturn||savingSupplierReturn}>{uiText("تسجيل المرتجع")}</button></>}</Modal>}</>}
function AuditDetailsModal({log,close,actionLabel}){
 if(!log)return null;
 const [tab,setTab]=useState('summary');
 const d=log.details&&typeof log.details==='object'?log.details:{};
 const items=Array.isArray(d.items)?d.items:[];
 const labels={
  supplier_name:'اسم المورد',supplier_id:'معرّف المورد',invoice_number:'رقم الفاتورة',invoice_date:'تاريخ الفاتورة',total:'الإجمالي',items_count:'عدد الأصناف',notes:'ملاحظات',reason:'السبب',quantity:'الكمية',purchase_price:'سعر الشراء',sale_price:'سعر البيع',old_quantity:'الكمية السابقة',new_quantity:'الكمية الجديدة',net_difference:'صافي الفرق',amount:'القيمة',product_name:'اسم الدواء',batch_number:'رقم الدفعة',type:'نوع الحركة',signed_amount:'المبلغ بعد الإشارة',payment_method:'طريقة الدفع',previous_balance:'الرصيد السابق',new_balance:'الرصيد الجديد',mode:'نوع العملية',count_id:'معرّف الجرد',purchase_id:'معرّف الشراء',sale_id:'معرّف البيع',sale_item_id:'معرّف صنف البيع',debtor_name:'اسم المتدين',customer_name:'اسم العميل',cashbox_entry_id:'معرّف حركة الصندوق',supplier_payment_id:'معرّف دفعة المورد'
 };
 const action=actionLabel[log.action]||log.action||'تفاصيل العملية';
 const format=(k,v)=>{
  if(v==null||v==='')return '—';
  if(typeof v==='boolean')return v?'نعم':'لا';
  if(typeof v==='object')return JSON.stringify(v,null,2);
  if(['amount','total','purchase_price','sale_price','old_quantity','new_quantity','net_difference','quantity','signed_amount','previous_balance','new_balance'].includes(k)&&Number.isFinite(Number(v)))return `${money(v)} ل.س`;
  return String(v);
 };
 return <div className="modal" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div className="modalBox auditModal auditDetailsModal" dir="rtl">
  <button className="x" onClick={close}>×</button>
  <div className="auditModalHead"><div><span className="auditEyebrow">{uiText("سجل الأمان والتدقيق")}</span><h2>{action}</h2><p>{localDateTime(log.created_at)} • {log.entity_type||'—'}</p></div><FileText/></div>
  <div className="auditTabs" role="tablist"><button className={tab==='summary'?'active':''} onClick={()=>setTab('summary')}>{uiText("ملخص العملية")}</button><button className={tab==='items'?'active':''} onClick={()=>setTab('items')}>{uiText("الأصناف والدفعات ")}<b>{items.length}</b></button><button className={tab==='data'?'active':''} onClick={()=>setTab('data')}>{uiText("البيانات والتدقيق")}</button></div>
  {tab==='summary'&&<div className="auditSummaryPanel"><div className="auditHeroStat"><span>{uiText("نوع العملية")}</span><strong>{action}</strong></div><div className="auditHeroStat"><span>{uiText("التاريخ والوقت")}</span><strong>{localDateTime(log.created_at)}</strong></div><div className="auditHeroStat"><span>{uiText("نوع السجل")}</span><strong>{log.entity_type||'—'}</strong></div><div className="auditHeroStat"><span>{uiText("عدد الأصناف")}</span><strong>{items.length}</strong></div><div className="auditFieldGrid">{Object.entries(d).filter(([k])=>k!=='items').slice(0,8).map(([k,v])=><div className="auditField" key={k}><b>{labels[k]||k}</b><span>{format(k,v)}</span></div>)}</div></div>}
  {tab==='items'&&<div className="auditItemsPanel">{items.length?<div className="auditDetailCards">{items.map((it,i)=><div className="auditItemCard" key={i}><div className="auditItemTitle"><b>{it.product_name||'منتج غير معروف'}</b><span>#{i+1}</span></div><div className="auditItemGrid"><span><b>{uiText("رقم الدفعة")}</b>{it.batch_number||'—'}</span><span><b>{uiText("الكمية")}</b>{it.quantity??'—'}</span><span><b>{uiText("سعر الشراء")}</b>{it.purchase_price!=null?money(it.purchase_price)+' ل.س':'—'}</span><span><b>{uiText("سعر المبيع")}</b>{it.sale_price!=null?money(it.sale_price)+' ل.س':'—'}</span><span><b>{uiText("الصلاحية")}</b>{it.expiry_date||'—'}</span><span><b>{uiText("الباركود")}</b>{it.barcode||'—'}</span></div></div>)}</div>:<div className="auditEmptyState">{uiText("لا توجد أصناف أو دفعات مرتبطة بهذه العملية.")}</div>}</div>}
  {tab==='data'&&<div className="auditDataPanel"><div className="auditSectionTitle"><b>{uiText("البيانات المسجلة")}</b><span>{uiText("كل القيم كما سُجلت في سجل التدقيق")}</span></div>{Object.entries(d).filter(([k])=>k!=='items').map(([k,v])=><div className="auditField auditFieldWide" key={k}><b>{labels[k]||k}</b><span>{format(k,v)}</span></div>)}{!Object.keys(d).length&&<div className="auditEmptyState">{uiText("لا توجد تفاصيل إضافية لهذه العملية.")}</div>}</div>}
 </div></div>
}
function Security(){const [logs,setLogs]=useState([]),[err,setErr]=useState(''),[selected,setSelected]=useState(null),[health,setHealth]=useState(null),[integrity,setIntegrity]=useState(null),[healthBusy,setHealthBusy]=useState(false);const load=async()=>{setErr('');const {data,error}=await supabase.from('audit_logs').select('*').order('created_at',{ascending:false}).limit(150);if(error){setErr(error.message);throw error}
 const base=data||[];
 const ids=[...new Set(base.filter(r=>r.entity_type==='sale'&&r.entity_id).map(r=>r.entity_id))];
 let numbers={};
 if(ids.length){const result=await supabase.rpc('admin_sale_invoice_numbers_v1',{p_sale_ids:ids});if(!result.error)numbers=result.data||{};}
 setLogs(base.map(r=>({...r,sale_invoice_number:r.entity_type==='sale'?numbers[r.entity_id]||null:null})))};const checkHealth=async()=>{setHealthBusy(true);try{const [h,i]=await Promise.all([supabase.rpc('admin_system_healthcheck'),supabase.rpc('admin_financial_integrity_check')]);if(h.error)throw h.error;if(i.error)throw i.error;setHealth(h.data);setIntegrity(i.data)}catch(e){notify(e?.message||'تعذر إتمام فحص ترابط النظام')}finally{setHealthBusy(false)}};useEffect(()=>{load().catch(console.warn)},[]);const actionLabel={complete_sale:'إتمام بيع',admin_create_batch:'إضافة دفعة',admin_create_purchase:'إضافة فاتورة شراء',admin_delete_purchase:'حذف فاتورة شراء',create_public_order:'إنشاء طلب',admin_update_order_status:'تغيير حالة طلب',admin_delete_order:'حذف طلب',admin_delete_batch:'حذف دفعة',adjust_stock:'تعديل مخزون',admin_create_supplier:'إضافة مورد',admin_update_supplier:'تعديل مورد',admin_delete_supplier:'حذف مورد',inventory_count_complete:'اعتماد جرد',admin_dispose_stock:'إتلاف مخزون',customer_return:'مرتجع من الزبون',supplier_return:'مرتجع إلى المورد',admin_update_product_price:'تعديل أسعار منتج',supplier_payment:'دفعة لمورد',supplier_payment_currency_v2:'دفعة مورد بعملة مختارة',supplier_payment_advance_v3:'دفعة مورد ورصيد مقدم',supplier_advance_applied:'استخدام رصيد مقدم',purchase_with_supplier_advance:'شراء مع رصيد المورد',debtor_payment:'تحصيل دين',cashbox_entry:'حركة صندوق',cashbox_count:'جرد درج الكاشير',admin_create_debtor:'إضافة متدين'};return <><PageHead title={uiText("الأمان والتدقيق")} sub={uiText("صلاحيات الإدارة وسجل العمليات وفحص ترابط الحسابات")} refresh={load} actions={<button className="secondaryAction" onClick={checkHealth} disabled={healthBusy}><Activity/> {healthBusy?uiText("جارٍ الفحص…"):uiText("فحص ترابط النظام")}</button>}/>{health&&<div className="card securityHealthCard"><div className="cardHead"><div><h2>{uiText("حالة النظام")}</h2><p>{health.admin?uiText("جلسة الإدارة والصلاحيات سليمة"):uiText("تحقق من صلاحية الإدارة")}</p></div><span className={health.admin?'activePill':'mutedPill'}>{health.admin?uiText("سليم"):uiText("يحتاج تحقق")}</span></div><div className="detailGrid"><div><b>{uiText("الجداول الأساسية")}</b><span>{Object.values(health.tables||{}).filter(Boolean).length} / {Object.keys(health.tables||{}).length}</span></div><div><b>{uiText("الأعمدة الأساسية")}</b><span>{Object.values(health.columns||{}).filter(Boolean).length} / {Object.keys(health.columns||{}).length}</span></div><div><b>{uiText("الدوال الأساسية")}</b><span>{Object.values(health.functions||{}).filter(Boolean).length} / {Object.keys(health.functions||{}).length}</span></div></div>{integrity&&<div className="integrityChecksGrid">{[['مبيعات نقدية مرتبطة بالصندوق','missing_cash_sales'],['تحصيل ديون نقدي مرتبط بالصندوق','missing_cash_debtor_payments'],['دفعات موردين نقدية مرتبطة بالصندوق','missing_cash_supplier_payments'],['مرتجعات زبائن نقدية مرتبطة بالاسترداد','missing_customer_refunds'],['فواتير بيع بدون أصناف','sales_without_items'],['فواتير شراء بدون أصناف','purchases_without_items'],['دفعات موردين بدون توزيع على فاتورة','supplier_payments_without_allocations'],['مرتجعات بدون حركة مخزون','returns_without_stock_movement'],['تعارض أرصدة فواتير الموردين','purchase_balance_mismatches'],['تطابق دفعات الموردين مع الصندوق','supplier_payment_cash_mismatches'],['توزيع دفعات الموردين بالكامل','supplier_payment_allocation_mismatches'],['سلامة الدفعات المقدمة واستخدامها','supplier_advance_invalid_balances']].map(([label,key])=><div key={key}><span>{label}</span><b className={Number(integrity[key]||0)===0?'good':'bad'}>{Number(integrity[key]||0)===0?uiText("سليم"):integrity[key]}</b></div>)}</div>}</div>}
 <div className="card securityIntro"><h2>{uiText("حماية النظام")}</h2><p>{uiText("الوصول الإداري يعتمد على Supabase Auth ودور الإدارة. كل عملية مالية مهمة يجب أن ترتبط بالمخزون أو الصندوق أو الذمم وسجل التدقيق حسب نوعها.")}</p></div>{err&&<div className="error" style={{marginTop:12}}>{err}</div>}<div className="tableWrap"><table><thead><tr><th>{uiText("العملية")}</th><th>{uiText("نوع السجل")}</th><th>{uiText("التاريخ والوقت")}</th><th>{uiText("التفاصيل")}</th></tr></thead><tbody>{logs.map(r=><tr key={r.id}><td>{actionLabel[r.action]||r.action||'—'}{r.sale_invoice_number&&<div style={{fontWeight:700}}>{uiText("فاتورة بيع رقم ")}{r.sale_invoice_number}</div>}</td><td>{r.entity_type||'—'}</td><td>{localDateTime(r.created_at)}</td><td className="auditDetails"><button type="button" className="auditDocBtn" title={uiText("فتح تفاصيل العملية")} aria-label={uiText("فتح تفاصيل العملية")} onClick={(e)=>{e.stopPropagation();setSelected({...r,details:{...(r.details||{}),...(r.sale_invoice_number?{invoice_number:r.sale_invoice_number}:{})}})}}><FileText size={18}/><span>{uiText("التفاصيل")}</span></button></td></tr>)}</tbody></table>{!logs.length&&!err&&<div className="emptyCart">{uiText("لا توجد عمليات مسجلة بعد.")}</div>}</div>{selected&&<AuditDetailsModal log={selected} close={()=>setSelected(null)} actionLabel={actionLabel}/>}</>}

function Login({onSignIn}){
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[err,setErr]=useState('');
 const [recoveryMessage,setRecoveryMessage]=useState('');
 const [requestRecovery,recoveryBusy]=useSingleSubmission(async()=>{
   setRecoveryMessage('');
   if(!email.trim()){setRecoveryMessage(uiText('أدخل بريد الحساب أولاً.'));return;}
   try{
     const {error}=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo:window.location.origin+'/'});
     setRecoveryMessage(uiText(error?'تعذّر إرسال طلب الاسترداد. حاول مجدداً.':'إذا كان البريد مرتبطاً بحساب فستصلك رسالة الاسترداد.'));
   }catch{setRecoveryMessage(uiText('تعذّر الاتصال بخدمة الاسترداد.'));}
 });
 const [passwordVisible,setPasswordVisible]=useState(false);
 const [animationRun,setAnimationRun]=useState(0);
 const [submitLogin,busy]=useSingleSubmission(async()=>{
  setErr('');
  const {error}=await onSignIn({email,password});
  if(error)setErr(error.message);
 });
 return <main className="publicLogin publicEmeraldLogin publicCapsuleGateway" dir={getSystemDirection()}>
  <a href="#home" className="publicBack">{uiText("العودة للموقع ")}<ChevronLeft size={17} aria-hidden="true"/></a>
  <div className="publicLoginStage">
   <div className="gatewayLayout">
    <div className="publicLoginIdentity">
     <img src="/logo.png" alt={CFG.name} width="80" height="80"/>
     <strong>{CFG.name}</strong>
    </div>
   <div className="gatewayFormStage">
   <div className="gatewayFrame" aria-hidden="true"/>
   <form className="publicLoginCard" onSubmit={e=>{e.preventDefault();submitLogin()}} aria-labelledby="admin-login-title">
    <div className="publicLoginFields">
     <h1 id="admin-login-title">{uiText("دخول الإدارة")}</h1>
     <label htmlFor="admin-login-email">{uiText("البريد الإلكتروني")}<span className="publicLoginField"><Mail size={18} aria-hidden="true"/><input id="admin-login-email" type="email" dir="ltr" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} required/></span></label>
     <label htmlFor="admin-login-password">{uiText("كلمة المرور")}<span className="publicLoginField"><ShieldCheck size={18} aria-hidden="true"/><input id="admin-login-password" type={passwordVisible?'text':'password'} dir="ltr" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required/><button type="button" className="gatewayPasswordToggle" aria-controls="admin-login-password" aria-pressed={passwordVisible} onClick={()=>setPasswordVisible(value=>!value)}>{passwordVisible?uiText("إخفاء"):uiText("إظهار")}</button></span></label>
     <button type="button" onClick={requestRecovery} disabled={busy||recoveryBusy}>{uiText("نسيت كلمة المرور")}</button><a href="/?workspace=recover">{uiText("استرداد بالبريد الاحتياطي")}</a><a href="/?workspace=staff">{uiText("دخول الموظفين والدعم")}</a>
     {recoveryMessage&&<p role="status">{recoveryMessage}</p>}
     {err&&<div className="error" role="alert">{err}</div>}
     <button className="publicPrimary" type="submit" disabled={busy}><span>{busy?uiText("جارٍ الدخول…"):uiText("الدخول إلى لوحة الإدارة")}</span><ChevronLeft size={18} aria-hidden="true"/></button>
    </div>
   </form>
   <div key={animationRun} className="gatewayAnimation" aria-hidden="true">
   <div className="publicLoginParticles">
    {Array.from({length:24},(_,i)=>{
     const side=Math.floor(i/6), step=(i%6)/5;
     const x=side===0?step*100:side===1?100:side===2?(1-step)*100:0;
     const y=side===0?0:side===1?step*100:side===2?100:(1-step)*100;
     return <i key={i} style={{'--particle-x':`${x}%`,'--particle-y':`${y}%`,'--particle-delay':`${550+(i%6)*48}ms`}}/>;
    })}
   </div>
   <div className="publicLoginCapsule" aria-hidden="true">
    <span className="publicCapsuleHalf publicCapsuleRight"><span>{CFG.name}</span></span>
    <span className="publicCapsuleHalf publicCapsuleLeft"><img src="/logo.png" alt=""/></span>
   </div>
   </div>
   </div>
   </div>
   <button type="button" className="gatewayReplay" onClick={()=>setAnimationRun(value=>value+1)}><RefreshCw size={15} aria-hidden="true"/>{uiText(" إعادة حركة الدخول")}</button>
  </div>
 </main>;
}
function AdminWelcome({owner,onContinue,startup=false}){
 const duration=4200;
 useEffect(()=>{
  if(!onContinue)return;
  const timer=window.setTimeout(onContinue,window.matchMedia('(prefers-reduced-motion: reduce)').matches?1000:duration);
  return()=>window.clearTimeout(timer);
 },[onContinue]);
 const moveLight=event=>{
  if(event.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const screen=event.currentTarget;
  const bounds=screen.getBoundingClientRect();
  screen.style.setProperty('--welcome-light-x',`${event.clientX-bounds.left}px`);
  screen.style.setProperty('--welcome-light-y',`${event.clientY-bounds.top}px`);
 };
 return <main className={startup?"publicLogin pharmacyWelcome startupWelcome":"publicLogin pharmacyWelcome"} dir="rtl" onPointerMove={moveLight} style={{'--welcome-duration':`${duration}ms`}}>
  <div className="pharmacyWelcomeScenery" aria-hidden="true"><i/><i/><i/></div>
  <div className="pharmacyWelcomeContent">
   <div className="pharmacyWelcomeEmblem" aria-hidden="true">
    <span className="pharmacyWelcomeHalo"/>
    <span className="pharmacyWelcomeSeal"/>
    <div className="welcomeOpeningCapsule"><i/><i/></div>
    <div className="welcomePellets">
     {Array.from({length:12},(_,i)=><i key={i} style={{'--angle':`${i*30}deg`,'--delay':`${640+i*32}ms`}}/>)}
    </div>
    <img src="/logo.png" alt="" width="108" height="108"/>
   </div>
   <div className="pharmacyWelcomeMessage" role="status">
    <h1>{startup?uiText("أهلاً بك في صيدلية عبدالهادي"):owner?<><span>{uiText("أهلاً بك، مديرنا")}</span><strong>{uiText("دكتور نصر")}</strong></>:uiText("أهلاً بك في إدارة الصيدلية")}</h1>
    {startup&&<p className="startupStatus">{uiText("جاري تشغيل النظام…")}</p>}
   </div>
  </div>
 </main>;
}

const ownerEmail='drnaser@pharmahadi.com';
const isAdminSession=session=>session?.user?.email===ownerEmail||session?.user?.app_metadata?.role==='admin'||['system_owner','system_admin'].includes(session?.user?.app_metadata?.system_role);

function Root(){
 useSystemLanguage();
 const recovery=React.useSyncExternalStore(managerRecovery.subscribe,managerRecovery.getState,managerRecovery.getState);
 useEffect(()=>{
   if(recovery!=='pending')return;
   const timer=setTimeout(()=>managerRecovery.timeout(),12000);
   return ()=>clearTimeout(timer);
 },[recovery]);
 const finishRecovery=()=>{
   managerRecovery.reset();window.history.replaceState(null,'',window.location.pathname+'#admin');
 };
 const [session,setSession]=useState(null);
 const [checked,setChecked]=useState(false);
 const [opening,setOpening]=useState(true);
 useEffect(()=>{const timer=setTimeout(()=>setOpening(false),850);return()=>clearTimeout(timer);},[]);
 const [welcome,setWelcome]=useState(false);
 const signingIn=useRef(false);
 const continueToAdmin=React.useCallback(()=>setWelcome(false),[]);

 useEffect(()=>{
  let alive=true;
  if(!supabase){setChecked(true);return;}
  (async()=>{
   const {data}=await supabase.auth.getSession();
   let current=data?.session||null;
   if(current?.user?.email===ownerEmail&&current.user.app_metadata?.role!=='admin'){
    try{const result=await supabase.auth.refreshSession();current=result.data?.session||current}catch{}
   }
   if(alive){setSession(current);setChecked(true);}
  })();
  const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,current)=>{
   if(!signingIn.current)setSession(current);
   if(!current)setWelcome(false);
  });
  return()=>{alive=false;subscription.unsubscribe()};
 },[]);

 const signIn=async credentials=>{
  signingIn.current=true;
  try{
   const result=await supabase.auth.signInWithPassword(credentials);
   if(!result.error){
    setWelcome(isAdminSession(result.data?.session));
    setSession(result.data?.session||null);
   }
   return result;
  }finally{signingIn.current=false;}
 };
 if(recovery==='ready')return <RecoveryPasswordForm auth={supabase.auth} enabled recoveryState={recovery} onDone={finishRecovery} onRestart={finishRecovery}/>;
 if(recovery==='pending')return <Splash/>;
 if(recovery==='failed'||recovery==='invalid')return <main className="login"><p role="alert">{uiText("تعذّر التحقق من رابط الاسترداد.")}</p><button onClick={finishRecovery}>{uiText("العودة إلى الدخول")}</button></main>;
 if(!checked||(opening&&isAdminSession(session)))return <AdminWelcome startup/>;
 if(isAdminSession(session)){
  if(welcome)return <AdminWelcome owner={session.user.email===ownerEmail} onContinue={continueToAdmin}/>;
  return <Admin onLogout={()=>supabase.auth.signOut()}/>;
 }
 return <CustomerOrLogin onSignIn={signIn}/>;
}
function CustomerOrLogin({onSignIn}){
 const [login,setLogin]=useState(()=>location.hash==='#admin');
 useEffect(()=>{
  const sync=()=>{setLogin(location.hash==='#admin');if(location.hash==='#admin'||location.hash==='#home')window.scrollTo(0,0)};
  window.addEventListener('hashchange',sync);
  return()=>window.removeEventListener('hashchange',sync);
 },[]);
 return login?<Login onSignIn={onSignIn}/>:<Customer/>;
}
createRoot(document.getElementById('root')).render(<><AppErrorBoundary>{workspace==='staff'?<Staff Shell={Admin}/>:['recover','mail'].includes(workspace)?<Recovery/>:<Root/>}</AppErrorBoundary><SmartToastHost/></>);


:uiText("ل.س")}{Number(x.line_discount_percent)>0&&<small className="muted">{`حسم ${money(x.line_discount_percent)}٪ — الصافي ${money(Number(x.purchase_price)*(1-Number(x.line_discount_percent)/100))}`}</small>}</td><td>{money(x.sale_price)} {x.sale_currency==='USD'?'$':uiText("ل.س")}</td><td><div className="purchaseDetailCurrencyEdit"><select aria-label={`عملة بيع ${x.product_name}`} disabled={detailCurrencySaving!==null} value={detailCurrencyDrafts[x.id]||x.sale_currency||'SYP'} onChange={e=>setDetailCurrencyDrafts(v=>({...v,[x.id]:e.target.value}))}><option value="SYP">{uiText("ليرة سورية")}</option><option value="USD">{uiText("دولار USD")}</option></select><button type="button" className="secondaryAction" disabled={detailCurrencySaving!==null||(detailCurrencyDrafts[x.id]||x.sale_currency||'SYP')===(x.sale_currency||'SYP')} onClick={()=>saveDetailSaleCurrency(x)}>{detailCurrencySaving===x.id?uiText("جارٍ الحفظ…"):uiText("حفظ العملة")}</button></div></td><td>{x.expiry_date||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("وصول استلام الدفعات")}</h3><div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ")}</th><th>{uiText("رقم وصل الاستلام")}</th></tr></thead><tbody>{(detail.payments||[]).map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{getReceipt(p.notes)||'—'}</td></tr>)}</tbody></table></div><h3>{uiText("دفعات الفاتورة")}</h3>{(detail.payments||[]).length?<div className="tableWrap"><table><thead><tr><th>{uiText("التاريخ والساعة")}</th><th>{uiText("المحسوم من الفاتورة")}</th><th>{uiText("إجمالي الدفعة الأصلية")}</th><th>{uiText("سعر الصرف")}</th><th>{uiText("طريقة الدفع")}</th><th>{uiText("ملاحظات")}</th></tr></thead><tbody>{detail.payments.map(p=><tr key={p.id}><td>{localDateTime(p.created_at)}</td><td>{p.from_advance&&<small className="supplierCreditBadge">{uiText("مستخدم من دفعة مقدمة")}</small>}{Number(p.advance_created)>0&&<small className="supplierCreditBadge">{uiText("رصيد زائد ")}{supplierMoney(p.advance_created)}</small>}{supplierMoney(p.amount)} {detail.currency==='USD'?'$':uiText("ل.س")}</td><td>{supplierMoney(p.tender_amount??p.amount)} {(p.tender_currency||p.currency||detail.currency)==='USD'?'$':uiText("ل.س")}<small>{uiText("قد تكون موزعة على عدة فواتير")}</small></td><td>{supplierMoney(p.tender_fx_rate??p.fx_rate)}</td><td>{p.payment_method==='cash'?uiText("نقداً — خرج من الصندوق"):uiText("طريقة أخرى")}</td><td>{p.notes||'—'}</td></tr>)}</tbody></table></div>:<div className="emptyCart">{uiText("لم تسجل دفعة لهذه الفاتورة.")}</div>}<div className="purchaseAuditNote">{uiText("الدفع النقدي المسجل هنا مرتبط بحركة خروج من الصندوق وسجل التدقيق عبر نظام المحاسبة.")}</div></Modal>}
 </>}

function Customers(){
 const [rows,setRows]=useState([]),[selected,setSelected]=useState(null),[busy,setBusy]=useState(false),[q,setQ]=useState('');
 const load=async()=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_customer_profiles');if(error)throw error;setRows(data||[])}catch(e){notify(e.message||'تعذر تحميل العملاء')}finally{setBusy(false)}};
 useEffect(()=>{load()},[]);
 const open=async r=>{setBusy(true);try{const {data,error}=await supabase.rpc('admin_customer_history',{p_customer_id:r.id});if(error)throw error;setSelected(data)}catch(e){notify(e.message||'تعذر تحميل سجل العميل')}finally{setBusy(false)}};
 const filtered=rows.filter(r=>(`${r.name||''} ${r.phone||''} ${r.address||''}`).toLowerCase().includes(q.toLowerCase()));
 return <><PageHead title={uiText("العملاء")} sub={uiText("ملفات العملاء، الطلبات السابقة وإجمالي الإنفاق")} refresh={load}/><div className="toolbar"><div className="search"><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder={uiText("ابحث بالاسم أو الهاتف…")}/></div></div><div className="tableWrap"><table><thead><tr><th>{uiText("الاسم")}</th><th>{uiText("الهاتف")}</th><th>{uiText("الطلبات")}</th><th>{uiText("إجمالي المشتريات")}</th><th>{uiText("آخر طلب")}</th><th>{uiText("الملف")}</th></tr></thead><tbody>{filtered.map(r=><tr key={r.id}><td><b>{r.name||'—'}</b><small>{r.address||''}</small></td><td>{r.phone||'—'}</td><td>{r.orders_count||0}</td><td>{money(r.total_spent)}{uiText(" ل.س")}</td><td>{r.last_order_at?localDateTime(r.last_order_at):'—'}</td><td><button className="iconBtn" onClick={()=>open(r)}><FileText/></button></td></tr>)}</tbody></table>{!filtered.length&&<div className="emptyCart">{uiText("لا يوجد عملاء مطابقون.")}</div>}</div>{selected&&<Modal onClose={()=>setSelected(null)} title={`ملف العميل: ${selected.customer?.name||'—'}`}><div className="detailGrid"><div><b>{uiText("الهاتف")}</b><span>{selected.customer?.phone||'—'}</span></div><div><b>{uiText("العنوان")}</b><span>{selected.customer?.address||'—'}</span></div></div><h3>{uiText("الطلبات السابقة")}</h3>{(selected.orders||[]).length?<div className="tableWrap"><table><thead><tr><th>{uiText("الطلب")}</th><th>{uiText("التاريخ")}</th><th>{uiText("الحالة")}</th><th>{uiText("الإجمالي")}</th></tr></thead><tbody>{selected.orders.map(o=><tr key={o.id}><td>{o.public_code||String(o.id).slice(0,8)}</td><td>{localDateTime(o.created_at)}</td><td>{o.status}</td><td>{money(o.total)}{uiText(" ل.س")}</td></tr>)}</tbody></table></div>:<div className="emptyCart">{uiText("لا توجد طلبات سابقة.")}</div>}</Modal>}</>}

async function readPages(query){
 const pageSize=500;
 const rows=[];
 for(let offset=0;;offset+=pageSize){
  const {data,error}=await query(offset,offset+pageSize-1);
  if(error)throw error;
  const page=Array.isArray(data)?data:[];
  rows.push(...page);
  if(page.length<pageSize)return rows;
 }
}

function SmartInventory(){
 const [reorder,setReorder]=useState([]),[batches,setBatches]=useState([]),[loading,setLoading]=useState(false),[disposal,setDisposal]=useState(null),[countOpen,setCountOpen]=useState(false),[countId,setCountId]=useState(null),[items,setItems]=useState([]),[qtyDrafts,setQtyDrafts]=useState({}),[productQ,setProductQ]=useState(''),[productResults,setProductResults]=useState([]),[scanOpen,setScanOpen]=useState(false),[selectedProduct,setSelectedProduct]=useState(null),[lastCountResult,setLastCountResult]=useState(null);
 const [loadErrors,setLoadErrors]=useState([]),[searchState,setSearchState]=useState('idle');
 const searchInput=useRef(null);
 const [countProduct,setCountProduct]=useState(null);
 const countSession=useRef(null);
 const load=async()=>{
  setLoading(true);
  setLoadErrors([]);
  const today=new Date();
  const expiryLimit=new Date(today);
  expiryLimit.setDate(today.getDate()+30);
  const sections=[
   ['اقتراحات إعادة الطلب',()=>readPages((from,to)=>supabase.rpc('admin_reorder_recommendations')
    .gt('reorder_level',0).order('current_stock').order('product_name').order('product_id').range(from,to)),setReorder],
   ['الدفعات المنتهية والقريبة من الانتهاء',()=>readPages((from,to)=>supabase.rpc('admin_get_inventory')
    .gt('quantity',0).lte('expiry_date',localDateKey(expiryLimit)).order('expiry_date').order('batch_id').range(from,to)),setBatches],
   ['نتيجة آخر جرد',async()=>{
    const {data,error}=await supabase.rpc('admin_latest_inventory_count_result');
    if(error)throw error;
    return data;
   },setLastCountResult]
  ];
  const results=await Promise.allSettled(sections.map(async([,fetchSection,update])=>update(await fetchSection())));
  setLoadErrors(results.flatMap((result,i)=>result.status==='rejected'
   ? [sections[i][0]+' — '+(result.reason?.message||'تعذر التحميل')] : []));
  setLoading(false);
 };
 useEffect(()=>{load()},[]);

 const selectProduct=product=>{
  setSelectedProduct(product);
  setProductQ(product.barcode||product.name||'');
  setProductResults([]);
  setSearchState('idle');
 };
 const changeProductQuery=value=>{
  setSelectedProduct(null);
  setProductQ(value);
  setProductResults([]);
  setSearchState(value.trim()?'loading':'idle');
 };
 useEffect(()=>{
  const q=productQ.trim();
  if(!q||selectedProduct)return;
  let current=true;
  const timer=setTimeout(async()=>{
   try{
    const {data,error}=await supabase.rpc('admin_search_inventory_products',{p_query:q});
    if(error)throw error;
    if(!current)return;
    const rows=Array.isArray(data)?data:[];
    setProductResults(rows);
    setSearchState(rows.length?'ready':'empty');
    const barcodeCandidate=q.length>=4&&/^[0-9A-Za-z_-]+$/.test(q);
    if(barcodeCandidate&&rows.length){
     const exact=rows.find(row=>row.barcode===q);
     if(exact){selectProduct(exact);return;}
     const {data:id}=await supabase.rpc('admin_resolve_product_barcode',{p_barcode:q});
     if(current&&id){
      const match=rows.find(row=>row.id===id);
      if(match)selectProduct(match);
     }
    }
   }catch(error){
    if(current)setSearchState('error');
   }
  },150);
  return()=>{current=false;clearTimeout(timer)};
 },[productQ,selectedProduct]);
 const handleProductSearchKeyDown=e=>{
  if(e.key==='Enter'){
   e.preventDefault();
   if(productResults.length)selectProduct(productResults[0]);
  }
 };
 const startScan=async()=>{if(!('BarcodeDetector' in window))return notify('المتصفح لا يدعم تصوير الباركود. أدخل الباركود في البحث أو استخدم قارئ باركود USB.');setScanOpen(true);try{const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});const video=document.getElementById('smartBarcodeVideo');video.srcObject=stream;await video.play();const detector=new BarcodeDetector({formats:['ean_13','ean_8','code_128','upc_a','upc_e']});const id=setInterval(async()=>{if(!document.getElementById('smartBarcodeVideo')){stream.getTracks().forEach(t=>t.stop());clearInterval(id);return}try{const codes=await detector.detect(video);if(codes[0]?.rawValue){clearInterval(id);stream.getTracks().forEach(t=>t.stop());setScanOpen(false);changeProductQuery(codes[0].rawValue)}}catch{}},450)}catch{setScanOpen(false);notify('تعذر تشغيل الكاميرا. تحقق من صلاحيتها.')}};
 const startingCountLock=useRef(false);
 const startCount=async product=>{
  if(startingCountLock.current)return;
  startingCountLock.current=true;
  try{
   await openCount(product);
  }finally{
   startingCountLock.current=false;
  }
 };
 const openCount=async product=>{
  const productId=product?.id??null;
  if(!countSession.current||countSession.current.productId!==productId){
   const rpc=product?'admin_start_product_inventory_count':'admin_start_inventory_count';
   const args=product
    ? {p_product_id:product.id,p_notes:`جرد منفرد: ${product.name}`}
    : {p_notes:'جرد شامل'};
   const {data,error}=await supabase.rpc(rpc,args);
   if(error)throw error;
   if(!data)throw new Error('تعذر إنشاء جلسة الجرد');
   countSession.current={id:data,productId};
  }
  const id=countSession.current.id;
  const rows=await readPages((from,to)=>supabase.rpc('admin_inventory_count_items',{p_count_id:id})
   .order('product_name').order('id').range(from,to));
  if(!rows.length)throw new Error('لا توجد مواد ضمن جلسة الجرد');
  setCountId(id);
  setCountProduct(product);
  setItems(rows);
  setQtyDrafts(Object.fromEntries(rows.map(row=>[row.id,row.actual_quantity==null?'':String(row.actual_quantity)])));
  setCountOpen(true);
 };
 const [startProductCount,startingProductCount]=useSingleSubmission(async()=>{
  if(selectedProduct)await startCount(selectedProduct);
 });
 const [startFullCount,startingFullCount]=useSingleSubmission(async()=>{
  await startCount(null);
 });
 const startingCount=startingProductCount||startingFullCount;
 const setActualDraft=(it,v)=>{if(!/^\d*(?:\.\d*)?$/.test(v))return;setQtyDrafts(d=>({...d,[it.id]:v}));setItems(x=>x.map(i=>i.id===it.id?{...i,actual_quantity:v===''?null:Number(v),difference:v===''?null:Number(v)-Number(i.expected_quantity||0)}:i))};
 const saveActual=async(it)=>{const raw=qtyDrafts[it.id]??'';if(raw==='')return false;const n=Number(raw);if(!Number.isFinite(n)||n<0)return false;const {error}=await supabase.rpc('admin_set_inventory_count_actual',{p_item_id:it.id,p_actual:n});if(error){notify(error.message);return false}return true};
 const [complete,completingCount]=useSingleSubmission(async()=>{if(items.some(x=>{const value=qtyDrafts[x.id]??'';return value===''||!Number.isFinite(Number(value))||Number(value)<0}))return notify('أدخل الكمية الفعلية لكل منتج. الصفر مسموح.');try{for(let i=0;i<items.length;i+=8){const saved=await Promise.all(items.slice(i,i+8).map(saveActual));if(saved.includes(false))throw new Error('تعذر حفظ إحدى كميات الجرد');}const {data,error}=await supabase.rpc('admin_complete_inventory_count',{p_count_id:countId});if(error)throw error;countSession.current=null;setCountOpen(false);const readResult=async(name)=>{try{return await supabase.rpc(name,{p_count_id:countId})}catch(error){return {error}}};const [result,salesSnap]=await Promise.all([readResult('admin_inventory_count_result'),readResult('admin_inventory_count_sales_summary')]);const salesRows=Array.isArray(salesSnap.data)?salesSnap.data:[];const salesMap=new Map(salesRows.map(x=>[x.product_id,x]));if(result.error){console.warn('تعذر جلب نتيجة الجرد المحفوظة:',result.error.message);const fallbackRows=items.reduce((acc,it)=>{const key=it.product_id||it.batch_id||it.id;const before=Number(it.expected_quantity||0);const after=Number(it.actual_quantity||0);const existing=acc.find(x=>x.product_id===key);if(existing){existing.before_quantity+=before;existing.after_quantity+=after;existing.expected_after_sales=Math.max(0,existing.before_quantity-Number(existing.sold_quantity||0));existing.difference=existing.after_quantity-existing.expected_after_sales;existing.result=existing.difference===0?'matched':existing.difference<0?'shortage':'surplus';existing.batch_count+=1}else{const snap=salesMap.get(key)||{};const sold=Number(snap.sold_quantity||0);const expected=Math.max(0,before-sold);const difference=after-expected;acc.push({product_id:key,product_name:it.product_name,barcode:it.barcode||'',before_quantity:before,sold_quantity:sold,sales_value:Number(snap.sales_value||0),invoice_count:Number(snap.invoice_count||0),expected_after_sales:expected,after_quantity:after,difference,result:difference===0?'matched':difference<0?'shortage':'surplus',batch_count:1})}return acc},[]);setLastCountResult({count_id:countId,mode:countProduct?'single_product':'full',completed_at:new Date().toISOString(),summary:{total:fallbackRows.length,matched:fallbackRows.filter(x=>x.result==='matched').length,shortage:fallbackRows.filter(x=>x.result==='shortage').length,surplus:fallbackRows.filter(x=>x.result==='surplus').length,net_difference:fallbackRows.reduce((a,x)=>a+x.difference,0),sales_value:fallbackRows.reduce((a,x)=>a+Number(x.sales_value||0),0)},rows:fallbackRows})}else{const payload=result.data||null;if(payload?.rows){payload.rows=payload.rows.map(x=>({...x,sales_value:Number(salesMap.get(x.product_id)?.sales_value||0),invoice_count:Number(salesMap.get(x.product_id)?.invoice_count||0)}));payload.summary={...(payload.summary||{}),sales_value:payload.rows.reduce((a,x)=>a+Number(x.sales_value||0),0)}}setLastCountResult(payload)}setCountOpen(false);setSelectedProduct(null);setProductQ('');setItems([]);setQtyDrafts({});await load();notify('تم اعتماد الجرد');window.scrollTo({top:0,behavior:'smooth'});}catch(e){notify(e.message||'تعذر اعتماد الجرد')}});
 const [disposeStock,disposingStock]=useSingleSubmission(async()=>{if(!disposal)return;const {error}=await supabase.rpc('admin_dispose_stock',{p_batch_id:disposal.id,p_quantity:Number(disposal.quantity),p_reason:disposal.reason||'تالف/منتهي الصلاحية'});if(error)return notify(error.message);setDisposal(null);await load()});
 const today=localDateKey(new Date());
 const exp=batches.filter(x=>x.expiry_date>=today);
 const expired=batches.filter(x=>x.expiry_date<today);
 const resultRows=lastCountResult?.rows||[], resultSummary=lastCountResult?.summary||{};
 const resultLabel=(r)=>r==='matched'?'مطابق':r==='shortage'?'نقص':'زيادة';
 const resultClass=(r)=>r==='matched'?'good':r==='shortage'?'bad':'warn';
 return <><PageHead title={uiText("المخزون الذكي")} sub={uiText("إعادة الطلب + جرد كامل أو جرد منتج واحد بالاسم أو الباركود")} refresh={load} actions={<><button className="secondaryAction" onClick={()=>searchInput.current?.focus()}>{uiText("جرد منتج محدد")}</button><button className="primary" onClick={startFullCount} disabled={startingCount||completingCount}><Sparkles/> {startingFullCount?uiText("جارٍ بدء الجرد…"):uiText("جرد شامل")}</button></>}/><div className="card singleCountBox"><div className="cardHead"><div><h2>{uiText("🔎 جرد منتج محدد")}</h2><p>{uiText("ابحث باسم الدواء أو المادة الفعالة أو امسح الباركود ثم اعمل جرد لهذا المنتج فقط.")}</p></div><ScanLine/></div><div className="search"><Search/><input ref={searchInput} value={productQ} onChange={e=>changeProductQuery(e.target.value)} disabled={startingCount||completingCount} onKeyDown={handleProductSearchKeyDown} placeholder={uiText("اسم الدواء أو المادة الفعالة أو الباركود…")} autoComplete="off"/><button className="scanBtn" onClick={startScan}><ScanLine/>{uiText(" باركود")}</button></div>{searchState==='loading'&&<p role="status">{uiText("جارٍ البحث…")}</p>}{searchState==='empty'&&<p>{uiText("ما في منتج مطابق للبحث.")}</p>}{searchState==='error'&&<p role="alert">{uiText("تعذر البحث. أعد إدخال الاسم أو الباركود.")}</p>}{productResults.length&&!selectedProduct?<div className="smartSearchResults">{productResults.map(p=><button key={p.id} disabled={startingCount||completingCount} onClick={()=>selectProduct(p)}><b>{p.name}</b><span>{p.active_ingredient||'—'} • {p.barcode||'بدون باركود'}{uiText(" • الرصيد ")}{money(p.stock)}</span></button>)}</div>:null}{selectedProduct&&<div className="selectedProduct"><div><b>{selectedProduct.name}</b><span>{selectedProduct.barcode||'—'}{uiText(" • الرصيد الحالي ")}{money(selectedProduct.stock)}{uiText(" • إجمالي الداخل ")}{money(selectedProduct.total_received||0)}{uiText(" • إجمالي المبيع ")}{money(selectedProduct.total_sold||0)}</span></div><button className="primary" onClick={startProductCount} disabled={startingCount||completingCount}>{startingProductCount?uiText("جارٍ بدء الجرد…"):uiText("بدء جرد هذا المنتج")}</button><button className="secondaryAction" disabled={startingCount||completingCount} onClick={()=>changeProductQuery('')}>{uiText("إلغاء")}</button></div>}</div>{loadErrors.length>0&&<div className="error" role="alert">{loadErrors.join(" | ")}</div>}{lastCountResult&&<div className="card smartCountResultCard"><div className="cardHead"><div><h2>{uiText("📋 نتيجة آخر جرد")}</h2><p>{lastCountResult.mode==='single_product'?uiText("جرد منتج محدد"):uiText("جرد شامل")}{uiText(" • المباع = إجمالي ما بيع من جميع دفعات المنتج خلال فترة الجرد • بدأ ")}{localDateTime(lastCountResult.started_at)}{uiText(" • اعتمد ")}{localDateTime(lastCountResult.completed_at)}</p></div><span className="activePill">{uiText("تم الاعتماد")}</span></div><div className="smartCountSummary"><div><span>{uiText("المواد المجردة")}</span><b>{resultSummary.total||0}</b></div><div><span>{uiText("مطابق")}</span><b className="good">{resultSummary.matched||0}</b></div><div><span>{uiText("نقص")}</span><b className="bad">{resultSummary.shortage||0}</b></div><div><span>{uiText("زيادة")}</span><b className="warn">{resultSummary.surplus||0}</b></div><div><span>{uiText("صافي الفرق")}</span><b className={Number(resultSummary.net_difference||0)===0?'good':Number(resultSummary.net_difference||0)<0?'bad':'warn'}>{money(resultSummary.net_difference||0)}</b></div><div><span>{uiText("إجمالي قيمة المبيعات")}</span><b>{money(resultSummary.sales_value||0)}{uiText(" ل.س")}</b></div></div><div className="tableWrap smartCountResultTable"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("قبل الجرد")}</th><th>{uiText("إجمالي المباع أثناء الجرد")}</th><th>{uiText("قيمة المبيعات")}</th><th>{uiText("المتوقع بعد البيع")}</th><th>{uiText("الفعلي بعد الجرد")}</th><th>{uiText("الفرق")}</th><th>{uiText("النتيجة")}</th></tr></thead><tbody>{resultRows.map(r=><tr key={r.product_id}><td><b>{r.product_name}</b><small>{r.barcode||'بدون باركود'}{Number(r.batch_count)>1?` • ${r.batch_count} دفعات`:''}</small></td><td>{money(r.before_quantity)}</td><td><b className="soldCount">{money(r.sold_quantity||0)}</b></td><td><b>{money(r.sales_value||0)}{uiText(" ل.س")}</b><small>{Number(r.invoice_count||0)}{uiText(" فاتورة")}</small></td><td>{money(r.expected_after_sales||0)}</td><td>{money(r.after_quantity)}</td><td className={Number(r.difference)===0?'':Number(r.difference)<0?'bad':'warn'}>{Number(r.difference)>0?'+':''}{money(r.difference)}</td><td><span className={`resultPill ${resultClass(r.result)}`}>{resultLabel(r.result)}</span></td></tr>)}</tbody></table>{!resultRows.length&&<div className="emptyCart">{uiText("لا توجد مواد ضمن نتيجة هذا الجرد.")}</div>}</div></div>}<div className="kpis"><Card title={uiText("بحاجة لإعادة طلب")} value={reorder.length} icon={AlertTriangle} alert/><Card title={uiText("تنتهي خلال 30 يوم")} value={exp.length} icon={CalendarClock} alert/><Card title={uiText("دفعات منتهية")} value={expired.length} icon={AlertCircle} alert/><Card title={uiText("اقتراحات شراء")} value={`${money(reorder.reduce((a,x)=>a+Number(x.estimated_cost||0),0))} ل.س`} icon={Truck}/></div><div className="dashboardGrid"><div className="card"><div className="cardHead"><h2>{uiText("🛒 اقتراحات إعادة الطلب")}</h2></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("المتوفر")}</th><th>{uiText("الحد")}</th><th>{uiText("اقترح")}</th><th>{uiText("التكلفة")}</th><th>{uiText("المورد")}</th></tr></thead><tbody>{reorder.map(x=><tr key={x.product_id}><td><b>{x.product_name}</b><small>{x.barcode||''}</small></td><td>{money(x.current_stock)}</td><td>{money(x.reorder_level)}</td><td>{money(x.suggested_quantity)}</td><td>{money(x.estimated_cost)}{uiText(" ل.س")}</td><td>{x.suggested_supplier||'—'}</td></tr>)}</tbody></table></div></div><div className="card"><div className="cardHead"><h2>{uiText("♻️ منتهٍ / تالف")}</h2></div><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الصلاحية")}</th><th>{uiText("الكمية")}</th><th></th></tr></thead><tbody>{expired.slice(0,30).map(x=><tr key={x.batch_id}><td>{x.name||'—'}</td><td>{x.expiry_date}</td><td>{money(x.quantity)}</td><td><button className="dangerBtn" onClick={()=>setDisposal({id:x.batch_id,quantity:1,reason:'منتهي الصلاحية'})}>{uiText("إتلاف")}</button></td></tr>)}</tbody></table></div></div></div>{scanOpen&&<div className="modal"><div className="modalBox"><button className="x" onClick={()=>setScanOpen(false)}>×</button><h2>{uiText("تصوير باركود الجرد")}</h2><video id="smartBarcodeVideo" className="barcodeVideo" playsInline/><p className="muted">{uiText("وجّه الكاميرا نحو باركود المنتج.")}</p></div></div>}{countOpen&&<Modal onClose={()=>{if(!completingCount)setCountOpen(false)}} title={countProduct?`جرد: ${countProduct.name}`:uiText("جرد المخزون")}><p className="muted">{uiText("أدخل الكمية الفعلية لكل منتج. النظام يجمع رصيد دفعات المنتج تلقائياً.")}</p><div className="tableWrap"><table><thead><tr><th>{uiText("الدواء")}</th><th>{uiText("الرصيد بالنظام")}</th><th>{uiText("الموجود الفعلي على الرف")}</th><th>{uiText("الفرق")}</th><th>{uiText("إجمالي المبيع")}</th><th>{uiText("قيمة المبيعات")}</th></tr></thead><tbody>{items.map(it=><tr key={it.id}><td><b>{it.product_name}</b><small>{it.barcode||''}</small></td><td>{money(it.expected_quantity)}</td><td><input className="qtyInput smartCountQty" inputMode="decimal" type="text" min="0" value={qtyDrafts[it.id]??''} onChange={e=>setActualDraft(it,e.target.value)} disabled={completingCount} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();e.currentTarget.blur()}}} placeholder="0" aria-label={`الكمية الفعلية لـ ${it.product_name}`}/></td><td>{it.actual_quantity==null?'—':money(it.difference)}</td><td>{countProduct?money(countProduct.total_sold||0):'—'}</td><td>{countProduct?money(countProduct.total_sold_value||0)+' ل.س':'—'}</td></tr>)}</tbody></table></div><button className="primary full" onClick={complete} disabled={completingCount}>{completingCount?uiText("جارٍ اعتماد الجرد…"):uiText("اعتماد الجرد")}</button></Modal>}{disposal&&<Modal onClose={()=>setDisposal(null)} title={uiText("تسجيل إتلاف")}><label>{uiText("الكمية")}<input type="number" min="0.01" value={disposal.quantity} onChange={e=>setDisposal({...disposal,quantity:e.target.value})}/></label><label>{uiText("السبب")}<textarea value={disposal.reason} onChange={e=>setDisposal({...disposal,reason:e.target.value})}/></label><button className="primary full" onClick={disposeStock} disabled={disposingStock||loading}>{uiText("حفظ الإتلاف")}</button></Modal>}</>}

function Returns(){
 const [rows,setRows]=useState([]),[saleItemId,setSaleItemId]=useState(''),[qty,setQty]=useState(1),[reason,setReason]=useState('مرتجع من الزبون'),[showCustomer,setShowCustomer]=useState(false),[showSupplier,setShowSupplier]=useState(false),[saleItems,setSaleItems]=useState([]),[returnOptions,setReturnOptions]=useState([]),[supplierPurchase,setSupplierPurchase]=useState(''),[supplierMode,setSupplierMode]=useState('count_1'),[supplierSelected,setSupplierSelected]=useState([]),[supplierReason,setSupplierReason]=useState('مرتجع إلى المورد');
 const load=async()=>{const [r,s,o]=await Promise.all([supabase.rpc('admin_return_list'),supabase.rpc('admin_list_sale_items'),supabase.rpc('admin_supplier_return_options')]);if(r.error)throw r.error;if(s.error)throw s.error;if(o.error)throw o.error;setRows(r.data||[]);setSaleItems(s.data||[]);setReturnOptions(o.data||[])};useEffect(()=>{load().catch(e=>notify(e.message))},[]);
 const [customerReturn,savingCustomerReturn]=useSingleSubmission(async()=>{const n=Number(qty);if(!saleItemId)return notify('اختر صنف البيع');if(!Number.isFinite(n)||n<=0)return notify('أدخل كمية موجبة');try{const {error}=await supabase.rpc('admin_customer_return',{p_sale_item_id:saleItemId,p_quantity:n,p_reason:reason});if(error)throw error;setShowCustomer(false);setSaleItemId('');setQty(1);await load();notify('تم تسجيل مرتجع الزبون وإعادة الكمية للدفعة')}catch(e){notify(e.message||'تعذر تسجيل المرتجع')}});
 const purchases=[...new Map(returnOptions.map(x=>[x.purchase_id,x])).values()];
 const purchaseItems=returnOptions.filter(x=>x.purchase_id===supplierPurchase);
 const toggleItem=(item)=>{setSupplierSelected(cur=>{const exists=cur.find(x=>x.batch_id===item.batch_id);if(exists)return cur.filter(x=>x.batch_id!==item.batch_id);return [...cur,{batch_id:item.batch_id,quantity:1}]})};
 const selectedCount=supplierSelected.length;
 const [supplierReturn,savingSupplierReturn]=useSingleSubmission(async()=>{if(!supplierPurchase)return notify('اختر فاتورة الشراء');if(supplierMode!=='full'&&selectedCount===0)return notify('حدد منتجاً واحداً على الأقل');if(['count_1','count_2','count_3'].includes(supplierMode)&&selectedCount!==Number(supplierMode.split('_')[1]))return notify(`يجب تحديد ${Number(supplierMode.split('_')[1])} منتج`);const items=supplierSelected.map(x=>({...x,quantity:Number(x.quantity)}));if(items.some(x=>!Number.isFinite(x.quantity)||x.quantity<=0))return notify('كل كمية مرتجع يجب أن تكون موجبة');try{const {error}=await supabase.rpc('admin_supplier_return_bundle',{p_purchase_id:supplierPurchase,p_mode:supplierMode,p_items:items,p_reason:supplierReason});if(error)throw error;setShowSupplier(false);setSupplierPurchase('');setSupplierSelected([]);setSupplierMode('count_1');await load();notify('تم تسجيل مرتجع المورد وتحديث المخزون')}catch(e){notify(e.message||'تعذر تسجيل مرتجع المورد')}});
 return <><PageHead title={uiText("المرتجعات")} sub={uiText("مرتجع من الزبون أو مرتجع إلى المورد مع تحديث المخزون والتدقيق")} refresh={load} actions={<><button className="primary" onClick={()=>setShowCustomer(true)}>{uiText("مرتجع زبون")}</button><button className="secondaryAction" onClick={()=>setShowSupplier(true)}>{uiText("مرتجع للمورد")}</button></>}/><div className="tableWrap"><table><thead><tr><th>{uiText("النوع")}</th><th>{uiText("الدواء")}</th><th>{uiText("الكمية")}</th><th>{uiText("القيمة")}</th><th>{uiText("السبب")}</th><th>{uiText("التاريخ")}</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td>{r.return_type==='customer'?uiText("من الزبون"):uiText("إلى المورد")}</td><td>{r.product_name}</td><td>{money(r.quantity)}</td><td>{money(r.amount)}{uiText(" ل.س")}</td><td>{r.reason||'—'}</td><td>{localDateTime(r.created_at)}</td></tr>)}</tbody></table>{!rows.length&&<div className="emptyCart">{uiText("لا توجد مرتجعات.")}</div>}</div>{showCustomer&&<Modal onClose={()=>setShowCustomer(false)} title={uiText("مرتجع من الزبون")}><label>{uiText("صنف البيع")}<select value={saleItemId} onChange={e=>setSaleItemId(e.target.value)}><option value="">{uiText("اختر صنف البيع")}</option>{saleItems.map(x=><option key={x.id} value={x.id}>{x.product_name}{uiText(" — كمية ")}{x.quantity} — {localDateTime(x.created_at)}</option>)}</select></label><label>{uiText("الكمية")}<input type="number" min="0.01" value={qty} onChange={e=>setQty(e.target.value)}/></label><label>{uiText("السبب")}<textarea value={reason} onChange={e=>setReason(e.target.value)}/></label><button className="primary full" onClick={customerReturn} disabled={savingCustomerReturn||savingSupplierReturn}>{uiText("تسجيل المرتجع")}</button></Modal>}{showSupplier&&<Modal onClose={()=>setShowSupplier(false)} title={uiText("مرتجع إلى المورد")}><label>{uiText("فاتورة الشراء")}<select value={supplierPurchase} onChange={e=>{setSupplierPurchase(e.target.value);setSupplierSelected([])}}><option value="">{uiText("اختر فاتورة الشراء")}</option>{purchases.map(p=><option key={p.purchase_id} value={p.purchase_id}>{p.invoice_number||'بدون رقم'} — {p.supplier_name||'بدون مورد'} — {p.purchase_date||'—'}</option>)}</select></label>{supplierPurchase&&<><label>{uiText("نوع المرتجع")}<select value={supplierMode} onChange={e=>{setSupplierMode(e.target.value);setSupplierSelected([])}}><option value="full">{uiText("الدفعة/الفاتورة كاملة (المتوفر القابل للإرجاع)")}</option><option value="count_1">{uiText("منتج واحد")}</option><option value="count_2">{uiText("منتجان")}</option><option value="count_3">{uiText("ثلاثة منتجات")}</option><option value="selected">{uiText("منتجات محددة")}</option></select></label>{supplierMode!=='full'&&<div className="returnProductPicker">{purchaseItems.map(item=>{const chosen=supplierSelected.find(x=>x.batch_id===item.batch_id);return <div className={`returnProductOption ${chosen?'selected':''}`} key={item.batch_id}><button type="button" onClick={()=>toggleItem(item)}><b>{item.product_name}</b><small>{uiText("المتوفر: ")}{money(item.available_quantity)}{uiText(" • سعر النت: ")}{money(item.purchase_price)}{uiText(" ل.س • الصلاحية: ")}{item.expiry_date||'—'}</small></button>{chosen&&<input type="number" min="0.01" max={item.available_quantity} value={chosen.quantity} onChange={e=>setSupplierSelected(cur=>cur.map(x=>x.batch_id===item.batch_id?{...x,quantity:e.target.value}:x))}/>}</div>})}</div>}<label>{uiText("السبب")}<textarea value={supplierReason} onChange={e=>setSupplierReason(e.target.value)}/></label><button className="primary full" onClick={supplierReturn} disabled={savingCustomerReturn||savingSupplierReturn}>{uiText("تسجيل المرتجع")}</button></>}</Modal>}</>}
function AuditDetailsModal({log,close,actionLabel}){
 if(!log)return null;
 const [tab,setTab]=useState('summary');
 const d=log.details&&typeof log.details==='object'?log.details:{};
 const items=Array.isArray(d.items)?d.items:[];
 const labels={
  supplier_name:'اسم المورد',supplier_id:'معرّف المورد',invoice_number:'رقم الفاتورة',invoice_date:'تاريخ الفاتورة',total:'الإجمالي',items_count:'عدد الأصناف',notes:'ملاحظات',reason:'السبب',quantity:'الكمية',purchase_price:'سعر الشراء',sale_price:'سعر البيع',old_quantity:'الكمية السابقة',new_quantity:'الكمية الجديدة',net_difference:'صافي الفرق',amount:'القيمة',product_name:'اسم الدواء',batch_number:'رقم الدفعة',type:'نوع الحركة',signed_amount:'المبلغ بعد الإشارة',payment_method:'طريقة الدفع',previous_balance:'الرصيد السابق',new_balance:'الرصيد الجديد',mode:'نوع العملية',count_id:'معرّف الجرد',purchase_id:'معرّف الشراء',sale_id:'معرّف البيع',sale_item_id:'معرّف صنف البيع',debtor_name:'اسم المتدين',customer_name:'اسم العميل',cashbox_entry_id:'معرّف حركة الصندوق',supplier_payment_id:'معرّف دفعة المورد'
 };
 const action=actionLabel[log.action]||log.action||'تفاصيل العملية';
 const format=(k,v)=>{
  if(v==null||v==='')return '—';
  if(typeof v==='boolean')return v?'نعم':'لا';
  if(typeof v==='object')return JSON.stringify(v,null,2);
  if(['amount','total','purchase_price','sale_price','old_quantity','new_quantity','net_difference','quantity','signed_amount','previous_balance','new_balance'].includes(k)&&Number.isFinite(Number(v)))return `${money(v)} ل.س`;
  return String(v);
 };
 return <div className="modal" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div className="modalBox auditModal auditDetailsModal" dir="rtl">
  <button className="x" onClick={close}>×</button>
  <div className="auditModalHead"><div><span className="auditEyebrow">{uiText("سجل الأمان والتدقيق")}</span><h2>{action}</h2><p>{localDateTime(log.created_at)} • {log.entity_type||'—'}</p></div><FileText/></div>
  <div className="auditTabs" role="tablist"><button className={tab==='summary'?'active':''} onClick={()=>setTab('summary')}>{uiText("ملخص العملية")}</button><button className={tab==='items'?'active':''} onClick={()=>setTab('items')}>{uiText("الأصناف والدفعات ")}<b>{items.length}</b></button><button className={tab==='data'?'active':''} onClick={()=>setTab('data')}>{uiText("البيانات والتدقيق")}</button></div>
  {tab==='summary'&&<div className="auditSummaryPanel"><div className="auditHeroStat"><span>{uiText("نوع العملية")}</span><strong>{action}</strong></div><div className="auditHeroStat"><span>{uiText("التاريخ والوقت")}</span><strong>{localDateTime(log.created_at)}</strong></div><div className="auditHeroStat"><span>{uiText("نوع السجل")}</span><strong>{log.entity_type||'—'}</strong></div><div className="auditHeroStat"><span>{uiText("عدد الأصناف")}</span><strong>{items.length}</strong></div><div className="auditFieldGrid">{Object.entries(d).filter(([k])=>k!=='items').slice(0,8).map(([k,v])=><div className="auditField" key={k}><b>{labels[k]||k}</b><span>{format(k,v)}</span></div>)}</div></div>}
  {tab==='items'&&<div className="auditItemsPanel">{items.length?<div className="auditDetailCards">{items.map((it,i)=><div className="auditItemCard" key={i}><div className="auditItemTitle"><b>{it.product_name||'منتج غير معروف'}</b><span>#{i+1}</span></div><div className="auditItemGrid"><span><b>{uiText("رقم الدفعة")}</b>{it.batch_number||'—'}</span><span><b>{uiText("الكمية")}</b>{it.quantity??'—'}</span><span><b>{uiText("سعر الشراء")}</b>{it.purchase_price!=null?money(it.purchase_price)+' ل.س':'—'}</span><span><b>{uiText("سعر المبيع")}</b>{it.sale_price!=null?money(it.sale_price)+' ل.س':'—'}</span><span><b>{uiText("الصلاحية")}</b>{it.expiry_date||'—'}</span><span><b>{uiText("الباركود")}</b>{it.barcode||'—'}</span></div></div>)}</div>:<div className="auditEmptyState">{uiText("لا توجد أصناف أو دفعات مرتبطة بهذه العملية.")}</div>}</div>}
  {tab==='data'&&<div className="auditDataPanel"><div className="auditSectionTitle"><b>{uiText("البيانات المسجلة")}</b><span>{uiText("كل القيم كما سُجلت في سجل التدقيق")}</span></div>{Object.entries(d).filter(([k])=>k!=='items').map(([k,v])=><div className="auditField auditFieldWide" key={k}><b>{labels[k]||k}</b><span>{format(k,v)}</span></div>)}{!Object.keys(d).length&&<div className="auditEmptyState">{uiText("لا توجد تفاصيل إضافية لهذه العملية.")}</div>}</div>}
 </div></div>
}
function Security(){const [logs,setLogs]=useState([]),[err,setErr]=useState(''),[selected,setSelected]=useState(null),[health,setHealth]=useState(null),[integrity,setIntegrity]=useState(null),[healthBusy,setHealthBusy]=useState(false);const load=async()=>{setErr('');const {data,error}=await supabase.from('audit_logs').select('*').order('created_at',{ascending:false}).limit(150);if(error){setErr(error.message);throw error}
 const base=data||[];
 const ids=[...new Set(base.filter(r=>r.entity_type==='sale'&&r.entity_id).map(r=>r.entity_id))];
 let numbers={};
 if(ids.length){const result=await supabase.rpc('admin_sale_invoice_numbers_v1',{p_sale_ids:ids});if(!result.error)numbers=result.data||{};}
 setLogs(base.map(r=>({...r,sale_invoice_number:r.entity_type==='sale'?numbers[r.entity_id]||null:null})))};const checkHealth=async()=>{setHealthBusy(true);try{const [h,i]=await Promise.all([supabase.rpc('admin_system_healthcheck'),supabase.rpc('admin_financial_integrity_check')]);if(h.error)throw h.error;if(i.error)throw i.error;setHealth(h.data);setIntegrity(i.data)}catch(e){notify(e?.message||'تعذر إتمام فحص ترابط النظام')}finally{setHealthBusy(false)}};useEffect(()=>{load().catch(console.warn)},[]);const actionLabel={complete_sale:'إتمام بيع',admin_create_batch:'إضافة دفعة',admin_create_purchase:'إضافة فاتورة شراء',admin_delete_purchase:'حذف فاتورة شراء',create_public_order:'إنشاء طلب',admin_update_order_status:'تغيير حالة طلب',admin_delete_order:'حذف طلب',admin_delete_batch:'حذف دفعة',adjust_stock:'تعديل مخزون',admin_create_supplier:'إضافة مورد',admin_update_supplier:'تعديل مورد',admin_delete_supplier:'حذف مورد',inventory_count_complete:'اعتماد جرد',admin_dispose_stock:'إتلاف مخزون',customer_return:'مرتجع من الزبون',supplier_return:'مرتجع إلى المورد',admin_update_product_price:'تعديل أسعار منتج',supplier_payment:'دفعة لمورد',supplier_payment_currency_v2:'دفعة مورد بعملة مختارة',supplier_payment_advance_v3:'دفعة مورد ورصيد مقدم',supplier_advance_applied:'استخدام رصيد مقدم',purchase_with_supplier_advance:'شراء مع رصيد المورد',debtor_payment:'تحصيل دين',cashbox_entry:'حركة صندوق',cashbox_count:'جرد درج الكاشير',admin_create_debtor:'إضافة متدين'};return <><PageHead title={uiText("الأمان والتدقيق")} sub={uiText("صلاحيات الإدارة وسجل العمليات وفحص ترابط الحسابات")} refresh={load} actions={<button className="secondaryAction" onClick={checkHealth} disabled={healthBusy}><Activity/> {healthBusy?uiText("جارٍ الفحص…"):uiText("فحص ترابط النظام")}</button>}/>{health&&<div className="card securityHealthCard"><div className="cardHead"><div><h2>{uiText("حالة النظام")}</h2><p>{health.admin?uiText("جلسة الإدارة والصلاحيات سليمة"):uiText("تحقق من صلاحية الإدارة")}</p></div><span className={health.admin?'activePill':'mutedPill'}>{health.admin?uiText("سليم"):uiText("يحتاج تحقق")}</span></div><div className="detailGrid"><div><b>{uiText("الجداول الأساسية")}</b><span>{Object.values(health.tables||{}).filter(Boolean).length} / {Object.keys(health.tables||{}).length}</span></div><div><b>{uiText("الأعمدة الأساسية")}</b><span>{Object.values(health.columns||{}).filter(Boolean).length} / {Object.keys(health.columns||{}).length}</span></div><div><b>{uiText("الدوال الأساسية")}</b><span>{Object.values(health.functions||{}).filter(Boolean).length} / {Object.keys(health.functions||{}).length}</span></div></div>{integrity&&<div className="integrityChecksGrid">{[['مبيعات نقدية مرتبطة بالصندوق','missing_cash_sales'],['تحصيل ديون نقدي مرتبط بالصندوق','missing_cash_debtor_payments'],['دفعات موردين نقدية مرتبطة بالصندوق','missing_cash_supplier_payments'],['مرتجعات زبائن نقدية مرتبطة بالاسترداد','missing_customer_refunds'],['فواتير بيع بدون أصناف','sales_without_items'],['فواتير شراء بدون أصناف','purchases_without_items'],['دفعات موردين بدون توزيع على فاتورة','supplier_payments_without_allocations'],['مرتجعات بدون حركة مخزون','returns_without_stock_movement'],['تعارض أرصدة فواتير الموردين','purchase_balance_mismatches'],['تطابق دفعات الموردين مع الصندوق','supplier_payment_cash_mismatches'],['توزيع دفعات الموردين بالكامل','supplier_payment_allocation_mismatches'],['سلامة الدفعات المقدمة واستخدامها','supplier_advance_invalid_balances']].map(([label,key])=><div key={key}><span>{label}</span><b className={Number(integrity[key]||0)===0?'good':'bad'}>{Number(integrity[key]||0)===0?uiText("سليم"):integrity[key]}</b></div>)}</div>}</div>}
 <div className="card securityIntro"><h2>{uiText("حماية النظام")}</h2><p>{uiText("الوصول الإداري يعتمد على Supabase Auth ودور الإدارة. كل عملية مالية مهمة يجب أن ترتبط بالمخزون أو الصندوق أو الذمم وسجل التدقيق حسب نوعها.")}</p></div>{err&&<div className="error" style={{marginTop:12}}>{err}</div>}<div className="tableWrap"><table><thead><tr><th>{uiText("العملية")}</th><th>{uiText("نوع السجل")}</th><th>{uiText("التاريخ والوقت")}</th><th>{uiText("التفاصيل")}</th></tr></thead><tbody>{logs.map(r=><tr key={r.id}><td>{actionLabel[r.action]||r.action||'—'}{r.sale_invoice_number&&<div style={{fontWeight:700}}>{uiText("فاتورة بيع رقم ")}{r.sale_invoice_number}</div>}</td><td>{r.entity_type||'—'}</td><td>{localDateTime(r.created_at)}</td><td className="auditDetails"><button type="button" className="auditDocBtn" title={uiText("فتح تفاصيل العملية")} aria-label={uiText("فتح تفاصيل العملية")} onClick={(e)=>{e.stopPropagation();setSelected({...r,details:{...(r.details||{}),...(r.sale_invoice_number?{invoice_number:r.sale_invoice_number}:{})}})}}><FileText size={18}/><span>{uiText("التفاصيل")}</span></button></td></tr>)}</tbody></table>{!logs.length&&!err&&<div className="emptyCart">{uiText("لا توجد عمليات مسجلة بعد.")}</div>}</div>{selected&&<AuditDetailsModal log={selected} close={()=>setSelected(null)} actionLabel={actionLabel}/>}</>}

function Login({onSignIn}){
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[err,setErr]=useState('');
 const [recoveryMessage,setRecoveryMessage]=useState('');
 const [requestRecovery,recoveryBusy]=useSingleSubmission(async()=>{
   setRecoveryMessage('');
   if(!email.trim()){setRecoveryMessage(uiText('أدخل بريد الحساب أولاً.'));return;}
   try{
     const {error}=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo:window.location.origin+'/'});
     setRecoveryMessage(uiText(error?'تعذّر إرسال طلب الاسترداد. حاول مجدداً.':'إذا كان البريد مرتبطاً بحساب فستصلك رسالة الاسترداد.'));
   }catch{setRecoveryMessage(uiText('تعذّر الاتصال بخدمة الاسترداد.'));}
 });
 const [passwordVisible,setPasswordVisible]=useState(false);
 const [animationRun,setAnimationRun]=useState(0);
 const [submitLogin,busy]=useSingleSubmission(async()=>{
  setErr('');
  const {error}=await onSignIn({email,password});
  if(error)setErr(error.message);
 });
 return <main className="publicLogin publicEmeraldLogin publicCapsuleGateway" dir={getSystemDirection()}>
  <a href="#home" className="publicBack">{uiText("العودة للموقع ")}<ChevronLeft size={17} aria-hidden="true"/></a>
  <div className="publicLoginStage">
   <div className="gatewayLayout">
    <div className="publicLoginIdentity">
     <img src="/logo.png" alt={CFG.name} width="80" height="80"/>
     <strong>{CFG.name}</strong>
    </div>
   <div className="gatewayFormStage">
   <div className="gatewayFrame" aria-hidden="true"/>
   <form className="publicLoginCard" onSubmit={e=>{e.preventDefault();submitLogin()}} aria-labelledby="admin-login-title">
    <div className="publicLoginFields">
     <h1 id="admin-login-title">{uiText("دخول الإدارة")}</h1>
     <label htmlFor="admin-login-email">{uiText("البريد الإلكتروني")}<span className="publicLoginField"><Mail size={18} aria-hidden="true"/><input id="admin-login-email" type="email" dir="ltr" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} required/></span></label>
     <label htmlFor="admin-login-password">{uiText("كلمة المرور")}<span className="publicLoginField"><ShieldCheck size={18} aria-hidden="true"/><input id="admin-login-password" type={passwordVisible?'text':'password'} dir="ltr" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required/><button type="button" className="gatewayPasswordToggle" aria-controls="admin-login-password" aria-pressed={passwordVisible} onClick={()=>setPasswordVisible(value=>!value)}>{passwordVisible?uiText("إخفاء"):uiText("إظهار")}</button></span></label>
     <button type="button" onClick={requestRecovery} disabled={busy||recoveryBusy}>{uiText("نسيت كلمة المرور")}</button><a href="/?workspace=recover">{uiText("استرداد بالبريد الاحتياطي")}</a><a href="/?workspace=staff">{uiText("دخول الموظفين والدعم")}</a>
     {recoveryMessage&&<p role="status">{recoveryMessage}</p>}
     {err&&<div className="error" role="alert">{err}</div>}
     <button className="publicPrimary" type="submit" disabled={busy}><span>{busy?uiText("جارٍ الدخول…"):uiText("الدخول إلى لوحة الإدارة")}</span><ChevronLeft size={18} aria-hidden="true"/></button>
    </div>
   </form>
   <div key={animationRun} className="gatewayAnimation" aria-hidden="true">
   <div className="publicLoginParticles">
    {Array.from({length:24},(_,i)=>{
     const side=Math.floor(i/6), step=(i%6)/5;
     const x=side===0?step*100:side===1?100:side===2?(1-step)*100:0;
     const y=side===0?0:side===1?step*100:side===2?100:(1-step)*100;
     return <i key={i} style={{'--particle-x':`${x}%`,'--particle-y':`${y}%`,'--particle-delay':`${550+(i%6)*48}ms`}}/>;
    })}
   </div>
   <div className="publicLoginCapsule" aria-hidden="true">
    <span className="publicCapsuleHalf publicCapsuleRight"><span>{CFG.name}</span></span>
    <span className="publicCapsuleHalf publicCapsuleLeft"><img src="/logo.png" alt=""/></span>
   </div>
   </div>
   </div>
   </div>
   <button type="button" className="gatewayReplay" onClick={()=>setAnimationRun(value=>value+1)}><RefreshCw size={15} aria-hidden="true"/>{uiText(" إعادة حركة الدخول")}</button>
  </div>
 </main>;
}
function AdminWelcome({owner,onContinue,startup=false}){
 const duration=4200;
 useEffect(()=>{
  if(!onContinue)return;
  const timer=window.setTimeout(onContinue,window.matchMedia('(prefers-reduced-motion: reduce)').matches?1000:duration);
  return()=>window.clearTimeout(timer);
 },[onContinue]);
 const moveLight=event=>{
  if(event.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const screen=event.currentTarget;
  const bounds=screen.getBoundingClientRect();
  screen.style.setProperty('--welcome-light-x',`${event.clientX-bounds.left}px`);
  screen.style.setProperty('--welcome-light-y',`${event.clientY-bounds.top}px`);
 };
 return <main className={startup?"publicLogin pharmacyWelcome startupWelcome":"publicLogin pharmacyWelcome"} dir="rtl" onPointerMove={moveLight} style={{'--welcome-duration':`${duration}ms`}}>
  <div className="pharmacyWelcomeScenery" aria-hidden="true"><i/><i/><i/></div>
  <div className="pharmacyWelcomeContent">
   <div className="pharmacyWelcomeEmblem" aria-hidden="true">
    <span className="pharmacyWelcomeHalo"/>
    <span className="pharmacyWelcomeSeal"/>
    <div className="welcomeOpeningCapsule"><i/><i/></div>
    <div className="welcomePellets">
     {Array.from({length:12},(_,i)=><i key={i} style={{'--angle':`${i*30}deg`,'--delay':`${640+i*32}ms`}}/>)}
    </div>
    <img src="/logo.png" alt="" width="108" height="108"/>
   </div>
   <div className="pharmacyWelcomeMessage" role="status">
    <h1>{startup?uiText("أهلاً بك في صيدلية عبدالهادي"):owner?<><span>{uiText("أهلاً بك، مديرنا")}</span><strong>{uiText("دكتور نصر")}</strong></>:uiText("أهلاً بك في إدارة الصيدلية")}</h1>
    {startup&&<p className="startupStatus">{uiText("جاري تشغيل النظام…")}</p>}
   </div>
  </div>
 </main>;
}

const ownerEmail='drnaser@pharmahadi.com';
const isAdminSession=session=>session?.user?.email===ownerEmail||session?.user?.app_metadata?.role==='admin'||['system_owner','system_admin'].includes(session?.user?.app_metadata?.system_role);

function Root(){
 useSystemLanguage();
 const recovery=React.useSyncExternalStore(managerRecovery.subscribe,managerRecovery.getState,managerRecovery.getState);
 useEffect(()=>{
   if(recovery!=='pending')return;
   const timer=setTimeout(()=>managerRecovery.timeout(),12000);
   return ()=>clearTimeout(timer);
 },[recovery]);
 const finishRecovery=()=>{
   managerRecovery.reset();window.history.replaceState(null,'',window.location.pathname+'#admin');
 };
 const [session,setSession]=useState(null);
 const [checked,setChecked]=useState(false);
 const [opening,setOpening]=useState(true);
 useEffect(()=>{const timer=setTimeout(()=>setOpening(false),850);return()=>clearTimeout(timer);},[]);
 const [welcome,setWelcome]=useState(false);
 const signingIn=useRef(false);
 const continueToAdmin=React.useCallback(()=>setWelcome(false),[]);

 useEffect(()=>{
  let alive=true;
  if(!supabase){setChecked(true);return;}
  (async()=>{
   const {data}=await supabase.auth.getSession();
   let current=data?.session||null;
   if(current?.user?.email===ownerEmail&&current.user.app_metadata?.role!=='admin'){
    try{const result=await supabase.auth.refreshSession();current=result.data?.session||current}catch{}
   }
   if(alive){setSession(current);setChecked(true);}
  })();
  const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,current)=>{
   if(!signingIn.current)setSession(current);
   if(!current)setWelcome(false);
  });
  return()=>{alive=false;subscription.unsubscribe()};
 },[]);

 const signIn=async credentials=>{
  signingIn.current=true;
  try{
   const result=await supabase.auth.signInWithPassword(credentials);
   if(!result.error){
    setWelcome(isAdminSession(result.data?.session));
    setSession(result.data?.session||null);
   }
   return result;
  }finally{signingIn.current=false;}
 };
 if(recovery==='ready')return <RecoveryPasswordForm auth={supabase.auth} enabled recoveryState={recovery} onDone={finishRecovery} onRestart={finishRecovery}/>;
 if(recovery==='pending')return <Splash/>;
 if(recovery==='failed'||recovery==='invalid')return <main className="login"><p role="alert">{uiText("تعذّر التحقق من رابط الاسترداد.")}</p><button onClick={finishRecovery}>{uiText("العودة إلى الدخول")}</button></main>;
 if(!checked||(opening&&isAdminSession(session)))return <AdminWelcome startup/>;
 if(isAdminSession(session)){
  if(welcome)return <AdminWelcome owner={session.user.email===ownerEmail} onContinue={continueToAdmin}/>;
  return <Admin onLogout={()=>supabase.auth.signOut()}/>;
 }
 return <CustomerOrLogin onSignIn={signIn}/>;
}
function CustomerOrLogin({onSignIn}){
 const [login,setLogin]=useState(()=>location.hash==='#admin');
 useEffect(()=>{
  const sync=()=>{setLogin(location.hash==='#admin');if(location.hash==='#admin'||location.hash==='#home')window.scrollTo(0,0)};
  window.addEventListener('hashchange',sync);
  return()=>window.removeEventListener('hashchange',sync);
 },[]);
 return login?<Login onSignIn={onSignIn}/>:<Customer/>;
}
createRoot(document.getElementById('root')).render(<><AppErrorBoundary>{workspace==='staff'?<Staff Shell={Admin}/>:['recover','mail'].includes(workspace)?<Recovery/>:<Root/>}</AppErrorBoundary><SmartToastHost/></>);


