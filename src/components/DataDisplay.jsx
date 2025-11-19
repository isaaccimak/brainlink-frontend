import React from 'react';

const DataDisplay = ({ data }) => {
    if (!data) return <div className="loading">Waiting for data...</div>;

    const { eeg, extended, gyro, rr, raw, connected } = data;

    return (
        <div className="data-display">
            <div className={`status-bar ${connected ? 'connected' : 'disconnected'}`}>
                <span className="status-indicator"></span>
                Status: {connected ? 'Connected' : 'Disconnected'}
            </div>

            <div className="section">
                <h3>EEG Metrics</h3>
                <div className="grid">
                    <div className="card attention">
                        <span>Attention</span>
                        <strong>{eeg.attention}</strong>
                        <div className="progress-bar"><div style={{ width: `${eeg.attention}%` }}></div></div>
                    </div>
                    <div className="card meditation">
                        <span>Meditation</span>
                        <strong>{eeg.meditation}</strong>
                        <div className="progress-bar"><div style={{ width: `${eeg.meditation}%` }}></div></div>
                    </div>
                </div>
                <div className="grid small-grid">
                    <div className="card"><span>Delta</span><strong>{eeg.delta}</strong></div>
                    <div className="card"><span>Theta</span><strong>{eeg.theta}</strong></div>
                    <div className="card"><span>Low Alpha</span><strong>{eeg.lowAlpha}</strong></div>
                    <div className="card"><span>High Alpha</span><strong>{eeg.highAlpha}</strong></div>
                    <div className="card"><span>Low Beta</span><strong>{eeg.lowBeta}</strong></div>
                    <div className="card"><span>High Beta</span><strong>{eeg.highBeta}</strong></div>
                    <div className="card"><span>Low Gamma</span><strong>{eeg.lowGamma}</strong></div>
                    <div className="card"><span>High Gamma</span><strong>{eeg.highGamma}</strong></div>
                </div>
            </div>

            <div className="section">
                <h3>Device Status</h3>
                <div className="grid">
                    <div className="card"><span>Signal Quality</span><strong>{extended.ap}</strong></div>
                    <div className="card"><span>Battery</span><strong>{extended.battery}%</strong></div>
                    <div className="card"><span>Heart Rate</span><strong>{extended.heart}</strong></div>
                    <div className="card"><span>Temperature</span><strong>{extended.temperature}°C</strong></div>
                </div>
            </div>

            <div className="section">
                <h3>Gyroscope</h3>
                <div className="grid">
                    <div className="card"><span>X</span><strong>{gyro.x}</strong></div>
                    <div className="card"><span>Y</span><strong>{gyro.y}</strong></div>
                    <div className="card"><span>Z</span><strong>{gyro.z}</strong></div>
                </div>
            </div>

            <div className="section">
                <h3>Raw Signal</h3>
                <div className="raw-value">{raw}</div>
            </div>
        </div>
    );
};

export default DataDisplay;
