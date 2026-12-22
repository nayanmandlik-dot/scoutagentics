import { BuilderArt, Copy, EIS, FlowArt, STUDIO } from './parts';

/** Version 1. Two wide rows; the picture changes side. */
export default function P1Rows() {
  return (
    <div className="p1">
      <article className="sc-card p1-row"><Copy of={STUDIO} /><div className="p1-art"><BuilderArt /></div></article>
      <article className="sc-card p1-row p1-flip"><Copy of={EIS} /><div className="p1-art"><FlowArt /></div></article>
    </div>
  );
}
