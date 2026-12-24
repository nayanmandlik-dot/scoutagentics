import { trust } from '../../data/home';
import './trust-bar.css';

const TILES = [0, 26, 52, 78, 104];
const SQUARES = TILES.map((x) => `M${x} 0h24v24h-24z`).join('');

/** Under the hero buttons: the Trustpilot rating as stars, then the three certification logos of the footer. */
export function TrustBar() {
  const { image, title, text } = trust[3];
  const rating = parseFloat(text);
  return (
    <div className="tb"><div className="tb-row">
      <div className="tb-rating">
        <p className="tb-name"><img src={image} alt="" width={41} height={40} />{title}</p>
        <svg className="tb-stars" viewBox="0 0 128 24" role="img" aria-label={`Rated ${text}`}>
          <path d={SQUARES} fill="#4b6472" />
          <svg width={Math.floor(rating) * 26 + (rating % 1) * 24} height="24"><path d={SQUARES} fill="#51b27e" /></svg>
          {TILES.map((x) => <path key={x} transform={`translate(${x})`} fill="#fff" d="m12 4 1.95 5.7 6 .1-4.8 3.63 1.76 5.77L12 15.75 7.1 19.2l1.75-5.77L4.05 9.8l6-.1z" />)}
        </svg>
      </div>
      <i className="tb-line" />
      <ul className="tb-logos" aria-label="Certifications">
        {trust.slice(0, 3).map((t) => {
          const logo = <img src={t.image} alt={`${t.title}, ${t.text}`} />;
          return <li key={t.title}>{t.href ? <a href={t.href} target="_blank" rel="noopener noreferrer">{logo}</a> : logo}</li>;
        })}
      </ul>
    </div></div>
  );
}
