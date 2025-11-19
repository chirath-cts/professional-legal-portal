import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Typography, Box, Card, CardContent, CardMedia, Rating, Chip, Button, Grid, Paper, Divider, Avatar, IconButton } from '@mui/material';
import { Phone, LocationOn, Email, School, Language, Gavel, CalendarToday, ArrowBack, Verified, Star, WorkspacePremium } from '@mui/icons-material';
import { supabase, Lawyer } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export default function LawyerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [lawyer, setLawyer] = useState<Lawyer | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadLawyer();
    }
  }, [id]);

  const loadLawyer = async () => {
    try {
      const { data, error } = await supabase
        .from('lawyers')
        .select('*, profiles(*)')
        .eq('id', id)
        .maybeSingle();

      if (error) throw error;
      setLawyer(data);
    } catch (error) {
      console.error('Error loading lawyer:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleConsultation = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate(`/book/${id}`);
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h6" color="text.secondary">Loading doctor details...</Typography>
        </Box>
      </Container>
    );
  }

  if (!lawyer) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Paper sx={{ p: 6, textAlign: 'center', borderRadius: '16px' }}>
          <Typography variant="h5" sx={{ mb: 2, color: '#002846', fontWeight: 700 }}>Doctor Not Found</Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            The doctor you're looking for doesn't exist or has been removed.
          </Typography>
          <Button variant="contained" onClick={() => navigate('/')} sx={{ backgroundColor: '#ff5900', '&:hover': { backgroundColor: '#cc4700' } }}>
            Return to Home
          </Button>
        </Paper>
      </Container>
    );
  }

  return (
    <Box sx={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #002846 0%, #004d7a 100%)',
          py: 6,
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255, 89, 0, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 89, 0, 0.1) 0%, transparent 50%)',
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <IconButton
            onClick={() => navigate(-1)}
            sx={{
              color: 'white',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              mb: 3,
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                transform: 'translateX(-5px)',
              },
              transition: 'all 0.3s',
            }}
          >
            <ArrowBack />
          </IconButton>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={3}>
              <Box sx={{ position: 'relative', display: 'inline-block' }}>
                <Avatar
                  src={lawyer.image_url}
                  alt={lawyer.profiles?.full_name}
                  sx={{
                    width: 200,
                    height: 200,
                    border: '6px solid white',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: 10,
                    right: 10,
                    backgroundColor: '#4caf50',
                    borderRadius: '50%',
                    p: 1,
                    border: '3px solid white',
                  }}
                >
                  <Verified sx={{ color: 'white', fontSize: 28 }} />
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={9}>
              <Typography variant="h3" sx={{ fontWeight: 800, color: 'white', mb: 1 }}>
                {lawyer.profiles?.full_name}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2, flexWrap: 'wrap' }}>
                <Chip
                  icon={<WorkspacePremium />}
                  label={lawyer.specialization}
                  sx={{
                    backgroundColor: '#ff5900',
                    color: 'white',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    height: '36px',
                  }}
                />
                <Chip
                  label={`${lawyer.experience_years} Years Experience`}
                  sx={{
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    color: 'white',
                    fontWeight: 600,
                    backdropFilter: 'blur(10px)',
                    height: '36px',
                  }}
                />
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Rating value={lawyer.rating} precision={0.1} readOnly size="large" sx={{ color: '#ff5900' }} />
                <Typography variant="h6" sx={{ ml: 1.5, color: 'white', fontWeight: 700 }}>
                  {lawyer.rating}
                </Typography>
                <Typography variant="body1" sx={{ ml: 1, color: 'rgba(255, 255, 255, 0.8)' }}>
                  ({lawyer.total_reviews} reviews)
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', color: 'white' }}>
                  <LocationOn sx={{ mr: 1 }} />
                  <Typography variant="body1">{lawyer.location}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', color: 'white' }}>
                  <Phone sx={{ mr: 1 }} />
                  <Typography variant="body1">{lawyer.phone}</Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={8}>
            <Paper
              elevation={0}
              sx={{
                p: 4,
                mb: 4,
                borderRadius: '16px',
                border: '1px solid #e0e0e0',
                transition: 'box-shadow 0.3s',
                '&:hover': {
                  boxShadow: '0 8px 24px rgba(0, 40, 70, 0.12)',
                },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Box
                  sx={{
                    width: 6,
                    height: 32,
                    backgroundColor: '#ff5900',
                    borderRadius: '3px',
                    mr: 2,
                  }}
                />
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#002846' }}>
                  About
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ lineHeight: 2, color: 'text.secondary', fontSize: '1.05rem' }}>
                {lawyer.bio}
              </Typography>
            </Paper>

            <Paper
              elevation={0}
              sx={{
                p: 4,
                mb: 4,
                borderRadius: '16px',
                border: '1px solid #e0e0e0',
                transition: 'box-shadow 0.3s',
                '&:hover': {
                  boxShadow: '0 8px 24px rgba(0, 40, 70, 0.12)',
                },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Box
                  sx={{
                    width: 6,
                    height: 32,
                    backgroundColor: '#ff5900',
                    borderRadius: '3px',
                    mr: 2,
                  }}
                />
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#002846' }}>
                  Professional Details
                </Typography>
              </Box>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      backgroundColor: '#f8f9fa',
                      borderRadius: '12px',
                      border: '2px solid #e0e0e0',
                      transition: 'all 0.3s',
                      '&:hover': {
                        borderColor: '#ff5900',
                        transform: 'translateY(-3px)',
                      },
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Box
                        sx={{
                          backgroundColor: '#ff5900',
                          borderRadius: '12px',
                          p: 1.5,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <School sx={{ color: 'white', fontSize: 28 }} />
                      </Box>
                    </Box>
                    <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 0.5 }}>
                      Experience
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#002846' }}>
                      {lawyer.experience_years} years
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      backgroundColor: '#f8f9fa',
                      borderRadius: '12px',
                      border: '2px solid #e0e0e0',
                      transition: 'all 0.3s',
                      '&:hover': {
                        borderColor: '#ff5900',
                        transform: 'translateY(-3px)',
                      },
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Box
                        sx={{
                          backgroundColor: '#002846',
                          borderRadius: '12px',
                          p: 1.5,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Gavel sx={{ color: 'white', fontSize: 28 }} />
                      </Box>
                    </Box>
                    <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 0.5 }}>
                      Bar Council ID
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#002846' }}>
                      {lawyer.bar_council_id}
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Language sx={{ mr: 2, color: '#ff5900', fontSize: 32 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#002846' }}>
                      Languages
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                    {lawyer.languages.map((lang) => (
                      <Chip
                        key={lang}
                        label={lang}
                        sx={{
                          backgroundColor: '#002846',
                          color: 'white',
                          fontWeight: 600,
                          fontSize: '0.9rem',
                          '&:hover': {
                            backgroundColor: '#004d7a',
                          },
                        }}
                      />
                    ))}
                  </Box>
                </Grid>
              </Grid>
            </Paper>

            <Paper
              elevation={0}
              sx={{
                p: 4,
                borderRadius: '16px',
                border: '1px solid #e0e0e0',
                transition: 'box-shadow 0.3s',
                '&:hover': {
                  boxShadow: '0 8px 24px rgba(0, 40, 70, 0.12)',
                },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Box
                  sx={{
                    width: 6,
                    height: 32,
                    backgroundColor: '#ff5900',
                    borderRadius: '3px',
                    mr: 2,
                  }}
                />
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#002846' }}>
                  Education & Qualifications
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ lineHeight: 2, color: 'text.secondary', fontSize: '1.05rem' }}>
                {lawyer.education}
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card
              elevation={0}
              sx={{
                position: 'sticky',
                top: 100,
                borderRadius: '16px',
                border: '2px solid #e0e0e0',
                overflow: 'hidden',
              }}
            >
              <Box
                sx={{
                  background: 'linear-gradient(135deg, #002846 0%, #004d7a 100%)',
                  p: 3,
                  textAlign: 'center',
                }}
              >
                <Typography variant="h4" sx={{ fontWeight: 800, color: 'white', mb: 1 }}>
                  LKR {lawyer.consultation_fee?.toLocaleString()}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                  per consultation
                </Typography>
              </Box>
              <CardContent sx={{ p: 3 }}>
                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  onClick={handleConsultation}
                  startIcon={<CalendarToday />}
                  sx={{
                    backgroundColor: '#ff5900',
                    py: 1.5,
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    borderRadius: '12px',
                    textTransform: 'none',
                    boxShadow: '0 4px 12px rgba(255, 89, 0, 0.3)',
                    '&:hover': {
                      backgroundColor: '#cc4700',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 6px 16px rgba(255, 89, 0, 0.4)',
                    },
                    transition: 'all 0.3s',
                  }}
                >
                  Book Consultation
                </Button>
                <Divider sx={{ my: 3 }} />
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2, color: '#002846' }}>
                  Contact Information
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, p: 2, backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
                  <Phone sx={{ mr: 2, color: '#ff5900' }} />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{lawyer.phone}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, p: 2, backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
                  <Email sx={{ mr: 2, color: '#ff5900' }} />
                  <Typography variant="body2" sx={{ fontWeight: 600, wordBreak: 'break-word' }}>
                    {lawyer.profiles?.email}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', p: 2, backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
                  <LocationOn sx={{ mr: 2, color: '#ff5900' }} />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{lawyer.location}</Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
