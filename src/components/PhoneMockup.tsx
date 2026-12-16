import { Icon } from './Icon';

export type PhoneScreen = 'discover' | 'waves' | 'filters' | 'premium';

function StatusBar() {
  return (
    <div className="phone-status">
      <span>9:41</span>
      <div className="phone-status__icons">
        <span className="phone-signal" />
        <span className="phone-battery" />
      </div>
    </div>
  );
}

function TabBar({ active }: { active: string }) {
  const tabs = [
    { id: 'discover', icon: 'sparkles' as const, label: 'Discover' },
    { id: 'likes', icon: 'heart' as const, label: 'Likes' },
    { id: 'chats', icon: 'chat' as const, label: 'Chats' },
    { id: 'profile', icon: 'users' as const, label: 'Profile' },
  ];
  return (
    <div className="pui-tabbar">
      {tabs.map((tab) => (
        <div key={tab.id} className={`pui-tab ${active === tab.id ? 'is-active' : ''}`}>
          <Icon name={tab.icon} size={17} />
          <span>{tab.label}</span>
        </div>
      ))}
    </div>
  );
}

export function PhoneMockup({ screen }: { screen: PhoneScreen }) {
  return (
    <div className="phone-wrap">
      <div className="phone-glow" aria-hidden="true" />
      <div className="phone" role="img" aria-label={`Friends app preview: ${screen} screen`}>
        <div className="phone__frame">
          <div className="phone__screen">
            <div className="phone__island" />
            <StatusBar />
            {screen === 'discover' && (
              <div className="pui pui--discover">
                <div className="pui-header">
                  <div className="pui-logo">
                    <img src="/logo-mark.png" alt="" width={22} height={22} />
                    <span>FRIENDS</span>
                  </div>
                  <span className="pui-chip pui-chip--teal">Nearby</span>
                </div>
                <div className="pui-card">
                  <div className="pui-photo pui-photo--amina">
                    <span className="pui-distance">
                      <Icon name="map-pin" size={11} /> 2 km away
                    </span>
                    <span className="pui-initials">AW</span>
                    <div className="pui-photo__overlay">
                      <strong>Amina, 24</strong>
                      <span>Westlands, Nairobi</span>
                    </div>
                  </div>
                  <p className="pui-bio">
                    New in town and looking for a hiking buddy — and a good coffee spot.
                  </p>
                  <div className="pui-tags">
                    <span>Coffee</span>
                    <span>Hiking</span>
                    <span>Live music</span>
                  </div>
                  <div className="pui-actions">
                    <span className="pui-action pui-action--pass">×</span>
                    <span className="pui-action pui-action--star">
                      <Icon name="star" size={18} />
                    </span>
                    <span className="pui-action pui-action--wave">
                      <Icon name="wave" size={19} />
                    </span>
                  </div>
                </div>
                <TabBar active="discover" />
              </div>
            )}

            {screen === 'waves' && (
              <div className="pui pui--waves">
                <div className="pui-header pui-header--stack">
                  <span className="pui-kicker">Your waves</span>
                  <strong className="pui-title">Mutual waves open chat</strong>
                </div>
                <div className="pui-wave-match">
                  <div className="pui-avatar-pair">
                    <span className="pui-avatar pui-avatar--me">JD</span>
                    <span className="pui-avatar-pair__ring">
                      <Icon name="wave" size={15} />
                    </span>
                    <span className="pui-avatar pui-avatar--brian">BM</span>
                  </div>
                  <strong>You both waved!</strong>
                  <span>Brian, 26 · 1.2 km away</span>
                  <div className="pui-say-hi">Say hi</div>
                </div>
                <div className="pui-wave-list">
                  <div className="pui-wave-row">
                    <span className="pui-avatar pui-avatar--wairimu">WK</span>
                    <div>
                      <strong>Wairimu, 23</strong>
                      <span>Waved back · 3 km away</span>
                    </div>
                    <span className="pui-badge pui-badge--teal">Wave</span>
                  </div>
                  <div className="pui-wave-row">
                    <span className="pui-avatar pui-avatar--njeri">NJ</span>
                    <div>
                      <strong>Njeri, 25</strong>
                      <span>Waved back · 4 km away</span>
                    </div>
                    <span className="pui-badge pui-badge--coral">New</span>
                  </div>
                  <div className="pui-wave-row">
                    <span className="pui-avatar pui-avatar--kevin">KO</span>
                    <div>
                      <strong>Kevin, 28</strong>
                      <span>Waved back · 5 km away</span>
                    </div>
                    <span className="pui-badge pui-badge--teal">Wave</span>
                  </div>
                </div>
                <TabBar active="chats" />
              </div>
            )}

            {screen === 'filters' && (
              <div className="pui pui--filters">
                <div className="pui-header pui-header--stack">
                  <span className="pui-kicker">Filters</span>
                  <strong className="pui-title">Find your kind of people</strong>
                </div>
                <div className="pui-filter-block">
                  <span className="pui-label">Looking for</span>
                  <div className="pui-intent-grid">
                    <span className="pui-intent is-active">Friendship</span>
                    <span className="pui-intent">Activity partner</span>
                    <span className="pui-intent">Study buddy</span>
                    <span className="pui-intent">Networking</span>
                  </div>
                </div>
                <div className="pui-filter-block">
                  <div className="pui-filter-row">
                    <span className="pui-label">Distance</span>
                    <span className="pui-value">15 km</span>
                  </div>
                  <div className="pui-slider">
                    <span className="pui-slider__fill" />
                    <span className="pui-slider__thumb" />
                  </div>
                </div>
                <div className="pui-filter-block">
                  <div className="pui-filter-row">
                    <span className="pui-label">Age range</span>
                    <span className="pui-value">22 – 32</span>
                  </div>
                  <div className="pui-slider pui-slider--range">
                    <span className="pui-slider__fill" />
                    <span className="pui-slider__thumb pui-slider__thumb--left" />
                    <span className="pui-slider__thumb pui-slider__thumb--right" />
                  </div>
                </div>
                <div className="pui-toggle-row">
                  <div>
                    <strong>Verified only</strong>
                    <span>Show profiles with a badge</span>
                  </div>
                  <span className="pui-toggle"><span /></span>
                </div>
                <TabBar active="discover" />
              </div>
            )}

            {screen === 'premium' && (
              <div className="pui pui--premium">
                <div className="pui-premium-hero">
                  <span className="pui-crown"><Icon name="crown" size={17} /></span>
                  <span className="pui-kicker">FRIENDS PREMIUM</span>
                  <strong>More ways to connect</strong>
                  <span>From KES 100 / month</span>
                </div>
                <div className="pui-perks">
                  {[
                    'Unlimited daily swipes',
                    'See who liked you',
                    'Advanced filters',
                    'Undo last swipe',
                    'Read receipts',
                    '5 Super Likes weekly',
                  ].map((perk) => (
                    <div key={perk} className="pui-perk">
                      <span className="pui-perk__check"><Icon name="check" size={11} /></span>
                      {perk}
                    </div>
                  ))}
                </div>
                <div className="pui-premium-btn">Try Premium</div>
                <TabBar active="profile" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
