import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/portfolio-v2/glass-button.css';

/** Shared optical-glass action. Use "to" for internal navigation,
 * "href" for external destinations, or a native button for actions.
 * Page-specific layout stays outside the component.
 */
export default function GlassButton({
  variant = 'secondary', to, href, className = '', children,
  type = 'button', target, rel, disabled = false, ...props
}) {
  const classes = ['v2-glass-button', variant === 'primary' && 'v2-glass-button--primary', className].filter(Boolean).join(' ');
  if (disabled && (to || href)) {
    return <span className={classes} aria-disabled="true">{children}</span>;
  }
  if (to) return <Link {...props} to={to} className={classes}>{children}</Link>;
  if (href) return <a {...props} href={href} target={target} rel={target === '_blank' ? 'noopener noreferrer' : rel} className={classes}>{children}</a>;
  return <button {...props} type={type} disabled={disabled} className={classes}>{children}</button>;
}
