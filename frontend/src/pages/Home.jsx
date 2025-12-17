import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Stack,
  Button,
  Chip
} from '@mui/material';
import { 
  Sparkles, 
  MessageSquare, 
  Music, 
  Zap,
  ArrowRight 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import MainLayout from '../components/Layout/MainLayout';


const FEATURED_DISCUSSIONS = [
  { 
    id: 1, 
    title: "¿El álbum físico está muerto?", 
    author: "VinylLover", 
    category: "Debate", 
    comments: 45,
    preview: "Con el streaming dominando, ¿hay futuro para el formato físico?"
  },
  { 
    id: 2, 
    title: "Mejores progresiones de R&B", 
    author: "NeoSoul", 
    category: "Teoría", 
    comments: 28,
    preview: "Analicemos los acordes de novena en la música actual."
  },
  { 
    id: 3, 
    title: "Evolución del Reggaeton", 
    author: "MusicHistorian", 
    category: "Historia", 
    comments: 62,
    preview: "De los mixtapes de Playero a los estadios mundiales."
  },
];

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 18) return 'Buenas tardes';
    return 'Buenas noches';
  };

  return (
    <MainLayout>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        
        {/* Header de Bienvenida */}
        <Box sx={{ mb: 4 }}>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
            <Sparkles size={24} color="#1DB954" />
            <Typography variant="h4" component="h1" fontWeight="bold">
              {getGreeting()}, {user?.username || user?.first_name || 'Usuario'}
            </Typography>
          </Stack>
          <Typography variant="body1" color="text.secondary">
            Bienvenido al MVP de Musicaliter. Explora y conecta.
          </Typography>
        </Box>

        
        
        <Grid container spacing={3} sx={{ mb: 5 }}>
          
          {/* Card 1: Enfoque en Comunidad */}
          <Grid item xs={12} md={4}>
            <Card
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                height: '100%'
              }}
            >
              <CardContent>
                <Stack direction="row" alignItems="center" spacing={2}>
                  <MessageSquare size={40} />
                  <Box>
                    <Typography variant="h4" fontWeight="bold">
                      Activo
                    </Typography>
                    <Typography variant="body2">Foro de Discusión</Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>

         
          <Grid item xs={12} md={4}>
            <Card
              sx={{
                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                color: 'white',
                height: '100%'
              }}
            >
              <CardContent>
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Music size={40} />
                  <Box>
                    <Typography variant="h4" fontWeight="bold">
                      Demo
                    </Typography>
                    <Typography variant="body2">Catálogo Musical</Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          {/* Card 3: Estado del Proyecto */}
          <Grid item xs={12} md={4}>
            <Card
              sx={{
                background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                color: 'white',
                height: '100%'
              }}
            >
              <CardContent>
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Zap size={40} />
                  <Box>
                    <Typography variant="h4" fontWeight="bold">
                      MVP
                    </Typography>
                    <Typography variant="body2">Versión Beta 1.0</Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* SECCIÓN DE FEED: Discusiones Destacadas (Lo que pediste) */}
        <Box sx={{ mb: 3 }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ mb: 3 }}
          >
            <Box>
              <Typography variant="h5" fontWeight="bold" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                Debates en Tendencia 🔥
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Lo que están hablando los expertos musicales hoy
              </Typography>
            </Box>
            
            {/* Botón que lleva a la página completa de comunidad */}
            <Button 
              variant="outlined" 
              endIcon={<ArrowRight size={16} />}
              onClick={() => navigate('/community')}
            >
              Ver Foro Completo
            </Button>
          </Stack>

          <Grid container spacing={3}>
            {FEATURED_DISCUSSIONS.map((disc) => (
              <Grid item xs={12} md={4} key={disc.id}>
                <Card 
                  onClick={() => navigate('/community')} // Redirección al hacer click
                  sx={{ 
                    cursor: 'pointer', 
                    height: '100%',
                    transition: '0.3s',
                    '&:hover': { 
                      transform: 'translateY(-4px)', 
                      boxShadow: 6,
                      borderColor: 'primary.main' 
                    },
                    border: '1px solid transparent',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                >
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Chip 
                      label={disc.category} 
                      size="small" 
                      color="primary" 
                      variant="outlined" 
                      sx={{ mb: 2 }} 
                    />
                    <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ lineHeight: 1.3 }}>
                      {disc.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {disc.preview}
                    </Typography>
                    
                    <Box sx={{ mt: 'auto', pt: 2, borderTop: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="caption" fontWeight="bold" color="text.primary">
                        @{disc.author}
                      </Typography>
                      <Stack direction="row" spacing={0.5} alignItems="center" color="text.secondary">
                        <MessageSquare size={16} />
                        <Typography variant="caption">{disc.comments}</Typography>
                      </Stack>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Call to Action (Solo si es artista - Estático) */}
        {user?.is_artist && (
          <Card
            sx={{
              mt: 6,
              p: 4,
              background: 'linear-gradient(135deg, #1DB954 0%, #1ed760 100%)',
              color: 'white',
              textAlign: 'center',
            }}
          >
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              ¿Tienes algo que decir o tocar?
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              Sube tu música o inicia un debate en la comunidad.
            </Typography>
            <Stack direction="row" spacing={2} justifyContent="center">
               <Button variant="contained" color="secondary" onClick={() => navigate('/community')}>
                  Ir a la Comunidad
               </Button>
            </Stack>
          </Card>
        )}
      </Container>
    </MainLayout>
  );
}