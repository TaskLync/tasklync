// lib/analytics/events.ts

export const ANALYTICS_EVENTS = {
  // Page
  PAGE_VIEWED:              'page_viewed',

  // Scroll + visibility
  SECTION_VIEWED:           'section_viewed',       // { section_name }
  SCROLL_DEPTH:             'scroll_depth',          // { depth_pct: 25|50|75|90 }

  // CTA interactions
  HERO_CTA_CLICKED:         'hero_cta_clicked',      // { cta_text, audience }
  NAV_CTA_CLICKED:          'nav_cta_clicked',
  STICKY_CTA_CLICKED:       'sticky_cta_clicked',
  FINAL_CTA_CLICKED:        'final_cta_clicked',

  // App download funnel
  DOWNLOAD_CLICKED:         'download_clicked',      // { audience: 'customer'|'worker', store: 'android'|'ios' }

  // Forms (support, careers, enquiries)
  FORM_SUBMITTED:           'form_submitted',        // { form: slug }

  // Engagement
  FAQ_EXPANDED:             'faq_expanded',          // { question_index }
  TESTIMONIAL_ADVANCED:     'testimonial_advanced',  // { direction: 'next'|'prev' }
  REFERRAL_LINK_COPIED:     'referral_link_copied',
  REFERRAL_LINK_SHARED:     'referral_link_shared',  // { platform }
} as const

export type AnalyticsEventName = typeof ANALYTICS_EVENTS[keyof typeof ANALYTICS_EVENTS]