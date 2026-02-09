import React from 'react';
import { Pencil, Ruler, TrendingUp } from 'lucide-react';

export const Toolbar: React.FC = () => {
    return (
        <div className="toolbar-content" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="tool-icon" title="Trend Line" style={{ cursor: 'pointer', color: 'var(--text-color)' }}>
                <TrendingUp size={20} />
            </div>
            <div className="tool-icon" title="Ray Line" style={{ cursor: 'pointer', color: 'var(--text-color)' }}>
                <Pencil size={20} />
            </div>
            <div className="tool-icon" title="Measure" style={{ cursor: 'pointer', color: 'var(--text-color)' }}>
                <Ruler size={20} />
            </div>
        </div>
    );
};
