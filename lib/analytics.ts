import { sendGAEvent } from '@next/third-parties/google'
import { getSiteHostname } from './env'

export const ANALYTICS_CONSENT_KEY = 'sihleb-analytics-consent-v1'
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() ?? ''
const CONSENT_CHANGE_EVENT = 'sihleb:analytics-consent-change'
export const ANALYTICS_PREFERENCES_EVENT = 'sihleb:open-analytics-preferences'

export type AnalyticsConsentChoice = 'accepted' | 'rejected'
let inMemoryConsent: AnalyticsConsentChoice | null | undefined

type ButtonLocation = 'header' | 'footer' | 'floating' | 'homepage' | 'pricing' | 'services' | 'contact' | 'express' | 'other'
type CtaType = 'direct_link' | 'floating_button' | 'form_submit' | 'package_enquiry' | 'service_enquiry' | 'pricing_page_link'
type FormType = 'contact' | 'managed-plan'
type ServiceCategory = 'website_design' | 'web_development' | 'ecommerce' | 'hosting_maintenance_email' | 'seo_optimisation' | 'custom_software' | 'express' | 'managed_plan' | 'unspecified'
type PackageName = 'Essential' | 'Launch' | 'Growth' | 'Signature'
type AnalyticsEvent = 'whatsapp_click' | 'contact_form_start' | 'managed_plan_enquiry' | 'generate_lead' | 'pricing_cta_click' | 'service_cta_click'

type EventParameters = {
  button_location?: ButtonLocation
  cta_type?: CtaType
  form_type?: FormType
  service_category?: ServiceCategory
  package_name?: PackageName
}

const serviceCategories: Record<string, ServiceCategory> = {
  'Website design or redesign': 'website_design',
  'Web development': 'web_development',
  'E-commerce website': 'ecommerce',
  'Hosting, maintenance and business email': 'hosting_maintenance_email',
  'SEO and website optimisation': 'seo_optimisation',
  'Custom software or web application': 'custom_software',
  'SihleB Express': 'express',
  'Not sure yet': 'unspecified',
}

const buttonLocations: ButtonLocation[] = ['header', 'footer', 'floating', 'homepage', 'pricing', 'services', 'contact', 'express', 'other']
const ctaTypes: CtaType[] = ['direct_link', 'floating_button', 'form_submit', 'package_enquiry', 'service_enquiry', 'pricing_page_link']
const packageNames: PackageName[] = ['Essential', 'Launch', 'Growth', 'Signature']

export function readAnalyticsConsent(): AnalyticsConsentChoice | null {
  if (inMemoryConsent !== undefined) return inMemoryConsent

  try {
    const sessionChoice = window.sessionStorage.getItem(ANALYTICS_CONSENT_KEY)
    if (sessionChoice === 'accepted' || sessionChoice === 'rejected') return sessionChoice
  } catch (error) {
    console.error('Unable to read the analytics preference from session storage.', error)
  }

  try {
    const choice = window.localStorage.getItem(ANALYTICS_CONSENT_KEY)
    return choice === 'accepted' || choice === 'rejected' ? choice : null
  } catch (error) {
    console.error('Unable to read the analytics preference from local storage.', error)
    return null
  }
}

export function setAnalyticsConsentOverride(choice: AnalyticsConsentChoice | null) {
  inMemoryConsent = choice
}

export function requestAnalyticsPreferences() {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(ANALYTICS_PREFERENCES_EVENT))
}

export function subscribeToAnalyticsConsent(onChange: () => void) {
  window.addEventListener('storage', onChange)
  window.addEventListener(CONSENT_CHANGE_EVENT, onChange)
  return () => {
    window.removeEventListener('storage', onChange)
    window.removeEventListener(CONSENT_CHANGE_EVENT, onChange)
  }
}

export function getAnalyticsConsentSnapshot() {
  return typeof window === 'undefined' ? null : readAnalyticsConsent()
}

export function getServerAnalyticsConsentSnapshot() {
  return null
}

