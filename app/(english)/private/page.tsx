import PrivatePage from '@/components/pages/PrivatePage'
import { pageMetadata } from '@/lib/page-metadata'
export const metadata = pageMetadata('/private', 'en')
export default function Page() {
  return <PrivatePage />
}
