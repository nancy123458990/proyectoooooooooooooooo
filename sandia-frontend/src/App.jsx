import React, { useState, useEffect } from 'react';
// Importamos useLocation para saber en qué ruta estamos y resaltar el botón
import { Routes, Route, Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import { 
  getServicios, 
  deleteServicio,
  getServicio
} from './apiService';
import {
  AppBar,
  Box,
  Button,
  Container,
  Toolbar,
  Typography,
  CircularProgress,
  Alert,
  IconButton
} from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import DashboardIcon from '@mui/icons-material/Dashboard'; // Icono para el título

// --- TUS PÁGINAS DE ADMINISTRADOR ---
import ServiciosList from './pages/ServiciosList';
import CrearServicioForm from './pages/CrearServicioForm';
import PaginaReservas from './pages/PaginaReservas';
import PaginaCategorias from './pages/PaginaCategorias';
import PaginaPromociones from './pages/PaginaPromociones';
import PaginaCombos from './pages/PaginaCombos';
import PaginaUsuarios from './pages/PaginaUsuarios';
import PaginaHorarios from './pages/PaginaHorarios';
import PaginaPagos from './pages/PaginaPagos';
import PaginaCancelaciones from './pages/PaginaCancelaciones';

// --- TUS PÁGINAS DE ACCESO ---
import PaginaLogin from './pages/PaginaLogin';
import PaginaRegistro from './pages/PaginaRegistro';

// --- TU PÁGINA DE CLIENTE ---
import ClienteDashboard from './pages/ClienteDashboard';

import './App.css';

// LISTA DE PÁGINAS ACTUALIZADA: Agregamos 'Servicios' explícitamente
const paginasAdmin = [
  { nombre: 'Servicios', ruta: '/' }, // <--- AHORA TIENE SU PROPIA PESTAÑA
  { nombre: 'Reservas', ruta: '/reservas' },
  { nombre: 'Categorías', ruta: '/categorias' },
  { nombre: 'Promociones', ruta: '/promociones' },
  { nombre: 'Combos', ruta: '/combos' },
  { nombre: 'Usuarios', ruta: '/usuarios' },
  { nombre: 'Horarios', ruta: '/horarios' },
  { nombre: 'Pagos', ruta: '/pagos' },
  { nombre: 'Cancelaciones', ruta: '/cancelaciones' },
];

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false); 
  const navigate = useNavigate();
  const location = useLocation(); // Hook para obtener la ruta actual

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    const userStr = localStorage.getItem('user');
    
    if (token && userStr) {
      setIsAuthenticated(true);
      try {
        const user = JSON.parse(userStr);
        setIsAdmin(user.is_staff === true); 
      } catch (e) {
        console.error("Error al leer datos de usuario", e);
        setIsAuthenticated(false);
      }
    } else {
      setIsAuthenticated(false);
      setIsAdmin(false);
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setIsAuthenticated(false);
    setIsAdmin(false);
    navigate('/login');
  };

  // CASO 1: NO AUTENTICADO -> LOGIN O REGISTRO
  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<PaginaLogin />} />
        <Route path="/registro" element={<PaginaRegistro />} />
        <Route path="*" element={<PaginaLogin />} />
      </Routes>
    );
  }

  // CASO 2: AUTENTICADO COMO CLIENTE (is_staff = false)
  if (!isAdmin) {
     return (
        <Box sx={{ flexGrow: 1 }}>
            <AppBar position="static" color="secondary"> 
                <Container maxWidth="xl">
                    <Toolbar>
                        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
                            SANDÍA EVENTOS
                        </Typography>
                        <Button color="inherit" onClick={handleLogout} startIcon={<LogoutIcon />}>
                            Salir
                        </Button>
                    </Toolbar>
                </Container>
            </AppBar>
            <Routes>
                <Route path="/" element={<ClienteDashboard />} />
                <Route path="*" element={<ClienteDashboard />} />
            </Routes>
        </Box>
     );
  }

  // CASO 3: AUTENTICADO COMO ADMINISTRADOR (is_staff = true)
  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* AppBar con estilo más oscuro para diferenciar admin */}
      <AppBar position="static" sx={{ bgcolor: '#212121' }}> 
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            
            {/* ICONO Y TÍTULO DE LA APP (Ya no es un botón de navegación) */}
            <DashboardIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
            <Typography
              variant="h6"
              noWrap
              component="div" // Cambiado a div para que no sea un link confuso
              sx={{
                mr: 4,
                display: { xs: 'none', md: 'flex' },
                fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
                fontWeight: 700,
                letterSpacing: '.1rem',
                color: 'inherit',
                textDecoration: 'none',
                cursor: 'default'
              }}
            >
              PANEL ADMIN
            </Typography>
            
            {/* MENÚ DE NAVEGACIÓN */}
            <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
              {paginasAdmin.map((page) => {
                // Verificar si la pestaña está activa
                const isActive = location.pathname === page.ruta;
                
                return (
                  <Button
                    key={page.nombre}
                    component={RouterLink}
                    to={page.ruta}
                    sx={{ 
                        my: 2, 
                        color: 'white', 
                        display: 'block',
                        opacity: isActive ? 1 : 0.7, // Resaltar activo
                        borderBottom: isActive ? '3px solid #90caf9' : '3px solid transparent', // Línea debajo del activo
                        borderRadius: 0,
                        '&:hover': {
                            opacity: 1,
                            bgcolor: 'rgba(255,255,255,0.1)'
                        }
                    }}
                  >
                    {page.nombre}
                  </Button>
                );
              })}
            </Box>
            
            {/* BOTÓN SALIR */}
            <Box sx={{ flexGrow: 0 }}>
              <IconButton onClick={handleLogout} sx={{ color: 'white' }} title="Cerrar Sesión">
                <LogoutIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
      
      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        <Routes>
          <Route path="/" element={<PaginaInicio />} />
          <Route path="/reservas" element={<PaginaReservas />} />
          <Route path="/categorias" element={<PaginaCategorias />} />
          <Route path="/promociones" element={<PaginaPromociones />} />
          <Route path="/combos" element={<PaginaCombos />} />
          <Route path="/usuarios" element={<PaginaUsuarios />} />
          <Route path="/horarios" element={<PaginaHorarios />} />
          <Route path="/pagos" element={<PaginaPagos />} />
          <Route path="/cancelaciones" element={<PaginaCancelaciones />} />
          <Route path="/login" element={<PaginaInicio />} />
        </Routes>
      </Container>
    </Box>
  );
}

