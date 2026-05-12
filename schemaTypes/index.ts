import { tourType } from './documents/tourType'
import { bookingRequestType } from './documents/bookingRequestType'
import { siteUserType } from './documents/siteUserType'
import { reviewType } from './documents/reviewType'
import { aboutPageType } from './documents/aboutPageType'
import { faqPageType } from './documents/faqPageType'
import { fleetVehicleType } from './documents/fleetVehicleType'
import { transfersPageType } from './documents/transfersPageType'
import { photoSessionPageType } from './documents/photoSessionPageType'
import { designTourPageType } from './documents/designTourPageType'
import { privacyPageType } from './documents/privacyPageType'
import { pricingTierType } from './objects/pricingTierType'
import { timelineStopType } from './objects/timelineStopType'
import { practicalInfoType } from './objects/practicalInfoType'

export const schemaTypes = [
  // Documents
  tourType,
  bookingRequestType,
  siteUserType,
  reviewType,
  // Pages (singletons)
  aboutPageType,
  faqPageType,
  transfersPageType,
  photoSessionPageType,
  designTourPageType,
  privacyPageType,
  // Collections
  fleetVehicleType,
  // Objects
  pricingTierType,
  timelineStopType,
  practicalInfoType,
]
