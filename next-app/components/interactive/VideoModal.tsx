'use client';

import { useEffect, useRef } from 'react';

const VIDEO = 'https://www.youtube.com/embed/9HclNHuzB7s?autoplay=1&mute=1&rel=0';

/** Platform overview video. Bootstrap opens and closes it; the video plays only while it is open. */
export default function VideoModal({ title }: { title: string }) {
  const modal = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const el = modal.current;
    if (!el) return;
    const play = () => { if (frame.current) frame.current.src = VIDEO; };
    const stop = () => { if (frame.current) frame.current.src = ''; };
    el.addEventListener('show.bs.modal', play);
    el.addEventListener('hide.bs.modal', stop);
    return () => {
      el.removeEventListener('show.bs.modal', play);
      el.removeEventListener('hide.bs.modal', stop);
    };
  }, []);

  return (
    <div ref={modal} className="modal fade" id="youtubeVideoModal" tabIndex={-1} aria-labelledby="youtubeVideoModalLabel" aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered modal-xl">
        <div className="modal-content youtube-modal-content">
          <div className="modal-header youtube-modal-header">
            <h3 className="modal-title" id="youtubeVideoModalLabel">{title}</h3>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body youtube-modal-body">
            <div className="video-container">
              <iframe ref={frame} id="youtubeVideoFrame" src={VIDEO} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
