import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Typography, Box, Card, CardContent, Avatar, Chip, Button, Grid, Paper, Divider, TextField, IconButton, Stack, LinearProgress, Alert } from '@mui/material';
import { Person, Email, Phone, LocationOn, CalendarToday, Verified, Edit, Save, Cancel, Star, Work, Badge, Security, TrendingUp, CheckCircle } from '@mui/icons-material';
import { supabase, Profile, Lawyer } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export default function ProfilePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [lawyerProfile, setLawyerProfile] = useState<Lawyer | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
    location: '',
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    loadProfile();
  }, [user, navigate]);

  const loadProfile = async () => {
    if (!user) return;

    try {
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle();

      if (profileError) throw profileError;
      setProfile(profileData);

      if (profileData?.user_type === 'lawyer') {
        const { data: lawyerData, error: lawyerError } = await supabase
          .from('lawyers')
          .select('*')
          .eq('profile_id', user.id)
          .maybeSingle();

        if (lawyerError) throw lawyerError;
        setLawyerProfile(lawyerData);

        if (lawyerData) {
          setFormData({
            full_name: profileData?.full_name || '',
            phone: lawyerData.phone || '',
            location: lawyerData.location || '',
          });
        }
      } else {
        setFormData({
          full_name: profileData?.full_name || '',
          phone: '',
          location: '',
        });
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setEditing(true);
    setSaveSuccess(false);
  };

  const handleCancel = () => {
    setEditing(false);
    setSaveSuccess(false);
    if (profile) {
      setFormData({
        full_name: profile.full_name,
        phone: lawyerProfile?.phone || '',
        location: lawyerProfile?.location || '',
      });
    }
  };

  const handleSave = async () => {
    if (!user || !profile) return;

    try {
      const { error: profileError } = await supabase
        .from('profiles')
        .update({
          full_name: formData.full_name,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);

      if (profileError) throw profileError;

      if (lawyerProfile) {
        const { error: lawyerError } = await supabase
          .from('lawyers')
          .update({
            phone: formData.phone,
            location: formData.location,
            updated_at: new Date().toISOString(),
          })
          .eq('profile_id', user.id);

        if (lawyerError) throw lawyerError;
      }

      setEditing(false);
      setSaveSuccess(true);
      loadProfile();
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile. Please try again.');
    }
  };

  if (loading) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8f9fa' }}>
        <Box sx={{ textAlign: 'center' }}>
          <LinearProgress sx={{ width: 200, mb: 2, mx: 'auto' }} />
          <Typography variant="h6" color="text.secondary">Loading profile...</Typography>
        </Box>
      </Box>
    );
  }

  if (!profile) {
    return (
      <Box sx={{ minHeight: '100vh', backgroundColor: '#f8f9fa', py: 8 }}>
        <Container maxWidth="lg">
          <Paper sx={{ p: 6, textAlign: 'center', borderRadius: '16px' }}>
            <Typography variant="h5" sx={{ mb: 2, color: '#002846', fontWeight: 700 }}>Profile Not Found</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Unable to load your profile information.
            </Typography>
            <Button variant="contained" onClick={() => navigate('/')} sx={{ backgroundColor: '#ff5900', '&:hover': { backgroundColor: '#cc4700' } }}>
              Return to Home
            </Button>
          </Paper>
        </Container>
      </Box>
    );
  }

  const getRoleBadgeColor = () => {
    switch (profile.user_role) {
      case 'admin':
        return { bg: '#ff5900', text: 'white' };
      case 'lawyer':
        return { bg: '#4caf50', text: 'white' };
      default:
        return { bg: '#2196f3', text: 'white' };
    }
  };

  const roleBadge = getRoleBadgeColor();

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f7fa', pb: 8 }}>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #002846 0%, #004d7a 100%)',
          pt: 6,
          pb: 12,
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
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Box sx={{ position: 'relative' }}>
                <Avatar
                  src={lawyerProfile?.image_url}
                  alt={profile.full_name}
                  sx={{
                    width: 120,
                    height: 120,
                    border: '4px solid white',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                    fontSize: '3rem',
                    backgroundColor: '#ff5900',
                    fontWeight: 800,
                  }}
                >
                  {profile.full_name.charAt(0).toUpperCase()}
                </Avatar>
                {profile.user_role === 'admin' && (
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 0,
                      right: 0,
                      backgroundColor: '#4caf50',
                      borderRadius: '50%',
                      p: 0.5,
                      border: '3px solid white',
                    }}
                  >
                    <Verified sx={{ color: 'white', fontSize: 28 }} />
                  </Box>
                )}
              </Box>
              <Box>
                <Typography variant="h3" sx={{ fontWeight: 900, color: 'white', mb: 1 }}>
                  {profile.full_name}
                </Typography>
                <Typography variant="body1" sx={{ color: 'rgba(255, 255, 255, 0.8)', mb: 1.5 }}>
                  {profile.email}
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap">
                  <Chip
                    icon={<Security sx={{ color: 'white !important' }} />}
                    label={profile.user_role?.toUpperCase() || 'USER'}
                    sx={{
                      backgroundColor: roleBadge.bg,
                      color: roleBadge.text,
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      px: 1,
                    }}
                  />
                  {lawyerProfile && (
                    <>
                      <Chip
                        icon={<Work sx={{ color: 'white !important' }} />}
                        label={lawyerProfile.specialization}
                        sx={{
                          backgroundColor: 'rgba(255, 255, 255, 0.2)',
                          color: 'white',
                          fontWeight: 600,
                          backdropFilter: 'blur(10px)',
                        }}
                      />
                      <Chip
                        icon={<Star sx={{ color: '#ffd700 !important' }} />}
                        label={`${lawyerProfile.rating} Rating`}
                        sx={{
                          backgroundColor: 'rgba(255, 255, 255, 0.2)',
                          color: 'white',
                          fontWeight: 600,
                          backdropFilter: 'blur(10px)',
                        }}
                      />
                    </>
                  )}
                </Stack>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: -8, position: 'relative', zIndex: 2 }}>
        {saveSuccess && (
          <Alert
            icon={<CheckCircle />}
            severity="success"
            sx={{ mb: 3, borderRadius: '12px', boxShadow: '0 4px 12px rgba(76, 175, 80, 0.2)' }}
          >
            Profile updated successfully!
          </Alert>
        )}

        <Grid container spacing={3}>
          <Grid item xs={12} lg={8}>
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
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Typography variant="h5" sx={{ fontWeight: 800, color: 'white', display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Person /> Personal Information
                </Typography>
                {!editing ? (
                  <Button
                    variant="contained"
                    startIcon={<Edit />}
                    onClick={handleEdit}
                    sx={{
                      backgroundColor: '#ff5900',
                      '&:hover': {
                        backgroundColor: '#cc4700',
                      },
                    }}
                  >
                    Edit Profile
                  </Button>
                ) : (
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                      variant="outlined"
                      startIcon={<Cancel />}
                      onClick={handleCancel}
                      sx={{
                        color: 'white',
                        borderColor: 'white',
                        '&:hover': {
                          borderColor: 'white',
                          backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        },
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="contained"
                      startIcon={<Save />}
                      onClick={handleSave}
                      sx={{
                        backgroundColor: '#ff5900',
                        '&:hover': {
                          backgroundColor: '#cc4700',
                        },
                      }}
                    >
                      Save
                    </Button>
                  </Box>
                )}
              </Box>

              <CardContent sx={{ p: 4 }}>
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    {editing ? (
                      <TextField
                        fullWidth
                        label="Full Name"
                        value={formData.full_name}
                        onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            '&.Mui-focused fieldset': {
                              borderColor: '#ff5900',
                            },
                          },
                        }}
                      />
                    ) : (
                      <Box
                        sx={{
                          p: 3,
                          backgroundColor: '#f8f9fa',
                          borderRadius: '12px',
                          border: '2px solid #e0e0e0',
                          transition: 'all 0.3s',
                          '&:hover': {
                            borderColor: '#ff5900',
                            boxShadow: '0 4px 12px rgba(255, 89, 0, 0.1)',
                          },
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Box
                            sx={{
                              p: 1.5,
                              backgroundColor: '#ff5900',
                              borderRadius: '12px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <Person sx={{ color: 'white', fontSize: 28 }} />
                          </Box>
                          <Box>
                            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                              Full Name
                            </Typography>
                            <Typography variant="h6" sx={{ fontWeight: 700, color: '#002846' }}>
                              {profile.full_name}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    )}
                  </Grid>

                  <Grid item xs={12}>
                    <Box
                      sx={{
                        p: 3,
                        backgroundColor: '#f8f9fa',
                        borderRadius: '12px',
                        border: '2px solid #e0e0e0',
                        transition: 'all 0.3s',
                        '&:hover': {
                          borderColor: '#ff5900',
                          boxShadow: '0 4px 12px rgba(255, 89, 0, 0.1)',
                        },
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Box
                          sx={{
                            p: 1.5,
                            backgroundColor: '#ff5900',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Email sx={{ color: 'white', fontSize: 28 }} />
                        </Box>
                        <Box>
                          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                            Email Address
                          </Typography>
                          <Typography variant="h6" sx={{ fontWeight: 700, color: '#002846' }}>
                            {profile.email}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  </Grid>

                  {lawyerProfile && (
                    <>
                      <Grid item xs={12} sm={6}>
                        {editing ? (
                          <TextField
                            fullWidth
                            label="Phone Number"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                '&.Mui-focused fieldset': {
                                  borderColor: '#ff5900',
                                },
                              },
                            }}
                          />
                        ) : (
                          <Box
                            sx={{
                              p: 3,
                              backgroundColor: '#f8f9fa',
                              borderRadius: '12px',
                              border: '2px solid #e0e0e0',
                              transition: 'all 0.3s',
                              '&:hover': {
                                borderColor: '#ff5900',
                                boxShadow: '0 4px 12px rgba(255, 89, 0, 0.1)',
                              },
                            }}
                          >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                              <Box
                                sx={{
                                  p: 1.5,
                                  backgroundColor: '#ff5900',
                                  borderRadius: '12px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                <Phone sx={{ color: 'white', fontSize: 28 }} />
                              </Box>
                              <Box>
                                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                                  Phone
                                </Typography>
                                <Typography variant="body1" sx={{ fontWeight: 700, color: '#002846' }}>
                                  {lawyerProfile.phone}
                                </Typography>
                              </Box>
                            </Box>
                          </Box>
                        )}
                      </Grid>

                      <Grid item xs={12} sm={6}>
                        {editing ? (
                          <TextField
                            fullWidth
                            label="Location"
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                '&.Mui-focused fieldset': {
                                  borderColor: '#ff5900',
                                },
                              },
                            }}
                          />
                        ) : (
                          <Box
                            sx={{
                              p: 3,
                              backgroundColor: '#f8f9fa',
                              borderRadius: '12px',
                              border: '2px solid #e0e0e0',
                              transition: 'all 0.3s',
                              '&:hover': {
                                borderColor: '#ff5900',
                                boxShadow: '0 4px 12px rgba(255, 89, 0, 0.1)',
                              },
                            }}
                          >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                              <Box
                                sx={{
                                  p: 1.5,
                                  backgroundColor: '#ff5900',
                                  borderRadius: '12px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                <LocationOn sx={{ color: 'white', fontSize: 28 }} />
                              </Box>
                              <Box>
                                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                                  Location
                                </Typography>
                                <Typography variant="body1" sx={{ fontWeight: 700, color: '#002846' }}>
                                  {lawyerProfile.location}
                                </Typography>
                              </Box>
                            </Box>
                          </Box>
                        )}
                      </Grid>
                    </>
                  )}
                </Grid>
              </CardContent>
            </Card>

            {lawyerProfile && (
              <Card
                elevation={0}
                sx={{
                  mt: 3,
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
                    <Work /> Professional Information
                  </Typography>
                </Box>

                <CardContent sx={{ p: 4 }}>
                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <Box
                        sx={{
                          p: 3,
                          backgroundColor: '#f8f9fa',
                          borderRadius: '12px',
                          border: '2px solid #e0e0e0',
                          textAlign: 'center',
                          transition: 'all 0.3s',
                          '&:hover': {
                            borderColor: '#ff5900',
                            transform: 'translateY(-4px)',
                            boxShadow: '0 8px 24px rgba(255, 89, 0, 0.15)',
                          },
                        }}
                      >
                        <TrendingUp sx={{ fontSize: 48, color: '#ff5900', mb: 1 }} />
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                          Experience
                        </Typography>
                        <Typography variant="h4" sx={{ fontWeight: 800, color: '#002846' }}>
                          {lawyerProfile.experience_years}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">years</Typography>
                      </Box>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <Box
                        sx={{
                          p: 3,
                          backgroundColor: '#f8f9fa',
                          borderRadius: '12px',
                          border: '2px solid #e0e0e0',
                          textAlign: 'center',
                          transition: 'all 0.3s',
                          '&:hover': {
                            borderColor: '#ff5900',
                            transform: 'translateY(-4px)',
                            boxShadow: '0 8px 24px rgba(255, 89, 0, 0.15)',
                          },
                        }}
                      >
                        <Star sx={{ fontSize: 48, color: '#ffd700', mb: 1 }} />
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                          Rating
                        </Typography>
                        <Typography variant="h4" sx={{ fontWeight: 800, color: '#002846' }}>
                          {lawyerProfile.rating}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          ({lawyerProfile.total_reviews} reviews)
                        </Typography>
                      </Box>
                    </Grid>

                    <Grid item xs={12}>
                      <Box
                        sx={{
                          p: 3,
                          backgroundColor: '#f8f9fa',
                          borderRadius: '12px',
                          border: '2px solid #e0e0e0',
                          transition: 'all 0.3s',
                          '&:hover': {
                            borderColor: '#ff5900',
                            boxShadow: '0 4px 12px rgba(255, 89, 0, 0.1)',
                          },
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Box
                            sx={{
                              p: 1.5,
                              backgroundColor: '#ff5900',
                              borderRadius: '12px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <Badge sx={{ color: 'white', fontSize: 28 }} />
                          </Box>
                          <Box>
                            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                              Bar Council ID
                            </Typography>
                            <Typography variant="h6" sx={{ fontWeight: 700, color: '#002846' }}>
                              {lawyerProfile.bar_council_id}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            )}
          </Grid>

          <Grid item xs={12} lg={4}>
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
                  <CalendarToday /> Account Details
                </Typography>
              </Box>

              <CardContent sx={{ p: 4 }}>
                <Stack spacing={3}>
                  <Box
                    sx={{
                      p: 3,
                      backgroundColor: '#f8f9fa',
                      borderRadius: '12px',
                      border: '2px solid #e0e0e0',
                    }}
                  >
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, mb: 1, display: 'block' }}>
                      Member Since
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#002846' }}>
                      {new Date(profile.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      p: 3,
                      backgroundColor: '#f8f9fa',
                      borderRadius: '12px',
                      border: '2px solid #e0e0e0',
                    }}
                  >
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, mb: 1, display: 'block' }}>
                      Last Updated
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#002846' }}>
                      {new Date(profile.updated_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      p: 3,
                      backgroundColor: '#f8f9fa',
                      borderRadius: '12px',
                      border: '2px solid #e0e0e0',
                    }}
                  >
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, mb: 1, display: 'block' }}>
                      Account Type
                    </Typography>
                    <Chip
                      label={profile.user_type?.toUpperCase()}
                      sx={{
                        backgroundColor: profile.user_type === 'lawyer' ? '#4caf50' : '#2196f3',
                        color: 'white',
                        fontWeight: 700,
                      }}
                    />
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
