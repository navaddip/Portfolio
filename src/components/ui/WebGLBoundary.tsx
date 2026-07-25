import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorType: 'js' | 'webgl' | null;
}

export class WebGLBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorType: null
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true, errorType: 'js' };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error inside WebGL boundary:', error, errorInfo);
  }

  private handleContextLost = (event: Event) => {
    event.preventDefault();
    console.warn('WebGL context lost detected.');
    this.setState({ hasError: true, errorType: 'webgl' });
  };

  componentDidMount() {
    window.addEventListener('webgl-context-lost', this.handleContextLost);
  }

  componentWillUnmount() {
    window.removeEventListener('webgl-context-lost', this.handleContextLost);
  }

  private handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: '#050816',
          zIndex: 99999,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          fontFamily: "'Space Grotesk', sans-serif",
          color: '#ffffff',
          padding: '2rem'
        }}>
          <div className="glass-panel" style={{
            maxWidth: '500px',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '1.5rem',
            borderColor: 'var(--gold-accent)',
            boxShadow: '0 0 30px rgba(255, 215, 0, 0.15)'
          }}>
            <AlertTriangle size={48} color="#FFD700" style={{ filter: 'drop-shadow(0 0 10px rgba(255, 215, 0, 0.4))' }} />
            <h2 className="display-title" style={{ fontSize: '1.5rem', margin: 0 }}>
              {this.state.errorType === 'webgl' ? 'WebGL Context Lost' : 'Graphics Engine Crash'}
            </h2>
            <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem', lineHeight: 1.6 }}>
              {this.state.errorType === 'webgl'
                ? 'Your browser or GPU has suspended the WebGL rendering context. This usually happens if your system went to sleep or graphics memory was constrained.'
                : 'An unexpected rendering error occurred inside the 3D graphics pipeline.'}
            </p>
            <button
              onClick={this.handleReload}
              className="btn-neon"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                width: '100%',
                marginTop: '0.5rem'
              }}
            >
              <RefreshCw size={16} /> Reload Experience
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
