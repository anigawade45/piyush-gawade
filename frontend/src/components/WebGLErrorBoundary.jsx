import { Component } from 'react';

export default class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="absolute inset-0 bg-[#0B0B0A] viewport-grid flex items-center justify-end pr-16 pointer-events-none">
            <div className="w-72 h-72 rounded-full bg-gradient-to-br from-[#D6A45F]/20 via-[#B9784D]/10 to-transparent border border-[#D6A45F]/20 blur-sm" />
          </div>
        )
      );
    }
    return this.props.children;
  }
}
