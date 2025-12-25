// Description: Get news and trade fairs
// Endpoint: GET /api/news, GET /api/events
// Request: {}
// Response: { news: Array<NewsItem>, events: Array<Event> }

export interface NewsItem {
  _id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  category: string;
  author: string;
}

export interface Event {
  _id: string;
  name: string;
  date: string;
  location: string;
  image: string;
  description: string;
  registrationLink?: string;
}

export const getNews = (): Promise<{ news: NewsItem[] }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockNews: NewsItem[] = [
        {
          _id: '1',
          title: 'New CAT 390F Excavator Launched',
          excerpt: 'CAT announces the latest generation of their flagship excavator...',
          content: 'CAT has announced the launch of the new 390F excavator with improved fuel efficiency and advanced technology features.',
          image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=400&fit=crop',
          date: '2024-01-20',
          category: 'Product Launch',
          author: 'Industry News',
        },
        {
          _id: '2',
          title: 'Construction Equipment Market Growth',
          excerpt: 'Global construction equipment market expected to grow by 5% this year...',
          content: 'Market analysts predict strong growth in the construction equipment sector driven by infrastructure projects.',
          image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=400&fit=crop',
          date: '2024-01-18',
          category: 'Market Analysis',
          author: 'Market Research',
        },
      ];

      resolve({ news: mockNews });
    }, 400);
  });
};

export const getEvents = (): Promise<{ events: Event[] }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockEvents: Event[] = [
        {
          _id: '1',
          name: 'Middle East Construction Expo 2024',
          date: '2024-03-15',
          location: 'Dubai, UAE',
          image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=400&fit=crop',
          description: 'The largest construction equipment trade fair in the Middle East',
          registrationLink: 'https://example.com/register',
        },
        {
          _id: '2',
          name: 'Asia Pacific Construction Summit',
          date: '2024-04-10',
          location: 'Singapore',
          image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=400&fit=crop',
          description: 'Leading industry conference for construction professionals',
          registrationLink: 'https://example.com/register',
        },
      ];

      resolve({ events: mockEvents });
    }, 400);
  });
};