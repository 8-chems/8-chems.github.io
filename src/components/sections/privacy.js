import React from "react";

const EMAIL = "8.chems@gmail.com";

const PrivacySection = () => (
  <section className="page active section-container">
    <div className="section-header text-center mb-4">
      <h2 className="section-title" id="privacy">Privacy</h2>
      <p className="section-subtitle mb-0">Last updated: 27 December 2026</p>
    </div>

    <div className="section-card">
      <div className="bio-prose">
        <p>
          This site is run by Chemseddine Berbague, who is responsible for the data described here.
          Contact: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>

        <h3>What is collected</h3>
        <p>
          If you accept, Google Analytics records the pages you view, your actions on the site (such as
          menu clicks and scrolling), the referring site, your browser and device type, your approximate
          location and a random identifier stored in cookies.
        </p>

        <h3>Why</h3>
        <p>To measure visits and improve the site. The legal basis is your consent.</p>

        <h3>Who receives it</h3>
        <p>
          Google provides the service and may process data outside the European Union, including in the
          United States. See{" "}
          <a href="https://policies.google.com/technologies/partner-sites">
            how Google uses data from sites that use its services
          </a>.
        </p>

        <h3>Hosting and third-party content</h3>
        <p>
          Whether or not you accept analytics, this site is hosted on GitHub Pages and loads content from
          GitHub, and GitHub receives your IP address. Embedded videos come from YouTube (Google), which
          receives your IP address and browser details and may set its own cookies. Other providers of
          styles, scripts or fonts receive the same technical data. These providers may process it outside
          the European Union.
        </p>

        <h3>How long it is kept</h3>
        <p>
          Analytics cookies (names starting with <code>_ga</code>) expire after 13 months. User and event
          data in Google Analytics is kept for 2 months. Aggregated statistics may be kept longer. Your
          choice on the banner is stored in your browser and asked again after about 6 months.
        </p>

        <h3>Changing your choice</h3>
        <p>
          Use <strong>Cookie settings</strong> at the bottom of the page at any time. Refusing stops
          further measurement and removes the analytics cookies. You can also clear them in your browser.
        </p>

        <h3>Your rights</h3>
        <p>
          You can ask to access or delete your data, or object to its use, by writing to the address
          above. You can also complain to the <a href="https://www.cnil.fr">CNIL</a>, the French data
          protection authority.
        </p>
      </div>
    </div>
  </section>
);

export default PrivacySection;