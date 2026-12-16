import { images } from '@/assets/images'
import styles from './Partners.module.css'

const partners = [
  { name: '3 Carbon', logo: images.partner3Carbon, width: 96, height: 96 },
  { name: 'Redpine', logo: images.partnerRedpine, width: 264, height: 40 },
]

// The track slides by exactly half its width, so COPIES must be even, and half of them must
// be wider than the widest screen for the loop to look seamless.
const COPIES = 16
const logos = Array.from({ length: COPIES }, () => partners).flat()

export function Partners() {
  return (
    <section className={styles.partners} aria-labelledby="partners-title">
      <h2 id="partners-title" className={styles.title}>
        Our Partners
      </h2>

      <div className={styles.viewport}>
        <ul className={styles.track}>
          {logos.map((partner, i) => (
            <li key={i} className={styles.item} aria-hidden={i >= partners.length || undefined}>
              <img src={partner.logo} alt={partner.name} width={partner.width} height={partner.height} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
