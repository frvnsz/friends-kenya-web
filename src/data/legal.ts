export interface DocSection {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  after?: string[];
}

export interface LegalDoc {
  label: string;
  title: string;
  updated: string;
  intro: string;
  sections: DocSection[];
}

const UPDATED = '16 December 2026';

export const privacyPolicy: LegalDoc = {
  label: 'Privacy',
  title: 'Privacy Policy',
  updated: UPDATED,
  intro:
    'This Privacy Policy explains what information FRIENDS Kenya collects, how we use it, who we share it with, and the choices and rights you have. We wrote it in plain language so you can make informed decisions about your data.',
  sections: [
    {
      id: 'overview',
      title: '1. Who we are',
      paragraphs: [
        'FRIENDS Kenya ("Friends", "we", "us" or "our") operates the Friends mobile application and friendskenya.com. We are based in Kenya and process personal data in line with the Kenya Data Protection Act, 2019 (KDPA).',
        'For the purposes of the KDPA, FRIENDS Kenya is the data controller for the personal data described in this policy.',
      ],
    },
    {
      id: 'information-we-collect',
      title: '2. Information we collect',
      paragraphs: ['Depending on how you use Friends, we may collect:'],
      bullets: [
        'Account information: your email address, authentication identifiers (a hashed password or your Google account identifier if you sign in with Google), and account status.',
        'Profile information: your display name, date of birth or age, gender, bio, photos, interests, lifestyle preferences and the kinds of friendship or connection you are looking for.',
        'Location information: your approximate or precise location, only when you give the app permission. We use it to show nearby people and calculate approximate distance.',
        'Activity and content: waves, likes and super likes, matches, messages, photos and other content you send in chats, and the reports or blocks you submit (including reasons and any evidence you choose to attach).',
        'Usage and device information: app usage patterns and interactions, device model, operating system, app version, IP address, log data, push notification tokens, and your device advertising identifier where ads are shown.',
        'Payment information: the products you buy, plan, amount, currency, payment reference, status and expiry date. Card and mobile-money credentials are handled directly by Paystack or Google Play. We do not receive or store your full card number or mobile-money PIN.',
      ],
    },
    {
      id: 'how-we-use',
      title: '3. How we use your information',
      paragraphs: ['We use personal data to:'],
      bullets: [
        'Provide the Friends service, including nearby discovery, filtering, waves, matches, chats and notifications.',
        'Verify your eligibility, authenticate you and keep your account secure.',
        'Process payments, activate purchases and manage Premium access and add-ons.',
        'Moderate content, including automated checks on profile photos you upload before they are published, investigate reports, prevent fraud, abuse and misuse, and enforce our Terms and Community Guidelines.',
        'Respond to your support requests and communicate important service or account updates.',
        'Understand how Friends is used so we can improve features, performance and safety.',
        'Comply with applicable law and respond to lawful requests.',
      ],
    },
    {
      id: 'legal-bases',
      title: '4. Why we are allowed to use your data',
      paragraphs: [
        'Under the KDPA, we rely on different legal bases depending on the purpose:',
      ],
      bullets: [
        'Consent: for example, accessing your location, sending certain push notifications, and personalised advertising where consent is required. You can withdraw consent at any time, though some features may stop working.',
        'Performance of a contract: to provide the Friends service you create an account for.',
        'Legitimate interests: to keep Friends safe, prevent abuse and fraud, improve the service and send service-related messages, balanced against your rights.',
        'Legal obligation: to retain payment records, respond to lawful requests and meet regulatory duties.',
      ],
    },
    {
      id: 'location',
      title: '5. Location data',
      paragraphs: [
        'Friends is built around nearby connection. We only access location data when you grant permission through your device settings. We use it to show people near you and to display approximate distance, such as "2 km away". Other users are not shown your exact coordinates.',
        'You can turn location access off at any time in your device settings. Nearby discovery may be limited if you do so.',
      ],
    },
    {
      id: 'sharing',
      title: '6. Who we share information with',
      paragraphs: [
        'We do not sell your personal information. We share data only as needed, with:',
      ],
      bullets: [
        'Other users: the public profile information you choose to share (such as your name, photos, bio, approximate distance and interests) and content you send them.',
        'Supabase: secure cloud hosting, database and authentication services.',
        'OpenAI: automated moderation of profile photos you upload, used only to check images against our safety rules before they are published.',
        'Paystack: payment processing for mobile money and other supported checkout methods.',
        'Google Play: Android in-app purchases and subscription billing.',
        'Google Sign-In: authentication when you choose to sign in with Google.',
        'Google AdMob: serving native ads to free users and measuring ad performance.',
        'Expo: delivering push notifications.',
        'Professional advisers, law enforcement or regulators where required by law, necessary to protect safety, or needed to establish or defend legal claims.',
        'A successor organisation if Friends is involved in a merger, acquisition or sale of assets, subject to appropriate confidentiality.',
      ],
      after: [
        'All service providers are required to protect your data and use it only for the services they provide to us.',
      ],
    },
    {
      id: 'ads',
      title: '7. Advertising and analytics',
      paragraphs: [
        'The free version of Friends shows native ads supplied by Google AdMob. AdMob may collect device identifiers such as your advertising ID, approximate location and ad interaction data to deliver and measure ads. Where required by law, we will ask for your consent before using your data for personalised advertising.',
        'Friends Premium is ad-free. You can also limit or reset your advertising ID in your device settings. Our website does not use third-party advertising cookies.',
      ],
    },
    {
      id: 'retention',
      title: '8. How long we keep information',
      bullets: [
        'Active accounts: we keep your information while your account is active so we can provide the service.',
        'Deleted accounts: your profile, photos, matches and messages are removed from active systems when your account is deleted. Encrypted backups rotate and are purged within 30 days.',
        'Payments and accounting records: kept for as long as required for tax, accounting, fraud prevention and dispute resolution.',
        'Safety records: reports and blocks may be kept for longer where needed to protect users and prevent banned users from returning.',
        'Analytics and logs: aggregated or anonymised after 90 days unless a longer period is required for security or legal reasons.',
      ],
    },
    {
      id: 'security',
      title: '9. How we protect your data',
      paragraphs: [
        'We use industry-standard safeguards including encryption in transit and at rest, secure authentication, access controls, database row-level security and monitoring. No method of transmission or storage is completely secure, so we cannot guarantee absolute security. If you believe your account or data has been compromised, contact us immediately at support@friendskenya.com.',
      ],
    },
    {
      id: 'your-rights',
      title: '10. Your privacy rights',
      paragraphs: ['Under the KDPA, you have the right to:'],
      bullets: [
        'Access the personal data we hold about you.',
        'Ask us to correct inaccurate or incomplete data.',
        'Ask us to delete your data or close your account.',
        'Object to or request restriction of certain processing.',
        'Withdraw consent where processing is based on consent.',
        'Request a portable copy of data you provided to us.',
        'Lodge a complaint with the Office of the Data Protection Commissioner (ODPC) in Kenya.',
      ],
      after: [
        'To exercise these rights, email support@friendskenya.com from the email address linked to your account. We may need to verify your identity before acting on a request and will respond within the timeframes required by law.',
      ],
    },
    {
      id: 'account-deletion',
      title: '11. Deleting your account',
      paragraphs: [
        'You can delete your account at any time in the app under Profile → Settings → Delete Account, or by following the instructions on our Delete Account page. You can also email support@friendskenya.com if you cannot access the app.',
        'If you have a Google Play subscription, deleting your Friends account does not cancel the subscription automatically. Cancel it separately in the Google Play Store.',
      ],
    },
    {
      id: 'children',
      title: '12. Children and age limits',
      paragraphs: [
        'Friends is strictly for people aged 18 and over. We do not knowingly collect personal data from anyone under 18. If we learn that a minor has created an account, we will delete it. If you believe a minor is using Friends, please report the profile in the app or email support@friendskenya.com.',
      ],
    },
    {
      id: 'transfers',
      title: '13. International processing',
      paragraphs: [
        'Some of our service providers (such as Supabase, Google, Paystack and Expo) may process data on servers outside Kenya. Where your data is transferred outside Kenya, we require appropriate safeguards consistent with the KDPA.',
      ],
    },
    {
      id: 'changes-contact',
      title: '14. Changes and contact',
      paragraphs: [
        'We may update this policy from time to time. If we make material changes, we will notify you in the app or on this website and update the "Last updated" date above.',
        'For privacy questions or requests, contact us at support@friendskenya.com.',
      ],
    },
  ],
};

