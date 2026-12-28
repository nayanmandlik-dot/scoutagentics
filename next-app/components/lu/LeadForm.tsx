'use client';

import { useRef } from 'react';
import HubSpotForm from '../forms/HubSpotForm';
import { track } from './track';

type Props = {
  /** id of the empty element HubSpot draws the form into. */
  target: string;
  /** Data-layer events: the first keystroke in the form, and a successful submission. */
  events: { start: string; submit: string };
};

/** The /lu/ demo request form (HubSpot portal 46858200), with HubSpot's own button style as on the original pages. */
export default function LeadForm({ target, events }: Props) {
  const started = useRef(false);
  return (
    <HubSpotForm
      portalId="46858200"
      formId="624356cc-0467-4845-808f-526fc8211a36"
      region="na1"
      target={`#${target}`}
      roundButtons={false}
      onFormReady={(form) => form.addEventListener('input', () => {
        if (started.current) return;
        started.current = true;
        track(events.start);
      })}
      onFormSubmitted={() => track(events.submit)}
    />
  );
}
