import { Container, Typography, Box, Grid, Paper } from '@mui/material';
import { Gavel, Security, Verified, Support, TrendingUp, People, Lightbulb } from '@mui/icons-material';

export default function About() {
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
            About MedicalConnect
          </Typography>
          <Typography variant="h6" sx={{ textAlign: 'center', opacity: 0.95, maxWidth: '800px', mx: 'auto', lineHeight: 1.7, fontWeight: 400 }}>
            Connecting you with the best medical professionals across Sri Lanka
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Grid container spacing={8}>
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                p: 4,
                borderRadius: '20px',
                border: '2px solid #f5f5f5',
                height: '100%',
                transition: 'all 0.3s',
                '&:hover': {
                  borderColor: '#ff5900',
                  boxShadow: '0 8px 32px rgba(255, 89, 0, 0.15)',
                },
              }}
            >
              <Typography variant="h4" sx={{ fontWeight: 800, mb: 3, color: '#002846' }}>
                Our Mission
              </Typography>
              <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: 'text.secondary' }}>
                MedicalConnect is committed to bridging the gap between clients and medical professionals. We understand
                that finding the right doctor can be challenging, and we're here to make that process seamless and
                transparent.
              </Typography>
              <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: 'text.secondary' }}>
                Our platform brings together verified doctors from various specializations, making it easier for
                individuals and businesses to access quality medical services. We believe in transparency, trust, and
                providing exceptional medical support to everyone who needs it.
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                p: 4,
                borderRadius: '20px',
                border: '2px solid #f5f5f5',
                height: '100%',
                transition: 'all 0.3s',
                '&:hover': {
                  borderColor: '#ff5900',
                  boxShadow: '0 8px 32px rgba(255, 89, 0, 0.15)',
                },
              }}
            >
              <Typography variant="h4" sx={{ fontWeight: 800, mb: 3, color: '#002846' }}>
                Our Vision
              </Typography>
              <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: 'text.secondary' }}>
                We envision a future where medical services are accessible to all, where finding the right medical
                professional is as simple as a few clicks, and where trust and transparency form the foundation of
                every client-doctor relationship.
              </Typography>
              <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: 'text.secondary' }}>
                Through technology and innovation, we aim to revolutionize how medical services are delivered in Sri Lanka,
                ensuring that quality medical representation is available to everyone, regardless of their location or
                background.
              </Typography>
            </Box>
          </Grid>
        </Grid>

        <Box sx={{ mt: 12 }}>
          <Typography variant="h3" align="center" sx={{ fontWeight: 800, mb: 2, color: '#002846' }}>
            Why Choose Us
          </Typography>
          <Typography variant="body1" align="center" color="text.secondary" sx={{ mb: 8, maxWidth: '700px', mx: 'auto', fontSize: '1.1rem' }}>
            We're dedicated to providing exceptional medical services through innovation and trust
          </Typography>
          <Grid container spacing={4}>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  textAlign: 'center',
                  height: '100%',
                  borderRadius: '20px',
                  border: '2px solid transparent',
                  transition: 'all 0.3s',
                  '&:hover': {
                    transform: 'translateY(-12px)',
                    boxShadow: '0 12px 40px rgba(255, 89, 0, 0.2)',
                    borderColor: '#ff5900',
                  },
                }}
              >
                <Box sx={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 89, 0, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 3,
                }}>
                  <Verified sx={{ fontSize: 40, color: '#ff5900' }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2, color: '#002846' }}>
                  Verified Lawyers
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  All doctors are verified and registered with respective Bar Councils
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  textAlign: 'center',
                  height: '100%',
                  borderRadius: '20px',
                  border: '2px solid transparent',
                  transition: 'all 0.3s',
                  '&:hover': {
                    transform: 'translateY(-12px)',
                    boxShadow: '0 12px 40px rgba(255, 89, 0, 0.2)',
                    borderColor: '#ff5900',
                  },
                }}
              >
                <Box sx={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 89, 0, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 3,
                }}>
                  <Gavel sx={{ fontSize: 40, color: '#ff5900' }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2, color: '#002846' }}>
                  Expert Professionals
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  Access to experienced doctors across multiple specializations
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  textAlign: 'center',
                  height: '100%',
                  borderRadius: '20px',
                  border: '2px solid transparent',
                  transition: 'all 0.3s',
                  '&:hover': {
                    transform: 'translateY(-12px)',
                    boxShadow: '0 12px 40px rgba(255, 89, 0, 0.2)',
                    borderColor: '#ff5900',
                  },
                }}
              >
                <Box sx={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 89, 0, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 3,
                }}>
                  <Security sx={{ fontSize: 40, color: '#ff5900' }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2, color: '#002846' }}>
                  Secure Platform
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  Your data and consultations are protected with enterprise-grade security
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  textAlign: 'center',
                  height: '100%',
                  borderRadius: '20px',
                  border: '2px solid transparent',
                  transition: 'all 0.3s',
                  '&:hover': {
                    transform: 'translateY(-12px)',
                    boxShadow: '0 12px 40px rgba(255, 89, 0, 0.2)',
                    borderColor: '#ff5900',
                  },
                }}
              >
                <Box sx={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 89, 0, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 3,
                }}>
                  <Support sx={{ fontSize: 40, color: '#ff5900' }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2, color: '#002846' }}>
                  24/7 Support
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  Our team is always ready to assist you with any questions or concerns
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Box>

        <Box
          sx={{
            mt: 12,
            p: { xs: 4, md: 8 },
            background: 'linear-gradient(135deg, rgba(255, 89, 0, 0.05) 0%, rgba(0, 40, 70, 0.05) 100%)',
            borderRadius: '24px',
            border: '2px solid #f5f5f5',
          }}
        >
          <Typography variant="h3" align="center" sx={{ fontWeight: 800, mb: 2, color: '#002846' }}>
            Our Values
          </Typography>
          <Typography variant="body1" align="center" color="text.secondary" sx={{ mb: 6, maxWidth: '700px', mx: 'auto', fontSize: '1.1rem' }}>
            The principles that guide everything we do
          </Typography>
          <Grid container spacing={6} sx={{ maxWidth: '1000px', mx: 'auto', justifyContent: 'center' }}>
            <Grid item xs={12} sm={6} md={4}>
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
                  <Lightbulb sx={{ fontSize: 40, color: 'white' }} />
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 2, color: '#002846' }}>
                  Transparency
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8, fontSize: '0.95rem', maxWidth: '280px' }}>
                  We believe in complete transparency in all our dealings, from pricing to doctor credentials.
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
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
                  <TrendingUp sx={{ fontSize: 40, color: 'white' }} />
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 2, color: '#002846' }}>
                  Quality
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8, fontSize: '0.95rem', maxWidth: '280px' }}>
                  We maintain the highest standards by onboarding only qualified and experienced medical professionals.
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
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
                  <People sx={{ fontSize: 40, color: 'white' }} />
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 2, color: '#002846' }}>
                  Accessibility
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8, fontSize: '0.95rem', maxWidth: '280px' }}>
                  Making medical services accessible to everyone is at the heart of everything we do.
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
