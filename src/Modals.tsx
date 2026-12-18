import { useEffect, useRef, useState } from 'react';
import { Check, Fingerprint, Play, Workflow } from 'lucide-react';

export function GymDemo() {
  const [membership, setMembership] = useState<'active' | 'expired'>('active');
  const [scan, setScan] = useState<'idle' | 'scanning' | 'granted' | 'denied'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  function run() {
    setScan('scanning');
    timer.current = setTimeout(() => setScan(membership === 'active' ? 'granted' : 'denied'), 1100);
  }
  const message = scan === 'idle' ? 'Choose a membership state and try a check-in.'
    : scan === 'scanning' ? 'Checking membership and access permission…'
    : scan === 'granted' ? 'Access granted. Door unlocked. Check-in recorded.'
    : 'Membership expired. Access denied. Renewal message queued.';
  return <div className="demo">
    <div className="demo-head"><Fingerprint size={18} /><span>Try the access flow</span><small>Interactive walkthrough</small></div>
    <div className="demo-row">
      <label className="demo-select">Membership
        <select value={membership} disabled={scan === 'scanning'} onChange={e => { setMembership(e.target.value as 'active' | 'expired'); setScan('idle'); }}>
          <option value="active">Active</option><option value="expired">Expired</option>
        </select>
      </label>
      <button className={`btn btn-solid scan-btn ${scan}`} disabled={scan === 'scanning'} onClick={run}><Fingerprint size={17} />{scan === 'scanning' ? 'Checking…' : 'Scan fingerprint'}</button>
    </div>
    <p className={`demo-result ${scan}`} aria-live="polite">{message}</p>
  </div>;
}

export function AutomationDemo({ type }: { type: 'news' | 'social' | 'clips' }) {
  const steps = type === 'news' ? ['Create article', 'Prepare content', 'Publish article']
    : type === 'clips' ? ['Watch stream', 'Find highlight', 'Cut clip', 'Publish clip']
    : ['Create post', 'Prepare content', 'Publish post'];
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => { if (step < steps.length - 1) setStep(step + 1); else setRunning(false); }, 800);
    return () => clearTimeout(timer);
  }, [running, step, steps.length]);
  return <div className="demo">
    <div className="demo-head"><Workflow size={18} /><span>Follow the workflow</span><small>Interactive walkthrough</small></div>
    <ol className="demo-steps">{steps.map((s, i) => <li key={s} className={i <= step ? 'done' : ''}><span>{i <= step ? <Check size={14} /> : String(i + 1).padStart(2, '0')}</span>{s}</li>)}</ol>
    <div className="demo-row">
      <button className="btn btn-solid" disabled={running} onClick={() => { setStep(0); setRunning(true); }}><Play size={15} />{running ? 'Running…' : step >= 0 ? 'Run it again' : 'Preview the flow'}</button>
      <small aria-live="polite">{!running && step === steps.length - 1 ? 'Done. Nothing was actually published.' : 'A local preview of the workflow.'}</small>
    </div>
  </div>;
}
