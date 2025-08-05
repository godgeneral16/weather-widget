import React, { Component, ErrorInfo, ReactNode } from 'react';
import styles from './styles.module.scss';

/**
 * Props for the ErrorBoundary component
 * @interface Props
 * @property {ReactNode} children - The children of the component
 * @property {ReactNode} fallback - The fallback component to render when an error occurs
 * @property {Function} onError - The function to call when an error occurs
 * @property {boolean} resetOnPropsChange - Whether to reset the error boundary when the props change
 * @property {Array<string | number>} resetKeys - The keys to reset the error boundary when they change
 */
interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
  resetOnPropsChange?: boolean;
  resetKeys?: Array<string | number>;
}

/**
 * State for the ErrorBoundary component
 * @interface State
 * @property {boolean} hasError - Whether an error has occurred
 * @property {Error | null} error - The error that occurred
 * @property {ErrorInfo | null} errorInfo - The error information
 * @property {string | null} eventId - The event ID
 */
interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
  eventId: string | null;
}

/**
 * ErrorBoundary component
 * @class ErrorBoundary
 * @extends {Component<Props, State>}
 */
export class ErrorBoundary extends Component<Props, State> {
  private resetTimeoutId: number | null = null;
  private prevResetKeys: Array<string | number> = [];

  /**
   * State for the ErrorBoundary component
   * @type {State}
   */
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
    eventId: null
  };

  /**
   * Get the derived state from the error
   * @param {Error} error - The error that occurred
   * @returns {Partial<State>} - The derived state
   */
  public static getDerivedStateFromError(error: Error): Partial<State> {
    const eventId = `error-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    return {
      hasError: true,
      error,
      eventId
    };
  }

  /**
   * Get the derived state from the props
   * @param {Props} props - The props of the component
   * @param {State} state - The state of the component
   * @returns {Partial<State> | null} - The derived state
   */
  public static getDerivedStateFromProps(props: Props, state: State): Partial<State> | null {
    if (props.resetKeys && state.hasError) {
      const hasResetKeyChanged = props.resetKeys.some((key, index) => 
        key !== (this as any).prevResetKeys?.[index]
      );
      
      if (hasResetKeyChanged) {
        return {
          hasError: false,
          error: null,
          errorInfo: null,
          eventId: null
        };
      }
    }

    return null;
  }

  /**
   * Component did update
   * @param {Props} prevProps - The previous props of the component
   */
  public componentDidUpdate(prevProps: Props) {
    if (this.props.resetKeys) {
      this.prevResetKeys = [...this.props.resetKeys];
    }

    if (this.props.resetOnPropsChange && this.state.hasError) {
      const propsChanged = JSON.stringify(prevProps.children) !== JSON.stringify(this.props.children);
      if (propsChanged) {
        this.resetErrorBoundary();
      }
    }
  }

  /**
   * Component did catch
   * @param {Error} error - The error that occurred
   * @param {ErrorInfo} errorInfo - The error information
   */
  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by ErrorBoundary:', error);
    console.error('Component stack:', errorInfo.componentStack);
    
    this.setState({
      error,
      errorInfo
    });

    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }

    this.logErrorToService(error, errorInfo);
  }

  /**
   * Component will unmount
   */
  public componentWillUnmount() {
    if (this.resetTimeoutId) {
      clearTimeout(this.resetTimeoutId);
    }
  }

  /**
   * Log the error to the service
   * @param {Error} error - The error that occurred
   * @param {ErrorInfo} errorInfo - The error information
   */
  private logErrorToService = (error: Error, errorInfo: ErrorInfo) => {
    // Integration point for logging services like Sentry, LogRocket, etc.
    console.log('Error logged:', { 
      error: error.toString(), 
      componentStack: errorInfo.componentStack 
    });
  };

  /**
   * Reset the error boundary
   */
  private resetErrorBoundary = () => {
    if (this.resetTimeoutId) {
      clearTimeout(this.resetTimeoutId);
    }

    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
      eventId: null
    });
  };

  /**
   * Handle the retry action
   */
  private handleRetry = () => {
    this.resetErrorBoundary();
  };

  /**
   * Handle the reload action
   */
  private handleReload = () => {
    window.location.reload();
  };

  /**
   * Copy the error to the clipboard
   */
  private copyErrorToClipboard = async () => {
    const errorText = `Error: ${this.state.error?.toString()}\n\nComponent Stack:${this.state.errorInfo?.componentStack}`;
    
    try {
      await navigator.clipboard.writeText(errorText);
      alert('Error details copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy error details:', err);
    }
  };

  /**
   * Render the component
   * @returns {React.ReactNode}
   */
  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className={styles.errorBoundary}>
          <div className={styles.errorBoundary__header}>
            <h2 className={styles.errorBoundary__title}>
              Something went wrong
            </h2>
            <p className={styles.errorBoundary__description}>
              An unexpected error occurred. You can try refreshing the page or contact support if the problem persists.
            </p>
          </div>

          <div className={styles.errorBoundary__actions}>
            <button
              onClick={this.handleRetry}
              className={`${styles.errorBoundary__button} ${styles['errorBoundary__button--primary']}`}
            >
              Try Again
            </button>
            
            <button
              onClick={this.handleReload}
              className={`${styles.errorBoundary__button} ${styles['errorBoundary__button--secondary']}`}
            >
              Reload Page
            </button>

            <button
              onClick={this.copyErrorToClipboard}
              className={`${styles.errorBoundary__button} ${styles['errorBoundary__button--success']}`}
            >
              Copy Error Details
            </button>
          </div>

          <details className={styles.errorBoundary__details}>
            <summary className={styles.errorBoundary__detailsSummary}>
              Technical Details
            </summary>
            
            <div className={styles.errorBoundary__detailsContent}>
              <div className={styles.errorBoundary__errorId}>
                <strong>Error ID:</strong> {this.state.eventId}
              </div>
              
              <div className={styles.errorBoundary__errorSection}>
                <strong>Error:</strong>
                <pre className={styles.errorBoundary__codeBlock}>
                  {this.state.error?.toString()}
                </pre>
              </div>

              {this.state.errorInfo?.componentStack && (
                <div className={styles.errorBoundary__errorSection}>
                  <strong>Component Stack:</strong>
                  <pre className={`${styles.errorBoundary__codeBlock} ${styles['errorBoundary__codeBlock--stackTrace']}`}>
                    {this.state.errorInfo.componentStack}
                  </pre>
                </div>
              )}
            </div>
          </details>
        </div>
      );
    }

    return this.props.children;
  }
}