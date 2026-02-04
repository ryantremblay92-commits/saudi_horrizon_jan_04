import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Calendar, User, Share2, Clock } from 'lucide-react';
import { getNewsById, NewsItem, getNews } from '@/api/news';
import { LazyImage } from '@/components/LazyImage';
import { useToast } from '@/hooks/useToast';

export const NewsDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { toast } = useToast();
    const [newsItem, setNewsItem] = useState<NewsItem | null>(null);
    const [relatedNews, setRelatedNews] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadNewsDetail = async () => {
            if (!id) return;

            try {
                const [newsResponse, allNewsResponse] = await Promise.all([
                    getNewsById(id),
                    getNews(),
                ]);

                setNewsItem(newsResponse.news);

                // Get related news (excluding current article)
                const related = allNewsResponse.news
                    .filter(item => item._id !== id)
                    .slice(0, 3);
                setRelatedNews(related);
            } catch (error) {
                console.error('Error loading news detail:', error);
                toast({
                    title: 'Error',
                    description: 'Failed to load news article',
                    variant: 'destructive',
                });
                navigate('/news');
            } finally {
                setLoading(false);
            }
        };

        loadNewsDetail();
    }, [id, navigate, toast]);

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: newsItem?.title,
                text: newsItem?.excerpt,
                url: window.location.href,
            });
        } else {
            navigator.clipboard.writeText(window.location.href);
            toast({
                title: 'Link Copied',
                description: 'Article link copied to clipboard',
            });
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const estimateReadingTime = (content: string) => {
        const wordsPerMinute = 200;
        const words = content.split(/\s+/).length;
        const minutes = Math.ceil(words / wordsPerMinute);
        return minutes;
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-background py-8">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="animate-pulse space-y-4">
                        <div className="h-8 bg-slate-200 rounded w-3/4"></div>
                        <div className="h-64 bg-slate-200 rounded"></div>
                        <div className="space-y-2">
                            <div className="h-4 bg-slate-200 rounded"></div>
                            <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                            <div className="h-4 bg-slate-200 rounded w-4/6"></div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!newsItem) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h1 className="text-2xl font-bold mb-4">Article Not Found</h1>
                    <p className="text-muted-foreground mb-6">The news article you're looking for doesn't exist.</p>
                    <Button onClick={() => navigate('/news')}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to News
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-900 text-white py-8">
            <div className="max-w-4xl mx-auto px-4">
                {/* Breadcrumb */}
                <Breadcrumb className="mb-8">
                    <BreadcrumbList>
                        <BreadcrumbItem>
                            <BreadcrumbLink onClick={() => navigate('/')}>Home</BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbLink onClick={() => navigate('/news')}>News</BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbPage>{newsItem.title}</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>

                {/* Back Button */}
                <div className="mb-6">
                    <Button
                        variant="ghost"
                        onClick={() => navigate('/news')}
                        className="text-muted-foreground hover:text-foreground"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to News
                    </Button>
                </div>

                {/* Article Header */}
                <div className="mb-8">
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                            {newsItem.category}
                        </Badge>
                        <div className="flex items-center text-sm text-slate-600">
                            <Calendar className="w-4 h-4 mr-1" />
                            {formatDate(newsItem.date)}
                        </div>
                        <div className="flex items-center text-sm text-slate-600">
                            <User className="w-4 h-4 mr-1" />
                            {newsItem.author}
                        </div>
                        <div className="flex items-center text-sm text-slate-600">
                            <Clock className="w-4 h-4 mr-1" />
                            {estimateReadingTime(newsItem.content)} min read
                        </div>
                    </div>

                    <h1 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">
                        {newsItem.title}
                    </h1>

                    <p className="text-lg text-slate-600 mb-6">
                        {newsItem.excerpt}
                    </p>

                    <Button
                        variant="outline"
                        onClick={handleShare}
                        className="text-slate-600 border-slate-300 hover:bg-slate-50"
                    >
                        <Share2 className="w-4 h-4 mr-2" />
                        Share Article
                    </Button>
                </div>

                {/* Featured Image */}
                <div className="mb-8">
                    <div className="rounded-lg overflow-hidden shadow-lg">
                        <LazyImage
                            src={newsItem.image}
                            alt={newsItem.title}
                            className="w-full h-64 md:h-96 object-cover"
                        />
                    </div>
                </div>

                {/* Article Content */}
                <div className="prose prose-lg max-w-none mb-12">
                    <div
                        className="text-slate-700 leading-relaxed space-y-6"
                        dangerouslySetInnerHTML={{
                            __html: newsItem.content
                                .replace(/^# (.+)$/gm, '<h1 class="text-2xl font-bold mb-4 text-slate-900">$1</h1>')
                                .replace(/^## (.+)$/gm, '<h2 class="text-xl font-semibold mb-3 text-slate-900 mt-8">$1</h2>')
                                .replace(/^### (.+)$/gm, '<h3 class="text-lg font-medium mb-2 text-slate-900 mt-6">$1</h3>')
                                .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold">$1</strong>')
                                .replace(/\*(.+?)\*/g, '<em class="italic">$1</em>')
                                .replace(/^- (.+)$/gm, '<li class="ml-6 mb-1">$1</li>')
                                .replace(/(<li>.*<\/li>)/s, '<ul class="list-disc mb-4">$1</ul>')
                                .replace(/\n\n/g, '</p><p class="mb-4">')
                                .replace(/^(.+?)(?=<|$)/mg, '<p class="mb-4">$1</p>')
                                .replace(/<p class="mb-4"><\/p>/g, '')
                        }}
                    />
                </div>

                <Separator className="my-12" />

                {/* Related Articles */}
                {relatedNews.length > 0 && (
                    <div className="mb-12">
                        <h2 className="text-2xl font-bold mb-6">Related Articles</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {relatedNews.map((article) => (
                                <Card
                                    key={article._id}
                                    className="overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105"
                                    onClick={() => navigate(`/news/${article._id}`)}
                                >
                                    <div className="h-32 overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
                                        <LazyImage
                                            src={article.image}
                                            alt={article.title}
                                            className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                                        />
                                    </div>
                                    <CardContent className="p-4">
                                        <Badge variant="outline" className="mb-2 text-xs">
                                            {article.category}
                                        </Badge>
                                        <h3 className="font-semibold line-clamp-2 mb-2">
                                            {article.title}
                                        </h3>
                                        <p className="text-sm text-slate-600 line-clamp-2">
                                            {article.excerpt}
                                        </p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                )}

                {/* Navigation Footer */}
                <div className="text-center py-8">
                    <Button
                        onClick={() => navigate('/news')}
                        className="bg-blue-600 hover:bg-blue-700"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        View All News
                    </Button>
                </div>
            </div>
        </div>
    );
};
