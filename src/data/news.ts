export interface VintervaleNewsPost {
  id: string;
  title: string;
  date: string;
  category?: string;
  excerpt?: string;
  body?: string[];
  image?: string;
  imageAlt?: string;
}

/*
  VINTERVALE NEWS ARCHIVE

  This array is intentionally empty.

  Nothing is rendered on the News page until
  a real, approved announcement is added here.

  Future announcements will be added as objects
  inside this array.

  The News page automatically:

  - sorts announcements newest first
  - displays older announcements underneath
  - shows a maximum of 10 announcements per page
  - automatically creates pagination when needed
  - hides image space when an article has no image
  - allows each announcement to open as a full article
*/

export const newsPosts: VintervaleNewsPost[] = [
  {
    id: 'meet-sir-flopplesworth-the-third',
    title: 'Meet Sir Flopplesworth the Third',
    date: '2026-12-18',
    category: 'Character Spotlight',
    excerpt: 'Meet Floppy—the intelligent, articulate and unexpectedly formidable rabbit whose arrival changes Princess Seraphina’s carefully ordered world forever.',
    body: [
      'Sir Flopplesworth the Third—better known as Floppy—is no ordinary rabbit.',
      'Intelligent, articulate and unexpectedly formidable, he becomes both companion and challenge to Princess Seraphina Aurelia von Vintervale. His arrival changes her carefully ordered world forever.',
      'Discover Floppy and the characters shaping the expanding Vintervale Universe.',
      'The Official Home of the Vintervale Universe. Created by Martin Wett. Published and maintained by Wholebook Inc.',
    ],
    image: '/artwork/floppy-portrait.PNG',
    imageAlt: 'Sir Flopplesworth the Third, known as Floppy, standing in the enchanted Vintervale landscape',
  },
  {
    id: 'official-vintervale-facebook-page-live',
    title: 'The Official Vintervale Facebook Page Is Now Live',
    date: '2026-12-15',
    category: 'Official Announcement',
    excerpt: 'Follow the official Vintervale Facebook Page for new stories, character reveals, artwork, worldbuilding and universe announcements.',
    body: [
      'The official Vintervale Facebook Page is now live at facebook.com/Vintervale.',
      'Follow for new stories, character reveals, artwork, behind-the-scenes worldbuilding and official announcements from the Vintervale Universe.',
      'The Vintervale Universe was created by Martin Wett and is published and maintained by Wholebook Inc.',
    ],
  },
];

export function getNewsPostById(
  id: string,
): VintervaleNewsPost | undefined {
  return newsPosts.find(
    (post) => post.id === id,
  );
}

export function getRecentNews(
  limit?: number,
): VintervaleNewsPost[] {
  const sorted = [...newsPosts].sort(
    (a, b) =>
      new Date(b.date).getTime() -
      new Date(a.date).getTime(),
  );

  return typeof limit === 'number'
    ? sorted.slice(0, limit)
    : sorted;
}
