import { Link } from 'react-router-dom';
import { SplitHeading } from '@/components/Reveal';
import { CtaBand } from '@/components/Sections';

export default function NotFoundPage() {
  return (
    <>
      <main className="flex min-h-[80vh] items-center justify-center bg-charcoal-950 pt-20">
        <div className="container-luxe text-center">
          <SplitHeading
            text="This page has wandered off the lawns"
            className="mx-auto font-display text-4xl font-light text-ivory-100 md:text-6xl"
          />
          <p className="mx-auto mt-6 max-w-md font-body text-sm font-light leading-relaxed text-ivory-100/70">
            The page you are looking for does not exist — but the resort very
            much does.
          </p>
          <Link to="/" className="btn-luxe mt-10 hover:!text-charcoal-900">
            Return Home
          </Link>
        </div>
      </main>
      <CtaBand />
    </>
  );
}
