'use client';

import './agent-chat.css';
import { useState, type ReactNode } from 'react';
import Icon from '../ds/Icon';
import { ChatIcon, ModelArt, RobotArt } from './agent-chat-art';

const MODES = [
  { id: 'model', name: 'Model Chat', text: 'Direct conversation with the latest AI models', art: <ModelArt /> },
  { id: 'agent', name: 'Agent Chat', text: 'Talk to your custom Agents', art: <RobotArt /> },
] as const;

type Props = {
  /** Small line above the title; null leaves it out. */
  eyebrow?: string | null;
  lead?: string;
  /** What each mode does, in the order Model Chat, Agent Chat. */
  modeTexts?: [string, string];
  id?: string; titleId?: string;
  /** What follows the text, in place of the link. */
  children?: ReactNode;
};

/** "Click an agent. Ask away.": the product's Agent Chat screen, redrawn. Choosing a mode highlights it. The defaults are the Mission Control page's. */
export default function AgentChat({
  eyebrow = 'Conversational',
  lead = 'Every agent is a doorway. Click your HR manager to ask an HR question, your FinOps agent to check spend, or your SRE agent to dig into an incident. Agents are fully customizable — add your own and configure them for your teams — so end users can simply click and chat.',
  modeTexts,
  id,
  titleId = 'agent-chat-title',
  children = <a href="#" className="ac-link">See what you can run<Icon name="arrow" /></a>,
}: Props) {
  const [mode, setMode] = useState<(typeof MODES)[number]['id']>('agent');
  return (
    <section className="ac" id={id} aria-labelledby={titleId}>
      <div className="container">
        <div className="ac-layout">
          <div>
            {eyebrow && <p className="ac-eyebrow">{eyebrow}</p>}
            <h2 id={titleId}>Click an agent. <span>Ask away.</span></h2>
            <p className="ac-lead">{lead}</p>
            {children}
          </div>
          <div className="ac-screen">
            <span className="ac-badge"><ChatIcon /></span>
            <h3>Agent Chat</h3>
            <p className="ac-hint">Chat with AI models or your custom agents. Choose a mode below to get started.</p>
            <div className="ac-modes" role="group" aria-label="Chat mode">
              {MODES.map(({ id, name, text, art }, i) => (
                <button key={id} type="button" className="ac-mode" aria-pressed={mode === id} onClick={() => setMode(id)}>
                  <span className="ac-picture">{art}</span>
                  <span className="ac-words"><b>{name}</b> <span>{modeTexts?.[i] ?? text}</span></span>
                  <span className="ac-dot" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
