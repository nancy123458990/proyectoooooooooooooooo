import React, { useState, useEffect } from 'react';
import { 
  getServicios, getCombos, getPromociones, createReserva, 
  getHorarios, getCategorias, getReservas, getPagos, getCancelaciones 
} from '../apiService';
import {
  Container, Typography, Grid, Card, CardContent, CardMedia, 
  Button, Box, Tabs, Tab, Dialog, DialogTitle, DialogContent,
  TextField, Select, MenuItem, FormControl, InputLabel, Chip, Divider,
  List, ListItem, ListItemText, Paper, Fade, Avatar, CardActionArea, CardActions
} from '@mui/material';

// Iconos
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CategoryIcon from '@mui/icons-material/Category';
import PaymentIcon from '@mui/icons-material/Payment';
import EventIcon from '@mui/icons-material/Event';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import StarIcon from '@mui/icons-material/Star';
import HistoryIcon from '@mui/icons-material/History';
import CelebrationIcon from '@mui/icons-material/Celebration';

function ClienteDashboard() {
  const [tabValue, setTabValue] = useState(0);
  
  // Datos
  const [servicios, setServicios] = useState([]);
  const [combos, setCombos] = useState([]);
  const [promociones, setPromociones] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [horarios, setHorarios] = useState([]);
  
  // Datos Personales
  const [misReservas, setMisReservas] = useState([]);
  const [misPagos, setMisPagos] = useState([]);
  const [misCancelaciones, setMisCancelaciones] = useState([]);
  
  // Modal
  const [openReserva, setOpenReserva] = useState(false);
  const [itemSeleccionado, setItemSeleccionado] = useState(null);
  const [fechaEvento, setFechaEvento] = useState('');
  const [horarioId, setHorarioId] = useState('');
  const [direccion, setDireccion] = useState('');
  
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    // Carga de datos
    getServicios().then(res => setServicios(res.data)).catch(console.error);
    getCombos().then(res => setCombos(res.data)).catch(console.error);
    getPromociones().then(res => setPromociones(res.data)).catch(console.error);
    getCategorias().then(res => setCategorias(res.data)).catch(console.error);
    getHorarios().then(res => setHorarios(res.data)).catch(console.error);
    getReservas().then(res => setMisReservas(res.data)).catch(console.error);
    getPagos().then(res => setMisPagos(res.data)).catch(console.error);
    getCancelaciones().then(res => setMisCancelaciones(res.data)).catch(console.error);
  }, []);

  const handleReservarClick = (item, tipo) => {
    setItemSeleccionado({ ...item, tipoItem: tipo }); 
    setOpenReserva(true);
  };

  const handleConfirmarReserva = async () => {
    if (!fechaEvento || !horarioId || !direccion) {
        alert("Por favor completa todos los campos.");
        return;
    }
    const precio = parseFloat(itemSeleccionado.precio_base || itemSeleccionado.precio_combo || 0);
    const reservaData = {
        cliente: user.id,
        horario: horarioId,
        codigo_reserva: `WEB-${Date.now()}`,
        fecha_evento: fechaEvento,
        fecha_inicio: "12:00:00",
        direccion_evento: direccion,
        subtotal: precio,
        total: precio,
        estado: 'PENDIENTE',
        notas_especiales: `Reserva web de ${itemSeleccionado.nombre} (${itemSeleccionado.tipoItem})`
    };

    try {
        await createReserva(reservaData);
        alert("¡Solicitud enviada!");
        setOpenReserva(false);
        getReservas().then(res => setMisReservas(res.data));
        setFechaEvento(''); setDireccion(''); setHorarioId('');
    } catch (error) {
        const msg = error.response?.data?.detail || error.message;
        alert("Error al reservar: " + msg);
    }
  };

  // --- COMPONENTES UI REUTILIZABLES ---

  const EmptyState = ({ message, icon }) => (
    <Box sx={{ textAlign: 'center', py: 6, opacity: 0.7 }}>
        {icon}
        <Typography variant="h6" sx={{ mt: 2 }}>{message}</Typography>
    </Box>
  );

  const cardStyle = {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
    borderRadius: 3,
    position: 'relative',
    overflow: 'visible',
    '&:hover': {
        transform: 'translateY(-5px)',
        boxShadow: '0 10px 20px rgba(0,0,0,0.4)',
        zIndex: 1
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
      
      {/* --- HERO BANNER --- */}
      <Paper 
        elevation={0}
        sx={{ 
            p: 4, mb: 5, borderRadius: 4, 
            background: 'linear-gradient(135deg, #212121 0%, #424242 100%)',
            color: 'white',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: 3
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
            <Avatar sx={{ width: 80, height: 80, bgcolor: 'primary.main', fontSize: '2rem' }}>
                {user.nombre ? user.nombre[0].toUpperCase() : 'C'}
            </Avatar>
            <Box>
                <Typography variant="h3" component="h1" fontWeight="bold">
                    Hola, {user.nombre}
                </Typography>
                <Typography variant="h6" sx={{ opacity: 0.8, mt: 1 }}>
                    ¿Qué celebramos hoy? Explora nuestros servicios exclusivos.
                </Typography>
            </Box>
        </Box>
        {/* Elemento decorativo de fondo */}
        <CelebrationIcon sx={{ position: 'absolute', right: -20, bottom: -20, fontSize: '180px', opacity: 0.05, transform: 'rotate(-20deg)' }} />
      </Paper>

      {/* --- TABS --- */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
        <Paper elevation={3} sx={{ borderRadius: 5, bgcolor: 'background.paper' }}>
            <Tabs 
                value={tabValue} 
                onChange={(e, val) => setTabValue(val)} 
                variant="scrollable"
                scrollButtons="auto"
                textColor="inherit"
                indicatorColor="primary"
                sx={{ 
                    '& .MuiTab-root': { textTransform: 'none', fontWeight: 'bold', fontSize: '1rem', minHeight: 60, px: 3 }
                }}
            >
            <Tab icon={<EventIcon />} iconPosition="start" label="Servicios" />
            <Tab icon={<StarIcon />} iconPosition="start" label="Combos" />
            <Tab icon={<LocalOfferIcon />} iconPosition="start" label="Promos" />
            <Tab icon={<CategoryIcon />} iconPosition="start" label="Categorías" />
            <Tab icon={<HistoryIcon />} iconPosition="start" label="Mis Reservas" />
            <Tab icon={<PaymentIcon />} iconPosition="start" label="Pagos" />
            <Tab icon={<CancelIcon />} iconPosition="start" label="Cancelaciones" />
            </Tabs>
        </Paper>
      </Box>

      {/* --- CONTENIDO --- */}
      
      {/* 0. SERVICIOS */}
      {tabValue === 0 && (
        <Fade in={true}>
        <Grid container spacing={3}>
          {servicios.map((serv) => (
            <Grid item xs={12} sm={6} md={4} key={serv.id}>
              <Card sx={cardStyle}>
                {serv.imagen && <CardMedia component="img" height="160" image={serv.imagen} alt={serv.nombre} sx={{ borderTopLeftRadius: 12, borderTopRightRadius: 12 }} />}
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ mb: 1 }}>
                      <Chip label={serv.categoria_nombre || "General"} size="small" color="primary" variant="outlined" />
                  </Box>
                  <Typography variant="h6" fontWeight="bold" gutterBottom>{serv.nombre}</Typography>
                  <Typography variant="body2" color="text.secondary" paragraph>
                    {serv.descripcion}
                  </Typography>
                  <Typography variant="h5" color="primary.main" fontWeight="bold">
                    ${serv.precio_base}
                  </Typography>
                </CardContent>
                <CardActions sx={{ p: 2, pt: 0 }}>
                    <Button variant="contained" fullWidth size="large" onClick={() => handleReservarClick(serv, 'servicio')}>
                        Reservar Ahora
                    </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
        </Fade>
      )}

      {/* 1. COMBOS */}
      {tabValue === 1 && (
        <Fade in={true}>
          <Grid container spacing={3}>
          {combos.map((combo) => (
            <Grid item xs={12} sm={6} md={4} key={combo.id}>
              <Card sx={{ ...cardStyle, border: '1px solid rgba(156, 39, 176, 0.3)' }}>
                <Box sx={{ position: 'absolute', top: 10, right: 10 }}>
                    <Chip label="Combo" color="secondary" size="small" />
                </Box>
                {combo.imagen && <CardMedia component="img" height="160" image={combo.imagen} alt={combo.nombre} sx={{ borderTopLeftRadius: 12, borderTopRightRadius: 12 }} />}
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" color="secondary.main" fontWeight="bold">{combo.nombre}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ my: 1 }}>
                    {combo.descripcion}
                  </Typography>
                  <Typography variant="h5" color="secondary.main" fontWeight="bold" sx={{ mt: 2 }}>
                    ${combo.precio_combo}
                  </Typography>
                </CardContent>
                <CardActions sx={{ p: 2, pt: 0 }}>
                    <Button variant="contained" color="secondary" fullWidth size="large" onClick={() => handleReservarClick(combo, 'combo')}>
                        ¡Lo Quiero!
                    </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
        </Fade>
      )}

      {/* 2. PROMOCIONES */}
      {tabValue === 2 && (
        <Fade in={true}>
        <Grid container spacing={3}>
            {promociones.map((promo) => (
            <Grid item xs={12} sm={6} md={4} key={promo.id}>
              <Card sx={{ ...cardStyle, background: 'linear-gradient(to bottom right, #2c3e50, #000000)' }}>
                <CardContent sx={{ textAlign: 'center', py: 4 }}>
                  <LocalOfferIcon sx={{ fontSize: 40, color: '#ffeb3b', mb: 1 }} />
                  <Typography variant="h5" color="white" fontWeight="bold" gutterBottom>{promo.nombre}</Typography>
                  <Typography variant="body1" color="rgba(255,255,255,0.7)">{promo.descripcion}</Typography>
                  <Box sx={{ my: 3, py: 1, px: 2, bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 2, display: 'inline-block' }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#ffeb3b' }}>
                        {promo.descuento_porcentaje ? `${promo.descuento_porcentaje}% OFF` : `$${promo.descuento_monto} OFF`}
                    </Typography>
                  </Box>
                  <Typography variant="caption" display="block" color="rgba(255,255,255,0.5)">
                    Válido hasta: {new Date(promo.fecha_fin).toLocaleDateString()}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        </Fade>
      )}

      {/* 3. CATEGORÍAS */}
      {tabValue === 3 && (
        <Fade in={true}>
        <Grid container spacing={3}>
           {categorias.map((cat) => (
            <Grid item xs={12} sm={6} md={3} key={cat.id}>
                <Card sx={{ ...cardStyle, justifyContent: 'center', alignItems: 'center', py: 3, textAlign: 'center' }}>
                    <CategoryIcon color="action" sx={{ fontSize: 50, mb: 2, opacity: 0.5 }}/>
                    <Typography variant="h6" fontWeight="bold">{cat.nombre}</Typography>
                    <Typography variant="body2" color="text.secondary">{cat.descripcion}</Typography>
                </Card>
            </Grid>
           ))}
        </Grid>
        </Fade>
      )}

      {/* 4. MIS RESERVAS */}
      {tabValue === 4 && (
        <Paper elevation={3} sx={{ borderRadius: 3, overflow: 'hidden' }}>
            {misReservas.length === 0 ? 
                <EmptyState message="Aún no has realizado ninguna reserva." icon={<EventIcon sx={{ fontSize: 60 }}/>} /> 
            : (
                <List sx={{ p: 0 }}>
                    {misReservas.map((res, index) => (
                        <React.Fragment key={res.id}>
                            <ListItem sx={{ py: 2, '&:hover': { bgcolor: 'rgba(255,255,255,0.05)' } }}>
                                <Box sx={{ mr: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 80 }}>
                                    <Typography variant="caption" color="text.secondary">EVENTO</Typography>
                                    <Typography variant="body1" fontWeight="bold">{res.fecha_evento}</Typography>
                                </Box>
                                <ListItemText 
                                    primary={
                                        <Typography variant="h6">
                                            Reserva #{res.codigo_reserva}
                                        </Typography>
                                    }
                                    secondary={
                                        <Box sx={{ mt: 1 }}>
                                            <Typography variant="body2" color="text.secondary">📍 {res.direccion_evento}</Typography>
                                            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>💰 Total: ${res.total}</Typography>
                                        </Box>
                                    }
                                />
                                <Box sx={{ textAlign: 'right' }}>
                                    <Chip 
                                        label={res.estado} 
                                        color={res.estado === 'CONFIRMADA' ? 'success' : res.estado === 'CANCELADA' ? 'error' : 'warning'} 
                                        variant="outlined"
                                        icon={res.estado === 'CONFIRMADA' ? <CheckCircleIcon/> : res.estado === 'CANCELADA' ? <CancelIcon/> : <AccessTimeIcon/>}
                                    />
                                </Box>
                            </ListItem>
                            {index < misReservas.length - 1 && <Divider component="li" />}
                        </React.Fragment>
                    ))}
                </List>
            )}
        </Paper>
      )}

      {/* 5. MIS PAGOS */}
      {tabValue === 5 && (
         <Paper elevation={3} sx={{ borderRadius: 3, overflow: 'hidden' }}>
            {misPagos.length === 0 ? 
                <EmptyState message="No tienes pagos registrados." icon={<PaymentIcon sx={{ fontSize: 60 }}/>} />
            : (
                <List sx={{ p: 0 }}>
                    {misPagos.map((pago, index) => (
                        <React.Fragment key={pago.id}>
                            <ListItem sx={{ py: 2 }}>
                                <Box sx={{ mr: 3, p: 1, bgcolor: 'rgba(25, 118, 210, 0.1)', borderRadius: '50%' }}>
                                    <PaymentIcon color="primary" />
                                </Box>
                                <ListItemText 
                                    primary={<Typography variant="subtitle1" fontWeight="bold">Pago realizado</Typography>}
                                    secondary={`Método: ${pago.metodo_pago} | Fecha: ${new Date(pago.fecha_pago).toLocaleDateString()}`}
                                />
                                <Box sx={{ textAlign: 'right' }}>
                                    <Typography variant="h6" fontWeight="bold" color="success.main">+ ${pago.monto}</Typography>
                                    <Typography variant="caption" color="text.secondary">{pago.estado_pago}</Typography>
                                </Box>
                            </ListItem>
                            {index < misPagos.length - 1 && <Divider component="li" />}
                        </React.Fragment>
                    ))}
                </List>
            )}
         </Paper>
      )}

      {/* 6. MIS CANCELACIONES */}
      {tabValue === 6 && (
         <Paper elevation={3} sx={{ borderRadius: 3, overflow: 'hidden' }}>
             {misCancelaciones.length === 0 ? 
                <EmptyState message="¡Excelente! No tienes cancelaciones." icon={<CheckCircleIcon sx={{ fontSize: 60, color: 'success.main' }}/>} />
             : (
                 <List sx={{ p: 0 }}>
                     {misCancelaciones.map((canc, index) => (
                         <React.Fragment key={canc.id}>
                             <ListItem sx={{ py: 2 }}>
                                 <Box sx={{ mr: 3, p: 1, bgcolor: 'rgba(211, 47, 47, 0.1)', borderRadius: '50%' }}>
                                     <CancelIcon color="error"/>
                                 </Box>
                                 <ListItemText 
                                     primary={<Typography variant="subtitle1" fontWeight="bold" color="error">Reserva Cancelada</Typography>}
                                     secondary={`ID Reserva: ${canc.reserva} | Motivo: ${canc.motivo}`}
                                 />
                                 <Box>
                                     <Typography variant="body2" fontWeight="bold">Reembolso: ${canc.reembolso_aplicado}</Typography>
                                 </Box>
                             </ListItem>
                             {index < misCancelaciones.length - 1 && <Divider component="li" />}
                         </React.Fragment>
                     ))}
                 </List>
             )}
          </Paper>
      )}

      {/* MODAL DE RESERVA */}
      <Dialog open={openReserva} onClose={() => setOpenReserva(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: 'bold' }}>Reservar: {itemSeleccionado?.nombre}</DialogTitle>
        <DialogContent>
            <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 3 }}>
                <TextField
                    label="Fecha del Evento"
                    type="date"
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    value={fechaEvento}
                    onChange={(e) => setFechaEvento(e.target.value)}
                />
                 <TextField
                    label="Dirección del Evento"
                    fullWidth
                    value={direccion}
                    onChange={(e) => setDireccion(e.target.value)}
                    placeholder="Ej: Av. Principal 123"
                />
                <FormControl fullWidth>
                    <InputLabel>Horario Disponible</InputLabel>
                    <Select
                        value={horarioId}
                        label="Horario Disponible"
                        onChange={(e) => setHorarioId(e.target.value)}
                    >
                        {horarios.filter(h => h.disponible).map(h => (
                            <MenuItem key={h.id} value={h.id}>{h.fecha} ({h.hora_inicio} - {h.hora_fin})</MenuItem>
                        ))}
                    </Select>
                </FormControl>
                
                <Divider />
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="subtitle1">Total a pagar:</Typography>
                    <Typography variant="h4" color="primary.main" fontWeight="bold">
                        ${itemSeleccionado?.precio_base || itemSeleccionado?.precio_combo}
                    </Typography>
                </Box>

                <Button 
                    variant="contained" 
                    size="large" 
                    onClick={handleConfirmarReserva}
                    sx={{ mt: 1, py: 1.5, borderRadius: 2 }}
                >
                    Confirmar Solicitud
                </Button>
            </Box>
        </DialogContent>
      </Dialog>

    </Container>
  );
}

export default ClienteDashboard;