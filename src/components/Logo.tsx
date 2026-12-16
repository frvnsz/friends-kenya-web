import { Link } from 'react-router-dom';

interface LogoProps {
  tone?: 'dark' | 'light';
  onClick?: () => void;
}

export function Logo({ tone = 'dark', onClick }: LogoProps) {
  return (
    <Link to="/" className={`logo logo--${tone}`} aria-label="FRIENDS Kenya home" onClick={onClick}>
      <span className="logo__mark">
        <img src="/logo-mark.png" alt="" width={34} height={34} />
      </span>
      <span className="logo__word">
        <span className="logo__name">FRIENDS</span>
        <span className="logo__country">Kenya</span>
      </span>
    </Link>
  );
}
