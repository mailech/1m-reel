/** LETSHOOT wordmark: the S is a red lightning bolt. Scales with font-size. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`logo ${className}`} role="img" aria-label="LetShoot">
      <span className="logo-l" aria-hidden="true">Let</span>
      <svg className="logo-bolt" viewBox="0 0 32 60" aria-hidden="true">
        <polygon points="31,0 7,33 17,31 2,60 27,25 17,27" />
      </svg>
      <span className="logo-r" aria-hidden="true">hoot</span>
    </span>
  );
}