export const termsOfService: LegalDoc = {
  label: 'Terms',
  title: 'Terms of Service',
  updated: UPDATED,
  intro:
    'These Terms of Service govern your use of the Friends app and friendskenya.com. By creating an account or using Friends, you agree to these Terms. If you do not agree, please do not use the service.',
  sections: [
    {
      id: 'about',
      title: '1. About Friends',
      paragraphs: [
        'Friends is a friendship-first community that helps adults in Kenya discover people nearby with similar interests and intentions. Features include nearby discovery, filters, mutual waves, chat, moderation tools, optional Premium features and add-ons.',
      ],
    },
    {
      id: 'eligibility',
      title: '2. Eligibility',
      bullets: [
        'You must be at least 18 years old to use Friends.',
        'You must have the legal capacity to enter into these Terms.',
        'You must provide accurate, current information and keep it up to date.',
        'You may hold only one personal account.',
        'You must not have been previously suspended or banned from Friends.',
      ],
    },
    {
      id: 'account',
      title: '3. Your account',
      paragraphs: ['You are responsible for:'],
      bullets: [
        'Keeping your login details and verification codes secure.',
        'All activity that happens under your account.',
        'Reporting any unauthorised access or security concern promptly.',
        'Making sure your profile information is accurate and does not impersonate anyone else.',
      ],
      after: [
        'We may verify accounts and use reasonable technical measures to keep the community safe, but we do not conduct criminal background checks on users.',
      ],
    },
    {
      id: 'acceptable-use',
      title: '4. Acceptable use',
      paragraphs: ['You agree not to:'],
      bullets: [
        'Harass, threaten, stalk, bully, defame or abuse anyone.',
        'Send romantic or sexual advances or content to someone who has not welcomed them.',
        'Post nudity, sexually explicit content, hate speech, violence or threats.',
        'Create fake profiles, impersonate others or misrepresent your age or identity.',
        'Solicit, offer or facilitate paid sexual services, escorts, or anything involving minors.',
        'Spam, run bots, scrape or use automated tools on the service.',
        'Share another person\'s private information without their consent.',
        'Use Friends for unauthorised commercial advertising, scams, fraud or money laundering.',
        'Attempt to hack, disrupt, overload or reverse engineer the service.',
        'Violate any applicable law or these Terms.',
      ],
    },
    {
      id: 'content',
      title: '5. Your content',
      paragraphs: [
        'You keep ownership of the photos, text and other content you create and share on Friends. To operate the service, you grant us a non-exclusive, royalty-free, worldwide licence to host, store, reproduce, display and adapt that content within the app and for related safety and support purposes.',
        'You are responsible for your content and must have the right to share it. You must not post personal information of other people without their permission.',
      ],
    },
    {
      id: 'moderation',
      title: '6. Community Guidelines and moderation',
      paragraphs: [
        'We have zero tolerance for objectionable content and abusive users. Every profile and chat includes report and block controls. Our Community Guidelines form part of these Terms.',
        'We aim to review reports within 24 hours. If we find a breach, we may remove content, limit features, issue a warning, suspend or permanently terminate the account, or report serious conduct to law enforcement where appropriate. We may also remove content we reasonably believe is illegal or harmful to the community.',
        'If you disagree with a moderation decision, you can contact support@friendskenya.com. We will review the decision in good faith.',
      ],
    },
    {
      id: 'safety',
      title: '7. Meeting up and personal safety',
      paragraphs: [
        'Friends helps people connect, but we cannot guarantee the identity, intentions or behaviour of any user. Interactions, matches and meetups are at your own risk. Always read our Safety Tips and take sensible precautions: meet in public places, tell someone where you are going, arrange your own transport and never send money to another user.',
      ],
    },
    {
      id: 'payments',
      title: '8. Premium, add-ons and payments',
      bullets: [
        'Friends is free to use. Optional paid features include Friends Premium, Super Likes, Sent Likes Insights and Profile Boost. Current prices are shown in the app before you pay, in Kenyan Shillings (KES).',
        'On Android, purchases can be completed through Google Play Billing. Google Play subscriptions renew automatically for the billing period shown at checkout unless you cancel at least 24 hours before the renewal date. You can manage or cancel them in your Google Play account.',
        'Payments made through Paystack (including M-Pesa and Airtel Money) are charged as a one-time payment for the selected period or add-on. They do not renew automatically. Your Premium access continues until the expiry date shown for your purchase.',
        'One-time add-ons (such as Profile Boost, Super Likes and Sent Likes Insights) are activated as described in the app. Profile Boost runs for the stated duration, currently 30 minutes, from activation.',
        'Prices and product features may change with notice. Any change only applies to future purchases.',
        'Refunds are handled under our Refund Policy, Google Play\'s applicable policy, and your rights under Kenyan consumer law.',
      ],
    },
    {
      id: 'ads',
      title: '9. Advertising',
      paragraphs: [
        'The free version of Friends may display ads supplied by Google AdMob. Premium is currently ad-free. Ads are labelled so you can distinguish them from content posted by users.',
      ],
    },
    {
      id: 'ip',
      title: '10. Intellectual property',
      paragraphs: [
        'The Friends name, logo, app, website, design, software and content created by us belong to FRIENDS Kenya and are protected by applicable intellectual property laws. You may not copy, modify, distribute or use them without our written permission.',
        'If you send us ideas or feedback, you give us permission to use them without restriction or compensation.',
      ],
    },
    {
      id: 'termination',
      title: '11. Suspension and termination',
      paragraphs: [
        'You can stop using Friends and delete your account at any time. We may suspend or terminate your access if you breach these Terms or our Community Guidelines, if your account is repeatedly reported, if we reasonably suspect fraud or abuse, or where required to protect our users or comply with the law.',
      ],
    },
    {
      id: 'disclaimers',
      title: '12. Disclaimers',
      paragraphs: [
        'Friends is provided on an "as is" and "as available" basis to the extent permitted by law. We do not guarantee that you will make friends or matches, that the service will be uninterrupted or error-free, or that the identity of any user is genuine. We are not responsible for the conduct of users on or off the app.',
      ],
    },
    {
      id: 'liability',
      title: '13. Limitation of liability',
      paragraphs: [
        'To the maximum extent permitted by Kenyan law, FRIENDS Kenya is not liable for indirect, incidental, special or consequential losses, loss of profits, loss of data, or losses arising from other users\' conduct. Nothing in these Terms excludes or limits liability that cannot lawfully be excluded, including liability for fraud, death or personal injury caused by our negligence, or your statutory consumer rights.',
      ],
    },
    {
      id: 'law',
      title: '14. Governing law and disputes',
      paragraphs: [
        'These Terms are governed by the laws of Kenya. If you have a concern or dispute, please contact us first at support@friendskenya.com so we can try to resolve it in good faith. If we cannot resolve the matter, the courts of Kenya have jurisdiction, without affecting any right you may have to bring a consumer complaint in Kenya.',
      ],
    },
    {
      id: 'changes',
      title: '15. Changes to these Terms',
      paragraphs: [
        'We may update these Terms from time to time. We will post the updated version with a new "Last updated" date and, where changes are material, notify you in the app. Continuing to use Friends after an update means you accept the updated Terms.',
      ],
    },
    {
      id: 'contact',
      title: '16. Contact',
      paragraphs: ['Questions about these Terms? Email support@friendskenya.com.'],
    },
  ],
};

