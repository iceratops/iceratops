import SuccessPage from '@/components/pages/SuccessPage'
import { pageMetadata } from '@/lib/page-metadata'
export const metadata = pageMetadata('/private/success', 'en')
export default function Page() {
  return <SuccessPage inquiryType="private" />
}
