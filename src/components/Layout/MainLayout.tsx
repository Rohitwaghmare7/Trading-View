import React from 'react';
import './MainLayout.css';

interface MainLayoutProps {
  header: React.ReactNode;
  toolbar: React.ReactNode;
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ header, toolbar, children }) => {
  return (
    <div className="main-layout">
      <div className="layout-header">{header}</div>
      <div className="layout-body">
        <div className="layout-toolbar">{toolbar}</div>
        <div className="layout-content">{children}</div>
      </div>
    </div>
  );
};
