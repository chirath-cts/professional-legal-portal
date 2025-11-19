import { useState, useEffect } from 'react';
import { Container, Typography, Box, Grid, Card, CardContent, CardMedia, Rating, Chip, Button, TextField, MenuItem, InputAdornment, Paper } from '@mui/material';
import { LocationOn, School, Language, Search, FilterList, CheckCircle } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { supabase, Lawyer } from '../lib/supabase';

export default function Services() {
  const [lawyers, setLawyers] = useState<Lawyer[]>([]);
  const [filteredLawyers, setFilteredLawyers] = useState<Lawyer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('All');
  const navigate = useNavigate();

  useEffect(() => {
    loadLawyers();
  }, []);

  useEffect(() => {
    filterLawyers();
  }, [searchTerm, selectedSpecialization, lawyers]);

  const loadLawyers = async () => {
    try {
      const { data, error } = await supabase
        .from('lawyers')
        .select('*, profiles(*)')
        .order('rating', { ascending: false });

      if (error) throw error;
      setLawyers(data || []);
      setFilteredLawyers(data || []);
    } catch (error) {
      console.error('Error loading lawyers:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterLawyers = () => {
    let filtered = [...lawyers];

    if (searchTerm) {
      filtered = filtered.filter(
        (lawyer) =>
          lawyer.profiles?.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          lawyer.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
          lawyer.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedSpecialization !== 'All') {
      filtered = filtered.filter((lawyer) => lawyer.specialization === selectedSpecialization);
    }

    setFilteredLawyers(filtered);
  };

  const specializations = ['All', ...Array.from(new Set(lawyers.map((l) => l.specialization)))];

  return (
    <Box>
      <Box
        sx={{
          position: 'relative',
          background: 'linear-gradient(135deg, #002846 0%, #004d7a 100%)',
          color: 'white',
          py: 12,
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
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 800, textAlign: 'center', mb: 2 }}>
            Find Medical Experts
          </Typography>
          <Typography variant="h6" sx={{ textAlign: 'center', opacity: 0.95, maxWidth: '700px', mx: 'auto', lineHeight: 1.6 }}>
            Browse through our network of verified medical professionals and find the perfect match for your needs
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Paper
          elevation={3}
          sx={{
            p: 3,
            mb: 5,
            borderRadius: '16px',
            border: '1px solid #e0e0e0',
          }}
        >
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <TextField
                fullWidth
                placeholder="Search by name, specialization, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search sx={{ color: '#002846', fontSize: 28 }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '12px',
                    '&:hover fieldset': {
                      borderColor: '#ff5900',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#ff5900',
                    },
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                select
                value={selectedSpecialization}
                onChange={(e) => setSelectedSpecialization(e.target.value)}
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <FilterList sx={{ color: '#002846' }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '12px',
                    '&:hover fieldset': {
                      borderColor: '#ff5900',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#ff5900',
                    },
                  },
                }}
              >
                {specializations.map((spec) => (
                  <MenuItem key={spec} value={spec}>
                    {spec}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
        </Paper>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#002846' }}>
            {filteredLawyers.length === 0 ? 'No lawyers found' : `${filteredLawyers.length} ${filteredLawyers.length === 1 ? 'Lawyer' : 'Lawyers'} Available`}
          </Typography>
          {filteredLawyers.length > 0 && (
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Sorted by rating
            </Typography>
          )}
        </Box>

        {loading ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary">Loading lawyers...</Typography>
          </Box>
        ) : (
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 3,
            }}
          >
            {filteredLawyers.map((lawyer) => (
              <Card
                key={lawyer.id}
                sx={{
                  width: 280,
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: '16px',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  border: '1px solid #e0e0e0',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 40px rgba(255, 89, 0, 0.2)',
                    borderColor: '#ff5900',
                  },
                }}
              >
                <Box sx={{ position: 'relative' }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={lawyer.image_url}
                    alt={lawyer.profiles?.full_name}
                    sx={{ objectFit: 'cover' }}
                  />
                  <Chip
                    icon={<CheckCircle sx={{ color: 'white !important', fontSize: 14 }} />}
                    label="Verified"
                    size="small"
                    sx={{
                      position: 'absolute',
                      top: 12,
                      right: 12,
                      backgroundColor: '#4caf50',
                      color: 'white',
                      fontWeight: 600,
                      fontSize: '0.7rem',
                      height: '24px',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                    }}
                  />
                </Box>
                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2.5 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 0.5, color: '#002846', fontSize: '1rem' }}>
                    {lawyer.profiles?.full_name}
                  </Typography>
                  <Chip
                    label={lawyer.specialization}
                    size="small"
                    sx={{ mb: 1.5, width: 'fit-content', backgroundColor: '#002846', color: 'white', fontWeight: 600, fontSize: '0.7rem', height: '22px' }}
                  />
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                    <Rating value={lawyer.rating} precision={0.1} readOnly size="small" sx={{ color: '#ff5900', fontSize: '1rem' }} />
                    <Typography variant="caption" sx={{ ml: 0.5, fontWeight: 700, color: '#002846' }}>
                      {lawyer.rating}
                    </Typography>
                    <Typography variant="caption" sx={{ ml: 0.3, color: 'text.secondary', fontSize: '0.7rem' }}>
                      ({lawyer.total_reviews})
                    </Typography>
                  </Box>
                  <Typography variant="caption" sx={{ mb: 1.5, color: 'text.secondary', flexGrow: 1, lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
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
                  <Box sx={{ pt: 1.5, borderTop: '2px solid #f5f5f5' }}>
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
                          py: 0.5,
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
                        onClick={() => navigate(`/book/${lawyer.id}`)}
                        sx={{
                          backgroundColor: '#ff5900',
                          fontWeight: 700,
                          borderRadius: '8px',
                          fontSize: '0.75rem',
                          py: 0.5,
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
        )}

        {filteredLawyers.length === 0 && !loading && (
          <Paper
            elevation={0}
            sx={{
              textAlign: 'center',
              py: 10,
              borderRadius: '20px',
              border: '2px dashed #e0e0e0',
              backgroundColor: '#f8f9fa',
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#002846', mb: 2 }}>
              No Lawyers Found
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Try adjusting your search criteria or filters
            </Typography>
            <Button
              variant="contained"
              onClick={() => {
                setSearchTerm('');
                setSelectedSpecialization('All');
              }}
              sx={{
                backgroundColor: '#ff5900',
                fontWeight: 700,
                px: 4,
                '&:hover': {
                  backgroundColor: '#cc4700',
                },
              }}
            >
              Clear Filters
            </Button>
          </Paper>
        )}
      </Container>
    </Box>
  );
}
