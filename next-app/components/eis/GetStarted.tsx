import FirstAgent from '../agent-studio/FirstAgent';

/** Event Intelligence page, mid-page call to action: the site's shared panel with this page's own words. */
export default function GetStarted() {
  return (
    <FirstAgent
      short
      title={<>Ready to transform your infrastructure monitoring with <span><span className="fx-whole">AI-powered</span> insights?</span></>}
      action="Get started now"
      left={[
        { icon: 'chart', text: 'Metrics', width: 124 },
        { icon: 'text', text: 'Logs', width: 102 },
        { icon: 'route', text: 'Traces', width: 117 },
        { icon: 'pulse', text: 'Telemetry', width: 141 },
      ]}
      right={[
        { icon: 'nodes', text: 'Correlation', width: 152 },
        { icon: 'target', text: 'Impact', width: 118 },
        { icon: 'eye', text: 'Prediction', width: 146 },
        { icon: 'sort', text: 'Priority', width: 121 },
      ]}
    />
  );
}