// --- COMPONENTE PAGINA INICIO (ADMIN - SERVICIOS) ---
function PaginaInicio() {
  const [servicios, setServicios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editItem, setEditItem] = useState(null);

  const fetchServicios = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getServicios();
      setServicios(response.data);
    } catch (err) {
      setError('No se pudo cargar los servicios: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServicios();
  }, []);

  const handleCreateOrUpdate = () => {
    fetchServicios();
    setEditItem(null);
  };

  const handleEditClick = (servicio) => {
    getServicio(servicio.id)
      .then(response => {
        setEditItem(response.data);
      })
      .catch(err => {
        setError("Error al cargar el servicio para editar: " + err.message);
      });
  };

  const handleDeleteClick = async (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este servicio?')) {
      try {
        await deleteServicio(id);
        fetchServicios();
      } catch (err) {
        setError('Error al eliminar el servicio: ' + err.message);
      }
    }
  };

  return (
    <Box>
      {/* Título de la Sección (Opcional, para reforzar que estamos en Servicios) */}
      <Typography variant="h4" gutterBottom sx={{ mb: 3, fontWeight: 'bold' }}>
          Gestión de Servicios
      </Typography>

      <CrearServicioForm 
        onServicioCreado={handleCreateOrUpdate}
        editItem={editItem}
        setEditItem={setEditItem}
      />
      
      <ServiciosList 
        loading={loading}
        error={error}
        servicios={servicios}
        onEdit={handleEditClick}
        onDelete={handleDeleteClick}
      />
    </Box>
  );
}

export default App;