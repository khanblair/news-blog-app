import ArticleDetail from '@/components/article-detail';

export default function ArticlePage({ params }) {
  return <ArticleDetail articleId={params.id} />;
}

export async function generateMetadata({ params }) {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/articles/${params.id}`, {
      cache: 'no-store'
    });
    
    if (response.ok) {
      const data = await response.json();
      const article = data.article;
      
      return {
        title: `${article.title} - Right Media`,
        description: article.content.substring(0, 160) + '...',
        openGraph: {
          title: article.title,
          description: article.content.substring(0, 160) + '...',
          images: article.image_url ? [article.image_url] : [],
          type: 'article',
          publishedTime: article.published_at,
          authors: [article.author?.username || 'Right Media'],
        },
        twitter: {
          card: 'summary_large_image',
          title: article.title,
          description: article.content.substring(0, 160) + '...',
          images: article.image_url ? [article.image_url] : [],
        }
      };
    }
  } catch (error) {
    console.error('Error generating metadata:', error);
  }
  
  return {
    title: 'Article - Right Media',
    description: 'Read the latest news and updates on Right Media'
  };
}
