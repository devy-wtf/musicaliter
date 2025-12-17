import React, { useState, useEffect } from 'react';
import { 
  Container, Grid, Card, CardContent, Typography, Button, Box, 
  Dialog, DialogTitle, DialogContent, TextField, Stack, Divider, Chip 
} from '@mui/material';
import { EventAvailable, Add, Place, CalendarMonth, ConfirmationNumber, LocalActivity } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { showsService } from '../services/shows'; // Asegúrate que el archivo sea shows.js
import MainLayout from '../components/Layout/MainLayout';
import toast from 'react-hot-toast';

export default function Shows() {
  const { user } = useAuth();
  const [shows, setShows] = useState([]);
  const [createOpen, setCreateOpen] = useState(false);
  const [ticketOpen, setTicketOpen] = useState(false);
  const [selectedShow, setSelectedShow] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '', location: '', datetime: '' });

  useEffect(() => { loadShows(); }, []);

  const loadShows = async () => {
    try {
      const data = await showsService.getAll();
      setShows(data);
    } catch (error) {
      console.error("Error cargando shows", error);
    }
  };

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    try {
      await showsService.create(formData);
      toast.success("¡Evento anunciado con éxito!");
      setCreateOpen(false);
      setFormData({ name: '', description: '', location: '', datetime: '' });
      loadShows();
    } catch (error) {
      toast.error("Error al crear el evento.");
    }
  };

  const handleBuyClick = (show) => {
    setSelectedShow(show);
    setTicketOpen(true);
  };

  const confirmPurchase = () => {
    setTicketOpen(false);
    toast.success(`¡Entradas para "${selectedShow.name}" adquiridas!`, {
        icon: '🎟️',
        style: { borderRadius: '10px', background: '#0a0a2a', color: '#D4AF37', border: '1px solid #D4AF37' },
    });
  };

  const styles = {
    gold: '#D4AF37',
    title: { color: '#D4AF37', fontWeight: 'bold', mb: 4, display: 'flex', alignItems: 'center', gap: 2, textTransform: 'uppercase' },
    card: { 
      bgcolor: '#000033', 
      color: '#fff', 
      border: '1px solid #D4AF37', 
      borderRadius: '12px',
      '&:hover': { transform: 'scale(1.02)', transition: '0.3s' }
    },
    blueButton: { bgcolor: '#0a0a2a', color: '#D4AF37', border: '1px solid #D4AF37', '&:hover': { bgcolor: '#D4AF37', color: '#0a0a2a' } },
    goldButton: { bgcolor: '#D4AF37', color: '#0a0a2a', fontWeight: 'bold', '&:hover': { bgcolor: '#fff' } },
    input: { 
        '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#D4AF37' }, '&:hover fieldset': { borderColor: '#fff' } },
        '& .MuiInputLabel-root': { color: 'rgba(212, 175, 55, 0.7)' },
        input: { color: '#fff' }, textarea: { color: '#fff' }
    },
    dialogPaper: { bgcolor: '#0a0a2a', border: '2px solid #D4AF37', borderRadius: '16px' }
  };

  return (
    <MainLayout>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 5, borderBottom: `1px solid ${styles.gold}`, pb: 2 }}>
          <Typography variant="h4" sx={styles.title}>
            <EventAvailable fontSize="large" /> Cartelera de Shows
          </Typography>
          {user?.is_artist && (
            <Button variant="contained" startIcon={<Add />} onClick={() => setCreateOpen(true)} sx={styles.blueButton}>
              Anunciar Show
            </Button>
          )}
        </Box>

        <Grid container spacing={4}>
          {shows.length === 0 ? (
             <Grid item xs={12}><Typography sx={{ color: 'gray', textAlign: 'center' }}>No hay shows anunciados.</Typography></Grid>
          ) : (
            shows.map((show) => (
                <Grid item xs={12} md={6} key={show.id}>
                  <Card sx={styles.card}>
                    <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', bgcolor: 'rgba(212, 175, 55, 0.1)' }}>
                        <Chip label={show.formatted_date} sx={{ color: styles.gold, borderColor: styles.gold }} variant="outlined" />
                        <Typography variant="caption" sx={{ color: styles.gold }}>{show.artist_name}</Typography>
                    </Box>
                    <CardContent sx={{ p: 3 }}>
                      <Typography variant="h5" sx={{ color: styles.gold, mb: 1, fontWeight: 'bold' }}>{show.name}</Typography>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2, color: 'rgba(255,255,255,0.7)' }}>
                        <Place fontSize="small" /> <Typography>{show.location}</Typography>
                      </Stack>
                      <Typography variant="body2" sx={{ color: '#ccc', mb: 3 }}>{show.description}</Typography>
                      <Button fullWidth variant="contained" sx={styles.goldButton} onClick={() => handleBuyClick(show)}>
                        Adquirir Entradas
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
            ))
          )}
        </Grid>

        {/* Modal Crear */}
        <Dialog open={createOpen} onClose={() => setCreateOpen(false)} PaperProps={{ sx: styles.dialogPaper }}>
          <form onSubmit={handleCreateSubmit}>
            <DialogTitle sx={{ color: styles.gold, textAlign: 'center' }}>Anunciar Show</DialogTitle>
            <DialogContent>
              <Stack spacing={3} sx={{ mt: 1 }}>
                <TextField label="Nombre" fullWidth required sx={styles.input} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                <TextField label="Lugar" fullWidth required sx={styles.input} onChange={(e) => setFormData({...formData, location: e.target.value})} />
                <TextField type="datetime-local" fullWidth required sx={styles.input} InputLabelProps={{ shrink: true }} onChange={(e) => setFormData({...formData, datetime: e.target.value})} />
                <TextField label="Descripción" multiline rows={3} fullWidth required sx={styles.input} onChange={(e) => setFormData({...formData, description: e.target.value})} />
              </Stack>
            </DialogContent>
            <Box sx={{ p: 3, display: 'flex', gap: 2 }}>
              <Button onClick={() => setCreateOpen(false)} sx={{ color: '#fff' }}>Cancelar</Button>
              <Button type="submit" variant="contained" sx={styles.blueButton}>Publicar</Button>
            </Box>
          </form>
        </Dialog>

        {/* Modal Compra */}
        <Dialog open={ticketOpen} onClose={() => setTicketOpen(false)} PaperProps={{ sx: styles.dialogPaper }}>
            <DialogTitle sx={{ color: styles.gold, textAlign: 'center' }}>
                <LocalActivity sx={{ fontSize: 40, mb: 1 }} /><br/>Taquilla Virtual
            </DialogTitle>
            <DialogContent sx={{ textAlign: 'center', color: '#fff' }}>
                <Typography>Estás comprando para:</Typography>
                <Typography variant="h6" sx={{ color: styles.gold, my: 1 }}>{selectedShow?.name}</Typography>
                <Typography variant="caption">Simulación de pago activa.</Typography>
            </DialogContent>
            <Box sx={{ p: 3 }}>
              <Button fullWidth variant="contained" onClick={confirmPurchase} sx={styles.goldButton}>Confirmar "Compra"</Button>
            </Box>
        </Dialog>
      </Container>
    </MainLayout>
  );
}