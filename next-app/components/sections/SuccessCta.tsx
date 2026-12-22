import { BookDemoButton } from '../ds/BookDemo';

/** "Ready to Write Your Success Story?" banner. */
export default function SuccessCta({ description }: { description: string }) {
  return (
    <section className="success-cta-section">
      <div className="container">
        <div className="success-cta-banner">
          <h2 className="success-cta-headline">Ready to Write Your Success Story?</h2>
          <p className="success-cta-description">{description}</p>
          <BookDemoButton type="button" className="success-cta-button">
            Schedule a Demo <i className="fas fa-arrow-right" aria-hidden="true"></i>
          </BookDemoButton>
        </div>
      </div>
    </section>
  );
}
