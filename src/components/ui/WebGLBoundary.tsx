import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';
import { StaticFallback } from '../fallback/StaticFallback';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorType: 'js' | 'webgl' | null;
  showStaticFallback: boolean;
}

export class WebGLBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorType: null,
    showStaticFallback: false,
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true, errorType: 'js', showStaticFallback: false };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error inside WebGL boundary:', error, errorInfo);
  }

  private handleContextLost = (event: Event) => {
    event.preventDefault();
    console.warn('WebGL context lost detected.');
    this.setState({ hasError: true, errorType: 'webgl', showStaticFallback: false });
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

  private handleViewStatic = () => {
    this.setState({ showStaticFallback: true });
  };

  public render() {
    if (this.state.showStaticFallback) {
      return <StaticFallback />;
    }

    if (this.state.hasError) {
      return (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100dvh',
            backgroundColor: '#050816',
            zIndex: 99999,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontFamily: 'var(--font-body)',
            color: '#ffffff',
            padding: '2rem',
          }}
        >
          <div
            className="glass-panel glass-panel--sm"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: '1.5rem',
              borderColor: 'var(--gold-accent)',
              boxShadow: '0 0 30px rgba(255, 215, 0, 0.15)',
            }}
          >
            <AlertTriangle size={48} color="#FFD700" style={{ filter: 'drop-shadow(0 0 10px rgba(255, 215, 0, 0.4))' }} />
            <h2 className="display-title display-title--section" style={{ margin: 0 }}>
              {this.state.errorType === 'webgl' ? 'WebGL Context Lost' : 'Graphics Engine Crash'}
            </h2>
            <p className="text-muted" style={{ fontSize: '0.9rem' }}>
              {this.state.errorType === 'webgl'
                ? 'Your browser or GPU suspended the WebGL rendering context. You can reload or continue with the static portfolio view.'
                : 'An unexpected rendering error occurred inside the 3D graphics pipeline.'}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '100%' }}>
              <button
                onClick={this.handleViewStatic}
                className="btn-neon"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', width: '100%' }}
              >
                View Static Portfolio
              </button>
              <button
                onClick={this.handleReload}
                className="btn-neon"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  width: '100%',
                  borderColor: 'var(--electric-blue)',
                  color: 'var(--electric-blue)',
                }}
              >
                <RefreshCw size={16} /> Reload Experience
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
