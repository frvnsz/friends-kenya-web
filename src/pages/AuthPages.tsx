import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Logo } from '../components/Logo';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { authRedirectUrl, supabase } from '../lib/supabase';

function AuthAside({
  eyebrow,
  title,
  text,
  points,
}: {
  eyebrow: string;
  title: React.ReactNode;
  text: string;
  points: string[];
}) {
  return (
    <aside className="auth-aside">
      <div className="auth-aside__glow auth-aside__glow--one" aria-hidden="true" />
      <div className="auth-aside__glow auth-aside__glow--two" aria-hidden="true" />
      <div className="auth-aside__top">
        <Logo tone="light" />
      </div>
      <div className="auth-aside__body">
        <span className="eyebrow eyebrow--light">
          <span className="eyebrow__dot" />
          {eyebrow}
        </span>
        <h2>{title}</h2>
        <p>{text}</p>
        <ul className="auth-aside__points">
          {points.map((point) => (
            <li key={point}>
              <span>
                <Icon name="check" size={13} />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>
      <div className="auth-aside__preview" aria-hidden="true">
        <div className="auth-preview-card">
          <div className="float-avatars">
            <span className="avatar avatar--a">A</span>
            <span className="avatar avatar--b">B</span>
          </div>
          <div>
            <strong>You both waved</strong>
            <span>Chat is now open</span>
          </div>
          <span className="float-check">
            <Icon name="check" size={13} />
          </span>
        </div>
      </div>
      <div className="auth-aside__footer">
        <Link to="/privacy">Privacy</Link>
        <span aria-hidden="true">·</span>
        <Link to="/terms">Terms</Link>
        <span aria-hidden="true">·</span>
        <Link to="/support">Support</Link>
      </div>
    </aside>
  );
}

function GoogleButton({
  label,
  loading,
  onClick,
}: {
  label: string;
  loading: boolean;
  onClick: () => void;
}) {
  return (
    <button type="button" className="btn btn--google" onClick={onClick} disabled={loading}>
      <Icon name="google" size={18} />
      {loading ? 'Connecting to Google…' : label}
    </button>
  );
}

function PasswordInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  autoComplete,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  autoComplete: string;
  hint?: string;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="field__control">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          minLength={6}
          required
        />
        <button
          type="button"
          className="field__toggle"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          <Icon name={visible ? 'lock' : 'eye'} size={17} />
        </button>
      </div>
      {hint && <span className="field__hint">{hint}</span>}
    </div>
  );
}

export function SignUpPage() {
  useDocumentTitle(
    'Create your account — FRIENDS Kenya',
    'Join FRIENDS Kenya for free. Meet people nearby who are looking for the same things. 18+ only.'
  );
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (active && data.session) navigate('/welcome', { replace: true });
    });
    return () => {
      active = false;
    };
  }, [navigate]);

  const handleGoogle = async () => {
    setError('');
    setNotice('');
    setGoogleLoading(true);
    const { error: googleError } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: authRedirectUrl('/auth/callback'),
        queryParams: { prompt: 'select_account' },
      },
    });
    if (googleError) {
      setError(googleError.message);
      setGoogleLoading(false);
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setNotice('');

    if (!fullName.trim()) {
      setError('Please tell us your first name.');
      return;
    }
    if (password.length < 8) {
      setError('Your password needs at least 8 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Those passwords do not match.');
      return;
    }
    if (!agreed) {
      setError('Please accept the Terms of Service and Privacy Policy to continue.');
      return;
    }

    setLoading(true);
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { full_name: fullName.trim() },
        emailRedirectTo: authRedirectUrl('/auth/callback'),
      },
    });
    setLoading(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    if (data.session) {
      navigate('/welcome', { replace: true });
      return;
    }

    setNotice(
      'Almost there! We sent a confirmation link to your email. Open it on this device to finish creating your account, then come back and sign in.'
    );
  };

  return (
    <div className="auth-page">
      <div className="container auth-layout">
        <AuthAside
          eyebrow="Join FRIENDS Kenya"
          title={
            <>
              Your people are
              <br />
              closer than you think.
            </>
          }
          text="Create your free account in under two minutes. Meet people nearby who are looking for the same things — friendship first, always."
          points={[
            'Free to join, 18+ community only',
            'Chat opens only when you both wave',
            'Pay with M-Pesa, Airtel Money or Google Play',
          ]}
        />

        <div className="auth-card">
          <div className="auth-card__head">
            <h1>Create your free account</h1>
            <p>
              Already on Friends? <Link to="/sign-in">Sign in</Link>
            </p>
          </div>

          {notice && (
            <div className="auth-alert auth-alert--success" role="status">
              <Icon name="mail" size={19} />
              <span>{notice}</span>
            </div>
          )}
          {error && (
            <div className="auth-alert auth-alert--error" role="alert">
              <Icon name="flag" size={18} />
              <span>{error}</span>
            </div>
          )}

          <GoogleButton label="Continue with Google" loading={googleLoading} onClick={handleGoogle} />

          <div className="auth-divider">
            <span>or sign up with email</span>
          </div>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="signup-name">First name</label>
              <input
                id="signup-name"
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="e.g. Amina"
                autoComplete="given-name"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="signup-email">Email address</label>
              <input
                id="signup-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>

            <PasswordInput
              id="signup-password"
              label="Password"
              value={password}
              onChange={setPassword}
              placeholder="At least 8 characters"
              autoComplete="new-password"
            />

            <PasswordInput
              id="signup-confirm"
              label="Confirm password"
              value={confirm}
              onChange={setConfirm}
              placeholder="Type your password again"
              autoComplete="new-password"
            />

            <label className="auth-check">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(event) => setAgreed(event.target.checked)}
              />
              <span>
                I am 18 or older and I agree to the{' '}
                <Link to="/terms" target="_blank" rel="noreferrer">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link to="/privacy" target="_blank" rel="noreferrer">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

            <button type="submit" className="btn btn--primary btn--lg btn--block" disabled={loading}>
              {loading ? 'Creating your account…' : 'Create account'}
              {!loading && <Icon name="arrow-right" size={18} />}
            </button>
          </form>

          <p className="auth-fineprint">
            By joining you agree to our{' '}
            <Link to="/community-guidelines">Community Guidelines</Link>. FRIENDS Kenya is strictly for adults 18+.
            We never post on your behalf.
          </p>
        </div>
      </div>
    </div>
  );
}

