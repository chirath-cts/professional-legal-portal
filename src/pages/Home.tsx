import { useState, useEffect, useRef } from 'react';
import { Container, Typography, Box, Card, CardContent, CardMedia, Rating, Chip, Button, IconButton, Grid, Paper, TextField, InputAdornment, Autocomplete } from '@mui/material';
import { Phone, LocationOn, KeyboardArrowLeft, KeyboardArrowRight, School, Language, Verified, AccessTime, Groups, Search, Star, CheckCircle } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { supabase, Lawyer } from '../lib/supabase';

export default function Home() {
  const [lawyers, setLawyers] = useState<Lawyer[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isPaused, setIsPaused] = useState(false);
  const navigate = useNavigate();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const autoScrollRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    loadLawyers();
  }, []);

  useEffect(() => {
    if (lawyers.length > 0 && !isPaused) {
      autoScrollRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev >= lawyers.length - 1 ? 0 : prev + 1));
      }, 4000);
    }

    return () => {
      if (autoScrollRef.current) {
        clearInterval(autoScrollRef.current);
      }
    };
  }, [lawyers, isPaused]);

  useEffect(() => {
    if (currentIndex >= 0 && currentIndex < lawyers.length) {
      scrollToCard(currentIndex);
    }
  }, [currentIndex]);

  const loadLawyers = async () => {
    try {
      const { data, error } = await supabase
        .from('lawyers')
        .select('*, profiles(*)')
        .order('rating', { ascending: false })
        .limit(6);

      if (error) throw error;
      console.log('Loaded lawyers:', data);
      setLawyers(data || []);
    } catch (error) {
      console.error('Error loading lawyers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleScrollLeft = () => {
    setIsPaused(true);
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
    setTimeout(() => setIsPaused(false), 10000);
  };

  const handleScrollRight = () => {
    setIsPaused(true);
    if (currentIndex < lawyers.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
    setTimeout(() => setIsPaused(false), 10000);
  };

  const scrollToCard = (index: number) => {
    const container = scrollContainerRef.current;
    if (container) {
      const cardWidth = 300;
      const gap = 24;
      container.scrollTo({
        left: index * (cardWidth + gap),
        behavior: 'smooth',
      });
    }
  };

  const handleBookConsultation = (lawyerId: string) => {
    navigate(`/book/${lawyerId}`);
  };

  const handleSearch = () => {
    navigate(`/services?search=${searchQuery}`);
  };

  return (
    <Box>
      <Box
        sx={{
          position: 'relative',
          background: 'linear-gradient(135deg, #002846 0%, #004d7a 100%)',
          color: 'white',
          py: { xs: 10, md: 18 },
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
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2.5rem', md: '4.5rem' },
                fontWeight: 800,
                mb: 2,
                textShadow: '0 2px 20px rgba(0,0,0,0.3)',
                lineHeight: 1.2,
              }}
            >
              Find Your Perfect
              <Box component="span" sx={{ display: 'block', color: '#ff5900' }}>
                Medical Expert
              </Box>
            </Typography>
            <Typography
              variant="h6"
              sx={{
                opacity: 0.95,
                maxWidth: '700px',
                mx: 'auto',
                fontWeight: 400,
                lineHeight: 1.6,
                mb: 5,
              }}
            >
              Connect with Sri Lanka's top-rated doctors instantly. Get expert medical consultation from verified professionals.
            </Typography>

            <Paper
              elevation={4}
              sx={{
                maxWidth: '800px',
                mx: 'auto',
                p: 1,
                borderRadius: '50px',
                background: 'white',
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              <Autocomplete
                freeSolo
                fullWidth
                options={lawyers.map((l) => l.profiles?.full_name || '')}
                value={searchQuery}
                onInputChange={(_, value) => setSearchQuery(value)}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="Search by doctor name, specialization, or city..."
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        border: 'none',
                        '& fieldset': { border: 'none' },
                        borderRadius: '50px',
                        pl: 2,
                      },
                    }}
                    InputProps={{
                      ...params.InputProps,
                      startAdornment: (
                        <InputAdornment position="start">
                          <Search sx={{ fontSize: 28, color: '#002846' }} />
                        </InputAdornment>
                      ),
                    }}
                  />
                )}
              />
              <Button
                variant="contained"
                size="large"
                onClick={handleSearch}
                sx={{
                  backgroundColor: '#ff5900',
                  color: 'white',
                  fontWeight: 700,
                  px: 5,
                  py: 1.8,
                  borderRadius: '50px',
                  whiteSpace: 'nowrap',
                  '&:hover': {
                    backgroundColor: '#cc4700',
                  },
                }}
              >
                Search
              </Button>
            </Paper>

          </Box>

          <Grid container spacing={3} sx={{ mt: 6, maxWidth: '900px', mx: 'auto', justifyContent: 'center' }}>
            {[
              { icon: <Verified sx={{ fontSize: 40 }} />, value: '500+', label: 'Verified Lawyers' },
              { icon: <Groups sx={{ fontSize: 40 }} />, value: '10,000+', label: 'Happy Clients' },
              { icon: <Star sx={{ fontSize: 40 }} />, value: '4.8/5', label: 'Average Rating' },
              { icon: <AccessTime sx={{ fontSize: 40 }} />, value: '24/7', label: 'Available Support' },
            ].map((stat, index) => (
              <Grid item xs={6} sm={3} key={index}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    textAlign: 'center',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '16px',
                    transition: 'transform 0.3s',
                    '&:hover': {
                      transform: 'translateY(-5px)',
                      backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    },
                  }}
                >
                  <Box sx={{ color: '#ff5900', mb: 1 }}>
                    {stat.icon}
                  </Box>
                  <Typography variant="h4" sx={{ fontWeight: 800, color: 'white', mb: 0.5 }}>
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.9)', fontWeight: 500 }}>
                    {stat.label}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ py: 10 }}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="h3" sx={{ fontWeight: 800, color: '#002846', mb: 2 }}>
            Top Rated Medical Experts
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
            Explore our verified professionals
          </Typography>
        </Box>

        {loading ? (
          <Typography align="center">Loading doctors...</Typography>
        ) : (
          <Box sx={{ position: 'relative' }}>
            <IconButton
              onClick={handleScrollLeft}
              disabled={currentIndex === 0}
              sx={{
                position: 'absolute',
                left: { xs: -10, md: -20 },
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 2,
                backgroundColor: '#ff5900',
                color: 'white',
                width: 56,
                height: 56,
                boxShadow: '0 4px 12px rgba(255, 89, 0, 0.4)',
                '&:hover': {
                  backgroundColor: '#cc4700',
                  transform: 'translateY(-50%) scale(1.1)',
                },
                '&.Mui-disabled': {
                  backgroundColor: '#e0e0e0',
                  color: '#9e9e9e',
                },
                transition: 'all 0.3s',
              }}
            >
              <KeyboardArrowLeft sx={{ fontSize: 32 }} />
            </IconButton>

            <IconButton
              onClick={handleScrollRight}
              disabled={currentIndex >= lawyers.length - 1}
              sx={{
                position: 'absolute',
                right: { xs: -10, md: -20 },
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 2,
                backgroundColor: '#ff5900',
                color: 'white',
                width: 56,
                height: 56,
                boxShadow: '0 4px 12px rgba(255, 89, 0, 0.4)',
                '&:hover': {
                  backgroundColor: '#cc4700',
                  transform: 'translateY(-50%) scale(1.1)',
                },
                '&.Mui-disabled': {
                  backgroundColor: '#e0e0e0',
                  color: '#9e9e9e',
                },
                transition: 'all 0.3s',
              }}
            >
              <KeyboardArrowRight sx={{ fontSize: 32 }} />
            </IconButton>

            <Box
              ref={scrollContainerRef}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              sx={{
                display: 'flex',
                gap: 3,
                overflowX: 'auto',
                overflowY: 'hidden',
                scrollBehavior: 'smooth',
                px: { xs: 2, md: 6 },
                py: 2,
                '&::-webkit-scrollbar': {
                  display: 'none',
                },
              }}
            >
              {lawyers.map((lawyer, index) => (
                <Card
                  key={lawyer.id}
                  sx={{
                    minWidth: 300,
                    maxWidth: 300,
                    flexShrink: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: '16px',
                    transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                    opacity: index === currentIndex ? 1 : 0.6,
                    transform: index === currentIndex ? 'scale(1.05)' : 'scale(0.95)',
                    border: index === currentIndex ? '3px solid #ff5900' : '1px solid #e0e0e0',
                    boxShadow: index === currentIndex ? '0 12px 40px rgba(255, 89, 0, 0.3)' : '0 2px 12px rgba(0,0,0,0.08)',
                    '&:hover': {
                      opacity: 1,
                      transform: 'scale(1.05)',
                      boxShadow: '0 12px 40px rgba(0, 40, 70, 0.2)',
                    },
                  }}
                >
                  <Box sx={{ position: 'relative' }}>
                    <CardMedia
                      component="img"
                      sx={{
                        height: 220,
                        objectFit: 'cover',
                      }}
                      image={lawyer.image_url}
                      alt={lawyer.profiles?.full_name || 'Lawyer'}
                    />
                    <Box
                      sx={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)',
                        color: 'white',
                        p: 2,
                      }}
                    >
                      <Typography variant="h6" sx={{ fontWeight: 800, fontSize: '1.1rem' }}>
                        {lawyer.profiles?.full_name || 'Lawyer Name'}
                      </Typography>
                    </Box>
                  </Box>
                  <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2.5 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1.5 }}>
                      <Box sx={{ flex: 1 }}>
                        <Chip
                          label={lawyer.specialization}
                          size="small"
                          sx={{ backgroundColor: '#002846', color: 'white', fontWeight: 600, fontSize: '0.7rem', height: '22px' }}
                        />
                      </Box>
                      <Chip
                        icon={<CheckCircle sx={{ color: 'white !important', fontSize: 14 }} />}
                        label="Verified"
                        size="small"
                        sx={{ backgroundColor: '#4caf50', color: 'white', fontWeight: 600, fontSize: '0.65rem', height: '22px' }}
                      />
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                      <Rating value={lawyer.rating} precision={0.1} readOnly size="small" sx={{ color: '#ff5900', fontSize: '1rem' }} />
                      <Typography variant="caption" sx={{ ml: 0.5, fontWeight: 700, color: '#002846' }}>
                        {lawyer.rating}
                      </Typography>
                      <Typography variant="caption" sx={{ ml: 0.3, color: 'text.secondary', fontSize: '0.7rem' }}>
                        ({lawyer.total_reviews})
                      </Typography>
                    </Box>

                    <Typography variant="caption" sx={{ mb: 1.5, color: 'text.secondary', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontSize: '0.8rem' }}>
                      {lawyer.bio}
                    </Typography>

                    <Box sx={{ mb: 1.5 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                        <LocationOn sx={{ fontSize: 14, mr: 0.5, color: '#ff5900' }} />
                        <Typography variant="caption" sx={{ fontWeight: 600, fontSize: '0.75rem' }}>{lawyer.location}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                        <School sx={{ fontSize: 14, mr: 0.5, color: '#ff5900' }} />
                        <Typography variant="caption" sx={{ fontWeight: 600, fontSize: '0.75rem' }}>{lawyer.experience_years} yrs exp</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Language sx={{ fontSize: 14, mr: 0.5, color: '#ff5900' }} />
                        <Typography variant="caption" sx={{ fontWeight: 600, fontSize: '0.75rem' }}>{lawyer.languages.slice(0, 2).join(', ')}</Typography>
                      </Box>
                    </Box>

                    <Box sx={{ pt: 1.5, borderTop: '2px solid #f5f5f5', mt: 'auto' }}>
                      <Typography variant="subtitle2" sx={{ color: '#002846', fontWeight: 800, mb: 1.5, fontSize: '1rem' }}>
                        LKR {lawyer.consultation_fee}
                        <Typography component="span" variant="caption" sx={{ color: 'text.secondary', ml: 0.5, fontSize: '0.7rem' }}>
                          / session
                        </Typography>
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button
                          variant="outlined"
                          size="small"
                          fullWidth
                          onClick={() => navigate(`/lawyer/${lawyer.id}`)}
                          sx={{
                            borderColor: '#002846',
                            color: '#002846',
                            fontWeight: 600,
                            borderRadius: '8px',
                            fontSize: '0.75rem',
                            py: 0.75,
                            '&:hover': {
                              borderColor: '#002846',
                              backgroundColor: 'rgba(0, 40, 70, 0.04)',
                            },
                          }}
                        >
                          View
                        </Button>
                        <Button
                          variant="contained"
                          size="small"
                          fullWidth
                          onClick={() => handleBookConsultation(lawyer.id)}
                          sx={{
                            backgroundColor: '#ff5900',
                            fontWeight: 700,
                            borderRadius: '8px',
                            fontSize: '0.75rem',
                            py: 0.75,
                            '&:hover': {
                              backgroundColor: '#cc4700',
                            },
                          }}
                        >
                          Book
                        </Button>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 4 }}>
              {lawyers.map((_, index) => (
                <Box
                  key={index}
                  onClick={() => {
                    setCurrentIndex(index);
                    setIsPaused(true);
                    setTimeout(() => setIsPaused(false), 10000);
                  }}
                  sx={{
                    width: currentIndex === index ? 40 : 12,
                    height: 12,
                    borderRadius: '6px',
                    backgroundColor: currentIndex === index ? '#ff5900' : '#e0e0e0',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    '&:hover': {
                      backgroundColor: currentIndex === index ? '#cc4700' : '#bdbdbd',
                    },
                  }}
                />
              ))}
            </Box>
          </Box>
        )}
      </Container>

      <Box sx={{ backgroundColor: '#f8f9fa', py: 10 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" align="center" sx={{ fontWeight: 800, mb: 2, color: '#002846' }}>
            Practice Areas
          </Typography>
          <Typography variant="body1" align="center" color="text.secondary" sx={{ mb: 6, fontSize: '1.1rem' }}>
            Expert doctor services across multiple domains
          </Typography>
          <Grid container spacing={3}>
            {[
              { name: 'Corporate Law', icon: '🏢', desc: 'Business & Commercial Medical Services' },
              { name: 'Family Law', icon: '👨‍👩‍👧', desc: 'Divorce, Custody & Matrimonial Issues' },
              { name: 'Criminal Law', icon: '⚖️', desc: 'Defense & Criminal Litigation' },
              { name: 'Property Law', icon: '🏠', desc: 'Real Estate & Property Disputes' },
              { name: 'Tax Law', icon: '💰', desc: 'GST, Income Tax & Compliance' },
              { name: 'IP Law', icon: '💡', desc: 'Patents, Trademarks & Copyrights' },
            ].map((area, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 4,
                    textAlign: 'center',
                    height: '100%',
                    border: '2px solid',
                    borderColor: 'transparent',
                    borderRadius: '20px',
                    transition: 'all 0.3s',
                    cursor: 'pointer',
                    '&:hover': {
                      transform: 'translateY(-12px)',
                      boxShadow: '0 12px 32px rgba(255, 89, 0, 0.2)',
                      borderColor: '#ff5900',
                    },
                  }}
                >
                  <Box sx={{ fontSize: '4rem', mb: 2 }}>{area.icon}</Box>
                  <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, color: '#002846' }}>
                    {area.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                    {area.desc}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box sx={{ py: 10, background: 'linear-gradient(135deg, #002846 0%, #004d7a 100%)', color: 'white' }}>
        <Container maxWidth="lg">
          <Typography variant="h3" align="center" sx={{ fontWeight: 800, mb: 2 }}>
            How It Works
          </Typography>
          <Typography variant="body1" align="center" sx={{ mb: 6, opacity: 0.9, maxWidth: '700px', mx: 'auto', fontSize: '1.1rem' }}>
            Three simple steps to connect with your doctor expert
          </Typography>
          <Grid container spacing={6} sx={{ maxWidth: '1000px', mx: 'auto', justifyContent: 'center' }}>
            {[
              { step: '1', title: 'Search & Select', desc: 'Browse through verified doctors and filter by specialization, location, and rating', icon: <Search sx={{ fontSize: 40 }} /> },
              { step: '2', title: 'Book Appointment', desc: 'Choose a convenient time slot from the doctor\'s available schedule', icon: <AccessTime sx={{ fontSize: 40 }} /> },
              { step: '3', title: 'Get Expert Help', desc: 'Connect with your doctor and receive professional medical consultation', icon: <CheckCircle sx={{ fontSize: 40 }} /> },
            ].map((item, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Box sx={{
                  textAlign: 'center',
                  px: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  height: '100%'
                }}>
                  <Box sx={{
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    backgroundColor: '#ff5900',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 3,
                    boxShadow: '0 8px 24px rgba(255, 89, 0, 0.3)',
                  }}>
                    {item.icon}
                  </Box>
                  <Typography variant="h5" sx={{ fontWeight: 800, mb: 2 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body1" sx={{ opacity: 0.9, lineHeight: 1.8, fontSize: '0.95rem', maxWidth: '280px' }}>
                    {item.desc}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
