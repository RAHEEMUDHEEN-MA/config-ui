import React from 'react';
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  IconButton,
  Badge,
  Divider
} from '@mui/material';
import {
  School as SchoolIcon,
  People as PeopleIcon,
  NotificationsNone as NotificationsIcon,
  Phone as PhoneIcon,
  ContentCopy as CopyIcon,
  WhatsApp as WhatsAppIcon,
  CalendarToday as CalendarIcon,
  WarningAmber as WarningIcon,
  InfoOutlined as InfoIcon,
  PersonOutline as ActiveUserIcon,
  PersonAddAlt as NewUserIcon
} from '@mui/icons-material';
import Chart from 'react-apexcharts';
import { useTheme, alpha } from '@mui/material/styles';

const notifications = [
  {
    id: 1,
    title: 'Pending payment',
    date: '6 days ago',
    description: 'The August payment for DIAT Admin is due.',
    icon: <WarningIcon sx={{ color: 'warning.main' }} />,
    type: 'warning'
  },
  {
    id: 2,
    title: 'Modification',
    date: '25 Jun 2026',
    description: 'Status based course visibility in new admission form',
    icon: <InfoIcon sx={{ color: 'info.main' }} />
  },
  {
    id: 3,
    title: 'Modification',
    date: '25 Jun 2026',
    description: 'Added GST Payment as a expense category',
    icon: <InfoIcon sx={{ color: 'info.main' }} />
  },
  {
    id: 4,
    title: 'Modification',
    date: '05 Jun 2026',
    description: 'New Courses (DMCC) Added In IT',
    icon: <InfoIcon sx={{ color: 'info.main' }} />
  },
  {
    id: 5,
    title: 'Modification',
    date: '31 May 2026',
    description: 'Disable spinner wheel functionality for...',
    icon: <InfoIcon sx={{ color: 'info.main' }} />
  }
];

const contacts = [
  { id: 1, name: 'RAHEESH PM', role: 'EXECUTIVE MANAGER', phone: '9746180649' },
  { id: 2, name: 'ABDU SHAHEED MA', role: 'MANAGER IT', phone: '8921898118' },
  { id: 3, name: 'ABDUL SALEEM PK', role: 'MANAGER CALICUT', phone: '7012662939' },
  { id: 4, name: 'JISHAD CP', role: 'SCM', phone: '8848025797' },
  { id: 5, name: 'ANAS', role: 'ACCOUNTANT', phone: '8547747402' }
];

