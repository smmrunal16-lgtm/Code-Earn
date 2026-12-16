import React,{useEffect,useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {Award,Download,Globe2,Lock,Share2,ShieldCheck,BookOpen,Copy,ExternalLink} from 'lucide-react';
import './achievements.css';

const get=async url=>{const r=await fetch('/api'+url,{credentials:'same-origin'});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Could not load achievements.');return d;};
const post=async(url,body)=>{const r=await fetch('/api'+url,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Could not save setting.');return d;};
const BadgeCard=({badge,publicMode=false})=><article className={'achievement-badge '+badge.level}><div className="badge-medal"><Award size={30}/><span>{badge.level}</span></div><div className="badge-copy"><b>{badge.badge_name}</b><p>{badge.description}</p><small>Earned {new Date(badge.earned_at).toLocaleDateString()}</small></div><a className="badge-download" href={'/api/badges/'+badge.id+'.svg'} download aria-label={'Download '+badge.badge_name+' badge'}><Download size={16}/> SVG</a></article>;

export function Achievements({user}) {
 const [data,setData]=useState({badges:[],courses:[],publicProfile:false}),[error,setError]=useState(''),[busy,setBusy]=useState(false),[copied,setCopied]=useState(false);
 useEffect(()=>{if(user)get('/achievements').then(setData).catch(e=>setError(e.message));},[user]);
 if(!user)return <section className="achievement-wrap"><div className="achievement-head"><Award/><h2>Your achievements</h2></div><p>Sign in to view your certificates and badges.</p><Link className="primary-btn" to="/login">Sign in</Link></section>;
 const toggle=async()=>{setBusy(true);setError('');try{const d=await post('/profile/visibility',{enabled:!data.publicProfile});setData(v=>({...v,publicProfile:d.publicProfile}));}catch(e){setError(e.message);}finally{setBusy(false);}};
 const profileUrl=window.location.origin+'/u/'+user.id;
 const copy=async()=>{try{await navigator.clipboard.writeText(profileUrl);setCopied(true);}catch{setError('Copy was blocked by your browser. You can copy the profile URL manually.');}};
 return <section className="achievement-wrap">
  <div className="achievement-head"><div><span className="achievement-kicker">CODEEARN CREDENTIALS</span><h2>Achievements & certificates</h2><p>Earned milestones, downloadable credentials and a profile you control.</p></div><Award size={34}/></div>
  <div className="achievement-share"><div className="share-icon">{data.publicProfile?<Globe2/>:<Lock/>}</div><div className="share-copy"><b>{data.publicProfile?'Your profile is public':'Your profile is private'}</b><small>{data.publicProfile?'Anyone with your link can view and download your shared achievements.':'Only you can see your achievements until you choose to share them.'}</small></div><button className="achievement-toggle" disabled={busy} onClick={toggle}>{busy?'Saving…':data.publicProfile?'Make private':'Share profile'}</button></div>
  {data.publicProfile&&<div className="achievement-profile-link"><span>{profileUrl}</span><button onClick={copy}><Copy size={15}/>{copied?'Copied':'Copy link'}</button><Link to={'/u/'+user.id}><ExternalLink size={15}/> Preview</Link></div>}
  {error&&<p className="achievement-error">{error}</p>}
  <div className="achievement-subhead"><h3>My badges <span>{data.badges.length}</span></h3><small>Badges are awarded automatically from approved course activity.</small></div>
  {data.badges.length?<div className="achievement-grid">{data.badges.map(b=><BadgeCard key={b.id} badge={b}/>)}</div>:<div className="achievement-empty"><Award/><b>Your first badge is waiting</b><p>Get approved access to your first course to earn the First Steps badge.</p><Link to="/courses">Explore courses</Link></div>}
  <div className="achievement-subhead"><h3>Course certificates <span>{data.courses.length}</span></h3><small>Download a PDF copy of each approved course credential.</small></div>
  {data.courses.length?<div className="credential-list">{data.courses.map(c=><div className="credential-row" key={c.id}><div><ShieldCheck/><span><b>{c.title}</b><small>Certificate ID: CE-{user.id}-{c.id}</small></span></div><a href={'/api/certificate/'+c.id+'/pdf'}><Download size={16}/> Download PDF</a></div>)}</div>:<div className="achievement-empty"><BookOpen/><p>Certificates appear here after your course access is approved.</p></div>}
  <div className="achievement-rules"><b>How badges are earned</b><span>First Steps · 1 approved course</span><span>Skill Collector · 3 approved courses</span><span>Learning Elite · 5 approved courses</span></div>
 </section>;
}


export function VerifyCertificate(){
 const {id}=useParams(),[data,setData]=useState(null),[error,setError]=useState('');
 useEffect(()=>{get('/verify/'+encodeURIComponent(id)).then(setData).catch(e=>setError(e.message));},[id]);
 return <main className="public-achievement-page"><section className="achievement-wrap"><div className="achievement-head"><div><span className="achievement-kicker">CODEEARN CREDENTIAL CHECK</span><h2>Certificate verification</h2><p>Check the authenticity of a CodeEarn course credential.</p></div><ShieldCheck size={34}/></div>{error?<div className="achievement-empty"><Lock/><b>Verification unavailable</b><p>{error}</p></div>:!data?<p>Checking certificate…</p>:data.valid?<div className="verified-certificate"><ShieldCheck size={42}/><h3>Valid CodeEarn certificate</h3><p><b>Certificate ID:</b> {data.certificateId}</p><p><b>Student:</b> {data.name}</p><p><b>Course:</b> {data.course}</p><p><b>Issued:</b> {new Date(data.issued).toLocaleDateString()}</p><small>Platform-issued credential. This is not government accreditation.</small></div>:<div className="achievement-empty"><Lock/><b>Certificate not found</b><p>This ID does not match an approved CodeEarn course enrollment.</p></div>}<Link className="text-link" to="/">Return to CodeEarn →</Link></section></main>;
}

export function PublicProfile(){
 const {id}=useParams(),[data,setData]=useState(null),[error,setError]=useState('');
 useEffect(()=>{get('/profile/'+id).then(setData).catch(e=>setError(e.message));},[id]);
 if(error)return <main className="public-achievement-page"><div className="achievement-empty"><Lock/><h2>Profile unavailable</h2><p>{error}</p><Link to="/">Back to CodeEarn</Link></div></main>;
 if(!data)return <main className="public-achievement-page"><p>Loading achievement profile…</p></main>;
 return <main className="public-achievement-page"><div className="public-profile-hero"><span className="achievement-kicker">CODEEARN · VERIFIED LEARNING PROFILE</span><div className="public-avatar">{data.name.trim().charAt(0).toUpperCase()}</div><h1>{data.name}</h1><p>Public achievements and approved learning credentials</p><span className="public-profile-stats">{data.badges.length} badges · {data.courses.length} certificates</span></div><section className="achievement-wrap"><div className="achievement-subhead"><h3>Earned badges</h3><small>Download a badge image to share.</small></div>{data.badges.length?<div className="achievement-grid">{data.badges.map(b=><BadgeCard key={b.id} badge={b} publicMode/>)}</div>:<div className="achievement-empty">No badges earned yet.</div>}<div className="achievement-subhead"><h3>Public certificates</h3><small>These certificates are available because the learner enabled public sharing.</small></div>{data.courses.length?<div className="credential-list">{data.courses.map(c=><div className="credential-row" key={c.id}><div><ShieldCheck/><span><b>{c.title}</b><small>Certificate ID: CE-{data.id}-{c.id}</small><Link to={'/verify/CE-'+data.id+'-'+c.id}>Verify credential</Link></span></div><a href={'/api/public/certificate/'+data.id+'/'+c.id+'/pdf'}><Download size={16}/> Download PDF</a></div>)}</div>:<p>No public certificates yet.</p>}<div className="public-verify-note"><ShieldCheck size={17}/> Certificates are issued by CodeEarn and can be checked using their unique certificate IDs. They are platform-issued credentials, not government accreditation.</div><Link className="text-link" to="/">Explore CodeEarn →</Link></section></main>;
}
