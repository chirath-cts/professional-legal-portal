import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Typography, Box, Card, CardContent, Grid, Button, Paper, Chip, Avatar, Alert, LinearProgress, Stack } from '@mui/material';
import { CalendarToday, AccessTime, CheckCircle, ArrowBack, Star, LocationOn, Work, Phone, Email, Verified } from '@mui/icons-material';
import { supabase, Lawyer } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
  '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM', '06:00 PM',
];

export default function BookConsultation() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const [lawyer, setLawyer] = useState<Lawyer | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (id) {
      loadLawyer();
      generateNextDays();
    }
  }, [id, user]);

  useEffect(() => {
    if (selectedDate) {
      loadBookedSlots();
    }
  }, [selectedDate]);

  const generateNextDays = () => {
    const today = new Date();
    today.setDate(today.getDate() + 1);
    setSelectedDate(today.toISOString().split('T')[0]);
  };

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
      setError('Failed to load lawyer information');
    } finally {
      setLoading(false);
    }
  };

  const loadBookedSlots = async () => {
    try {
      const { data, error } = await supabase
        .from('consultations')
        .select('time_slot')
        .eq('lawyer_id', id)
        .eq('date', selectedDate)
        .in('status', ['pending', 'confirmed']);

      if (error) throw error;
      setBookedSlots(data?.map(c => c.time_slot) || []);
    } catch (error) {
      console.error('Error loading booked slots:', error);
    }
  };

  const getNext7Days = () => {
    const days = [];
    for (let i = 1; i <= 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push({
        date: date.toISOString().split('T')[0],
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNum: date.getDate(),
        month: date.toLocaleDateString('en-US', { month: 'short' }),
      });
    }
    return days;
  };

  const handleBooking = async () => {
    if (!selectedDate || !selectedTimeSlot) {
      setError('Please select a date and time slot');
      return;
    }

    if (!profile) {
      setError('Please complete your profile');
      return;
    }

    setBooking(true);
    setError('');

    try {
      const { error } = await supabase
        .from('consultations')
        .insert([
          {
            user_id: profile.id,
            lawyer_id: id,
            date: selectedDate,
            time_slot: selectedTimeSlot,
            status: 'pending',
          },
        ]);

      if (error) throw error;

      setSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (error: any) {
      setError(error.message || 'Failed to book consultation');
    } finally {
      setBooking(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f5f7fa' }}>
        <Box sx={{ textAlign: 'center' }}>
          <LinearProgress sx={{ width: 200, mb: 2, mx: 'auto', '& .MuiLinearProgress-bar': { backgroundColor: '#ff5900' } }} />
          <Typography variant="h6" color="text.secondary">Loading consultation details...</Typography>
        </Box>
      </Box>
    );
  }

  if (!lawyer) {
    return (
      <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f7fa', py: 8 }}>
        <Container maxWidth="lg">
          <Paper sx={{ p: 6, textAlign: 'center', borderRadius: '16px' }}>
            <Typography variant="h5" sx={{ mb: 2, color: '#002846', fontWeight: 700 }}>Lawyer Not Found</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Unable to load lawyer information.
            </Typography>
            <Button variant="contained" onClick={() => navigate('/services')} sx={{ backgroundColor: '#ff5900', '&:hover': { backgroundColor: '#cc4700' } }}>
              Browse Lawyers
            </Button>
          </Paper>
        </Container>
      </Box>
    );
  }

  const days = getNext7Days();

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f7fa', pb: 6 }}>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #002846 0%, #004d7a 100%)',
          pt: 4,
          pb: 8,
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255, 89, 0, 0.1) 0%, transparent 50%)',
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Button
            startIcon={<ArrowBack />}
            onClick={() => navigate(-1)}
            sx={{
              color: 'white',
              mb: 3,
              fontWeight: 600,
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
              },
            }}
          >
            Back to Lawyers
          </Button>
          <Typography variant="h3" sx={{ fontWeight: 900, color: 'white', mb: 1 }}>
            Book Consultation
          </Typography>
          <Typography variant="h6" sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
            Schedule your appointment with {lawyer.profiles?.full_name}
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: -4, position: 'relative', zIndex: 2 }}>
        {success && (
          <Alert
            icon={<CheckCircle />}
            severity="success"
            sx={{
              mb: 3,
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(76, 175, 80, 0.2)',
              '& .MuiAlert-icon': {
                color: '#4caf50',
              },
            }}
          >
            Consultation booked successfully! Redirecting to dashboard...
          </Alert>
        )}

        {error && (
          <Alert
            severity="error"
            onClose={() => setError('')}
            sx={{
              mb: 3,
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(244, 67, 54, 0.2)',
            }}
          >
            {error}
          </Alert>
        )}

        <Card
          elevation={0}
          sx={{
            borderRadius: '16px',
            border: '1px solid #e0e0e0',
            overflow: 'hidden',
            mb: 3,
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
              <Box sx={{ position: 'relative' }}>
                <Avatar
                  src={lawyer.image_url}
                  sx={{
                    width: 100,
                    height: 100,
                    border: '4px solid #ff5900',
                    boxShadow: '0 4px 20px rgba(255, 89, 0, 0.3)',
                    fontSize: '2.5rem',
                    backgroundColor: '#ff5900',
                    fontWeight: 800,
                  }}
                >
                  {lawyer.profiles?.full_name?.charAt(0)}
                </Avatar>
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: -5,
                    right: -5,
                    backgroundColor: '#4caf50',
                    borderRadius: '50%',
                    p: 0.5,
                    border: '3px solid white',
                  }}
                >
                  <Verified sx={{ color: 'white', fontSize: 20 }} />
                </Box>
              </Box>

              <Box sx={{ flex: 1 }}>
                <Typography variant="h4" sx={{ fontWeight: 900, color: '#002846', mb: 1 }}>
                  {lawyer.profiles?.full_name}
                </Typography>
                <Chip
                  icon={<Work sx={{ color: 'white !important' }} />}
                  label={lawyer.specialization}
                  sx={{
                    backgroundColor: '#ff5900',
                    color: 'white',
                    fontWeight: 600,
                    mb: 2,
                  }}
                />
                <Grid container spacing={2}>
                  <Grid item xs={6} sm={3}>
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'block' }}>
                        Experience
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Work sx={{ color: '#ff5900', fontSize: 20 }} />
                        <Typography variant="h6" sx={{ fontWeight: 700, color: '#002846' }}>
                          {lawyer.experience_years} yrs
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'block' }}>
                        Rating
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Star sx={{ color: '#ffd700', fontSize: 20 }} />
                        <Typography variant="h6" sx={{ fontWeight: 700, color: '#002846' }}>
                          {lawyer.rating}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'block' }}>
                        Reviews
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#002846' }}>
                        {lawyer.total_reviews}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'block' }}>
                        Fee
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#ff5900' }}>
                        LKR {lawyer.consultation_fee}
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2 }}>
                  <LocationOn sx={{ color: '#ff5900', fontSize: 20 }} />
                  <Typography variant="body1" sx={{ fontWeight: 600, color: '#002846' }}>
                    {lawyer.location}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </CardContent>
        </Card>

        {selectedDate && selectedTimeSlot && (
          <Card
            elevation={0}
            sx={{
              borderRadius: '16px',
              border: '2px solid #4caf50',
              overflow: 'hidden',
              mb: 3,
              backgroundColor: '#e8f5e9',
            }}
          >
            <CardContent sx={{ p: 2.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CheckCircle sx={{ color: '#4caf50', fontSize: 28 }} />
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#2e7d32' }}>
                    Selected Appointment
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CalendarToday sx={{ color: '#4caf50' }} />
                    <Typography variant="body1" sx={{ fontWeight: 600, color: '#002846' }}>
                      {new Date(selectedDate).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <AccessTime sx={{ color: '#4caf50' }} />
                    <Typography variant="body1" sx={{ fontWeight: 600, color: '#002846' }}>
                      {selectedTimeSlot}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </CardContent>
          </Card>
        )}

        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card
              elevation={0}
              sx={{
                borderRadius: '16px',
                border: '1px solid #e0e0e0',
                overflow: 'hidden',
              }}
            >
              <Box
                sx={{
                  background: 'linear-gradient(90deg, #002846 0%, #004d7a 100%)',
                  p: 3,
                }}
              >
                <Typography variant="h5" sx={{ fontWeight: 800, color: 'white', display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CalendarToday /> Select Your Appointment
                </Typography>
              </Box>

              <CardContent sx={{ p: 4 }}>
                <Box sx={{ mb: 5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                    <CalendarToday sx={{ color: '#ff5900', fontSize: 28 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#002846' }}>
                      Choose a Date
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 2, overflowX: 'auto', pb: 2 }}>
                    {days.map((day) => (
                      <Paper
                        key={day.date}
                        elevation={0}
                        onClick={() => setSelectedDate(day.date)}
                        sx={{
                          minWidth: 110,
                          p: 2.5,
                          textAlign: 'center',
                          cursor: 'pointer',
                          border: selectedDate === day.date ? '3px solid #ff5900' : '2px solid #e0e0e0',
                          backgroundColor: selectedDate === day.date ? '#fff8f0' : 'white',
                          borderRadius: '16px',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-8px)',
                            boxShadow: '0 8px 24px rgba(255, 89, 0, 0.15)',
                            borderColor: '#ff5900',
                          },
                        }}
                      >
                        <Typography
                          variant="caption"
                          sx={{
                            fontWeight: 700,
                            color: selectedDate === day.date ? '#ff5900' : 'text.secondary',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px',
                          }}
                        >
                          {day.day}
                        </Typography>
                        <Typography
                          variant="h4"
                          sx={{
                            fontWeight: 900,
                            my: 1,
                            color: selectedDate === day.date ? '#ff5900' : '#002846',
                          }}
                        >
                          {day.dayNum}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 600,
                            color: selectedDate === day.date ? '#ff5900' : 'text.secondary',
                          }}
                        >
                          {day.month}
                        </Typography>
                      </Paper>
                    ))}
                  </Box>
                </Box>

                <Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                    <AccessTime sx={{ color: '#ff5900', fontSize: 28 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#002846' }}>
                      Choose a Time Slot
                    </Typography>
                  </Box>
                  <Grid container spacing={2}>
                    {timeSlots.map((slot) => {
                      const isBooked = bookedSlots.includes(slot);
                      const isSelected = selectedTimeSlot === slot;
                      return (
                        <Grid item xs={6} sm={4} md={3} key={slot}>
                          <Button
                            fullWidth
                            disabled={isBooked}
                            onClick={() => setSelectedTimeSlot(slot)}
                            sx={{
                              py: 2,
                              borderRadius: '12px',
                              border: isSelected ? '3px solid #ff5900' : '2px solid #e0e0e0',
                              backgroundColor: isSelected
                                ? '#fff8f0'
                                : isBooked
                                ? '#f5f5f5'
                                : 'white',
                              color: isSelected
                                ? '#ff5900'
                                : isBooked
                                ? '#9e9e9e'
                                : '#002846',
                              fontWeight: isSelected ? 800 : 600,
                              fontSize: '0.95rem',
                              transition: 'all 0.3s ease',
                              '&:hover': {
                                backgroundColor: isSelected
                                  ? '#fff8f0'
                                  : isBooked
                                  ? '#f5f5f5'
                                  : '#f8f9fa',
                                borderColor: isBooked ? '#e0e0e0' : '#ff5900',
                                transform: isBooked ? 'none' : 'translateY(-4px)',
                                boxShadow: isBooked
                                  ? 'none'
                                  : '0 6px 16px rgba(255, 89, 0, 0.15)',
                              },
                              '&.Mui-disabled': {
                                opacity: 0.5,
                                cursor: 'not-allowed',
                              },
                            }}
                            startIcon={
                              isSelected ? (
                                <CheckCircle sx={{ fontSize: '20px !important' }} />
                              ) : undefined
                            }
                          >
                            {slot}
                          </Button>
                        </Grid>
                      );
                    })}
                  </Grid>
                  <Box
                    sx={{
                      mt: 3,
                      p: 2,
                      backgroundColor: '#f8f9fa',
                      borderRadius: '12px',
                      display: 'flex',
                      gap: 3,
                      flexWrap: 'wrap',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box
                        sx={{
                          width: 16,
                          height: 16,
                          borderRadius: '4px',
                          backgroundColor: '#fff8f0',
                          border: '2px solid #ff5900',
                        }}
                      />
                      <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                        Selected
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box
                        sx={{
                          width: 16,
                          height: 16,
                          borderRadius: '4px',
                          backgroundColor: 'white',
                          border: '2px solid #e0e0e0',
                        }}
                      />
                      <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                        Available
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box
                        sx={{
                          width: 16,
                          height: 16,
                          borderRadius: '4px',
                          backgroundColor: '#f5f5f5',
                          border: '2px solid #e0e0e0',
                        }}
                      />
                      <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                        Booked
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    pt: 4,
                    mt: 4,
                    borderTop: '2px solid #e0e0e0',
                  }}
                >
                  <Box>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: 'block', mb: 0.5 }}>
                      Total Amount
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 900, color: '#002846' }}>
                      LKR {lawyer.consultation_fee}
                    </Typography>
                  </Box>
                  <Button
                    variant="contained"
                    size="large"
                    disabled={!selectedDate || !selectedTimeSlot || booking}
                    onClick={handleBooking}
                    sx={{
                      px: 5,
                      py: 1.8,
                      backgroundColor: '#ff5900',
                      color: 'white',
                      fontWeight: 700,
                      fontSize: '1rem',
                      borderRadius: '12px',
                      boxShadow: '0 4px 12px rgba(255, 89, 0, 0.3)',
                      '&:hover': {
                        backgroundColor: '#cc4700',
                        boxShadow: '0 6px 20px rgba(255, 89, 0, 0.4)',
                        transform: 'translateY(-2px)',
                      },
                      '&.Mui-disabled': {
                        backgroundColor: '#e0e0e0',
                        color: '#9e9e9e',
                      },
                      transition: 'all 0.3s ease',
                    }}
                    startIcon={booking ? undefined : <CheckCircle />}
                  >
                    {booking ? 'Booking...' : 'Confirm Booking'}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
