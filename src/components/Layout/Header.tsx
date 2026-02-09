import React from 'react';

export const Header: React.FC = () => {
    return (
        <div className="header-content" style={{ display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'space-between' }}>
            <div className="left-section">
                {/* Symbol Info Placeholder */}
                <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>SNDK</span>
                <span style={{ margin: '0 10px', color: 'var(--text-color-secondary)' }}>D</span>
                <span style={{ color: 'var(--text-color-secondary)' }}>Sandisk Corporation Common Stock</span>
            </div>
            <div className="right-section">
                {/* Tools Placeholder */}
            </div>
        </div>
    );
};
