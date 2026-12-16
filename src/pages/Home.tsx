import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon, type IconName } from '../components/Icon';
import { PhoneMockup, type PhoneScreen } from '../components/PhoneMockup';
import { Reveal } from '../components/Reveal';
import { useDocumentTitle } from '../lib/useDocumentTitle';

const featureTabs: {
  id: PhoneScreen;
  icon: IconName;
  title: string;
  desc: string;
}[] = [
  {
    id: 'discover',
    icon: 'sparkles',
    title: 'Nearby discovery',
    desc: 'See who is around you and what they are looking for. Filter by distance, age and intent when you want to be specific.',
  },
  {
    id: 'filters',
    icon: 'sliders',
    title: 'Intent filters',
    desc: 'Looking for a hiking partner, a study buddy or a friend who loves live music? Set your intent and let the right people surface.',
  },
  {
    id: 'waves',
    icon: 'wave',
    title: 'Mutual waves',
    desc: 'Send a wave or a like. When the feeling is mutual, chat opens for both of you. That is how we keep cold messages out.',
  },
  {
    id: 'premium',
    icon: 'crown',
    title: 'Friends Premium',
    desc: 'Unlimited swipes, see who liked you, advanced filters, undo, read receipts, priority matching and more.',
  },
];

const steps: {
  number: string;
  icon: IconName;
  title: string;
  text: string;
  accent: string;
  chip: string;
}[] = [
  {
    number: '01',
    icon: 'users',
    title: 'Make it yours',
    text: 'Add your photos, interests and the kind of friendship you are looking for. It takes about two minutes.',
    accent: 'teal',
    chip: 'Profile ready',
  },
  {
    number: '02',
    icon: 'map-pin',
    title: 'See who is nearby',
    text: 'Browse people around you and filter by distance, age and intent so every profile makes sense for you.',
    accent: 'coral',
    chip: '2 km · 5 km · 15 km',
  },
  {
    number: '03',
    icon: 'wave',
    title: 'Start with a wave',
    text: 'Send a wave or a like. When you both choose each other, the chat opens. No cold messages, ever.',
    accent: 'purple',
    chip: 'You both waved',
  },
  {
    number: '04',
    icon: 'shield',
    title: 'Meet up safely',
    text: 'Take the chat into real life with confidence. Safety tools, reporting and practical tips are built in.',
    accent: 'gold',
    chip: 'Public place · Tell a friend',
  },
];

const faqs: { q: string; a: React.ReactNode }[] = [
  {
    q: 'Is Friends free to use?',
    a: (
      <>
        Yes. The core Friends experience is free forever: nearby discovery, filters, waves, matching and chat.
        Optional Friends Premium is KES 100 per month or KES 700 per year, with extra features and no ads. Add-ons
        like Profile Boost and Super Likes are optional too.
      </>
    ),
  },
  {
    q: 'How is Friends different from a dating app?',
    a: (
      <>
        Friends is friendship first. You choose what kind of connection you are open to — friendship, activity
        partner, study buddy or networking — and chat only opens when both people wave or like each other. No cold
        messages, no pressure.
      </>
    ),
  },
  {
    q: 'How do I start chatting with someone?',
    a: (
      <>
        If you wave at someone and they wave back, or you both like each other, a chat opens for both of you. You
        can also send a Super Like to stand out. Until it is mutual, nobody can message you.
      </>
    ),
  },
  {
    q: 'Who can join FRIENDS Kenya?',
    a: (
      <>
        Friends is strictly for adults aged 18 and over. We do not knowingly allow minors on the platform, and
        accounts that belong to minors are removed when we find them.
      </>
    ),
  },
  {
    q: 'How do payments work?',
    a: (
      <>
        On Android you can pay through Google Play. You can also pay with M-Pesa or Airtel Money through Paystack.
        Mobile money purchases are one-time payments for the period or add-on you choose, while Google Play
        subscriptions are managed and cancelled in the Play Store. All prices are shown in Kenyan Shillings before
        you pay.
      </>
    ),
  },
  {
    q: 'Is my location visible to other people?',
    a: (
      <>
        No. We only use your location, with your permission, to show people nearby and display an approximate
        distance like &ldquo;2 km away&rdquo;. Other users never see your exact coordinates, and you can turn off
        location access in your device settings at any time.
      </>
    ),
  },
  {
    q: 'How do I report or block someone?',
    a: (
      <>
        Every profile and chat has report and block controls. Blocking removes the person&apos;s access to you, and
        our moderation team reviews reports with the aim of acting within 24 hours. If you are ever in immediate
        danger, contact Kenyan emergency services first on 999 or 112.
      </>
    ),
  },
  {
    q: 'How do I delete my account?',
    a: (
      <>
        In the app, go to Profile → Settings → Delete Account and type DELETE to confirm. If you cannot open the
        app, visit our{' '}
        <Link to="/delete-account" className="inline-link">
          Delete Account
        </Link>{' '}
        page for email instructions. Remember to cancel any Google Play subscription separately.
      </>
    ),
  },
];

