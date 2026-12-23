import './service-catalog.css';
import type { CSSProperties } from 'react';
import PlayInView from '../eis/PlayInView';

const STEPS = [['Evidence', 'Add'], ['Ask', 'Attach'], ['Report', 'Export']];
/** Small lights in the picture behind The Director, in percent of the portrait. */
const LIGHTS = [[12, 22], [22, 38], [84, 30], [92, 44], [30, 12], [72, 14], [8, 52], [88, 62]];

/**
 * The ATP assessment workspace, drawn with HTML and CSS from the product screen. Only the portrait is a picture.
 * Every measure is in --u: one pixel of the 780 x 580 original, so the screen keeps its proportions at any width.
 * For screen readers it is one picture with a description, as before.
 */
export default function ServiceCatalog() {
  return (
    <PlayInView className="sws">
      <div className="sws-win" role="img" aria-label="Scout ATP assessment workspace: service catalog evidence upload and analysis console">
        <div className="sws-air" aria-hidden="true"><i /><i /><i /></div>
        <div className="sws-body" aria-hidden="true">
          <div className="sws-top">
            <div className="sws-title">Service Catalog<span>Assessment workspace</span></div>
            <div className="sws-sub">Expert Consultation with The Director</div>
            <div className="sws-steps">
              {STEPS.map(([name, act], i) => <span key={name} className="sws-step" data-on={i === 0 || undefined}><b>{i + 1}</b>{name}<em className="sws-mono">{act}</em></span>)}
            </div>
          </div>

          <div className="sws-side">
            <div className="sws-who">
              <div className="sws-photo">
                <img src="/Images/atp-director.webp" alt="" width={480} height={500} loading="lazy" />
                <svg viewBox="0 0 240 250" fill="none">
                  <g className="sws-rings"><circle cx="120" cy="74" r="62" strokeDasharray="26 7 4 7" /><circle cx="120" cy="74" r="76" strokeDasharray="3 6" /><circle cx="120" cy="74" r="91" strokeDasharray="70 14 8 14" /></g>
                </svg>
                {LIGHTS.map(([x, y], i) => <i key={x} className="sws-light" style={{ left: `${x}%`, top: `${y}%`, '--i': i } as CSSProperties} />)}
                <span className="sws-scan" /><span className="sws-name">THE DIRECTOR</span><span className="sws-live" />
              </div>
              <div className="sws-role"><b>The Director</b><span>Deterministic agent for platform assessments</span></div>
            </div>
            <div className="sws-ev">
              <div className="sws-label sws-mono">EVIDENCE</div>
              <div className="sws-drop">
                <svg><rect x="1" y="1" rx="10" pathLength={240} /></svg>
                <b>Upload Service Catalog files</b>
                <span>Drop files or click to choose · .txt, .csv, .xlsx, .pdf, .json, .xml, .docx, .pptx, .log, .sql, .ddl, .yaml, .yml, .md, .html</span>
              </div>
              <div className="sws-none">No files attached.</div>
              <div className="sws-go">Upload Files to Analyze</div>
            </div>
          </div>

          <div className="sws-con">
            <div className="sws-con-head"><i />Analysis Console</div>
            <div className="sws-ask"><span>Follow-up unlocks after the first report</span></div>
            <div className="sws-wait"><i /><i /><i /><span>Upload evidence</span></div>
          </div>
        </div>
      </div>
    </PlayInView>
  );
}
