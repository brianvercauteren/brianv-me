"use client"

import type * as React from "react"

import { ContactMenu } from "@/components/contact-menu"
import { useMobileMenu } from "@/components/mobile-menu"
import { Button } from "@/components/ui/button"

const DESKTOP_QUERY = "(min-width: 1100px)"

export function GetInTouchButton() {
  const { openMenu } = useMobileMenu()

  function handleClick(event: React.MouseEvent<HTMLButtonElement> & { preventBaseUIHandler?: () => void }) {
    if (window.matchMedia(DESKTOP_QUERY).matches) return
    event.preventBaseUIHandler?.()
    openMenu("contact")
  }

  return (
    <ContactMenu>
      <Button onClick={handleClick}>Get in touch</Button>
    </ContactMenu>
  )
}
