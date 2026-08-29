import React from 'react';

const PrivacyPolicy = () => {
  return (
    <section id="privacy-policy" className="min-h-dvh w-screen bg-black px-6 py-20 text-blue-50 sm:px-16">
      <div className="mx-auto max-w-4xl">
        <p className="font-general text-sm uppercase md:text-[10px]">legal</p>
        <h1 className="mt-5 font-zentry-regular text-4xl uppercase leading-[0.9] md:text-6xl">
          Privacy P<b>o</b>licy
        </h1>
        <p className="mt-4 text-sm text-blue-50/60">Last updated: August 1, 2026</p>

        <div className="mt-10 flex flex-col gap-8 font-circular-web text-blue-50/80">
          <div>
            <h2 className="mb-2 text-xl uppercase text-blue-50">1. Information We Collect</h2>
            <p>
              When you create a SaroXZ account, we collect your username, email address,
              and platform ID linked from connected games. We also collect gameplay
              telemetry such as session length, in-game achievements, and device type
              to keep the Nexus experience running smoothly across realms.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-xl uppercase text-blue-50">2. How We Use Your Information</h2>
            <p>
              Your data helps us match you with the right guilds, sync progress across
              linked titles in the Vault, and personalize quest recommendations. We
              also use aggregated, anonymized data to balance in-game economies and
              improve matchmaking across the shared universe.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-xl uppercase text-blue-50">3. Sharing Your Information</h2>
            <p>
              We never sell your personal data. Limited gameplay data may be shared
              with third-party studios whose titles are part of the SaroXZ multiversal
              network, solely to enable cross-game features like shared inventories
              and unified leaderboards.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-xl uppercase text-blue-50">4. Cookies</h2>
            <p>
              We use cookies to keep you signed in between sessions, remember your
              audio and display preferences, and measure which parts of the site
              players explore most. You can disable cookies in your browser, though
              some features like auto-login may stop working.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-xl uppercase text-blue-50">5. Your Rights</h2>
            <p>
              You can request a copy of your data, ask us to correct inaccurate
              account details, or permanently delete your SaroXZ profile at any time
              from your account settings. Deletion requests are processed within 30 days.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-xl uppercase text-blue-50">6. Contact Us</h2>
            <p>
              Questions about this policy or your data? Reach out at{' '}
              <a href="mailto:saravanan.r2857@gmail.com" className="underline">
                saravanan.r2857@gmail.com
              </a>{' '}
              and our team will get back to you within 3-5 business days.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;