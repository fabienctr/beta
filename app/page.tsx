"use client"

import dynamic from "next/dynamic"

import Navbar from "@/components/agency/Navbar"
import Hero from "@/components/agency/Hero"
import ClientLogos from "@/components/agency/ClientLogos"
import Services from "@/components/agency/Services"
import Process from "@/components/agency/Process"
import Portfolio from "@/components/agency/Portfolio"
import ValueProp from "@/components/agency/ValueProp"
import Testimonials from "@/components/agency/Testimonials"
import CTA from "@/components/agency/CTA"
import Footer from "@/components/agency/Footer"

const CursorEffect = dynamic(() => import("@/components/agency/CursorEffect"), { ssr: false })
const LoadingScreen = dynamic(() => import("@/components/agency/LoadingScreen"), { ssr: false })

export default function AgencyPage() {
  return (
    <>
      <LoadingScreen />
      <CursorEffect />
      <div style={{ background: "#020d06", minHeight: "100vh" }}>
        <Navbar />
        <main>
          <Hero />
          <ClientLogos />
          <Services />
          <Process />
          <Portfolio />
          <ValueProp />
          <Testimonials />
          <CTA />
        </main>
        <Footer />
      </div>
    </>
  )
}
