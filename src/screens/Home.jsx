import Image from 'next/image';
import Link from 'next/link';
import art6 from '../assets/gallery/art6.jpg';
import art8 from '../assets/gallery/art8.jpg';
import art12 from '../assets/gallery/art12.jpg';
import shop1 from '../assets/gallery/shop1.jpg';
import shop2 from '../assets/gallery/shop2.jpg';
import shop3 from '../assets/gallery/shop3.jpg';

const featuredPieces = [
  { image: shop1, title: 'A little love, made by hand', alt: 'Yellow string art rabbit with a red heart' },
  { image: shop2, title: 'A keepsake to hold close', alt: 'Handmade panda string art gift' },
  { image: art6, title: 'A thoughtful thank-you', alt: 'Custom teacher appreciation string art' },
];

export default function Home() {
  return (
    <div className="home">
      <section className="home-hero home-shell">
        <div className="home-hero-copy">
          <p className="home-eyebrow"><span aria-hidden="true" /> Handmade in India, made just for you</p>
          <h1>Make a little <em>room for joy.</em></h1>
          <p className="home-intro">
            One board. A few carefully placed nails. A whole lot of heart.
            Personalised string art, made to turn your favourite moments into keepsakes.
          </p>
          <div className="home-actions">
            <Link className="home-button home-button--dark" href="/gallery">
              Explore the gallery <span aria-hidden="true">↗</span>
            </Link>
            <Link className="home-text-link" href="/contact">Make something personal <span aria-hidden="true">→</span></Link>
          </div>
          <p className="home-note">Made to order <span>·</span> Thoughtfully handmade <span>·</span> Sent with care</p>
        </div>

        <div className="home-art-grid" aria-label="A few pieces from the Kawaiiarts studio">
          <figure className="home-art home-art--hero">
            <Image src={shop3} alt="Two hand-crafted string art figures sharing a sweet moment" fill sizes="(max-width: 760px) 90vw, 44vw" />
            <figcaption>Little stories, told in thread.</figcaption>
          </figure>
          <figure className="home-art home-art--top">
            <Image src={art12} alt="Colourful name string art birthday plaque" fill sizes="(max-width: 760px) 40vw, 20vw" />
          </figure>
          <figure className="home-art home-art--bottom">
            <Image src={art8} alt="Fitness-inspired custom string art board" fill sizes="(max-width: 760px) 40vw, 20vw" />
          </figure>
          <span className="home-art-stamp" aria-hidden="true">made<br />with care</span>
        </div>
      </section>

      <section className="home-story">
        <div className="home-shell home-story-inner">
          <div>
            <p className="home-eyebrow">A keepsake with a little more heart</p>
            <h2>Not just made.<br /><em>Made for someone.</em></h2>
          </div>
          <div className="home-story-copy">
            <p>
              Every piece starts with your story. We bring it to life with colour,
              thread, and the kind of small details that make a gift feel unmistakably theirs.
            </p>
            <Link className="home-text-link" href="/shop">See how to order <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="home-collection home-shell">
        <div className="home-section-heading">
          <div>
            <p className="home-eyebrow">From the studio</p>
            <h2>Made to make you smile.</h2>
          </div>
          <Link className="home-text-link" href="/gallery">See all the artwork <span aria-hidden="true">→</span></Link>
        </div>
        <div className="home-collection-grid">
          {featuredPieces.map((piece, index) => (
            <Link className="home-piece" href="/gallery" key={piece.title}>
              <span className="home-piece-image">
                <Image src={piece.image} alt={piece.alt} fill sizes="(max-width: 700px) 90vw, 30vw" />
              </span>
              <span className="home-piece-caption">
                <span>{piece.title}</span>
                <span aria-hidden="true">0{index + 1}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-cta">
        <div className="home-shell home-cta-inner">
          <p className="home-eyebrow">Your story belongs here</p>
          <h2>Have a moment in mind?</h2>
          <p>Tell us who it’s for. We’ll help you make it something they’ll keep.</p>
          <Link className="home-button home-button--light" href="/contact">
            Let’s make it personal <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
