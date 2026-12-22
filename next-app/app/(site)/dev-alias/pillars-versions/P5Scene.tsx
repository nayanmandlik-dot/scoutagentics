import { Copy, EIS, EventScene, STUDIO, StudioScene } from './parts';

/** Version 5. No boxes: two large 3D scenes stand on the page itself, with the words underneath. */
export default function P5Scene() {
  return (
    <div className="p5">
      <article><div className="p5-art pv-art"><StudioScene /></div><Copy of={STUDIO} /></article>
      <article><div className="p5-art pv-art"><EventScene /></div><Copy of={EIS} /></article>
    </div>
  );
}
