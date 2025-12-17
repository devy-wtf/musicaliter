import React, { useState } from 'react';
import {
  Container, Paper, Box, Typography, Avatar, Grid, Divider, 
  Button, Stack, Chip, Dialog, DialogTitle, DialogContent, 
  DialogActions, TextField, CircularProgress
} from '@mui/material';
import { 
  Edit as EditIcon, Mail as MailIcon, 
  CalendarMonth as CalendarIcon, MusicNote as MusicIcon, 
  VerifiedUser as ShieldIcon 
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/auth';
import MainLayout from '../components/Layout/MainLayout';
import toast from 'react-hot-toast';

export default function Profile() {
  const { user, setUser } = useAuth(); 
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    first_name: user?.first_name || '',
    last_name: user?.last_name || '',
    email: user?.email || '',
  });

  const styles = {
    card: { mt: 4, bgcolor: '#1a0a0a', color: '#fff', border: '1px solid #D4AF37', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 0 20px rgba(128, 0, 32, 0.4)' },
    headerBg: { height: '160px', background: 'linear-gradient(135deg, #4a0404 0%, #800020 100%)' },
    goldText: { color: '#D4AF37', fontWeight: 'bold' },
    vinoButton: { bgcolor: '#800020', color: '#D4AF37', border: '1px solid #D4AF37', textTransform: 'none', '&:hover': { bgcolor: '#4a0404', boxShadow: '0 0 10px #D4AF37' } }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updatedUser = await authService.updateProfile(formData);
      setUser(updatedUser); 
      toast.success('¡Perfil actualizado con éxito!');
      setOpen(false);
    } catch (error) {
      toast.error('Error al actualizar el perfil');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <Container maxWidth="md">
        <Paper sx={styles.card}>
          <Box sx={styles.headerBg} />
          <Box sx={{ p: 4, mt: -8 }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} alignItems="flex-end" sx={{ mb: 4 }}>
              <Avatar sx={{ width: 120, height: 120, border: '4px solid #D4AF37', bgcolor: '#2a2a2a', fontSize: '3.5rem', color: '#D4AF37' }}>
                {user?.username?.charAt(0).toUpperCase()}
              </Avatar>
              <Box sx={{ flexGrow: 1, pb: 1 }}>
                <Typography variant="h4" sx={styles.goldText}>{user?.first_name || user?.username}</Typography>
                <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.6)' }}>@{user?.username}</Typography>
              </Box>
              <Button 
                variant="contained" 
                startIcon={<EditIcon />} 
                sx={styles.vinoButton}
                onClick={() => setOpen(true)}
              >
                Editar Perfil
              </Button>
            </Stack>

            <Divider sx={{ my: 3, borderColor: 'rgba(212, 175, 55, 0.2)' }} />

            <Grid container spacing={4}>
              <Grid item xs={12} md={7}>
                <Typography variant="h6" sx={{ ...styles.goldText, mb: 2 }}>Detalles de Cuenta</Typography>
                <Stack spacing={2.5}>
                  <Stack direction="row" spacing={2} alignItems="center"><MailIcon sx={{ color: '#D4AF37' }} /><Typography>{user?.email}</Typography></Stack>
                  <Stack direction="row" spacing={2} alignItems="center"><CalendarIcon sx={{ color: '#D4AF37' }} /><Typography>Miembro desde 2025</Typography></Stack>
                </Stack>
              </Grid>
            </Grid>
          </Box>
        </Paper>

        {/* --- MODAL DE EDICIÓN --- */}
        <Dialog open={open} onClose={() => !loading && setOpen(false)} fullWidth maxWidth="xs">
          <form onSubmit={handleUpdate}>
            <DialogTitle sx={{ bgcolor: '#1a0a0a', color: '#D4AF37', borderBottom: '1px solid #D4AF37' }}>
              Editar Perfil
            </DialogTitle>
            <DialogContent sx={{ bgcolor: '#1a0a0a', pt: 3 }}>
              <Stack spacing={3} sx={{ mt: 1 }}>
                <TextField
                  label="Nombre"
                  fullWidth
                  variant="outlined"
                  value={formData.first_name}
                  onChange={(e) => setFormData({...formData, first_name: e.target.value})}
                  InputLabelProps={{ style: { color: '#D4AF37' } }}
                  sx={{ input: { color: '#fff' }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#D4AF37' } } }}
                />
                <TextField
                  label="Email"
                  fullWidth
                  variant="outlined"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  InputLabelProps={{ style: { color: '#D4AF37' } }}
                  sx={{ input: { color: '#fff' }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#D4AF37' } } }}
                />
              </Stack>
            </DialogContent>
            <DialogActions sx={{ bgcolor: '#1a0a0a', p: 2, borderTop: '1px solid rgba(212,175,55,0.2)' }}>
              <Button onClick={() => setOpen(false)} sx={{ color: '#fff' }}>Cancelar</Button>
              <Button 
                type="submit" 
                variant="contained" 
                disabled={loading}
                sx={styles.vinoButton}
              >
                {loading ? <CircularProgress size={24} /> : 'Guardar Cambios'}
              </Button>
            </DialogActions>
          </form>
        </Dialog>
      </Container>
    </MainLayout>
  );
}