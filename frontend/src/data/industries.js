import healthcareWebp from '@/assets/tryvance-images/healthcare.webp'
import agricultureWebp from '@/assets/tryvance-images/agriculture-and-livestock.webp'
import logisticsWebp from '@/assets/tryvance-images/transportation-and-logistics.webp'
import fintechWebp from '@/assets/tryvance-images/financial-technology.webp'
import healthcareSvg from '@/assets/images/industries/healthcare.svg'
import agricultureSvg from '@/assets/images/industries/agriculture-and-livestock.svg'
import logisticsSvg from '@/assets/images/industries/transportation-and-logistics.svg'
import fintechSvg from '@/assets/images/industries/financial-technology.svg'
import { industriesData } from './industriesData.js'

const industryMediaBySlug = {
  healthcare: {
    image: healthcareWebp,
    fallbackImage: healthcareSvg,
    imagePosition: '50% 18%',
    imageAlt: 'Healthcare clinician reviewing digital care records on a tablet in a modern hospital corridor',
  },
  'agriculture-and-livestock': {
    image: agricultureWebp,
    fallbackImage: agricultureSvg,
    imagePosition: '50% 18%',
    imageAlt: 'Agricultural specialist using a rugged tablet to monitor pasture and livestock operations',
  },
  'transportation-and-logistics': {
    image: logisticsWebp,
    fallbackImage: logisticsSvg,
    imagePosition: '50% 50%',
    imageAlt: 'Freight truck moving through an organized shipping container terminal',
  },
  'financial-technology': {
    image: fintechWebp,
    fallbackImage: fintechSvg,
    imagePosition: '50% 50%',
    imageAlt: 'Contactless digital payment confirmation on a smartphone at a modern payment terminal',
  },
}

export const industries = industriesData.map((item) => {
  const media = industryMediaBySlug[item.slug] || {}
  return {
    ...item,
    image: media.image || media.fallbackImage || null,
    fallbackImage: media.fallbackImage || null,
    imagePosition: media.imagePosition || '50% 30%',
    imageAlt: media.imageAlt || item.imageAlt,
  }
})
