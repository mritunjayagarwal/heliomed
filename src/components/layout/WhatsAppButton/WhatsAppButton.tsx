import { WhatsAppIcon } from '@/components/icons'
import { whatsappLink } from '@/data/site'
import styles from './WhatsAppButton.module.css'

export function WhatsAppButton() {
  return (
    <a {...whatsappLink} className={styles.button} aria-label="Chat with us on WhatsApp">
      <WhatsAppIcon />
    </a>
  )
}