export const cookieNotice: LegalDoc = {
  label: 'Cookies',
  title: 'Cookie Notice',
  updated: UPDATED,
  intro:
    'This Cookie Notice explains how FRIENDS Kenya uses cookies, local storage and similar technologies on our website and in the Friends mobile app, and how you can manage them.',
  sections: [
    {
      id: 'what-are-cookies',
      title: '1. What are cookies and local storage?',
      paragraphs: [
        'Cookies are small files stored by your browser. Local storage works similarly but keeps data on your device without sending it with every request. In a mobile app, we use local storage and device identifiers for similar purposes: keeping you signed in, remembering preferences and caching content.',
      ],
    },
    {
      id: 'website',
      title: '2. Cookies and storage on our website',
      paragraphs: [
        'Our marketing website is designed to be privacy-friendly and light:',
      ],
      bullets: [
        'No account sign-in on this website: our marketing website does not offer account sign-up or sign-in, and it does not store cookies, account sessions or similar identifiers in your browser.',
        'No advertising cookies: this website does not set third-party advertising or cross-site tracking cookies.',
        'No third-party analytics scripts: we do not embed third-party analytics or social tracking pixels on this website.',
        'Self-hosted fonts: we serve fonts from our own site rather than loading them from third-party font services.',
      ],
    },
    {
      id: 'app',
      title: '3. Storage used in the Friends app',
      bullets: [
        'Authentication: secure session tokens so you do not need to sign in every time.',
        'Preferences and settings: your chosen filters, theme or notification preferences and onboarding state.',
        'Cached content: profile and chat data cached to make the app faster and support offline access.',
        'Push notifications: a device token provided by Firebase Cloud Messaging via Expo so we can deliver notifications.',
        'Advertising: Google AdMob may use your device advertising identifier and similar identifiers to deliver and measure ads shown to free users.',
      ],
    },
    {
      id: 'third-parties',
      title: '4. Third-party services',
      paragraphs: ['The app uses these providers that may store or process device data:'],
      bullets: [
        'Supabase: authentication, database and hosting.',
        'OpenAI: automated profile photo moderation when you upload a photo.',
        'Paystack: payment processing for mobile money and other checkout methods.',
        'Google Play: Android in-app purchases and subscription management.',
        'Google Sign-In: optional Google authentication in the app.',
        'Google AdMob: advertising for free users.',
        'Expo and Firebase Cloud Messaging: push notification delivery.',
      ],
    },
    {
      id: 'choices',
      title: '5. Your choices',
      bullets: [
        'Browser controls: you can block or clear cookies and local storage in your browser settings. Our marketing website does not rely on cookies or browser storage to work.',
        'Device advertising settings: on Android, you can reset or delete your advertising ID and opt out of Ads Personalisation in Google settings.',
        'App permissions: you can manage notifications, location and other permissions in your device settings.',
        'Premium: Friends Premium is ad-free, so Google AdMob ads are not shown to Premium subscribers.',
        'Delete the app: uninstalling the app removes local app data from your device.',
      ],
    },
    {
      id: 'retention',
      title: '6. Retention',
      bullets: [
        'Marketing website: we do not set cookies or keep account session data in your browser.',
        'App session data: until you log out or the session expires.',
        'Cached app data: until cleared or the app is uninstalled.',
        'Analytics: aggregated or anonymised after 90 days.',
      ],
    },
    {
      id: 'updates',
      title: '7. Updates and contact',
      paragraphs: [
        'We may update this Cookie Notice when our practices change. Check the "Last updated" date above for the latest version.',
        'Questions? Email support@friendskenya.com or read our Privacy Policy for more information about how we handle personal data.',
      ],
    },
  ],
};

