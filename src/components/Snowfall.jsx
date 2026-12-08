import snowflakeImage from '../assets/images/snowflake.svg?url'
import siteConfig from '../config/siteConfig.js'

const snowflakes = Array.from({ length: 28 }, (_, index) => {
  const distant = index % 3 === 0
  const duration = distant ? 29 + (index * 7) % 9 : 17 + (index * 5) % 9
  const delay = (index * 13) % duration
  const size = distant ? 18 + (index % 5) * 2 : 26 + (index % 7) * 2
  const opacity = distant ? 0.58 + (index % 4) * 0.06 : 0.76 + (index % 3) * 0.08
  const drift = (index * 31) % 81 - 40

  return {
    depth: distant ? 'distant' : 'near',
    style: {
      '--snowflake-left': `${(index * 47 + 5) % 100}%`,
      '--snowflake-size': `${size}px`,
      '--snowflake-duration': `${duration}s`,
      '--snowflake-delay': `-${delay}s`,
      '--snowflake-opacity': opacity,
      '--snowflake-drift': `${drift}px`,
      '--snowflake-rotation': `${(index * 47) % 360}deg`,
    },
  }
})

export default function Snowfall() {
  if (!siteConfig.seasonal?.snow?.enabled) return null

  return (
    <div className="snowfall" aria-hidden="true" style={{ '--snowflake-image': `url("${snowflakeImage}")` }}>
      {snowflakes.map((snowflake, index) => (
        <span
          key={index}
          className={`snowfall__flake snowfall__flake--${snowflake.depth}`}
          style={snowflake.style}
        />
      ))}
    </div>
  )
}
