import React from 'react';

export interface PavelWidgetProps {
  /**
   * Custom text to display instead of default "Pavel was here :)"
   */
  text?: string;
  /**
   * Custom CSS class name
   */
  className?: string;
  /**
   * Widget position
   */
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

/**
 * PavelWidget - A simple widget component that displays "Pavel was here :)"
 * 
 * @example
 * ```tsx
 * import { PavelWidget } from 'pavel-widget';
 * 
 * function App() {
 *   return <PavelWidget />;
 * }
 * ```
 */
export const PavelWidget: React.FC<PavelWidgetProps> = ({
  text = 'Pavel was here :)',
  className = '',
  position = 'bottom-right',
}) => {
  const positionClass = `pavel-widget--${position}`;
  
  return (
    <div className={`pavel-widget ${positionClass} ${className}`}>
      <div className="pavel-widget__content">
        <div className="pavel-widget__text">{text}</div>
        <div className="pavel-widget__links">
          <a 
            href="https://www.linkedin.com/in/pavel-nicovala/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="pavel-widget__link"
          >
            LinkedIn
          </a>
          <span className="pavel-widget__separator">|</span>
          <a 
            href="https://github.com/pavel-nicovala" 
            target="_blank" 
            rel="noopener noreferrer"
            className="pavel-widget__link"
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
};

export default PavelWidget;