export const refundPolicy: LegalDoc = {
  label: 'Refunds',
  title: 'Refund Policy',
  updated: UPDATED,
  intro:
    'We want you to feel confident paying for Friends. This policy explains how billing, cancellation and refunds work for Google Play purchases and for payments made through Paystack (M-Pesa and Airtel Money).',
  sections: [
    {
      id: 'summary',
      title: '1. At a glance',
      bullets: [
        'Google Play purchases (including Premium subscriptions) are billed and managed by Google. Refunds and cancellations are handled through Google Play.',
        'Paystack payments by M-Pesa or Airtel Money are one-time payments for the product or period selected. They do not renew automatically.',
        'Digital add-ons such as Profile Boost, Super Likes and Sent Likes Insights are activated immediately.',
        'If something goes wrong with a payment, contact us within 7 days and we will investigate.',
        'Your statutory rights under Kenyan consumer law are not affected by this policy.',
      ],
    },
    {
      id: 'google-play',
      title: '2. Purchases through Google Play',
      paragraphs: [
        'If you pay through Google Play on Android, Google Play\'s payment terms and refund policy apply. You can request a refund through Google Play by opening the Play Store purchase history and selecting the order. Google decides whether a refund is approved under its policy.',
        'Premium subscriptions bought through Google Play renew automatically each billing period unless cancelled at least 24 hours before the renewal date. To cancel, go to Google Play → Payments & subscriptions → Subscriptions and cancel there. Cancelling stops future charges; it does not automatically refund the current billing period unless Google Play\'s policy or applicable law provides for it.',
        'Deleting your Friends account does not cancel a Google Play subscription. Cancel it separately in Google Play.',
      ],
    },
    {
      id: 'mobile-money',
      title: '3. M-Pesa and Airtel Money payments',
      paragraphs: [
        'Payments made through Paystack using M-Pesa or Airtel Money are charged once for the product or period shown at checkout. They do not automatically renew. Premium access lasts until the expiry date shown in your purchase confirmation, and add-ons activate as described in the app.',
        'Because Premium and add-ons are digital features delivered immediately, payments are generally non-refundable once activated. However, we will review and make things right where:',
      ],
      bullets: [
        'You were charged twice for the same purchase.',
        'You paid but the feature or Premium access was not activated and our support team cannot fix it.',
        'There was a technical fault or duplicate prompt that caused an unintended payment.',
        'A refund is required by applicable consumer protection law.',
      ],
      after: [
        'Contact support@friendskenya.com within 7 days of the payment with your account email, the amount, date/time and the Paystack reference or M-Pesa/Airtel transaction code so we can locate the payment quickly.',
      ],
    },
    {
      id: 'add-ons',
      title: '4. One-time add-ons',
      bullets: [
        'Profile Boost: raises your profile\'s visibility for 30 minutes from activation. Once activated, it is treated as used.',
        'Super Likes: sent to another user and consumed when sent.',
        'Sent Likes Insights: unlocks access to view your sent likes and their statuses.',
        'If an add-on fails to activate or does not work as described, contact us and we will restore it or refund the purchase if it cannot be resolved.',
      ],
    },
    {
      id: 'how-to-request',
      title: '5. How to contact us about a payment',
      paragraphs: [
        'Email support@friendskenya.com with the subject "Payment support". Include the email address on your Friends account, what you bought, the amount, the approximate date and time, and any payment reference or receipt. Do not send your PIN, card number or full payment credentials.',
      ],
      bullets: [
        'For Google Play purchases, please also include your Google Play order number (GPA.xxxx-xxxx-xxxx-xxxxx).',
        'For M-Pesa or Airtel Money payments, include the Paystack reference if shown in the app or the transaction code from your SMS.',
      ],
      after: [
        'We aim to respond within 3–5 business days. Approved refunds are sent back through the original payment method where possible and may take additional time to appear depending on your bank, mobile money provider or Google Play.',
      ],
    },
    {
      id: 'chargebacks',
      title: '6. Disputes and chargebacks',
      paragraphs: [
        'If you do not recognise a charge or have an issue, please contact us first so we can help. If you raise a dispute with your mobile money provider or Google Play, we may share relevant purchase records to resolve it.',
      ],
    },
    {
      id: 'contact',
      title: '7. Questions',
      paragraphs: [
        'For billing questions, email support@friendskenya.com. For privacy questions, see our Privacy Policy.',
      ],
    },
  ],
};

