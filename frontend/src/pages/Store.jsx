import React, { useState, useEffect } from 'react';
import { Container, Grid, Card, CardContent, Typography, Button, Box, Dialog, DialogTitle, DialogContent, TextField, Stack, Divider } from '@mui/material';
import { ShoppingBag, Add, Sell, Diamond } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import storeService from '../services/store';
import MainLayout from '../components/Layout/MainLayout';
import toast from 'react-hot-toast';

export default function Store() {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '', price: '' });

  useEffect(() => { loadProducts(); }, []);

  const loadProducts = async () => {
    try {
      const data = await storeService.getAll();
      
      const productsList = Array.isArray(data) ? data : (data.results || []);
      setProducts(productsList);
    } catch (error) {
      console.error("Error cargando productos:", error);
      setProducts([]); 
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await storeService.create(formData);
      toast.success("¡Producto publicado con éxito!");
      setOpen(false);
      setFormData({ name: '', description: '', price: '' });
      loadProducts(); 
    } catch (error) {
      toast.error("Error al publicar el producto");
    }
  };

  // Estilos Vino y Oro
  const styles = {
    title: { color: '#D4AF37', fontWeight: 'bold', mb: 4, display: 'flex', alignItems: 'center', gap: 2 },
    card: { bgcolor: '#1a0a0a', color: '#fff', border: '1px solid #D4AF37', borderRadius: '12px' },
    vinoButton: { bgcolor: '#800020', color: '#D4AF37', border: '1px solid #D4AF37', '&:hover': { bgcolor: '#4a0404' } },
    input: { '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#D4AF37' } }, '& .MuiInputLabel-root': { color: '#D4AF37' }, input: { color: '#fff' } }
  };

  return (
    <MainLayout>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
          <Typography variant="h4" sx={styles.title}>Musicaliter Boutique <Diamond /></Typography>
          {user?.is_artist && (
            <Button variant="contained" startIcon={<Add />} onClick={() => setOpen(true)} sx={styles.vinoButton}>
              Publicar Merch
            </Button>
          )}
        </Box>

        <Grid container spacing={3}>
          {Array.isArray(products) && products.map((p) => (
            <Grid item xs={12} sm={6} md={4} key={p.id}>
              <Card sx={styles.card}>
                <Box sx={{ height: 150, bgcolor: '#2a0505', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Sell sx={{ fontSize: 60, color: 'rgba(212, 175, 55, 0.3)' }} />
                </Box>
                <CardContent>
                  <Typography variant="h6" sx={{ color: '#D4AF37' }}>{p.name}</Typography>
                  <Typography variant="caption" sx={{ color: '#aaa' }}>Por: {p.artist_name}</Typography>
                  <Typography variant="h5" sx={{ color: '#D4AF37', mt: 2 }}>${p.price}</Typography>
                  <Button fullWidth variant="outlined" sx={{ mt: 2, borderColor: '#D4AF37', color: '#D4AF37' }} disabled>
                    Comprar
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Dialog open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { bgcolor: '#1a0a0a', border: '1px solid #D4AF37' } }}>
          <form onSubmit={handleSubmit}>
            <DialogTitle sx={{ color: '#D4AF37' }}>Nueva Publicación</DialogTitle>
            <DialogContent>
              <Stack spacing={3} sx={{ mt: 2 }}>
                <TextField label="Nombre" fullWidth sx={styles.input} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                <TextField label="Precio" type="number" fullWidth sx={styles.input} onChange={(e) => setFormData({...formData, price: e.target.value})} />
                <TextField label="Descripción" multiline rows={3} fullWidth sx={styles.input} onChange={(e) => setFormData({...formData, description: e.target.value})} />
              </Stack>
            </DialogContent>
            <Box sx={{ p: 2, textAlign: 'right' }}>
              <Button onClick={() => setOpen(false)} sx={{ color: '#fff' }}>Cancelar</Button>
              <Button type="submit" variant="contained" sx={styles.vinoButton}>Publicar</Button>
            </Box>
          </form>
        </Dialog>
      </Container>
    </MainLayout>
  );
}