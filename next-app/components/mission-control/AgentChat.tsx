'use client';

import './agent-chat.css';
import { useState } from 'react';
import Icon from '../ds/Icon';
import { ChatIcon, ModelArt, RobotArt } from './agent-chat-art';

const MODES = [
  { id: 'model', name: 'Model Chat', text: 'Direct conversation with the latest AI models', art: <ModelArt /> },
  { id: 'agent', name: 'Agent Chat', text: 'Talk to your custom Agents', art: <RobotArt /> },
] as const;

/** Mission Control "Click an agent. Ask away.": the product's Agent Chat screen, redrawn. Choosing a mode highlights it. */
export default function AgentChat() {
  const [mode, setMode] = useState<(typeof MODES)[number]['id']>('agent');
  return (
    <section className="ac" aria-labelledby="agent-chat-title">
      <div className="container">
        <div className="ac-layout">
          <div>
            <p className="ac-eyebrow">Conversational</p>
            <h2 id="agent-chat-title">Click an agent. <span>Ask away.</span></h2>
            <p className="ac-lead">Every agent is a doorway. Click your HR manager to ask an HR question, your FinOps agent to check spend, or your SRE agent to dig into an incident. Agents are fully customizable — add your own and configure them for your teams — so end users can simply click and chat.</p>
            <a href="#" className="ac-link">See what you can run<Icon name="arrow" /></a>
          </div>
          <div className="ac-screen">
            <span className="ac-badge"><ChatIcon /></span>
            <h3>Agent Chat</h3>
            <p className="ac-hint">Chat with AI models or your custom agents. Choose a mode below to get started.</p>
            <div className="ac-modes" role="group" aria-label="Chat mode">
              {MODES.map(({ id, name, text, art }) => (
                <button key={id} type="button" className="ac-mode" aria-pressed={mode === id} onClick={() => setMode(id)}>
                  <span className="ac-picture">{art}</span>
                  <span className="ac-words"><b>{name}</b> <span>{text}</span></span>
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
