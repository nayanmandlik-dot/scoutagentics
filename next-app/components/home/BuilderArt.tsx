import Icon from '../ds/Icon';

/** The Agent Builder screen from Agent Studio, simplified and drawn in code. The agent's name types itself in. */
export default function BuilderArt() {
  return (
    <div className="h-builder" role="img" aria-label="The Agent Builder screen in Scout Agent Studio">
      <div className="h-builder-top"><b>Agent Builder</b><span className="is-on">Assistant</span><span>Visual</span><span>Actions</span></div>
      <div className="h-builder-grid">
        <div><small>Agent Name</small><p><span className="h-builder-type">SUPPORT_AGENT_001</span></p></div>
        <div><small>Industry / Area</small><p>Healthcare<Icon name="chevron" /></p></div>
        <div><small>Description</small><p className="h-builder-lines"><i /><i /><i /></p></div>
        <div><small>Visibility</small><p className="is-on"><Icon name="check" />Org</p><p className="is-off">Private</p></div>
      </div>
      <p className="h-builder-go"><Icon name="cube" />Generate Agent Configuration</p>
    </div>
  );
}