export const communityGuidelines: LegalDoc = {
  label: 'Community',
  title: 'Community Guidelines',
  updated: UPDATED,
  intro:
    'Friends is a place to find genuine connection. That only works when everyone feels respected, safe and free to be themselves. These Guidelines apply to everyone on Friends — on your profile, in photos, in chats and when you meet offline.',
  sections: [
    {
      id: 'friendship-first',
      title: '1. Friendship first',
      paragraphs: [
        'Friends is not a cold-messaging app. You connect when both people choose to — a wave or like that goes both ways opens the door to chat. Respect that boundary. If someone does not wave back or stops replying, let it go with grace.',
        'Do not send romantic or sexual content or advances to someone who has not welcomed them. No means no, and silence is not consent.',
      ],
    },
    {
      id: 'respect',
      title: '2. Treat people with respect',
      bullets: [
        'Be kind. Harassment, bullying, threats, stalking and intimidation are not allowed.',
        'No hate speech or discrimination based on ethnicity, tribe, race, religion, gender, disability, sexual orientation, nationality or any other characteristic.',
        'Do not degrade, dox or shame other people.',
        'Respect privacy. Do not share someone\'s personal information, photos or conversations without their permission.',
      ],
    },
    {
      id: 'authenticity',
      title: '3. Keep it real',
      bullets: [
        'Use your own recent photos and an honest description of who you are.',
        'Do not impersonate another person, business or organisation.',
        'Only one account per person.',
        'Do not misrepresent your age. Friends is strictly 18+.',
        'Do not use Friends for unsolicited commercial advertising, promotion or MLM recruitment.',
      ],
    },
    {
      id: 'safety-content',
      title: '4. Keep it safe and legal',
      bullets: [
        'No nudity or sexually explicit content.',
        'No soliciting or offering paid sexual services, escorts or anything involving minors.',
        'No threats, violence, glorification of violence or incitement.',
        'No scams, fraud, phishing, fake payment requests or pressure to send money.',
        'No illegal goods, drugs or weapons, and no encouragement of self-harm or suicide.',
        'Do not attempt to hack, scrape, disrupt or abuse the app or other users\' accounts.',
        'Do not create a new account after being banned.',
      ],
    },
    {
      id: 'reporting',
      title: '5. Report and block',
      paragraphs: [
        'Every profile and every chat has report and block controls. If someone makes you uncomfortable, block them and report what happened. Blocking removes their access to you; you can also report a profile or message to our safety team.',
        'If you are in immediate danger, contact local emergency services first: call 999 or 112 in Kenya.',
      ],
    },
    {
      id: 'enforcement',
      title: '6. How we enforce these Guidelines',
      paragraphs: [
        'We review reports as quickly as we can and aim to act within 24 hours. Depending on what we find, we may:',
      ],
      bullets: [
        'Remove content that breaks these Guidelines.',
        'Send a warning or ask you to change your profile.',
        'Limit features such as messaging or discover for a period.',
        'Temporarily suspend or permanently ban accounts involved in serious or repeated violations.',
        'Report serious conduct to law enforcement where appropriate or legally required.',
      ],
      after: [
        'We consider context, severity and patterns of behaviour. We also act on reports that turn out to be about a profile already removed.',
      ],
    },
    {
      id: 'appeals',
      title: '7. Appeals and contact',
      paragraphs: [
        'If you believe a moderation decision was made in error, email support@friendskenya.com with your account email and a clear explanation. We will review it with fresh eyes.',
        'For urgent safety concerns, email support@friendskenya.com with "Safety" in the subject line.',
      ],
    },
  ],
};

