import siteConfig from '../config/siteConfig.js'
import { DiscordAction } from '../components/SiteNav.jsx'
import { assetUrl } from '../utils/siteHelpers.js'

export default function Hero({ status }) {
  const copy = siteConfig.copy.status
  const state = status?.state || 'unknown'
  const explore = ['about', 'features', 'rules', 'faqs', 'socials'].find(id => siteConfig.sections[id])
  const target = siteConfig.sections.rules ? 'rules' : explore
  const image = assetUrl(siteConfig.images.hero.src)
  return <section id="home" className="ah-home" aria-labelledby="hero-title">
    {image && <img className="ah-image" src={image} fetchPriority="high" alt="" />}
    <div className="ah-centre">
      {siteConfig.branding.logo && <img className="ah-logo" src={assetUrl(siteConfig.branding.logo)} alt={siteConfig.branding.logoAlt} />}
      <h1 id="hero-title">{siteConfig.hero.titleLines.join(' ')}</h1>
      <div className="ah-actions">
        <DiscordAction className="ah-primary">{siteConfig.copy.navigation.joinLabel} ↗</DiscordAction>
        {target && <a href={'#' + target}>{target === 'rules' ? 'Read the rules' : siteConfig.hero.secondaryLabel}</a>}
      </div>
    </div>
    <div className="ah-foot">
      {siteConfig.sections.status && <a href="#status" className="ah-status">
        <span className="ah-dot" />Server {String(copy[state] || state).toLowerCase()}
        {siteConfig.fivem.showPlayerCount && status?.players != null && <span>{status.players}{status.maxPlayers != null ? ' / ' + status.maxPlayers : ''} players</span>}
      </a>}
      <span className="ah-place">Cape Town　·　South Africa</span>
      {explore && siteConfig.hero.showScrollCue && <a href={'#' + explore}>Explore the city　↓</a>}
    </div>
  </section>
}
