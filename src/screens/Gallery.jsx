import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import art1 from '../assets/gallery/art1.jpg';
import art2 from '../assets/gallery/art2.jpg';
import art3 from '../assets/gallery/art3.jpg';
import art4 from '../assets/gallery/art4.jpg';
import art5 from '../assets/gallery/art5.jpg';
import art6 from '../assets/gallery/art6.jpg';
import art7 from '../assets/gallery/art7.jpg';
import art8 from '../assets/gallery/art8.jpg';
import art9 from '../assets/gallery/art9.jpg';
import art10 from '../assets/gallery/art10.jpg';
import art11 from '../assets/gallery/art11.jpg';
import art12 from '../assets/gallery/art12.jpg';
import art13 from '../assets/gallery/art13.jpg';
import art14 from '../assets/gallery/art14.jpg';

const galleryItems = [
  { image: art10, alt: 'Colorful name string art on a leafy background', caption: 'A name, made to stand out' },
  { image: art4, alt: 'Personalized string art baby keepsake in blue', caption: 'A little one on the way' },
  { image: art5, alt: 'Handmade birthday string art on an easel', caption: 'A birthday worth remembering' },
  { image: art2, alt: 'Colorful birthday name string art', caption: 'Their name in every color' },
  { image: art11, alt: 'Bright, multicolored name string art', caption: 'Bright colors, personal details' },
  { image: art3, alt: 'Custom name string art with a photo', caption: 'A favorite photo, made personal' },
  { image: art1, alt: 'Custom string art birthday board', caption: 'A handmade birthday keepsake' },
  { image: art6, alt: 'Teacher appreciation string art design', caption: 'A thoughtful thank-you' },
  { image: art7, alt: 'Handmade teddy bear string art', caption: 'A soft spot for teddy bears' },
  { image: art8, alt: 'Fitness-themed custom string art', caption: 'Made for a favorite hobby' },
  { image: art9, alt: 'Personalized string art birth announcement', caption: 'A new arrival, celebrated' },
  { image: art12, alt: 'Birthday string art sign with colorful balloons', caption: 'A little more birthday color' },
  { image: art13, alt: 'Custom anniversary string art', caption: 'An anniversary made lasting' },
  { image: art14, alt: 'Handmade birthday string art name plaque', caption: 'A name plaque for their day' },
];

const Gallery = () => (
  <div className="gallery-wrapper">
    <header className="gallery-header">
      <div>
        <p className="gallery-eyebrow">The gallery</p>
        <h1>Made for moments worth keeping.</h1>
        <p>Names, milestones and little stories, brought to life in thread.</p>
      </div>
      <span className="gallery-count">{galleryItems.length} handmade pieces</span>
    </header>

    <div className="gallery-grid">
      {galleryItems.map(({ image, alt, caption }) => (
        <figure className="gallery-item" key={alt}>
          <Image src={image} alt={alt} sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw" />
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
    </div>

    <div className="gallery-order">
      <p>Have a person or occasion in mind?</p>
      <Link href="/contact">Tell us about your idea <span aria-hidden="true">↗</span></Link>
    </div>
  </div>
);

export default Gallery;
