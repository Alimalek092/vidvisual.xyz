export default function LaunchBadges() {
  return (
    <div className="foot-badges" aria-label="Featured launch platforms">
      <a
        href="https://tinylaunch.com"
        target="_blank"
        rel="noopener"
        className="launch-badge tinylaunch-badge"
        title="Featured on TinyLaunch"
      >
        <img
          src="https://tinylaunch.com/tinylaunch_badge_featured_on.svg"
          alt="TinyLaunch Badge"
          width="152"
          height="46"
        />
      </a>
      <a
        href="https://vibecodinglist.com/projects/vidvisual-turn-long-youtube-videos-into-beautiful?utm_source=vcl_badge&utm_medium=builder_site&utm_campaign=listed_badge&utm_content=vidvisual-turn-long-youtube-videos-into-beautiful"
        target="_blank"
        rel="noopener"
        className="launch-badge vcl-badge"
        title="Featured on VibeCodingList"
      >
        <img
          src="https://vibecodinglist.com/assets/embed-widget/featured-on-badge-light.png"
          alt="Featured on VibeCodingList"
          width="180"
          height="46"
          className="vcl-badge-light"
        />
        <img
          src="https://vibecodinglist.com/assets/embed-widget/featured-on-badge-dark.png"
          alt="Featured on VibeCodingList"
          width="180"
          height="46"
          className="vcl-badge-dark"
        />
      </a>
      <a
        href="https://megalaun.ch/"
        target="_blank"
        rel="noopener"
        className="launch-badge megalaunch-badge"
        title="Featured on MegaLaunch"
      >
        <img
          src="https://megalaun.ch/badges/featured/asset"
          alt="Featured on MegaLaunch"
          width="179"
          height="46"
        />
      </a>
    </div>
  );
}