export function SignInPage() {
  useDocumentTitle('Sign in — FRIENDS Kenya', 'Sign in to your FRIENDS Kenya account.');
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (active && data.session) navigate('/welcome', { replace: true });
    });
    return () => {
      active = false;
    };
  }, [navigate]);

  const handleGoogle = async () => {
    setError('');
    setNotice('');
    setGoogleLoading(true);
    const { error: googleError } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: authRedirectUrl('/auth/callback'),
        queryParams: { prompt: 'select_account' },
      },
    });
    if (googleError) {
      setError(googleError.message);
      setGoogleLoading(false);
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setNotice('');
    setLoading(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);
    if (signInError) {
      setError(
        signInError.message.toLowerCase().includes('invalid')
          ? 'That email or password is not right. Double-check and try again.'
          : signInError.message
      );
      return;
    }
    navigate('/welcome', { replace: true });
  };

  const handleForgot = async () => {
    setError('');
    setNotice('');
    if (!email.trim()) {
      setError('Enter your email address above first, then tap “Forgot password?”.');
      return;
    }
    setResetLoading(true);
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: authRedirectUrl('/auth/callback'),
    });
    setResetLoading(false);
    if (resetError) {
      setError(resetError.message);
      return;
    }
    setNotice('If that email has an account, we have sent a password reset link. Check your inbox and spam folder.');
  };

  return (
    <div className="auth-page">
      <div className="container auth-layout">
        <AuthAside
          eyebrow="Welcome back"
          title={
            <>
              Real friends are
              <br />
              waiting for you.
            </>
          }
          text="Sign in to pick up where you left off — see who waved back, reply to chats and find people nearby who get you."
          points={[
            'No cold messages — chat starts with a mutual wave',
            'Approximate distance only, your exact location stays private',
            'Pay with M-Pesa, Airtel Money or Google Play',
          ]}
        />

        <div className="auth-card">
          <div className="auth-card__head">
            <h1>Welcome back</h1>
            <p>
              New to Friends? <Link to="/sign-up">Create a free account</Link>
            </p>
          </div>

          {notice && (
            <div className="auth-alert auth-alert--success" role="status">
              <Icon name="mail" size={19} />
              <span>{notice}</span>
            </div>
          )}
          {error && (
            <div className="auth-alert auth-alert--error" role="alert">
              <Icon name="flag" size={18} />
              <span>{error}</span>
            </div>
          )}

          <GoogleButton label="Continue with Google" loading={googleLoading} onClick={handleGoogle} />

          <div className="auth-divider">
            <span>or sign in with email</span>
          </div>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="signin-email">Email address</label>
              <input
                id="signin-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>

            <PasswordInput
              id="signin-password"
              label="Password"
              value={password}
              onChange={setPassword}
              placeholder="Your password"
              autoComplete="current-password"
            />

            <div className="auth-form__row">
              <label className="auth-check auth-check--compact">
                <input type="checkbox" defaultChecked />
                <span>Keep me signed in</span>
              </label>
              <button
                type="button"
                className="auth-link-btn"
                onClick={handleForgot}
                disabled={resetLoading}
              >
                {resetLoading ? 'Sending link…' : 'Forgot password?'}
              </button>
            </div>

            <button type="submit" className="btn btn--primary btn--lg btn--block" disabled={loading}>
              {loading ? 'Signing you in…' : 'Sign in'}
              {!loading && <Icon name="arrow-right" size={18} />}
            </button>
          </form>

          <p className="auth-fineprint">
            FRIENDS Kenya is for adults 18 and over. Never share your password or one-time codes with anyone —
            including our support team.
          </p>
        </div>
      </div>
    </div>
  );
}

