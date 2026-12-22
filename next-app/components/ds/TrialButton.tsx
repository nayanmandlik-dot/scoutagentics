'use client';

import { useRef, type ReactNode } from 'react';
import HubSpotForm from '../forms/HubSpotForm';
import Icon from './Icon';

/** Opens the 7-day trial form: the same HubSpot form as before, in a native dialog. */
export default function TrialButton({ className = 'sc-btn sc-btn-quiet', children }: { className?: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className={className} title="Start your 7-Day Free Trial" onClick={() => dialog.current?.showModal()}>{children}</button>
      <dialog ref={dialog} className="sc-dialog" aria-labelledby="trial-title" onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
        <div className="sc-dialog-body">
          <button type="button" className="sc-icon-btn sc-dialog-close" aria-label="Close" onClick={() => dialog.current?.close()}><Icon name="close" /></button>
          <img src="/Images/Scout.webp" alt="Scout" width={150} height={50} loading="lazy" />
          <p id="trial-title" className="sc-dialog-title">Start your journey with Scout today!</p>
          <p>Have questions? Drop a note for our team and we’ll get back to you as soon as possible.</p>
          <HubSpotForm region="na1" portalId="46858200" formId="cff9fb26-c5e0-4dc7-adb4-5802511c4d53" />
          <p className="sc-dialog-note">©2026, All Rights Reserved by Scout</p>
        </div>
      </dialog>
    </>
  );
}
