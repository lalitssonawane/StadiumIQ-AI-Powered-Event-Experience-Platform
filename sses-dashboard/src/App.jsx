import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Map as MapIcon, Users, Settings, Bell, Search, 
  Activity, Clock, AlertTriangle, CheckCircle, TrendingUp, TrendingDown 
} from 'lucide-react';

export default function App() {
  const [attendees, setAttendees] = useState(54210);
  const [pulseZ1, setPulseZ1] = useState(false);

  // Simulate live data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setAttendees(prev => prev + Math.floor(Math.random() * 5) - 2);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="layout">
      {/* Sidebar */}
      <nav className="sidebar">
        <div className="nav-item">
          <Activity size={28} color="var(--primary)" />
        </div>
        <div className="nav-item active">
          <LayoutDashboard size={24} />
        </div>
        <div className="nav-item">
          <MapIcon size={24} />
        </div>
        <div className="nav-item">
          <Users size={24} />
        </div>
        <div className="nav-item" style={{ marginTop: 'auto', marginBottom: '20px' }}>
          <Settings size={24} />
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-title">
            <h1>Command Center</h1>
            <p>Smart Stadium Experience System — Live Ops</p>
          </div>
          <div className="header-tools">
            <div className="icon-btn"><Search size={20} /></div>
            <div className="icon-btn" style={{ position: 'relative' }}>
              <Bell size={20} />
              <span style={{
                position: 'absolute', top: '8px', right: '10px', 
                width: '8px', height: '8px', background: 'var(--danger)', 
                borderRadius: '50%'
              }}></span>
            </div>
            <div className="icon-btn" style={{ background: 'var(--primary)', color: '#fff', border: 'none' }}>
              <span style={{ fontWeight: 'bold' }}>JD</span>
            </div>
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="dashboard-grid">
          
          {/* Top Stat Cards */}
          <div className="top-stats">
            <StatCard 
              icon={<Users size={20} />} 
              iconColor="#4e7cfe"
              label="Total Attendees" 
              value={attendees.toLocaleString()} 
              trend="up" 
              trendVal="+120 in last 5m" 
            />
            <StatCard 
              icon={<Clock size={20} />} 
              iconColor="#ffb703"
              label="Avg Queue Time" 
              value="4.5 min" 
              trend="down" 
              trendVal="-1.2m vs avg" 
            />
            <StatCard 
              icon={<AlertTriangle size={20} />} 
              iconColor="#ff477e"
              label="Active Alerts" 
              value="3 Critical" 
              trend="down" 
              trendVal="Resolved 2 recently" 
            />
            <StatCard 
              icon={<CheckCircle size={20} />} 
              iconColor="#00e676"
              label="System Health" 
              value="99.9%" 
              trend="up" 
              trendVal="All sensors online" 
            />
          </div>

          {/* Map Area */}
          <div className="glass glass-glow map-area">
            <div className="card-title">
              <MapIcon size={20} className="text-primary" />
              Live Density Map / Digital Twin
            </div>
            <div className="stadium-container">
              <div className="stadium-stands"></div>
              <div className="stadium-field"></div>
              
              {/* Heatmap Zones */}
              <div className="zone-heatmap" style={{ top: '20%', left: '20%', width: '150px', height: '150px', background: 'rgba(255, 71, 126, 0.5)' }}></div>
              <div className="zone-heatmap" style={{ top: '60%', left: '70%', width: '120px', height: '120px', background: 'rgba(255, 183, 3, 0.4)', animationDelay: '1s' }}></div>
              <div className="zone-heatmap" style={{ top: '30%', left: '60%', width: '180px', height: '180px', background: 'rgba(0, 230, 118, 0.3)', animationDelay: '0.5s' }}></div>

              {/* Data points (simulating camera detections) */}
              {Array.from({ length: 40 }).map((_, i) => (
                <div key={i} className="heatmap-dot" style={{
                  top: `${Math.random() * 80 + 10}%`,
                  left: `${Math.random() * 80 + 10}%`,
                  opacity: Math.random() * 0.5 + 0.2,
                  width: `${Math.random() * 4 + 4}px`,
                  height: `${Math.random() * 4 + 4}px`,
                }}></div>
              ))}

              <div style={{ position: 'absolute', bottom: '20px', right: '20px', display: 'flex', gap: '10px', background: 'rgba(0,0,0,0.5)', padding: '8px 16px', borderRadius: '20px', fontSize: '0.8rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <span style={{ width: '10px', height: '10px', background: 'var(--danger)', borderRadius: '50%' }}></span> High
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <span style={{ width: '10px', height: '10px', background: 'var(--warning)', borderRadius: '50%' }}></span> Med
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <span style={{ width: '10px', height: '10px', background: 'var(--success)', borderRadius: '50%' }}></span> Low
                </span>
              </div>
            </div>
          </div>

          {/* Side Panels */}
          <div className="side-panels">
            {/* Predictive Alerts Panel */}
            <div className="glass panel">
               <div className="card-title">
                <Bell size={20} />
                Predictive Alerts
              </div>
              <div className="alerts-list">
                <AlertItem 
                  type="critical" 
                  title="Concourse South Bottleneck" 
                  desc="Predicted critical capacity in 8 mins. Recommending dispatch of crowd control team." 
                  time="Just now" 
                />
                <AlertItem 
                  type="warning" 
                  title="Restroom Queue - Zone C" 
                  desc="Wait time exceeds 15 mins. Automated AR routing updated to redirect users to Zone D." 
                  time="2m ago" 
                />
                <AlertItem 
                  type="info" 
                  title="Food Stand 4 Underutilized" 
                  desc="Wait time 0 mins. 'Smart Perks' notification broadcasted to nearby attendees." 
                  time="5m ago" 
                />
              </div>
            </div>

            {/* Queue Metrics Panel */}
            <div className="glass panel">
              <div className="card-title">
                <Clock size={20} />
                Live Queue Metrics
              </div>
              <div className="metrics-list">
                <MetricRow name="Entry Gate A" category="Ticketing" value="18 min" status="high" />
                <MetricRow name="Entry Gate B" category="Ticketing" value="5 min" status="low" />
                <MetricRow name="Burgers & Co (Sec 12)" category="Concessions" value="12 min" status="med" />
                <MetricRow name="Beer Garden (Sec 44)" category="Concessions" value="4 min" status="low" />
                <MetricRow name="Restrooms (North)" category="Facilities" value="22 min" status="high" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// Sub-components
function StatCard({ icon, iconColor, label, value, trend, trendVal }) {
  return (
    <div className="glass stat-card">
      <div className="stat-icon" style={{ background: `${iconColor}22`, color: iconColor }}>
        {icon}
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      <div className={`stat-trend ${trend === 'up' ? 'trend-up' : 'trend-down'}`}>
        {trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
        {trendVal}
      </div>
    </div>
  );
}

function AlertItem({ type, title, desc, time }) {
  return (
    <div className={`alert-item ${type}`}>
      <div style={{ marginTop: '2px' }}>
        {type === 'critical' ? <AlertTriangle size={16} color="var(--danger)" /> : 
         type === 'warning' ? <AlertTriangle size={16} color="var(--warning)" /> : 
         <Bell size={16} color="var(--primary)" />}
      </div>
      <div className="alert-content">
        <h4 style={{ color: type === 'critical' ? 'var(--danger)' : type === 'warning' ? 'var(--warning)' : '#f0f4ff' }}>{title}</h4>
        <p>{desc}</p>
      </div>
      <div className="alert-time">{time}</div>
    </div>
  );
}

function MetricRow({ name, category, value, status }) {
  return (
    <div className="metric-row">
      <div className="metric-info">
        <h5>{name}</h5>
        <span>{category}</span>
      </div>
      <div className={`metric-value ${status}`}>
        {value}
      </div>
    </div>
  );
}
