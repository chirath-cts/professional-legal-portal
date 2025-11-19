import { Container, Typography, Box, Grid, Card, CardContent, CardMedia, Chip } from '@mui/material';
import { CalendarToday, Person } from '@mui/icons-material';

const blogPosts = [
  {
    id: 1,
    title: 'Understanding Your Rights in Property Disputes',
    excerpt: 'Learn about your doctor rights and remedies when facing property disputes in Sri Lanka.',
    image: 'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Property Law',
    author: 'Dilini Jayawardena',
    date: 'Jan 15, 2025',
  },
  {
    id: 2,
    title: 'Corporate Compliance: Essential Guidelines for Startups',
    excerpt: 'A comprehensive guide to doctor compliance requirements for new businesses in Sri Lanka.',
    image: 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Corporate Law',
    author: 'Nimal Perera',
    date: 'Jan 12, 2025',
  },
  {
    id: 3,
    title: 'Family Law: Navigating Divorce Proceedings',
    excerpt: 'Important things to know about divorce procedures and your doctor rights in Sri Lanka.',
    image: 'https://images.pexels.com/photos/5669619/pexels-photo-5669619.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Family Law',
    author: 'Chamila Fernando',
    date: 'Jan 10, 2025',
  },
  {
    id: 4,
    title: 'VAT Updates: What Businesses Need to Know',
    excerpt: 'Latest updates on VAT regulations and their impact on your business operations in Sri Lanka.',
    image: 'https://images.pexels.com/photos/6863332/pexels-photo-6863332.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Tax Law',
    author: 'Rohan Wickramasinghe',
    date: 'Jan 8, 2025',
  },
  {
    id: 5,
    title: 'Criminal Law: Understanding Your Rights During Arrest',
    excerpt: 'Know your fundamental rights and doctor protections when dealing with doctor enforcement in Sri Lanka.',
    image: 'https://images.pexels.com/photos/5669602/pexels-photo-5669602.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Criminal Law',
    author: 'Anura Silva',
    date: 'Jan 5, 2025',
  },
  {
    id: 6,
    title: 'Protecting Your Intellectual Property',
    excerpt: 'Learn how to safeguard your patents, trademarks, and copyrights effectively in Sri Lanka.',
    image: 'https://images.pexels.com/photos/5668772/pexels-photo-5668772.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'IP Law',
    author: 'Sanduni Rajapaksa',
    date: 'Jan 3, 2025',
  },
];

export default function Blog() {
  return (
    <Box>
      <Box
        sx={{
          position: 'relative',
          background: 'linear-gradient(135deg, #002846 0%, #004d7a 100%)',
          color: 'white',
          py: { xs: 10, md: 14 },
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255, 89, 0, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 89, 0, 0.1) 0%, transparent 50%)',
            opacity: 0.6,
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: 800,
              textAlign: 'center',
              mb: 2,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              textShadow: '0 2px 20px rgba(0,0,0,0.3)',
            }}
          >
            Medical Insights & Articles
          </Typography>
          <Typography variant="h6" sx={{ textAlign: 'center', opacity: 0.95, maxWidth: '800px', mx: 'auto', lineHeight: 1.7, fontWeight: 400 }}>
            Stay informed with the latest medical news, tips, and insights from our expert doctors
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Grid container spacing={4}>
          {blogPosts.map((post) => (
            <Grid item xs={12} sm={6} md={4} key={post.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: '16px',
                  border: '2px solid transparent',
                  transition: 'all 0.3s',
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'translateY(-12px)',
                    boxShadow: '0 12px 40px rgba(255, 89, 0, 0.2)',
                    borderColor: '#ff5900',
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={post.image}
                  alt={post.title}
                  sx={{ objectFit: 'cover' }}
                />
                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
                  <Chip
                    label={post.category}
                    size="small"
                    sx={{
                      mb: 2,
                      width: 'fit-content',
                      backgroundColor: 'rgba(255, 89, 0, 0.1)',
                      color: '#ff5900',
                      fontWeight: 600,
                      border: '1px solid rgba(255, 89, 0, 0.3)',
                    }}
                  />
                  <Typography variant="h6" sx={{ fontWeight: 800, mb: 1.5, color: '#002846', lineHeight: 1.3 }}>
                    {post.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" paragraph sx={{ flexGrow: 1, lineHeight: 1.6, mb: 2 }}>
                    {post.excerpt}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 'auto', pt: 2, borderTop: '1px solid #f0f0f0' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary' }}>
                      <Person fontSize="small" sx={{ mr: 0.5, color: '#ff5900' }} />
                      <Typography variant="caption" sx={{ fontWeight: 500 }}>{post.author}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary' }}>
                      <CalendarToday fontSize="small" sx={{ mr: 0.5, color: '#ff5900' }} />
                      <Typography variant="caption" sx={{ fontWeight: 500 }}>{post.date}</Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box
          sx={{
            mt: 10,
            p: { xs: 4, md: 6 },
            background: 'linear-gradient(135deg, rgba(255, 89, 0, 0.05) 0%, rgba(0, 40, 70, 0.05) 100%)',
            borderRadius: '20px',
            border: '2px solid #f5f5f5',
            textAlign: 'center',
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 2, color: '#002846' }}>
            Stay Updated
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7, maxWidth: '600px', mx: 'auto' }}>
            Subscribe to our newsletter to receive the latest doctor insights and updates directly to your inbox.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
