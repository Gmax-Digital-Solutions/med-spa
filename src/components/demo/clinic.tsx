"use client";

import { site } from "@/config/site";
import { useTrial } from "./store";

/** The clinic's name. In the demo, a visitor can swap in their own. */
export function ClinicName() {
  return useTrial().clinic.trim() || site.name;
}

export function ClinicCity() {
  const { city } = useTrial();
  return city.trim() || `${site.contact.city}, ${site.contact.state}`;
}

export function DemoNote() {
  const { clinic } = useTrial();
  return clinic.trim()
    ? `Demo site by ${site.agency.name}, previewed with your clinic’s name. The staff, prices, contact details and pictures are samples.`
    : `Demo site by ${site.agency.name}. ${site.name} is a fictional clinic, contact details are samples, and the pictures are illustrative.`;
}
