"use client"

import dynamic from "next/dynamic"
import { Suspense, useEffect, useState } from "react"

const Portfolio = dynamic(() => import("./portfolio"), { ssr: true })
const Process = dynamic(() => import("./Process-Section"), { ssr: true })
const Brands = dynamic(() => import("./brands-we-work-with"), { ssr: true })
const Instagram = dynamic(() => import("./instagram"), { ssr: true })
const Contact = dynamic(() => import("./contact"), { ssr: true })
const Popup = dynamic(() => import("./DynamicPopup"), { ssr: false })

export function LazyPortfolio() { return <Portfolio /> }
export function LazyProcess() { return <Process /> }
export function LazyBrands() { return <Brands /> }
export function LazyInstagram() { return <Instagram /> }
export function LazyContact() { return <Contact /> }
export function LazyPopup() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 3500)
    return () => clearTimeout(timer)
  }, [])
  return ready ? <Suspense fallback={null}><Popup /></Suspense> : null
}
