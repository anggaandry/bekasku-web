import { useAppStore } from '~/stores/app'

const ALLOWED_COMING_SOON_PREFIXES = [
  '/beta-access',
  '/policy',
  '/privacy',
  '/about',
  '/faq',
  '/bantuan',
  '/safety-guide',
]

export default defineNuxtRouteMiddleware((to) => {
  const appStore = useAppStore()
  if (!appStore.isComingSoon) return

  const reqUrl = useRequestURL()
  const isBetaDomain = reqUrl.hostname.startsWith('beta.') || reqUrl.hostname.startsWith('preview.')
  if (isBetaDomain) return

  if (to.path === '/') return
  if (ALLOWED_COMING_SOON_PREFIXES.some((prefix) => to.path === prefix || to.path.startsWith(`${prefix}/`))) {
    return
  }

  // Izinkan internal/QA yang sudah lolos beta-access
  const accessCookie = useCookie<string | null>('bkk_beta_access')
  if (accessCookie.value === 'granted') return

  // Izinkan bot social preview agar OpenGraph metadata tetap terbaca saat link dibagikan
  if (import.meta.server) {
    const headers = useRequestHeaders(['user-agent'])
    const ua = String(headers['user-agent'] || '')
    if (/WhatsApp|TelegramBot|facebookexternalhit|Facebot|Twitterbot|LinkedInBot|Slackbot|Discordbot/i.test(ua)) {
      return
    }
  }

  return navigateTo('/', { replace: true })
})
