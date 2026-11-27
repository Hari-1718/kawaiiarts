import Image from 'next/image';
import Link from 'next/link';
import shop1 from '../assets/gallery/shop1.jpg';
import shop2 from '../assets/gallery/shop2.jpg';
import shop3 from '../assets/gallery/shop3.jpg';

const featuredProducts = [
  {
    name: 'I Love You String Art',
    description: 'A handmade way to say what matters.',
    image: shop1,
  },
  {
    name: 'Teddy Bear String Art',
    description: 'A cheerful keepsake for someone special.',
    image: shop2,
  },
  {
    name: 'Premium String Art Design',
    description: 'A detailed piece, built one thread at a time.',
    image: shop3,
  },
];

const Shop = () => (
  <div className="shop-overview">
    <div className="shop-overview-shell">
      <header className="shop-overview-header">
        <div className="shop-overview-copy">
          <p className="shop-overview-eyebrow">From the Kawaiiarts studio</p>
          <h1>A little something, <em>made just for them.</em></h1>
        </div>
        <div className="shop-overview-intro">
          <p>
            Personalised string art, made by hand around a name, a milestone,
            or a story worth keeping.
          </p>
          <div className="shop-overview-actions">
            <Link className="shop-online-link" href="/ecommerce">
              Sign in to shop online <span aria-hidden="true">↗</span>
            </Link>
            <a
              className="shop-whatsapp-link"
              href="https://wa.me/918019824995?text=Hi%2C%20I%20would%20like%20to%20place%20a%20custom%20order."
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask about a custom piece
            </a>
          </div>
        </div>
      </header>

      <section className="shop-preview-grid" aria-label="Featured string art">
        {featuredProducts.map((product) => (
          <article className="shop-preview-card" key={product.name}>
            <Link
              className="shop-preview-image"
              href="/ecommerce"
              aria-label={`View ${product.name} in the online shop`}
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 700px) 90vw, 33vw"
              />
            </Link>
            <div className="shop-preview-info">
              <div>
                <h2>{product.name}</h2>
                <p>{product.description}</p>
              </div>
              <Link href="/ecommerce" aria-label={`Shop ${product.name}`}>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        ))}
      </section>

      <div className="shop-custom-note">
        <p>Have an idea of your own? We’d love to hear it.</p>
        <Link href="/contact">Start a conversation <span aria-hidden="true">→</span></Link>
      </div>
    </div>
  </div>
);

export default Shop;