const DummyCalendar = () => {
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const dates = [];
  
  // padding for august 2026
  for (let i = 0; i < 6; i++) dates.push('');
  for (let i = 1; i <= 31; i++) dates.push(i);

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="subtitle1" fontWeight={600} color="brand.textPrimary">August 2026</Typography>
        <Box>
          <IconButton size="small"><Typography variant="body2" color="brand.textMuted">&lt;</Typography></IconButton>
          <IconButton size="small"><Typography variant="body2" color="brand.textMuted">&gt;</Typography></IconButton>
        </Box>
      </Box>
      <Grid container spacing={1}>
        {days.map((day, index) => (
          <Grid item xs={12/7} key={`day-${index}`} textAlign="center">
            <Typography variant="caption" fontWeight={600} color="brand.textLightMuted">{day}</Typography>
          </Grid>
        ))}
        {dates.map((date, index) => (
          <Grid item xs={12/7} key={`date-${index}`} textAlign="center">
            <Box
              sx={{
                width: 32,
                height: 32,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '999px',
                margin: '0 auto',
                bgcolor: date === 11 ? 'brand.primary' : 'transparent',
                color: date === 11 ? '#fff' : 'brand.textPrimary',
                fontWeight: date === 11 ? 600 : 400,
                cursor: date ? 'pointer' : 'default',
                '&:hover': {
                  bgcolor: date && date !== 11 ? 'brand.surfaceHover' : (date === 11 ? 'brand.primary' : 'transparent')
                }
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: 'inherit' }}>{date}</Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

const DashboardDefault = () => {
  const theme = useTheme();

  const areaChartOptions = {
    chart: {
      type: 'area',
      toolbar: { show: false },
      fontFamily: theme.palette.fontFamily
    },
    dataLabels: { enabled: false },
    stroke: { curve: 'smooth', width: 2 },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: '#94a3b8' } }
    },
    yaxis: {
      labels: { style: { colors: '#94a3b8' } }
    },
    grid: {
      strokeDashArray: 4,
      borderColor: '#e2e8f0'
    },
    colors: ['#3b82f6', '#8b5cf6'],
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0,
        stops: [0, 100]
      }
    },
    legend: { 
      position: 'top',
      horizontalAlign: 'right'
    }
  };

  const areaChartSeries = [
    { name: 'Students', data: [31, 40, 28, 51, 42, 109, 100, 120] },
    { name: 'Staff', data: [11, 32, 45, 32, 34, 52, 41, 55] }
  ];

  return (
    <Box sx={{ p: { xs: 1, md: 2 } }}>
      <Grid container spacing={3}>
        
        {/* Top Row: Graph (8) and Stats (4) */}
        <Grid item xs={12} md={8}>
          <Card sx={{ 
            borderRadius: '16px', 
            boxShadow: 'none', 
            border: '1px solid', 
            borderColor: 'brand.border',
            bgcolor: 'brand.surface',
            height: '100%'
          }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} color="brand.textPrimary" mb={2}>
                Enrollment Overview
              </Typography>
              <Box sx={{ height: 350 }}>
                <Chart options={areaChartOptions} series={areaChartSeries} type="area" height="100%" />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Box display="flex" flexDirection="column" gap={3} height="100%">
            {/* Total Students Card */}
            <Card sx={{ 
              bgcolor: 'brand.surface',
              borderRadius: '16px',
              boxShadow: 'none',
              border: '1px solid',
              borderColor: 'brand.border',
              flex: 1
            }}>
              <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%' }}>
                <Box display="flex" alignItems="center" mb={3}>
                  <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.12), color: 'primary.main', mr: 2, width: 56, height: 56 }}>
                    <SchoolIcon fontSize="medium" />
                  </Avatar>
                  <Box>
                    <Typography variant="h3" component="div" sx={{ fontWeight: 700, color: 'brand.textPrimary', lineHeight: 1.2 }}>43</Typography>
                    <Typography variant="body2" sx={{ color: 'brand.textMuted', fontWeight: 500 }}>Total Students</Typography>
                  </Box>
                </Box>
                <Box display="flex" gap={1.5}>
                  <Box sx={{ bgcolor: alpha(theme.palette.success.main, 0.1), color: 'success.main', px: 1.5, py: 0.5, borderRadius: '999px', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <ActiveUserIcon fontSize="small" sx={{ fontSize: '1rem' }} />
                    <Typography variant="caption" fontWeight={600}>Active 26</Typography>
                  </Box>
                  <Box sx={{ bgcolor: alpha(theme.palette.info.main, 0.1), color: 'info.main', px: 1.5, py: 0.5, borderRadius: '999px', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <NewUserIcon fontSize="small" sx={{ fontSize: '1rem' }} />
                    <Typography variant="caption" fontWeight={600}>New 7</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>

            {/* Total Staffs Card */}
            <Card sx={{ 
              bgcolor: 'brand.surface',
              borderRadius: '16px',
              boxShadow: 'none',
              border: '1px solid',
              borderColor: 'brand.border',
              flex: 1
            }}>
              <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%' }}>
                <Box display="flex" alignItems="center" mb={3}>
                  <Avatar sx={{ bgcolor: alpha(theme.palette.secondary.main, 0.12), color: 'secondary.main', mr: 2, width: 56, height: 56 }}>
                    <PeopleIcon fontSize="medium" />
                  </Avatar>
                  <Box>
                    <Typography variant="h3" component="div" sx={{ fontWeight: 700, color: 'brand.textPrimary', lineHeight: 1.2 }}>4</Typography>
                    <Typography variant="body2" sx={{ color: 'brand.textMuted', fontWeight: 500 }}>Total Staff</Typography>
                  </Box>
                </Box>
                <Box display="flex" gap={1.5}>
                  <Box sx={{ bgcolor: alpha(theme.palette.success.main, 0.1), color: 'success.main', px: 1.5, py: 0.5, borderRadius: '999px', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <ActiveUserIcon fontSize="small" sx={{ fontSize: '1rem' }} />
                    <Typography variant="caption" fontWeight={600}>Active 3</Typography>
                  </Box>
                  <Box sx={{ bgcolor: alpha(theme.palette.info.main, 0.1), color: 'info.main', px: 1.5, py: 0.5, borderRadius: '999px', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <NewUserIcon fontSize="small" sx={{ fontSize: '1rem' }} />
                    <Typography variant="caption" fontWeight={600}>New 0</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Grid>

        {/* Bottom Row: Calendar, Notifications, Contacts */}
        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: '16px', minHeight: 400, boxShadow: 'none', border: '1px solid', borderColor: 'brand.border', bgcolor: 'brand.surface' }}>
            <CardContent sx={{ p: 3 }}>
              <Box display="flex" alignItems="center" gap={2} mb={3}>
                <Box sx={{ width: 44, height: 44, borderRadius: '12px', bgcolor: 'brand.surfaceHover', color: 'brand.primary', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <CalendarIcon />
                </Box>
                <Box>
                  <Typography variant="caption" color="brand.textMuted" fontWeight={500}>Today</Typography>
                  <Typography variant="subtitle1" fontWeight={600} color="brand.textPrimary">11 Aug 2026</Typography>
                </Box>
              </Box>
              <DummyCalendar />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: '16px', minHeight: 400, boxShadow: 'none', border: '1px solid', borderColor: 'brand.border', bgcolor: 'brand.surface' }}>
            <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
              <Box display="flex" alignItems="center" gap={1.5} pt={3} px={3} mb={1}>
                <Box sx={{ width: 44, height: 44, borderRadius: '12px', bgcolor: 'brand.surfaceHover', color: 'brand.primary', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Badge color="error" variant="dot">
                    <NotificationsIcon />
                  </Badge>
                </Box>
                <Typography variant="h6" fontWeight={600} color="brand.textPrimary">
                  Notifications <Box component="span" sx={{ bgcolor: '#ef4444', color: 'white', borderRadius: '999px', px: 1.5, py: 0.25, ml: 1, fontSize: '0.75rem', fontWeight: 600 }}>1</Box>
                </Typography>
              </Box>
              <List disablePadding>
                {notifications.map((item, index) => (
                  <Box key={item.id}>
                    <ListItem alignItems="flex-start" sx={{ px: 3, py: 2 }}>
                      <ListItemAvatar sx={{ minWidth: 44 }}>
                        <Avatar sx={{ bgcolor: alpha(theme.palette[item.type || 'info'].main, 0.1), color: `${item.type || 'info'}.main`, width: 32, height: 32 }}>
                          {item.icon}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Box display="flex" justifyContent="space-between" alignItems="center" mb={0.5}>
                            <Typography variant="subtitle2" fontWeight={600} color="brand.textPrimary">
                              {item.title}
                            </Typography>
                            <Typography variant="caption" color="brand.textLightMuted" fontWeight={500}>
                              {item.date}
                            </Typography>
                          </Box>
                        }
                        secondary={
                          <Typography variant="body2" color="brand.textMuted">
                            {item.description}
                          </Typography>
                        }
                      />
                    </ListItem>
                    {index < notifications.length - 1 && <Divider sx={{ mx: 3, borderColor: 'brand.border' }} />}
                  </Box>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: '16px', height: '100%', minHeight: 400, display: 'flex', flexDirection: 'column', boxShadow: 'none', border: '1px solid', borderColor: 'brand.border', bgcolor: 'brand.surface' }}>
            <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 0, '&:last-child': { pb: 0 } }}>
              <Box display="flex" alignItems="center" gap={2} p={3}>
                <Box sx={{ width: 44, height: 44, borderRadius: '12px', bgcolor: 'brand.surfaceHover', color: 'brand.primary', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <PeopleIcon />
                </Box>
                <Typography variant="h6" fontWeight={600} color="brand.textPrimary">Contacts</Typography>
              </Box>
              <Divider sx={{ borderColor: 'brand.border' }} />
              <List sx={{ flexGrow: 1, overflow: 'auto', p: 0 }}>
                {contacts.map((contact, index) => (
                  <Box key={contact.id}>
                    <ListItem sx={{ py: 2, px: 3 }}>
                      <ListItemText
                        primary={<Typography variant="subtitle2" fontWeight={600} color="brand.textPrimary">{contact.name}</Typography>}
                        secondary={<Typography variant="caption" color="brand.textMuted" fontWeight={500}>{contact.role}</Typography>}
                      />
                      <Box display="flex" gap={1}>
                        <IconButton size="small" sx={{ color: 'brand.primary', bgcolor: 'brand.surfaceHover', borderRadius: '999px', '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.15) } }}>
                          <PhoneIcon sx={{ fontSize: '1.1rem' }} />
                        </IconButton>
                        <IconButton size="small" sx={{ color: 'success.main', bgcolor: alpha(theme.palette.success.main, 0.1), borderRadius: '999px', '&:hover': { bgcolor: alpha(theme.palette.success.main, 0.15) } }}>
                          <WhatsAppIcon sx={{ fontSize: '1.1rem' }} />
                        </IconButton>
                      </Box>
                    </ListItem>
                    {index < contacts.length - 1 && <Divider sx={{ mx: 3, borderColor: 'brand.border' }} />}
                  </Box>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

      </Grid>
    </Box>
  );
};

export default DashboardDefault;