export const safetyGuide: LegalDoc = {
  label: 'Safety',
  title: 'Safety Tips',
  updated: UPDATED,
  intro:
    'Most people on Friends are exactly who they say they are. Still, good safety habits make any friendship community stronger. These tips help you protect yourself online and when you meet someone in person.',
  sections: [
    {
      id: 'first-meet',
      title: '1. Meeting someone for the first time',
      bullets: [
        'Meet in a public place: a café, mall, park or busy restaurant. Avoid private homes, hotels and isolated places for the first meet.',
        'Tell someone you trust where you are going, who you are meeting and when you expect to be back. Share your live location if you are comfortable.',
        'Arrange your own transport to and from the meet so you can leave whenever you want.',
        'Stay sober enough to make clear decisions and keep an eye on your drink and belongings.',
        'Start with a shorter meet, like coffee or a walk, rather than a long or expensive date.',
      ],
    },
    {
      id: 'before-you-meet',
      title: '2. Before you meet',
      bullets: [
        'Video call or voice call first. It is the simplest way to confirm someone is who they claim to be.',
        'Look at their profile carefully: do they have photos, friends or photo history? Do their story and interests make sense?',
        'Reverse image search photos if something feels off.',
        'Never share your exact home address, workplace, route home or financial details.',
        'Be wary of anyone who asks for money for emergencies, transport, bills, data or investment opportunities — no matter how convincing the story.',
      ],
    },
    {
      id: 'red-flags',
      title: '3. Red flags to take seriously',
      bullets: [
        'They push you to leave the app immediately or ask for sexting or explicit photos.',
        'They claim strong feelings very quickly or try to isolate you from friends and family.',
        'They ask for money, gift cards, crypto, bank details or your M-Pesa or Airtel Money PIN.',
        'They refuse to video call or meet in public.',
        'They threaten, insult, pressure or ignore your boundaries.',
        'They ask you to do something illegal or make you feel unsafe or uncomfortable.',
      ],
      after: [
        'Trust your gut. You do not need a reason to block someone. Block and report them in the app, and contact support@friendskenya.com if you are concerned.',
      ],
    },
    {
      id: 'online-safety',
      title: '4. Staying safe online',
      bullets: [
        'Never send money to someone you have not met in person.',
        'Never share your password, one-time verification codes, M-Pesa or Airtel Money PIN or banking credentials. Friends staff will never ask for them.',
        'Use a unique password and keep your phone locked.',
        'Keep personal information such as your ID number, home address, workplace and financial details private.',
        'Do not send private photos you would not want shared; images can be captured or screenshotted.',
        'Report and block accounts that ask for money, impersonate others or send inappropriate content.',
      ],
    },
    {
      id: 'emergency',
      title: '5. In an emergency',
      paragraphs: [
        'If you are in immediate danger, contact emergency services first:',
      ],
      bullets: [
        'Kenya Police: 999 or 112 (both are free from mobile phones).',
        'Kenya national GBV helpline: 1195.',
        'Childline Kenya: 116.',
      ],
      after: [
        'When you are safe, please report the person on Friends (via their profile or chat menu) and email support@friendskenya.com so we can take action.',
      ],
    },
    {
      id: 'reporting',
      title: '6. Reporting on Friends',
      paragraphs: [
        'To report a profile or message, open the profile or chat, tap the menu and choose Report. You can also block the person at the same time. Our moderation team aims to review reports within 24 hours.',
        'If you cannot find the right option or need to send screenshots, email support@friendskenya.com. Include your account email and what happened.',
      ],
    },
  ],
};

