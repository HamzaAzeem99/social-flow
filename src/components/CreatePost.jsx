import React,{useState} from 'react';
import { Sparkles, Instagram, Facebook, Linkedin, Youtube, WandSparkles, ImagePlus, CalendarClock, Send } from 'lucide-react';
const fields=['Small Business','Technology','Food & Restaurant','Education','Fashion & Beauty','Real Estate','Health & Fitness','Personal Brand','Other'];
const channels=[['Instagram',Instagram],['Facebook',Facebook],['LinkedIn',Linkedin],['YouTube',Youtube]];
export default function CreatePost({connected,onPreview}) {
 const [business,setBusiness]=useState('Technology'),[topic,setTopic]=useState(''),[tone,setTone]=useState('Professional'),[goal,setGoal]=useState('Engagement'),[selected,setSelected]=useState(['Instagram','Facebook']),[language,setLanguage]=useState('English'),[generated,setGenerated]=useState(false);
 const toggle=n=>setSelected(v=>v.includes(n)?v.filter(x=>x!==n):[...v,n]);
 const generate=()=>{setGenerated(true);onPreview({business,topic:topic.trim()||'Build your brand online',tone,goal,selected,language});};
 return <section className="panel create-panel"><div className="panel-heading"><div><h3><WandSparkles size={18}/> Create with AI</h3><p>Tell us about your business and we'll shape your next post.</p></div><span className="ai-pill"><Sparkles size={13}/> AI ASSISTANT</span></div>
 <div className="form-grid"><label>Business / industry<select value={business} onChange={e=>setBusiness(e.target.value)}>{fields.map(x=><option key={x}>{x}</option>)}</select></label><label>Post language<select value={language} onChange={e=>setLanguage(e.target.value)}><option>English</option><option>Urdu</option><option>Roman Urdu</option></select></label></div>
 <label className="field-label">What should the post be about?</label><textarea value={topic} onChange={e=>setTopic(e.target.value)} placeholder="e.g. Launching our new AI-powered service, a weekend food deal, or 5 tips for small businesses..." rows="3"/>
 <div className="form-grid"><label>Tone of voice<select value={tone} onChange={e=>setTone(e.target.value)}><option>Professional</option><option>Friendly</option><option>Bold & confident</option><option>Funny</option><option>Inspirational</option></select></label><label>Post goal<select value={goal} onChange={e=>setGoal(e.target.value)}><option>Engagement</option><option>Brand awareness</option><option>Generate leads</option><option>Drive sales</option><option>Educate audience</option></select></label></div>
 <div className="field-label channel-label">Publish to</div><div className="channel-options">{channels.map(([name,Icon])=><button key={name} className={'channel-chip '+(selected.includes(name)?'chosen':'')} onClick={()=>toggle(name)}><Icon size={16}/>{name}<span>{selected.includes(name)?'✓':'+'}</span></button>)}</div>
 <div className="create-footer"><div className="secure-note"><span className="secure-dot"/> {connected.length} social accounts connected</div><button className="primary-btn" onClick={generate}><Sparkles size={16}/> Generate post</button></div>
 {generated&&<div className="generated-hint">Your draft is ready in the preview panel. Review it before publishing.</div>}
 </section>
}