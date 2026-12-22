import FeatureTabs from '../interactive/FeatureTabs';

export default function RpiPromo() {
  return (
    <div className="container lu-container" id="RPI-ad">
      <div className="feature-icons-container " style={{"textAlign":"-webkit-center"}}>
        <div className="row col-lg-10 col-md-10 col-sm-12 ">
          <FeatureTabs tabs={[
            { target: 'automated-monitoring', label: 'Quick Onboarding', icon: '/Images/Ad-marketing/Quik-onboard.svg', alt: 'Network Visibility' },
            { target: 'intelligent-alerts', label: 'Visualize Network', icon: '/Images/Ad-marketing/visualize-network.svg' },
            { target: 'ai-Powered', label: 'Real-Time Monitoring', icon: '/Images/Ad-marketing/Real%20Time%20Monitoring.svg' },
            { target: 'AIDrivenInsights', label: 'Alerts & Notifications', icon: '/Images/Ad-marketing/Custom%20Alert%20Rules.svg' },
            { target: 'Dashboards1', label: 'AI-Driven Insights', icon: '/Images/Ad-marketing/Ai.svg' },
            { target: 'Dashboards', label: 'Dashboards & Reports', icon: '/Images/Ad-marketing/full%20stack%20observability.svg' },
          ]} />
        </div>
      </div>
    </div>
  );
}
