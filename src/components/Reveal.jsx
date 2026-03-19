import { useReveal } from '../hooks/useReveal';

export default function Reveal({ children, delay = 0, className = '', as: Tag = 'div', ...props }) {
  const ref = useReveal();
  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      data-delay={delay}
      {...props}
    >
      {children}
    </Tag>
  );
}
