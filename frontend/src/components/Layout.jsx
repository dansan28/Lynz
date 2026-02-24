import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
  return (
    <div className="app-layout">
      <Navbar />
      <main style={{ paddingTop: '80px', minHeight: '100vh' }}>
        {children}
      </main>
    </div>
  );
};

export default Layout;
