import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowRight } from 'lucide-react';
import { getNews, NewsItem, getEvents, Event } from '@/api/news';
import { useToast } from '@/hooks/useToast';

export const News: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [news, setNews] = useState<NewsItem[]>([]);
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [newsRes, eventsRes] = await Promise.all([
          getNews(),
          getEvents(),
        ]);
        setNews(newsRes.news);
        setEvents(eventsRes.events);
      } catch (error) {
        console.error('Error loading news:', error);
        toast({
          title: 'Error',
          description: 'Failed to load news and events',
          variant: 'destructive',
        });
      }
    };

    loadData();
  }, [toast]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-8">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink onClick={() => navigate('/')}>Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>News & Events</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className="text-3xl font-bold mb-8">News & Trade Fairs</h1>

        <Tabs defaultValue="news" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="news">News</TabsTrigger>
            <TabsTrigger value="events">Trade Fairs</TabsTrigger>
          </TabsList>

          {/* News Tab */}
          <TabsContent value="news" className="mt-8 space-y-6">
            {news.length > 0 && (
              <Card className="overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="h-64 md:h-auto overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
                    <img
                      src={news[0].image}
                      alt={news[0].title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col justify-between">
                    <div>
                      <Badge className="mb-3">{news[0].category}</Badge>
                      <h2 className="text-2xl font-bold mb-3">{news[0].title}</h2>
                      <p className="text-slate-600 mb-4">{news[0].excerpt}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        {news[0].date}
                      </span>
                      <Button
                        variant="ghost"
                        onClick={() => navigate(`/news/${news[0]._id}`)}
                      >
                        Read More
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {news.slice(1).map((item) => (
                <Card
                  key={item._id}
                  className="overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-lg"
                  onClick={() => navigate(`/news/${item._id}`)}
                >
                  <div className="h-48 overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">{item.category}</Badge>
                      <span className="text-xs text-muted-foreground">
                        {item.date}
                      </span>
                    </div>
                    <CardTitle className="line-clamp-2">{item.title}</CardTitle>
                    <CardDescription className="line-clamp-2">
                      {item.excerpt}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Events Tab */}
          <TabsContent value="events" className="mt-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {events.map((event) => (
                <Card key={event._id} className="overflow-hidden">
                  <div className="h-48 overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
                    <img
                      src={event.image}
                      alt={event.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle>{event.name}</CardTitle>
                    <CardDescription>
                      📅 {event.date} • 📍 {event.location}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-slate-600">{event.description}</p>
                    <div className="flex gap-2">
                      {event.registrationLink && (
                        <Button
                          className="flex-1 bg-blue-600 hover:bg-blue-700"
                          onClick={() =>
                            window.open(event.registrationLink, '_blank')
                          }
                        >
                          Register
                        </Button>
                      )}
                      <Button variant="outline" className="flex-1">
                        Add to Calendar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};