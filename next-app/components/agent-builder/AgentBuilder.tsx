'use client';

import './agent-builder.css';
import { useId, type FormEvent, type ReactNode } from 'react';
import { openBooking } from '../ds/booking';
import { track } from '../lu/track';
import * as icons from './icons';

function Field({ label, htmlFor, required = false, children }: { label: string; htmlFor: string; required?: boolean; children: ReactNode }) {
  return (
    <div className="ab-field">
      <label className="ab-label" htmlFor={htmlFor}>{required && <span className="ab-req" aria-hidden="true">*</span>}{label}</label>
      {children}
    </div>
  );
}

function Select({ id, options }: { id: string; options: string[] }) {
  return <span className="ab-select"><select id={id} className="ab-input">{options.map((o) => <option key={o}>{o}</option>)}</select><icons.Chevron /></span>;
}

function VisibilityOption({ name, value, text, defaultChecked }: { name: string; value: string; text: string; defaultChecked?: boolean }) {
  return (
    <label className="ab-option">
      <input type="radio" name={name} value={value} defaultChecked={defaultChecked} />
      <span><strong>{value}</strong><span>{text}</span></span>
    </label>
  );
}

/** App header, title bar and tabs: they set the scene, so they are plain text, not controls. */
function Toolbar() {
  return (
    <>
      <div className="ab-header">
        <img src="/site/scout-app-logo.svg" alt="Scout" className="ab-logo" />
        <span className="ab-upgrade"><icons.Star />Upgrade Plan</span>
      </div>
      <div className="ab-bar">
        <p className="ab-title">Agent Builder</p>
        <div className="ab-tools" aria-hidden="true">
          <span className="ab-tab ab-tab-on"><icons.Sparkle />Assistant</span>
          <span className="ab-tab"><icons.Pencil />Visual</span>
          <span className="ab-tab"><icons.Actions />Actions</span>
          <icons.Download /><icons.Upload /><icons.Book />
        </div>
        <button type="reset" className="ab-cancel">Cancel</button>
      </div>
      <div className="ab-steps">
        <p><span className="ab-step">1</span>Define agent</p>
        <p><span className="ab-gear"><icons.Gear /></span>General settings</p>
      </div>
    </>
  );
}

/**
 * The Agent Builder screen from Agent Studio, built in code instead of a screenshot. Visitors can fill
 * it in; nothing is sent. "Generate" opens the demo booking popup and "Cancel" clears the form.
 *
 * `cta` is for campaign pages: the click event their booking buttons send to the data layer.
 */
export default function AgentBuilder({ cta }: { cta?: { event: string; where: string } }) {
  const id = useId();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (cta) track(cta.event, { cta_location: cta.where });
    openBooking();
  };
  return (
    <div className="ab">
      <form className="ab-panel" aria-label="Agent Builder preview" onSubmit={submit}>
        <Toolbar />
        <div className="ab-body">
          <div className="ab-grid">
            <Field label="Agent Name" htmlFor={`${id}-name`} required>
              <input id={`${id}-name`} className="ab-input" placeholder="e.g., SUPPORT_AGENT_001" autoComplete="off" required />
            </Field>
            <Field label="Industry / Area" htmlFor={`${id}-area`}>
              <Select id={`${id}-area`} options={['Choose', 'Healthcare', 'Financial Services', 'Manufacturing', 'Retail and E-commerce', 'Service Providers']} />
            </Field>
            <Field label="Description" htmlFor={`${id}-text`} required>
              <textarea id={`${id}-text`} className="ab-input" placeholder="Describe what the agent does, its purpose, and intended tasks..." required />
            </Field>
            <fieldset className="ab-field">
              <legend className="ab-label">Visibility</legend>
              <div className="ab-options">
                <VisibilityOption name={`${id}-vis`} value="Org" text="Agent will be available to entire Org" defaultChecked />
                <VisibilityOption name={`${id}-vis`} value="Private" text="Only you will be able to view this agent." />
              </div>
            </fieldset>
            <Field label="LLM Provider" htmlFor={`${id}-llm`}><Select id={`${id}-llm`} options={['AWS Bedrock']} /></Field>
            <Field label="Task / Personality" htmlFor={`${id}-task`}>
              <Select id={`${id}-task`} options={['IT Incident', 'Operational Health', 'Security & Compliance', 'FinOps', 'Reporting']} />
            </Field>
            <div className="ab-field">
              <p className="ab-label">Tools &amp; Integrations</p>
              <p className="ab-mcp"><strong><icons.Plus />Add MCP</strong>No MCP Added</p>
            </div>
            <div className="ab-field">
              <p className="ab-label">Avatar</p>
              <p className="ab-avatar"><span><icons.Plus /></span>Choose Avatar</p>
            </div>
          </div>
          <div className="ab-foot"><button type="submit" className="ab-generate"><icons.Chevrons />Generate Agent Configuration</button></div>
        </div>
      </form>
    </div>
  );
}
