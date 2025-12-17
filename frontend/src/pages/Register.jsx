import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Container,
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Stack,
  CircularProgress,
  Tabs,
  Tab,
  MenuItem,
} from '@mui/material';
import { Music, Mic, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [loading, setLoading] = useState(false);
  const [userType, setUserType] = useState(0); // 0 = Artista, 1 = Connoisseur

  const [artistData, setArtistData] = useState({
    email: '',
    username: '',
    first_name: '',
    password: '',
    password2: '',
    is_artist: true,
  });

  const [connoisseurData, setConnoisseurData] = useState({
    email: '',
    username: '',
    password: '',
    password2: '',
    is_artist: false,
  });

  const genres = [
    'rock', 'pop', 'jazz', 'classical', 'electronic', 
    'hip_hop', 'reggae', 'country', 'blues', 'indie', 
    'alternative', 'folk', 'other'
  ];

  const handleTabChange = (event, newValue) => {
    setUserType(newValue);
  };

  const handleArtistChange = (e) => {
    setArtistData({
      ...artistData,
      [e.target.name]: e.target.value,
    });
  };

  const handleConnoisseurChange = (e) => {
    setConnoisseurData({
      ...connoisseurData,
      [e.target.name]: e.target.value,
    });
  };

  const handleArtistSubmit = async (e) => {
    e.preventDefault();
    
    if (artistData.password !== artistData.password2) {
      toast.error('Las contraseñas no coinciden');
      return;
    }

    setLoading(true);
    const result = await register(artistData);
    setLoading(false);

    if (result.success) {
      navigate('/');
    }
  };

  const handleConnoisseurSubmit = async (e) => {
    e.preventDefault();
    
    if (connoisseurData.password !== connoisseurData.password2) {
      toast.error('Las contraseñas no coinciden');
      return;
    }

    setLoading(true);
    const result = await register(connoisseurData);
    setLoading(false);

    if (result.success) {
      navigate('/');
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        py: 4,
      }}
    >
      <Container maxWidth="sm">
        <Card elevation={3}>
          <CardContent sx={{ p: 4 }}>
            <Stack spacing={3} alignItems="center">
              <Music size={48} color="#1DB954" />
              
              <Typography variant="h4" component="h1" fontWeight="bold">
                Crear Cuenta
              </Typography>

              <Tabs 
                value={userType} 
                onChange={handleTabChange} 
                variant="fullWidth"
                sx={{ width: '100%' }}
              >
                <Tab 
                  icon={<Mic size={20} />} 
                  label="Artista" 
                  iconPosition="start"
                />
                <Tab 
                  icon={<Users size={20} />} 
                  label="Connoisseur" 
                  iconPosition="start"
                />
              </Tabs>

              {/* FORMULARIO ARTISTA */}
              {userType === 0 && (
                <Box component="form" onSubmit={handleArtistSubmit} sx={{ width: '100%' }}>
                  <Stack spacing={2}>
                    <TextField
                      fullWidth
                      label="Email"
                      name="email"
                      type="email"
                      value={artistData.email}
                      onChange={handleArtistChange}
                      required
                    />

                    <TextField
                      fullWidth
                      label="Nombre Artístico"
                      name="username"
                      value={artistData.username}
                      onChange={handleArtistChange}
                      required
                      helperText="Este será tu nombre público"
                    />

                    <TextField
                      fullWidth
                      label="Nombre Real"
                      name="first_name"
                      value={artistData.first_name}
                      onChange={handleArtistChange}
                      required
                    />

                    <TextField
                      fullWidth
                      label="Contraseña"
                      name="password"
                      type="password"
                      value={artistData.password}
                      onChange={handleArtistChange}
                      required
                    />

                    <TextField
                      fullWidth
                      label="Confirmar Contraseña"
                      name="password2"
                      type="password"
                      value={artistData.password2}
                      onChange={handleArtistChange}
                      required
                    />

                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      fullWidth
                      disabled={loading}
                      sx={{ mt: 2 }}
                    >
                      {loading ? <CircularProgress size={24} /> : 'Crear Cuenta de Artista'}
                    </Button>
                  </Stack>
                </Box>
              )}

              {/* FORMULARIO CONNOISSEUR */}
              {userType === 1 && (
                <Box component="form" onSubmit={handleConnoisseurSubmit} sx={{ width: '100%' }}>
                  <Stack spacing={2}>
                    <TextField
                      fullWidth
                      label="Email"
                      name="email"
                      type="email"
                      value={connoisseurData.email}
                      onChange={handleConnoisseurChange}
                      required
                    />

                    <TextField
                      fullWidth
                      label="Nombre de Usuario"
                      name="username"
                      value={connoisseurData.username}
                      onChange={handleConnoisseurChange}
                      required
                    />

                    <TextField
                      fullWidth
                      label="Contraseña"
                      name="password"
                      type="password"
                      value={connoisseurData.password}
                      onChange={handleConnoisseurChange}
                      required
                    />

                    <TextField
                      fullWidth
                      label="Confirmar Contraseña"
                      name="password2"
                      type="password"
                      value={connoisseurData.password2}
                      onChange={handleConnoisseurChange}
                      required
                    />

                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      fullWidth
                      disabled={loading}
                      sx={{ mt: 2 }}
                    >
                      {loading ? <CircularProgress size={24} /> : 'Crear Cuenta de Connoisseur'}
                    </Button>
                  </Stack>
                </Box>
              )}

              <Typography variant="body2" textAlign="center" color="text.secondary">
                ¿Ya tienes cuenta?{' '}
                <Link to="/login" style={{ color: '#1DB954', textDecoration: 'none' }}>
                  Inicia sesión aquí
                </Link>
              </Typography>
            </Stack>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}