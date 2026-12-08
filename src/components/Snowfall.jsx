import siteConfig from '../config/siteConfig.js'

export default function Snowfall() {
  if (!siteConfig.seasonal?.snow?.enabled) return null

  return (
    <div className="snowfall" aria-hidden="true">
      <span className="snowfall__layer snowfall__layer--distant" />
      <span className="snowfall__layer snowfall__layer--near" />
    </div>
  )
}
