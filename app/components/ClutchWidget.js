'use client'
import { useRef } from 'react'
import Script from 'next/script'

// Round Clutch logo shown as the last (top) circle in the hero's overlapping avatar group
export default function ClutchWidget() {
  const ref = useRef(null)

  return (
    <span className="avatar-img clutch-avatar">
      <div
        ref={ref}
        className="clutch-widget"
        data-url="https://widget.clutch.co"
        data-widget-type="10"
        data-height="auto"
        data-nofollow="false"
        data-expandifr="true"
        data-darkbg="darkbg"
        data-shape="round"
        data-clutchcompany-id="2713926"
      ></div>
      <Script
        src="https://widget.clutch.co/static/js/widget.js"
        strategy="afterInteractive"
        onReady={() => {
          // On client-side navigation the script is already loaded, so render the logo again
          if (ref.current && !ref.current.querySelector('iframe')) {
            window.CLUTCHCO?.Init?.()
          }
        }}
      />
    </span>
  )
}
