/** Title band used on the legal and contact pages. */
export default function PolicyBanner({ title }: { title: string }) {
  return (
    <section className="policy-banner">
      <div className="container">
        <div className="row">
          <div className="col text-center">
            <h1 className="policy-banner-title">{title}</h1>
          </div>
        </div>
      </div>
    </section>
  );
}