export function Home() {
  useDocumentTitle(
    'FRIENDS Kenya — Find your people',
    'FRIENDS Kenya helps you meet people nearby who are looking for the same things. Friendship first, always. Free to join, 18+ only.'
  );
  const [activeTab, setActiveTab] = useState<PhoneScreen>('discover');
  const activeFeature = featureTabs.find((tab) => tab.id === activeTab) ?? featureTabs[0];

  return (
    <>
      <section className="hero">
        <div className="hero__bg" aria-hidden="true">
          <span className="hero__bg-grid" />
          <span className="hero__bg-blob hero__bg-blob--teal" />
          <span className="hero__bg-blob hero__bg-blob--coral" />
        </div>
        <div className="container hero__grid">
          <div className="hero__copy">
            <span className="eyebrow">
              <span className="eyebrow__dot" />
              Friendship first · Made in Kenya
            </span>
            <h1>
              Find your
              <span className="hero__accent">
                people
                <svg viewBox="0 0 300 26" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M4 18C64 6 146 4 296 14" />
                  <path d="M18 23C92 13 186 12 282 20" />
                </svg>
              </span>
              .
            </h1>
            <p className="hero__lead">
              Real friends, close to you. FRIENDS helps you meet people nearby who are looking for the same things —
              starting with a wave, never a cold message.
            </p>
            <div className="hero__actions">
              <Link to="/sign-up" className="btn btn--primary btn--lg">
                Create your free account
                <Icon name="arrow-right" size={19} />
              </Link>
              <Link to="/sign-in" className="btn btn--outline btn--lg">
                Sign in
              </Link>
            </div>
            <ul className="hero__trust">
              <li>
                <span><Icon name="check" size={13} /></span> Free to join
              </li>
              <li>
                <span><Icon name="check" size={13} /></span> 18+ only
              </li>
              <li>
                <span><Icon name="check" size={13} /></span> No cold messages
              </li>
            </ul>
            <div className="hero__note">
              <div className="avatar-stack" aria-hidden="true">
                <span className="avatar avatar--a">A</span>
                <span className="avatar avatar--b">B</span>
                <span className="avatar avatar--c">W</span>
                <span className="avatar avatar--d">J</span>
              </div>
              <p>
                <strong>Built for real life in Kenya.</strong> Pay with M-Pesa, Airtel Money or Google Play.
              </p>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__ring" aria-hidden="true" />
            <div className="hero__photo-frame">
              <img
                src="/hero.jpg"
                alt="A group of friends smiling and taking a selfie together outdoors"
                width={800}
                height={1067}
              />
              <span className="hero__photo-badge">
                <span className="live-dot" />
                Made for real life
              </span>
            </div>

            <div className="float-card float-card--wave">
              <div className="float-avatars" aria-hidden="true">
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

            <div className="float-card float-card--near">
              <span className="float-icon">
                <Icon name="map-pin" size={18} />
              </span>
              <div>
                <strong>2 km away</strong>
                <span>People nearby who get you</span>
              </div>
            </div>

            <div className="sticker">
              Friendship first,
              <br />
              always.
            </div>
          </div>
        </div>
      </section>

      <section className="value-strip" aria-label="Friends essentials">
        <div className="container value-strip__inner">
          <div className="value-strip__item">
            <Icon name="wave" size={21} />
            <span>Mutual waves open chat</span>
          </div>
          <div className="value-strip__item">
            <Icon name="map-pin" size={21} />
            <span>People nearby, not far away</span>
          </div>
          <div className="value-strip__item">
            <Icon name="shield" size={21} />
            <span>Report &amp; block in every chat</span>
          </div>
          <div className="value-strip__item">
            <Icon name="heart" size={21} />
            <span>Friendship first, always</span>
          </div>
        </div>
      </section>

      <section className="section why" id="why">
        <div className="container">
          <div className="why__head">
            <Reveal className="section-head">
              <span className="eyebrow">
                <span className="eyebrow__dot" />
                Why Friends
              </span>
              <h2>
                Not another place to swipe.
                <br />
                A better way to <span className="text-accent">belong.</span>
              </h2>
            </Reveal>
            <Reveal className="section-head__side" delay={80}>
              <p>
                Making friends as an adult should not feel like a job. Friends strips away the pressure and the
                noise, so you can focus on people who actually want the same things you do.
              </p>
            </Reveal>
          </div>

          <div className="why-grid">
            <Reveal className="why-card why-card--teal">
              <span className="why-card__number">01</span>
              <div className="why-card__icon">
                <Icon name="wave" size={26} />
              </div>
              <h3>No cold messages, ever</h3>
              <p>
                You cannot slide into someone&apos;s inbox. Chat only opens when you both wave or like each other.
                Every conversation starts with a yes from both sides.
              </p>
              <div className="why-card__mock">
                <div className="mock-wave">
                  <span className="avatar avatar--a">A</span>
                  <span className="mock-wave__icon"><Icon name="wave" size={16} /></span>
                  <span className="avatar avatar--b">B</span>
                  <span className="mock-wave__label">Mutual wave</span>
                </div>
              </div>
            </Reveal>

            <Reveal className="why-card why-card--coral" delay={90}>
              <span className="why-card__number">02</span>
              <div className="why-card__icon">
                <Icon name="map-pin" size={26} />
              </div>
              <h3>Nearby and relevant</h3>
              <p>
                Discover people around you and filter by distance, age and intent. Whether you want a coffee buddy
                or a five-a-side teammate, the right people surface faster.
              </p>
              <div className="why-card__mock">
                <div className="mock-chips">
                  <span>Friendship</span>
                  <span>Activity partner</span>
                  <span>Study buddy</span>
                  <span>Within 15 km</span>
                </div>
              </div>
            </Reveal>

            <Reveal className="why-card why-card--purple" delay={180}>
              <span className="why-card__number">03</span>
              <div className="why-card__icon">
                <Icon name="shield" size={26} />
              </div>
              <h3>Safety by design</h3>
              <p>
                Location stays under your control, your exact coordinates stay private, and every profile and chat
                has report and block tools. Reports are reviewed with the aim of acting within 24 hours.
              </p>
              <div className="why-card__mock">
                <div className="mock-safe">
                  <span className="mock-safe__lock"><Icon name="lock" size={15} /></span>
                  <div>
                    <strong>Approximate distance only</strong>
                    <span>Your exact location stays yours</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--dark product" id="features">
        <div className="product__glow" aria-hidden="true" />
        <div className="container product__inner">
          <div className="product__copy">
            <span className="eyebrow eyebrow--light">
              <span className="eyebrow__dot" />
              Inside Friends
            </span>
            <h2>
              Connection that feels natural,
              <br />
              <span className="text-accent">not forced.</span>
            </h2>
            <p className="product__intro">
              From your first wave to your Saturday plans, every part of Friends is built to take the pressure off
              making friends.
            </p>

            <div className="product-tabs" role="tablist" aria-label="Friends features">
              {featureTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={activeTab === tab.id}
                  aria-controls="feature-panel"
                  className={`product-tab ${activeTab === tab.id ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className="product-tab__icon">
                    <Icon name={tab.icon} size={19} />
                  </span>
                  <span className="product-tab__label">{tab.title}</span>
                  <Icon name="arrow-right" size={17} className="product-tab__arrow" />
                </button>
              ))}
            </div>

            <div
              id="feature-panel"
              role="tabpanel"
              aria-labelledby={`tab-${activeTab}`}
              className="product-panel"
            >
              <p>{activeFeature.desc}</p>
            </div>

            <Link to="/sign-up" className="btn btn--accent product__cta">
              Try Friends free
              <Icon name="arrow-right" size={18} />
            </Link>
          </div>

          <div className="product__visual">
            <PhoneMockup screen={activeTab} />
            <span className="product__caption">Illustrative preview of the Friends app</span>
          </div>
        </div>
      </section>

      <section className="section how" id="how-it-works">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">
              <span className="eyebrow__dot" />
              How it works
            </span>
            <h2>
              From hello to real friendship
              <br />
              in four simple steps.
            </h2>
            <p>No complicated setup. No pressure. Just an easier way to meet your kind of people.</p>
          </Reveal>

          <div className="steps-grid">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 80} className={`step-card step-card--${step.accent}`}>
                <div className="step-card__top">
                  <span className="step-card__number">{step.number}</span>
                  <span className="step-card__icon">
                    <Icon name={step.icon} size={23} />
                  </span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <span className="step-card__chip">
                  <span className="live-dot" />
                  {step.chip}
                </span>
              </Reveal>
            ))}
          </div>

          <div className="how__footer">
            <p>Free to join · 18+ only · Made in Kenya</p>
            <Link to="/sign-up" className="btn btn--primary">
              Create your free account
              <Icon name="arrow-right" size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section safety-home" id="safety">
        <div className="container safety-home__grid">
          <Reveal className="safety-home__copy">
            <span className="eyebrow">
              <span className="eyebrow__dot" />
              Safety by design
            </span>
            <h2>
              You&apos;re in control of
              <br />
              every <span className="text-accent">connection.</span>
            </h2>
            <p>
              Friendship should feel safe. Friends gives you simple, clear controls so you decide who reaches you,
              what they see and when you are ready to take things further.
            </p>
            <ul className="check-list">
              <li>
                <span><Icon name="check" size={13} /></span>
                Report and block from every profile and chat.
              </li>
              <li>
                <span><Icon name="check" size={13} /></span>
                Reports reviewed with the aim of acting within 24 hours.
              </li>
              <li>
                <span><Icon name="check" size={13} /></span>
                18+ community only, with zero tolerance for abuse.
              </li>
              <li>
                <span><Icon name="check" size={13} /></span>
                Location used only with your permission for approximate distance.
              </li>
              <li>
                <span><Icon name="check" size={13} /></span>
                No exact coordinates or phone number shown to other users.
              </li>
            </ul>
            <div className="safety-home__actions">
              <Link to="/safety" className="btn btn--primary">
                Read safety tips
                <Icon name="arrow-right" size={17} />
              </Link>
              <Link to="/community-guidelines" className="btn btn--outline">
                Community Guidelines
              </Link>
            </div>
          </Reveal>

          <div className="safety-stack" aria-hidden="true">
            <div className="safety-card safety-card--one">
              <div className="safety-card__head">
                <span className="safety-card__icon"><Icon name="lock" size={18} /></span>
                <div>
                  <strong>Your location, your choice</strong>
                  <span>Approximate distance only</span>
                </div>
              </div>
              <div className="safety-toggle"><span /></div>
            </div>

            <div className="safety-card safety-card--two">
              <div className="safety-card__head">
                <span className="safety-card__icon safety-card__icon--coral"><Icon name="wave" size={18} /></span>
                <div>
                  <strong>No cold messages</strong>
                  <span>Chat opens when you both wave</span>
                </div>
              </div>
              <div className="safety-wave-row">
                <span className="avatar avatar--a">A</span>
                <span className="avatar avatar--b">B</span>
                <span className="safety-wave-row__pill">It&apos;s a match</span>
              </div>
            </div>

            <div className="safety-card safety-card--three">
              <div className="safety-card__head">
                <span className="safety-card__icon safety-card__icon--purple"><Icon name="shield" size={18} /></span>
                <div>
                  <strong>Report &amp; block everywhere</strong>
                  <span>Here when you need us</span>
                </div>
              </div>
              <div className="safety-badge">
                <Icon name="clock" size={15} />
                Reviewed within 24 hours
              </div>
            </div>

            <div className="safety-orbit" />
          </div>
        </div>
      </section>

      <section className="section premium-home" id="premium">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow eyebrow--purple">
              <span className="eyebrow__dot" />
              Friends Premium
            </span>
            <h2>
              More ways to make
              <br />
              your move.
            </h2>
            <p>
              The core Friends experience is free forever. Premium adds extra flexibility when you want to connect
              more and get seen.
            </p>
          </Reveal>

          <div className="premium-grid">
            <Reveal className="premium-card">
              <div className="premium-card__header">
                <div>
                  <span className="premium-card__badge"><Icon name="crown" size={16} /> Premium</span>
                  <h3>Friends Premium</h3>
                  <p>Everything you need to connect with less limits.</p>
                </div>
                <div className="premium-card__price">
                  <span className="premium-card__price-main">KES 100</span>
                  <span className="premium-card__price-sub">per month</span>
                  <span className="premium-card__save">or KES 700 / year · save 42%</span>
                </div>
              </div>

              <ul className="premium-features">
                {[
                  'Unlimited daily swipes',
                  'See who liked you',
                  'Advanced filters',
                  'Read receipts',
                  'Priority matching',
                  'Profile insights',
                  'Undo last swipe',
                  '5 Super Likes every week',
                ].map((feature) => (
                  <li key={feature}>
                    <span><Icon name="check" size={13} /></span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="premium-card__footer">
                <div>
                  <strong>Free plan</strong>
                  <span>10 swipes/day · 1 Super Like/week</span>
                </div>
                <Link to="/sign-up" className="btn btn--primary">
                  Get started in the app
                  <Icon name="arrow-right" size={17} />
                </Link>
              </div>
              <p className="premium-card__fineprint">
                Ad-free for Premium members. Prices shown in KES. Google Play subscriptions renew automatically
                until cancelled in the Play Store; M-Pesa and Airtel Money payments through Paystack are one-time
                payments for the period selected.
              </p>
            </Reveal>

            <div className="addons">
              <Reveal className="addon-card" delay={60}>
                <span className="addon-card__icon addon-card__icon--gold"><Icon name="star" size={21} /></span>
                <div>
                  <h3>Super Likes</h3>
                  <p>Stand out and let someone know you are genuinely interested.</p>
                  <span className="addon-card__price">KES 100 · small pack &nbsp;|&nbsp; KES 250 · large pack</span>
                </div>
              </Reveal>
              <Reveal className="addon-card" delay={120}>
                <span className="addon-card__icon addon-card__icon--teal"><Icon name="eye" size={21} /></span>
                <div>
                  <h3>Sent Likes Insights</h3>
                  <p>See your sent likes and their response status at a glance.</p>
                  <span className="addon-card__price">KES 150</span>
                </div>
              </Reveal>
              <Reveal className="addon-card" delay={180}>
                <span className="addon-card__icon addon-card__icon--coral"><Icon name="bolt" size={21} /></span>
                <div>
                  <h3>Profile Boost</h3>
                  <p>Raise your profile&apos;s visibility to more people nearby for 30 minutes.</p>
                  <span className="addon-card__price">KES 49 · 30 minutes</span>
                </div>
              </Reveal>
              <Reveal className="premium-pay-note" delay={220}>
                <div className="pay-chips">
                  <span className="pay-chip">M-Pesa</span>
                  <span className="pay-chip">Airtel Money</span>
                  <span className="pay-chip">Google Play</span>
                </div>
                <p>
                  Secure payments processed by Paystack for mobile money and Google Play for Android purchases.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section faq" id="faq">
        <div className="container faq__grid">
          <Reveal className="faq__intro">
            <span className="eyebrow">
              <span className="eyebrow__dot" />
              Good to know
            </span>
            <h2>
              Questions?
              <br />
              We&apos;ve got you.
            </h2>
            <p>
              Everything you need to know about how Friends works. Still stuck? Our team is one email away.
            </p>
            <Link to="/support" className="btn btn--outline">
              Visit Support Centre
              <Icon name="arrow-right" size={17} />
            </Link>
          </Reveal>

          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.q} className="faq-item">
                <summary>
                  <span>{faq.q}</span>
                  <span className="faq-item__icon">
                    <Icon name="chevron-down" size={18} />
                  </span>
                </summary>
                <div className="faq-item__body">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-closing">
        <div className="container">
          <Reveal className="closing-card">
            <div className="closing-card__glow closing-card__glow--one" aria-hidden="true" />
            <div className="closing-card__glow closing-card__glow--two" aria-hidden="true" />
            <span className="eyebrow eyebrow--light">
              <span className="eyebrow__dot" />
              Your next friend might be 2 km away
            </span>
            <h2>
              Your people are
              <br />
              closer than you think.
            </h2>
            <p>
              Real friends, close to you. Join FRIENDS Kenya and start with a wave — not a cold message.
            </p>
            <div className="closing-card__actions">
              <Link to="/sign-up" className="btn btn--accent btn--lg">
                Find your people
                <Icon name="arrow-right" size={19} />
              </Link>
              <Link to="/sign-in" className="btn btn--ghost-light btn--lg">
                Sign in
              </Link>
            </div>
            <span className="closing-card__note">Free to join · 18+ only · Made in Kenya</span>
          </Reveal>
        </div>
      </section>
    </>
  );
}