export const deleteAccountDoc: LegalDoc = {
  label: 'Account',
  title: 'Delete Your Account',
  updated: UPDATED,
  intro:
    'You can delete your FRIENDS Kenya account and the personal data associated with it at any time. This page explains how to delete your account, what happens to your data, and what you should do before you go.',
  sections: [
    {
      id: 'in-app',
      title: '1. Delete from the app (fastest)',
      paragraphs: ['If you can still open the Friends app:'],
      bullets: [
        'Open Friends and go to your Profile.',
        'Tap Settings, then Delete Account.',
        'Type DELETE to confirm when prompted and verify your identity.',
        'Your account will be scheduled for deletion and you will be signed out.',
      ],
    },
    {
      id: 'email-request',
      title: '2. Request deletion by email',
      paragraphs: [
        'If you cannot access the app or have lost access to your account, email support@friendskenya.com with the subject "Account Deletion Request". If you can, send it from the email address linked to your Friends account.',
        'We may need to verify that you own the account before deleting it, to protect you from someone else deleting your account. We will respond as soon as possible, usually within a few business days.',
      ],
      after: [
        'Do not include your password, one-time codes or payment PINs in your email.',
      ],
    },
    {
      id: 'what-is-deleted',
      title: '3. What is deleted',
      bullets: [
        'Your profile, including your name, age, gender, bio, interests and photos.',
        'Your account and login identifiers, so you can no longer sign in.',
        'Your likes, super likes, waves, matches and conversations.',
        'Content you posted or shared, except where we are required to keep it for legal or safety reasons.',
      ],
    },
    {
      id: 'what-is-kept',
      title: '4. What is kept, and why',
      bullets: [
        'Payment and billing records: kept as required for accounting, tax, fraud prevention and dispute resolution.',
        'Safety and moderation records: reports, blocks and enforcement history may be retained where necessary to keep other users safe and prevent banned users from reopening accounts.',
        'Backups: your data is removed from active systems immediately; encrypted backups are purged within 30 days as backups rotate.',
        'Legal obligations: we may retain limited information where required by law or in response to lawful claims.',
      ],
    },
    {
      id: 'subscriptions',
      title: '5. Cancel Google Play subscriptions separately',
      paragraphs: [
        'Deleting your Friends account does not cancel a Google Play subscription. To avoid future charges, cancel it in Google Play before or after deleting your account: open the Play Store → Payments & subscriptions → Subscriptions → select Friends Premium → Cancel subscription.',
        'M-Pesa and Airtel Money payments made through Paystack are one-time payments and do not renew automatically, so there is nothing to cancel.',
      ],
    },
    {
      id: 'timeline',
      title: '6. How long it takes',
      paragraphs: [
        'Deletion takes effect immediately for active app data. Encrypted backups rotate and are purged within 30 days. You may not be able to recover your account, matches, messages or purchases after deletion, so please export anything you need first.',
      ],
    },
    {
      id: 'questions',
      title: '7. Questions',
      paragraphs: [
        'If you have questions before deleting, or need help, email support@friendskenya.com. You can also read our Privacy Policy for more about how we handle data.',
      ],
    },
  ],
};
