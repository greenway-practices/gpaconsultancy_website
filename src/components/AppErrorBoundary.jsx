import React from 'react';

export default class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('GPA Consultancy route render error:', error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <section style={{ minHeight: '60vh', display: 'grid', placeItems: 'center', padding: '80px 24px' }}>
        <div style={{ maxWidth: 680, textAlign: 'center' }}>
          <p style={{ letterSpacing: '.12em', fontWeight: 700, color: '#0D9488' }}>GPA CONSULTANCY</p>
          <h1 style={{ color: '#001E3E', marginBottom: 16 }}>This page could not be rendered.</h1>
          <p style={{ color: '#526579', marginBottom: 24 }}>Please navigate back or return to the homepage. The error has been logged in the browser console.</p>
          <button className="btn btn-primary" type="button" onClick={() => window.history.back()}>Go Back</button>
        </div>
      </section>
    );
  }
}