export function saveAnalyticsConsent(choice: AnalyticsConsentChoice) {
  let saved = false

  try {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, choice)
    saved = true
  } catch (error) {
    console.error('Unable to save the analytics preference to local storage.', error)
  }

  try {
    window.sessionStorage.setItem(ANALYTICS_CONSENT_KEY, choice)
    saved = true
  } catch (error) {
    console.error('Unable to save the analytics preference to session storage.', error)
  }

  if (saved) window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT))
  return saved
}

export function canLoadAnalytics() {
  return (
    GA_ID.length > 0
    && typeof window !== 'undefined'
    && window.location.protocol === 'https:'
    && window.location.hostname.toLowerCase() === getSiteHostname()
  )
}

export function getServiceCategory(value: string | undefined): ServiceCategory | undefined {
  if (!value) return undefined
  return Object.values(serviceCategories).find((category) => category === value) ?? serviceCategories[value]
}

export function getPackageName(value: string | undefined): PackageName | undefined {
  return packageNames.find((packageName) => packageName === value)
}

export function getButtonLocation(value: string | undefined): ButtonLocation | undefined {
  return buttonLocations.find((location) => location === value)
}

export function getCtaType(value: string | undefined): CtaType | undefined {
  return ctaTypes.find((ctaType) => ctaType === value)
}

export function getPageButtonLocation(pathname: string): ButtonLocation {
  if (pathname === '/') return 'homepage'
  if (pathname === '/pricing') return 'pricing'
  if (pathname === '/services' || pathname.startsWith('/web-') || pathname.startsWith('/website-')) return 'services'
  if (pathname === '/contact') return 'contact'
  if (pathname === '/express') return 'express'
  return 'other'
}

export function trackAnalyticsEvent(eventName: AnalyticsEvent, parameters: EventParameters = {}) {
  if (!canLoadAnalytics() || readAnalyticsConsent() !== 'accepted') return

  const safeParameters: Record<string, string> = {
    page_path: window.location.pathname,
  }
  const buttonLocation = getButtonLocation(parameters.button_location)
  const ctaType = getCtaType(parameters.cta_type)
  const serviceCategory = parameters.service_category && Object.values(serviceCategories).includes(parameters.service_category)
    ? parameters.service_category
    : undefined
  const packageName = getPackageName(parameters.package_name)

  if (buttonLocation) safeParameters.button_location = buttonLocation
  if (ctaType) safeParameters.cta_type = ctaType
  if (parameters.form_type === 'contact' || parameters.form_type === 'managed-plan') safeParameters.form_type = parameters.form_type
  if (serviceCategory) safeParameters.service_category = serviceCategory
  if (packageName) safeParameters.package_name = packageName

  sendGAEvent('event', eventName, safeParameters)
}

export function trackWhatsAppClick(parameters: Omit<EventParameters, 'form_type'> = {}) {
  trackAnalyticsEvent('whatsapp_click', parameters)
}

export function trackCtaClick(anchor: HTMLAnchorElement) {
  const eventName = anchor.dataset.analyticsEvent
  const buttonLocation = getButtonLocation(anchor.dataset.buttonLocation)
  const ctaType = getCtaType(anchor.dataset.ctaType)
  const serviceCategory = getServiceCategory(anchor.dataset.serviceCategory)
  const packageName = getPackageName(anchor.dataset.packageName)

  if (eventName === 'pricing_cta_click') {
    trackAnalyticsEvent(eventName, {
      button_location: buttonLocation,
      cta_type: ctaType,
      service_category: serviceCategory,
      package_name: packageName,
    })
  } else if (eventName === 'service_cta_click') {
    trackAnalyticsEvent(eventName, { button_location: buttonLocation, cta_type: ctaType, service_category: serviceCategory })
  } else if (eventName === 'pricing_page_link') {
    trackAnalyticsEvent('pricing_cta_click', { button_location: 'homepage', cta_type: 'pricing_page_link' })
  }
}
