interface BadgeProps {
  children: React.ReactNode;
  variant?: 'green' | 'outline';
}

export function Badge({ children, variant = 'green' }: BadgeProps) {
  const variantClass = variant === 'green' ? 'badge-green' : 'badge-outline';

  return <span className={`badge ${variantClass}`}>{children}</span>;
}
