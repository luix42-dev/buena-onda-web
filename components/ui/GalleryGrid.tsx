'use client'

import { useState } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import Captions from 'yet-another-react-lightbox/plugins/captions'
import Counter from 'yet-another-react-lightbox/plugins/counter'
import Zoom from 'yet-another-react-lightbox/plugins/zoom'
import 'yet-another-react-lightbox/styles.css'
import 'yet-another-react-lightbox/plugins/captions.css'
import 'yet-another-react-lightbox/plugins/counter.css'
import ScanReveal from '@/components/ui/ScanReveal'

type GalleryItem = { image?: string; caption?: string }

function galleryClass(index: number) {
  if (index === 0) return 'col-span-2 row-span-2 md:col-span-3 md:row-span-2'
  if (index === 2) return 'col-span-1 md:col-span-1'
  if (index % 5 === 3) return 'col-span-2 md:col-span-3'
  return 'col-span-1 md:col-span-2'
}

export default function GalleryGrid({ gallery, eventName }: { gallery: GalleryItem[]; eventName: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const slides = gallery.flatMap(({ image, caption }) => image
    ? [{ src: image, alt: caption || eventName, description: caption }]
    : [])
  const hasMultiple = slides.length > 1

  return (
    <>
      <p className='mb-4 text-sm text-stone-grey'>
        {hasMultiple ? 'Open a photo to swipe through the gallery and zoom in.' : 'Open the photo to zoom in.'}
      </p>
      <div className='grid grid-cols-2 md:grid-cols-6 auto-rows-[160px] gap-3 md:gap-4'>
        {slides.map((slide, index) => (
          <ScanReveal key={slide.src + '-' + index} delay={Math.min(index, 5) * 45} className={galleryClass(index)}>
            <button
              type='button'
              aria-label={slide.description ? 'Open photo: ' + slide.description : 'Open photo ' + (index + 1) + ' of ' + slides.length}
              className='relative block h-full w-full cursor-zoom-in overflow-hidden rounded-[3px] bg-near-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal'
              onClick={() => setOpenIndex(index)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={slide.src} alt={slide.alt} loading='lazy' decoding='async' className='w-full h-full object-cover' />
              {slide.description ? (
                <span className='absolute left-3 bottom-3 max-w-[80%] font-mono text-[0.58rem] uppercase tracking-[0.16em] text-white/75'>
                  {slide.description}
                </span>
              ) : null}
            </button>
          </ScanReveal>
        ))}
      </div>

      {openIndex !== null ? (
        <Lightbox
          open
          close={() => setOpenIndex(null)}
          index={openIndex}
          slides={slides}
          plugins={hasMultiple ? [Zoom, Captions, Counter] : [Zoom, Captions]}
          carousel={{ finite: true, preload: 1 }}
          controller={{ closeOnBackdropClick: true, aria: true }}
          zoom={{ maxZoomPixelRatio: 3, scrollToZoom: true }}
          captions={{ showToggle: false }}
          render={{
            buttonPrev: hasMultiple ? undefined : () => null,
            buttonNext: hasMultiple ? undefined : () => null,
          }}
        />
      ) : null}
    </>
  )
}
