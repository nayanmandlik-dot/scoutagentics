const DM_SANS = 'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..800;1,9..40,400..800&display=swap';
const BOOTSTRAP = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css';

/**
 * The original pages' stylesheets, in their order: DM Sans, Bootstrap 5.3.3, the page's own CSS, then the
 * shared /lu/ container widths. Plain <link> tags (as on the other /lu/ pages) keep that cascade order and
 * are removed again when the visitor leaves the page.
 */
export default function Stylesheets({ sheets }: { sheets: string[] }) {
  return (
    <>
      <link rel="stylesheet" href={DM_SANS} />
      <link rel="stylesheet" href={BOOTSTRAP} />
      {sheets.map((href) => <link key={href} rel="stylesheet" href={href} />)}
      <link rel="stylesheet" href="/site/css/lu-common.css" />
    </>
  );
}
