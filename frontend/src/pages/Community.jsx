import { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Chip,
  Stack,
  Avatar,
  Button,
  Divider,
  CircularProgress,
} from '@mui/material';
import { MessageSquare, Heart, PlusCircle } from 'lucide-react';
import MainLayout from '../components/Layout/MainLayout';
import CreateDiscussionModal from '../components/Community/CreateDiscussionModal';
import { discussionService } from '../services/discussions';
import toast from 'react-hot-toast';

export default function Community() {
  const [discussions, setDiscussions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    loadDiscussions();
  }, []);

  const loadDiscussions = async () => {
    try {
      const data = await discussionService.getAll();
      setDiscussions(data.results || data);
    } catch (error) {
      console.error(error);
      toast.error('Error al cargar discusiones');
    } finally {
      setLoading(false);
    }
  };

  const handleDiscussionCreated = () => {
    loadDiscussions();
  };

  const getCategoryLabel = (category) => {
    const categories = {
      debate: 'Debate',
      teoria: 'Teoría Musical',
      recomendaciones: 'Recomendaciones',
      produccion: 'Producción',
      historia: 'Historia',
      general: 'General',
    };
    return categories[category] || category;
  };

  return (
    <MainLayout>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        
        {/* Encabezado */}
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 4 }}
        >
          <Box>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Comunidad Musicaliter 💬
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Únete a la conversación con otros apasionados de la música.
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<PlusCircle />}
            sx={{ mt: { xs: 2, md: 0 } }}
            onClick={() => setModalOpen(true)}
          >
            Nueva Discusión
          </Button>
        </Stack>

        {/* Loading State */}
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
          </Box>
        ) : discussions.length === 0 ? (
          /* Empty State */
          <Card sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No hay discusiones aún
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              ¡Sé el primero en iniciar una conversación!
            </Typography>
            <Button
              variant="contained"
              startIcon={<PlusCircle />}
              onClick={() => setModalOpen(true)}
            >
              Crear Primera Discusión
            </Button>
          </Card>
        ) : (
          /* Lista de Discusiones */
          <Stack spacing={2}>
            {discussions.map((post) => (
              <Card
                key={post.id}
                sx={{
                  transition: '0.3s',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: 4,
                  },
                  cursor: 'pointer',
                }}
              >
                <CardContent>
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <Avatar sx={{ bgcolor: 'primary.main' }}>
                      {post.author_username?.charAt(0).toUpperCase() || 'U'}
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="flex-start"
                      >
                        <Box>
                          <Typography variant="h6" fontWeight="bold">
                            {post.title}
                          </Typography>
                          <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                            sx={{ mt: 0.5, mb: 1 }}
                          >
                            <Typography variant="caption" color="text.secondary">
                              por {post.author_username || 'Usuario'}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              •
                            </Typography>
                            <Chip
                              label={getCategoryLabel(post.category)}
                              size="small"
                              variant="outlined"
                              color="primary"
                              sx={{ height: 20, fontSize: '0.7rem' }}
                            />
                          </Stack>
                        </Box>
                      </Stack>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 2 }}
                      >
                        {post.preview || post.content?.substring(0, 150) + '...'}
                      </Typography>

                      <Divider sx={{ mb: 1.5 }} />

                      <Stack direction="row" spacing={3} alignItems="center">
                        <Stack
                          direction="row"
                          spacing={0.5}
                          alignItems="center"
                          color="text.secondary"
                        >
                          <MessageSquare size={18} />
                          <Typography variant="body2">
                            {post.replies_count || 0}
                          </Typography>
                        </Stack>
                        <Stack
                          direction="row"
                          spacing={0.5}
                          alignItems="center"
                          color="text.secondary"
                        >
                          <Heart size={18} />
                          <Typography variant="body2">
                            {post.likes_count || 0}
                          </Typography>
                        </Stack>
                      </Stack>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
        )}

        <CreateDiscussionModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onSuccess={handleDiscussionCreated}
        />
      </Container>
    </MainLayout>
  );
}