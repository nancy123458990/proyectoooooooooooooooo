import React, { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
// IMPORTANTE: Asegúrate de que apiService.js esté en la carpeta src/
import { login } from '../apiService'; 
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  Paper,
  Alert,
  Grid,
  Link,
  Avatar,
  CssBaseline
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';

function PaginaLogin() {
  const [email, setEmail] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    
    try {
      const response = await login({ email, password: contrasena });
      
      // Guardar tokens y usuario
      localStorage.setItem('accessToken', response.data.access);
      localStorage.setItem('refreshToken', response.data.refresh);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      navigate('/');
      // Recargar para actualizar el estado de autenticación en App.jsx
      window.location.reload();

    } catch (err) {
      const errorMsg = err.response?.data?.detail || 'Credenciales incorrectas.';
      setError('Error al iniciar sesión: ' + errorMsg);
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <CssBaseline />
      {/* Contenedor principal para centrado perfecto */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '90vh', // Ocupa casi toda la altura de la pantalla
        }}
      >
        <Paper 
            elevation={6} 
            sx={{ 
                p: 4, 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center',
                borderRadius: 3,
                width: '100%',
                bgcolor: 'background.paper' // Asegura buen contraste en modo oscuro
            }}
        >
            {/* Icono de Candado (Estilo de la imagen) */}
            <Avatar sx={{ m: 1, bgcolor: '#ce93d8', width: 56, height: 56 }}>
                <LockOutlinedIcon sx={{ color: '#4a148c', fontSize: 30 }} />
            </Avatar>
            
            <Typography component="h1" variant="h5" fontWeight="bold" gutterBottom>
              Bienvenido
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3, textAlign: 'center' }}>
              Inicie sesión
            </Typography>

            <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1, width: '100%' }}>
              <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="email"
                  label="Correo Electrónico"
                  name="email"
                  autoComplete="email"
                  autoFocus
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
              />
              <TextField
                  margin="normal"
                  required
                  fullWidth
                  name="contrasena"
                  label="Contraseña"
                  type="password"
                  id="contrasena"
                  autoComplete="current-password"
                  value={contrasena}
                  onChange={(e) => setContrasena(e.target.value)}
              />
              
              {error && (
                  <Alert severity="error" sx={{ mt: 2, width: '100%' }}>
                      {error}
                  </Alert>
              )}
              
              <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  sx={{ mt: 3, mb: 2, py: 1.5, fontSize: '1rem', fontWeight: 'bold' }}
              >
                  ENTRAR
              </Button>

              {/* ENLACE DE REGISTRO AÑADIDO */}
              <Grid container justifyContent="center" sx={{ mt: 2 }}>
                  <Grid item>
                  <Link component={RouterLink} to="/registro" variant="body2" underline="hover" sx={{ color: 'primary.light' }}>
                      {"¿No tienes cuenta? Regístrate"}
                  </Link>
                  </Grid>
              </Grid>
            
            </Box>
        </Paper>
      </Box>
    </Container>
  );
}

export default PaginaLogin;