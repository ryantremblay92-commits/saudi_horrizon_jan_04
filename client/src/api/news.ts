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

export const getNewsById = (id: string): Promise<{ news: NewsItem }> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const mockNews: NewsItem[] = [
        {
          _id: '1',
          title: 'New CAT 390F Excavator Launched',
          excerpt: 'CAT announces the latest generation of their flagship excavator...',
          content: `# New CAT 390F Excavator Launched

**Dubai, UAE - January 20, 2024** - Caterpillar Inc. has announced the launch of the new 390F excavator, featuring significant improvements in fuel efficiency, operator comfort, and advanced technology integration.

## Key Features

The 390F excavator comes equipped with:

- **Enhanced Fuel Efficiency**: Up to 15% better fuel economy compared to previous models
- **Advanced Hydraulics**: Improved hydraulic system for better performance and precision
- **Operator Comfort**: Redesigned cab with improved ergonomics and reduced noise levels
- **Technology Integration**: Cat Product Link™ Elite and VisionLink® connectivity
- **Safety Features**: Enhanced visibility and stability control systems

## Technical Specifications

- **Operating Weight**: 90,000 - 100,000 kg
- **Engine Power**: 447 kW (600 hp)
- **Bucket Capacity**: 2.5 - 4.0 m³
- **Digging Depth**: Up to 7.5 meters

## Market Impact

Industry analysts predict that the 390F will set new standards in the excavator market, offering contractors improved productivity and reduced operating costs. The enhanced fuel efficiency alone could save operators thousands of dollars annually in fuel expenses.

"The 390F represents our commitment to innovation and customer success," said Sarah Johnson, CAT's Product Manager. "We've listened to our customers and incorporated their feedback to create a machine that delivers exceptional performance while being cost-effective to operate."

## Availability

The CAT 390F excavator is now available through authorized CAT dealers worldwide, including Saudi Horizon's extensive network across the Middle East and beyond.

For more information about the CAT 390F or to schedule a demonstration, contact your local Saudi Horizon representative.`,
          image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&h=600&fit=crop',
          date: '2024-01-20',
          category: 'Product Launch',
          author: 'Industry News Team',
        },
        {
          _id: '2',
          title: 'Construction Equipment Market Growth',
          excerpt: 'Global construction equipment market expected to grow by 5% this year...',
          content: `# Construction Equipment Market Poised for 5% Growth in 2024

**Global Market Analysis - January 18, 2024** - The global construction equipment market is expected to experience steady growth of approximately 5% in 2024, driven by increased infrastructure spending and urbanization trends worldwide.

## Market Overview

According to the latest industry report, the construction equipment market is valued at approximately $200 billion globally, with heavy machinery representing the largest segment.

### Key Growth Drivers

1. **Infrastructure Development**: Governments worldwide are investing heavily in infrastructure projects
2. **Urbanization**: Rapid urbanization in developing economies is driving equipment demand
3. **Technological Advancements**: Adoption of smart machinery and automation
4. **Sustainability Focus**: Demand for fuel-efficient and eco-friendly equipment

## Regional Performance

- **Asia Pacific**: Expected 6.2% growth, led by China and India
- **Middle East**: 4.8% growth driven by UAE and Saudi infrastructure projects
- **North America**: 3.5% growth with focus on infrastructure repair
- **Europe**: 4.1% growth with emphasis on sustainable construction

## Equipment Categories

- **Excavators**: Largest segment with 25% market share
- **Loaders**: 18% market share, growing due to infrastructure projects
- **Cranes**: 15% market share, driven by high-rise construction
- **Compactors**: 12% market share, essential for road construction

## Industry Challenges

While growth prospects are positive, the industry faces several challenges:

- **Supply Chain Disruptions**: Continued impact from global supply chain issues
- **Raw Material Costs**: Rising costs affecting equipment pricing
- **Labor Shortages**: Skilled operator shortages in key markets
- **Regulatory Compliance**: Increasing environmental and safety regulations

## Future Outlook

Industry experts predict that technological innovation will play a crucial role in shaping the future of construction equipment. The integration of AI, IoT, and autonomous technologies is expected to revolutionize the industry.

Saudi Horizon remains committed to providing our customers with the latest equipment and technology solutions to meet these evolving market demands.`,
          image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&h=600&fit=crop',
          date: '2024-01-18',
          category: 'Market Analysis',
          author: 'Market Research Department',
        },
      ];

      const newsItem = mockNews.find(item => item._id === id);
      if (newsItem) {
        resolve({ news: newsItem });
      } else {
        reject(new Error('News article not found'));
      }
    }, 400);
  });
};
