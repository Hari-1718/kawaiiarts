import '../src/index.css';
import '../src/styles/global.css';
import '../src/styles/footer.css';
import '../src/styles/navbar.css';
import '../src/styles/AddressForm.css';
import '../src/styles/Blog.css';
import '../src/styles/Contact.css';
import '../src/styles/Gallery.css';
import '../src/styles/Shop.css';
import '../src/styles/home.css';
import AppShell from '../src/components/AppShell';

export const metadata = {
  title: 'Kawaiiarts | Handmade String Art',
  description: 'Personalised handmade string art, crafted with care for the people and moments you love.',
  icons: {
    icon: '/favicon-circle.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
