import Image from 'next/image';
import Link from 'next/link';
import art6 from '../assets/gallery/art6.jpg';

const Blog = () => (
  <div className="blog-container">
    <section className="blog-feature">
      <div className="blog-copy">
        <p className="blog-eyebrow">Notes from the workshop</p>
        <h1>Stories, made in thread.</h1>
        <p className="blog-intro">
          Every piece begins with a person, a moment, or a reason to give.
          We’re gathering a few of those stories here.
        </p>
        <p className="blog-coming-soon">Our first studio notes are on their way.</p>
        <Link className="blog-gallery-link" href="/gallery">
          See the handmade pieces <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <figure className="blog-artwork">
        <Image
          src={art6}
          alt="Handmade string art created as a thoughtful thank-you gift"
          fill
          sizes="(max-width: 760px) 90vw, 42vw"
        />
        <figcaption>A thoughtful thank-you, made by hand.</figcaption>
      </figure>
    </section>
  </div>
);

export default Blog;
