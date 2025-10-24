"use client"

import { useEffect } from "react"

export default function BotpressChat() {
  useEffect(() => {
    const iframe = document.createElement("iframe")
    iframe.src =
      "https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/10/24/18/20251024180224-Z8EANA2U.json"
    iframe.style.position = "fixed"
    iframe.style.bottom = "0"
    iframe.style.right = "0"
    iframe.style.width = "400px"
    iframe.style.height = "600px"
    iframe.style.border = "none"
    iframe.style.borderRadius = "8px 8px 0 0"
    iframe.style.zIndex = "9999"
    iframe.style.boxShadow = "0 5px 40px rgba(0,0,0,0.16)"
    iframe.allow = "microphone"
    document.body.appendChild(iframe)

    return () => {
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe)
      }
    }
  }, [])

  return null
}
