import { useEffect } from 'react';
import { useRouter } from '@/router';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HomePage } from '@/pages/HomePage';
import { BooksPage } from '@/pages/BooksPage';
import { BookDetailPage } from '@/pages/BookDetailPage';
import { UniversesPage } from '@/pages/UniversesPage';
import { UniverseDetailPage } from '@/pages/UniverseDetailPage';
import { CharactersPage } from '@/pages/CharactersPage';
import { CharacterDetailPage } from '@/pages/CharacterDetailPage';
import { GalleryPage } from '@/pages/GalleryPage';
import { AuthorPage } from '@/pages/AuthorPage';
import { NewsPage } from '@/pages/NewsPage';
import { ContactPage } from '@/pages/ContactPage';
import { FanSectionPage } from '@/pages/FanSectionPage';
import { ShopPage } from '@/pages/ShopPage';

const pageTitles: Record<string, string> = {
  home: 'Vintervale — The Official Home of the Vintervale Universe',
  books: 'Books — The Vintervale Universe',
  book: 'Book — The Vintervale Universe',
  universes: 'Universes & Series — The Vintervale Universe',
  universe: 'Universe — The Vintervale Universe',
  characters: 'Characters — The Vintervale Universe',
  character: 'Character — The Vintervale Universe',
  gallery: 'Gallery — The Vintervale Universe',
  author: 'Martin Wett — Creator of The Vintervale Universe',
  news: 'News & Updates — The Vintervale Universe',
  'fan-section': 'Fan Section — The Vintervale Universe',
  contact: 'Contact — The Vintervale Universe',
  shop: 'Vintervale Store',
};

function App() {
  const route = useRouter();

  useEffect(() => {
    document.title = pageTitles[route.name] ?? 'The Vintervale Universe';
  }, [route]);

  let page: React.ReactNode;
  switch (route.name) {
    case 'home':
      page = <HomePage />;
      break;
    case 'books':
      page = <BooksPage />;
      break;
    case 'book':
      page = <BookDetailPage bookId={route.id} />;
      break;
    case 'universes':
      page = <UniversesPage />;
      break;
    case 'universe':
      page = <UniverseDetailPage universeId={route.id} section={route.section} />;
      break;
    case 'characters':
      page = <CharactersPage />;
      break;
    case 'character':
      page = <CharacterDetailPage characterId={route.id} />;
      break;
    case 'gallery':
      page = <GalleryPage />;
      break;
    case 'author':
      page = <AuthorPage />;
      break;
    case 'news':
      page = <NewsPage />;
      break;
    case 'fan-section':
      page = <FanSectionPage />;
      break;
    case 'contact':
      page = <ContactPage />;
      break;
    case 'shop':
      page = <ShopPage />;
      break;
    default:
      page = <HomePage />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{page}</main>
      <Footer />
    </div>
  );
}

export default App;