export function AuthCallbackPage() {
  useDocumentTitle('Signing you in — FRIENDS Kenya', 'Completing your FRIENDS Kenya sign-in.');
  const [status, setStatus] = useState<'checking' | 'success' | 'error'>('checking');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams(window.location.search);
    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    const errorDescription = params.get('error_description') || hashParams.get('error_description');
    const errorCode = params.get('error') || hashParams.get('error');

    if (errorDescription || errorCode) {
      setStatus('error');
      setMessage(
        errorDescription ||
          'Google or the sign-in provider did not complete the request. Please try again.'
      );
      return;
    }

    const code = params.get('code');

    const finish = async () => {
      let { data } = await supabase.auth.getSession();

      if (!data.session && code) {
        try {
          await supabase.auth.exchangeCodeForSession(code);
        } catch {
          // detectSessionInUrl may already be exchanging the same PKCE code
        }
        await new Promise((resolve) => setTimeout(resolve, 500));
        ({ data } = await supabase.auth.getSession());
      }

      if (!data.session) {
        await new Promise((resolve) => setTimeout(resolve, 900));
        ({ data } = await supabase.auth.getSession());
      }

      if (cancelled) return;
      if (data.session) {
        setEmail(data.session.user.email ?? '');
        setStatus('success');
      } else {
        setStatus('error');
        setMessage('We could not complete sign-in. The link may have expired — please try again.');
      }
    };

    void finish();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!cancelled && session) {
        setEmail(session.user.email ?? '');
        setStatus('success');
      }
    });

    return () => {
      cancelled = true;
      listener.subscription.unsubscribe();
    };
  }, []);

  return (
    <div className="auth-page auth-page--center">
      <div className="container">
        <div className="auth-result">
          {status === 'checking' && (
            <>
              <span className="auth-result__spinner" aria-hidden="true" />
              <h1>Signing you in…</h1>
              <p>Hold on a moment while we finish signing you in securely.</p>
            </>
          )}

          {status === 'success' && (
            <>
              <span className="auth-result__icon auth-result__icon--success">
                <Icon name="check" size={26} />
              </span>
              <h1>You&apos;re in!</h1>
              <p>
                You are signed in{email ? ` as ${email}` : ''}. Open the FRIENDS app on your phone to continue — or
                keep exploring on the web.
              </p>
              <div className="auth-result__actions">
                <a href="friends://auth/callback" className="btn btn--primary btn--lg">
                  Open the Friends app
                  <Icon name="external" size={18} />
                </a>
                <Link to="/welcome" className="btn btn--outline btn--lg">
                  Continue to your account
                </Link>
              </div>
              <p className="auth-result__hint">
                The app will open automatically if FRIENDS is installed on this device. You can also return to the
                app and tap Continue with Google again.
              </p>
            </>
          )}

          {status === 'error' && (
            <>
              <span className="auth-result__icon auth-result__icon--error">
                <Icon name="close" size={26} />
              </span>
              <h1>Sign-in didn&apos;t finish</h1>
              <p>{message}</p>
              <div className="auth-result__actions">
                <Link to="/sign-in" className="btn btn--primary btn--lg">
                  Try signing in again
                </Link>
                <Link to="/support" className="btn btn--outline btn--lg">
                  Get help
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function WelcomePage() {
  useDocumentTitle('Welcome to FRIENDS Kenya', 'You are signed in to FRIENDS Kenya.');
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      if (!data.session) {
        navigate('/sign-in', { replace: true });
        return;
      }
      setEmail(data.session.user.email ?? '');
      const meta = data.session.user.user_metadata as { full_name?: string; name?: string } | undefined;
      setName(meta?.full_name || meta?.name || '');
      setLoading(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      if (!session) navigate('/sign-in', { replace: true });
    });
    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, [navigate]);

  const handleSignOut = async () => {
    setSigningOut(true);
    await supabase.auth.signOut();
    navigate('/', { replace: true });
  };

  if (loading) {
    return (
      <div className="auth-page auth-page--center">
        <div className="container">
          <div className="auth-result">
            <span className="auth-result__spinner" aria-hidden="true" />
            <h1>One moment…</h1>
          </div>
        </div>
      </div>
    );
  }

  const firstName = name.trim().split(' ')[0];

  return (
    <div className="welcome-page">
      <div className="welcome-page__glow" aria-hidden="true" />
      <div className="container">
        <div className="welcome-card">
          <span className="eyebrow">
            <span className="eyebrow__dot" />
            You are signed in
          </span>
          <h1>Karibu{firstName ? `, ${firstName}` : ''}! Your people are closer than you think.</h1>
          <p className="welcome-card__lead">
            You&apos;re signed in{email ? ` as ${email}` : ''}. The full Friends experience — swiping, waving and
            chatting — lives in the FRIENDS mobile app.
          </p>

          <div className="welcome-grid">
            <div className="welcome-tile">
              <span className="welcome-tile__icon">
                <Icon name="wave" size={22} />
              </span>
              <h2>Open the app</h2>
              <p>Already have FRIENDS installed? Jump straight back into the app.</p>
              <a href="friends://auth/callback" className="btn btn--primary">
                Open FRIENDS
                <Icon name="external" size={17} />
              </a>
            </div>
            <div className="welcome-tile">
              <span className="welcome-tile__icon welcome-tile__icon--coral">
                <Icon name="shield" size={22} />
              </span>
              <h2>Stay safe</h2>
              <p>Read our safety tips and community guidelines before you start meeting people.</p>
              <Link to="/safety" className="btn btn--outline">
                Safety tips
                <Icon name="arrow-right" size={17} />
              </Link>
            </div>
            <div className="welcome-tile">
              <span className="welcome-tile__icon welcome-tile__icon--purple">
                <Icon name="mail" size={22} />
              </span>
              <h2>Need a hand?</h2>
              <p>Our support team is one email away if anything is not working as expected.</p>
              <Link to="/support" className="btn btn--outline">
                Support Centre
                <Icon name="arrow-right" size={17} />
              </Link>
            </div>
          </div>

          <div className="welcome-card__footer">
            <Link to="/" className="btn btn--ghost-light">
              Back to the website
            </Link>
            <button type="button" className="btn btn--outline" onClick={handleSignOut} disabled={signingOut}>
              {signingOut ? 'Signing out…' : 'Sign out'}
            </button>
          </div>
          <p className="welcome-card__note">
            On Android, sign in inside the FRIENDS app with the same account to pick up right where you left off.
          </p>
        </div>
      </div>
    </div>
  );
}
