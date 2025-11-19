import { useState } from 'react';
import { Container, Paper, TextField, Button, Typography, Box, Alert, Grid, Card, CardContent, InputAdornment, IconButton, Fade, Chip } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Email, Lock, Person, Visibility, VisibilityOff, Login as LoginIcon, PersonAdd, Gavel, AccountBalance } from '@mui/icons-material';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [userType, setUserType] = useState<'user' | 'lawyer'>('user');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { signIn, signUp } = useAuth();

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError('');
    setSuccess('');
    setEmail('');
    setPassword('');
    setFullName('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    const { error } = await signIn(email, password);

    if (error) {
      setError(error.message || 'Failed to login');
      setLoading(false);
      return;
    }

    setSuccess('Login successful! Redirecting...');
    setTimeout(() => navigate('/'), 1000);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    if (!fullName || !email || !password) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    const { error } = await signUp(email, password, fullName, userType);

    if (error) {
      setError(error.message || 'Failed to register');
      setLoading(false);
      return;
    }

    setSuccess('Registration successful! Please login.');
    setTimeout(() => {
      setIsLogin(true);
      setEmail('');
      setPassword('');
      setFullName('');
      setLoading(false);
      setSuccess('');
    }, 2000);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #002846 0%, #004d7a 50%, #ff5900 100%)',
        display: 'flex',
        alignItems: 'center',
        py: 4,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6} sx={{ display: { xs: 'none', md: 'block' } }}>
            <Fade in={true} timeout={1000}>
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Gavel sx={{ fontSize: 48, color: 'white', mr: 2 }} />
                  <Typography variant="h3" sx={{ fontWeight: 900, color: 'white' }}>
                    MedicalConnect
                  </Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700, color: 'white', mb: 3, lineHeight: 1.3 }}>
                  Connect with Sri Lanka's Top Medical Professionals
                </Typography>
                <Typography variant="h6" sx={{ color: 'rgba(255, 255, 255, 0.9)', mb: 4, lineHeight: 1.7 }}>
                  Access expert medical consultation, book appointments with experienced doctors, and get the medical support you need - all in one place.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <Chip
                    icon={<AccountBalance sx={{ color: 'white !important' }} />}
                    label="Verified Doctors"
                    sx={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', color: 'white', fontWeight: 600, backdropFilter: 'blur(10px)' }}
                  />
                  <Chip
                    icon={<Gavel sx={{ color: 'white !important' }} />}
                    label="Expert Medical Advice"
                    sx={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', color: 'white', fontWeight: 600, backdropFilter: 'blur(10px)' }}
                  />
                  <Chip
                    label="Secure Platform"
                    sx={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', color: 'white', fontWeight: 600, backdropFilter: 'blur(10px)' }}
                  />
                </Box>
              </Box>
            </Fade>
          </Grid>

          <Grid item xs={12} md={6}>
            <Fade in={true} timeout={1200}>
              <Paper
                elevation={24}
                sx={{
                  borderRadius: '24px',
                  overflow: 'hidden',
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
                }}
              >
                <Box
                  sx={{
                    background: 'linear-gradient(135deg, #002846 0%, #004d7a 100%)',
                    p: 4,
                    textAlign: 'center',
                  }}
                >
                  <Typography variant="h4" sx={{ fontWeight: 800, color: 'white', mb: 1 }}>
                    {isLogin ? 'Welcome Back' : 'Create Account'}
                  </Typography>
                  <Typography variant="body1" sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                    {isLogin ? 'Login to access your account' : 'Join our doctor community today'}
                  </Typography>
                </Box>

                <Box sx={{ p: 4 }}>
                  {error && (
                    <Alert severity="error" sx={{ mb: 3, borderRadius: '12px' }}>
                      {error}
                    </Alert>
                  )}
                  {success && (
                    <Alert severity="success" sx={{ mb: 3, borderRadius: '12px' }}>
                      {success}
                    </Alert>
                  )}

                  {isLogin ? (
                    <Box component="form" onSubmit={handleLogin}>
                      <TextField
                        fullWidth
                        label="Email Address"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        margin="normal"
                        required
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Email sx={{ color: '#ff5900' }} />
                            </InputAdornment>
                          ),
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            '&:hover fieldset': {
                              borderColor: '#ff5900',
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: '#ff5900',
                            },
                          },
                        }}
                      />
                      <TextField
                        fullWidth
                        label="Password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        margin="normal"
                        required
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Lock sx={{ color: '#ff5900' }} />
                            </InputAdornment>
                          ),
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                onClick={() => setShowPassword(!showPassword)}
                                edge="end"
                              >
                                {showPassword ? <VisibilityOff /> : <Visibility />}
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            '&:hover fieldset': {
                              borderColor: '#ff5900',
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: '#ff5900',
                            },
                          },
                        }}
                      />
                      <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        size="large"
                        disabled={loading}
                        startIcon={<LoginIcon />}
                        sx={{
                          mt: 4,
                          py: 1.5,
                          backgroundColor: '#ff5900',
                          fontSize: '1.1rem',
                          fontWeight: 700,
                          borderRadius: '12px',
                          textTransform: 'none',
                          boxShadow: '0 4px 12px rgba(255, 89, 0, 0.4)',
                          '&:hover': {
                            backgroundColor: '#cc4700',
                            transform: 'translateY(-2px)',
                            boxShadow: '0 6px 16px rgba(255, 89, 0, 0.5)',
                          },
                          transition: 'all 0.3s',
                        }}
                      >
                        {loading ? 'Logging in...' : 'Login'}
                      </Button>
                    </Box>
                  ) : (
                    <Box component="form" onSubmit={handleRegister}>
                      <TextField
                        fullWidth
                        label="Full Name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        margin="normal"
                        required
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Person sx={{ color: '#ff5900' }} />
                            </InputAdornment>
                          ),
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            '&:hover fieldset': {
                              borderColor: '#ff5900',
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: '#ff5900',
                            },
                          },
                        }}
                      />
                      <TextField
                        fullWidth
                        label="Email Address"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        margin="normal"
                        required
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Email sx={{ color: '#ff5900' }} />
                            </InputAdornment>
                          ),
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            '&:hover fieldset': {
                              borderColor: '#ff5900',
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: '#ff5900',
                            },
                          },
                        }}
                      />
                      <TextField
                        fullWidth
                        label="Password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        margin="normal"
                        required
                        helperText="Minimum 6 characters"
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Lock sx={{ color: '#ff5900' }} />
                            </InputAdornment>
                          ),
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                onClick={() => setShowPassword(!showPassword)}
                                edge="end"
                              >
                                {showPassword ? <VisibilityOff /> : <Visibility />}
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            '&:hover fieldset': {
                              borderColor: '#ff5900',
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: '#ff5900',
                            },
                          },
                        }}
                      />
                      <Box sx={{ mt: 3 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#002846', mb: 2 }}>
                          I am registering as:
                        </Typography>
                        <Grid container spacing={2}>
                          <Grid item xs={6}>
                            <Card
                              onClick={() => setUserType('user')}
                              sx={{
                                cursor: 'pointer',
                                border: userType === 'user' ? '3px solid #ff5900' : '2px solid #e0e0e0',
                                borderRadius: '12px',
                                transition: 'all 0.3s',
                                '&:hover': {
                                  transform: 'translateY(-4px)',
                                  boxShadow: '0 8px 24px rgba(255, 89, 0, 0.2)',
                                },
                              }}
                            >
                              <CardContent sx={{ textAlign: 'center', py: 3 }}>
                                <Person sx={{ fontSize: 48, color: userType === 'user' ? '#ff5900' : '#666', mb: 1 }} />
                                <Typography variant="h6" sx={{ fontWeight: 700, color: userType === 'user' ? '#ff5900' : '#002846' }}>
                                  User
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  Seeking medical help
                                </Typography>
                              </CardContent>
                            </Card>
                          </Grid>
                          <Grid item xs={6}>
                            <Card
                              onClick={() => setUserType('lawyer')}
                              sx={{
                                cursor: 'pointer',
                                border: userType === 'lawyer' ? '3px solid #ff5900' : '2px solid #e0e0e0',
                                borderRadius: '12px',
                                transition: 'all 0.3s',
                                '&:hover': {
                                  transform: 'translateY(-4px)',
                                  boxShadow: '0 8px 24px rgba(255, 89, 0, 0.2)',
                                },
                              }}
                            >
                              <CardContent sx={{ textAlign: 'center', py: 3 }}>
                                <Gavel sx={{ fontSize: 48, color: userType === 'lawyer' ? '#ff5900' : '#666', mb: 1 }} />
                                <Typography variant="h6" sx={{ fontWeight: 700, color: userType === 'lawyer' ? '#ff5900' : '#002846' }}>
                                  Lawyer
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  Provide legal services
                                </Typography>
                              </CardContent>
                            </Card>
                          </Grid>
                        </Grid>
                      </Box>
                      <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        size="large"
                        disabled={loading}
                        startIcon={<PersonAdd />}
                        sx={{
                          mt: 4,
                          py: 1.5,
                          backgroundColor: '#ff5900',
                          fontSize: '1.1rem',
                          fontWeight: 700,
                          borderRadius: '12px',
                          textTransform: 'none',
                          boxShadow: '0 4px 12px rgba(255, 89, 0, 0.4)',
                          '&:hover': {
                            backgroundColor: '#cc4700',
                            transform: 'translateY(-2px)',
                            boxShadow: '0 6px 16px rgba(255, 89, 0, 0.5)',
                          },
                          transition: 'all 0.3s',
                        }}
                      >
                        {loading ? 'Creating Account...' : 'Create Account'}
                      </Button>
                    </Box>
                  )}

                  <Box sx={{ mt: 3, textAlign: 'center' }}>
                    <Typography variant="body2" color="text.secondary">
                      {isLogin ? "Don't have an account? " : 'Already have an account? '}
                      <Button
                        onClick={toggleMode}
                        sx={{
                          color: '#ff5900',
                          fontWeight: 700,
                          textTransform: 'none',
                          '&:hover': {
                            backgroundColor: 'rgba(255, 89, 0, 0.1)',
                          },
                        }}
                      >
                        {isLogin ? 'Register Now' : 'Login Here'}
                      </Button>
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            </Fade>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
