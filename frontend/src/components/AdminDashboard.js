// import React, { useState, useEffect } from "react";
// import {
//   Box,
//   Grid,
//   Paper,
//   Typography,
//   IconButton,
//   Container,
//   CircularProgress,
//   useTheme,
//   Avatar,
//   Divider,
//   Tooltip,
//   Badge,
//   Stack,
//   List,
//   ListItem,
//   ListItemIcon,
//   ListItemText,
//   Drawer,
//   CssBaseline,
//   AppBar,
//   Toolbar
// } from "@mui/material";
// import { styled, alpha } from "@mui/material/styles";
// import {
//   PieChart,
//   Pie,
//   Cell,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip as RechartsTooltip,
//   Legend,
//   ResponsiveContainer
// } from "recharts";
// import {
//   FiRefreshCw,
//   FiDownload,
//   FiShoppingBag,
//   FiDollarSign,
//   FiTrendingUp,
//   FiUsers,
//   FiCreditCard,
//   FiMail,
//   FiBell,
//   FiHome,
//   FiFileText,
//   FiMenu,
//   FiTruck,
//   FiCoffee,
//   FiPackage
// } from "react-icons/fi";

// // Expanded vibrant color palette
// const COLORS = [
//   "#6366f1", // indigo
//   "#8b5cf6", // violet
//   "#10b981", // emerald
//   "#f59e0b", // amber
//   "#ef4444", // red
//   "#3b82f6", // blue
//   "#ec4899", // pink
//   "#14b8a6", // teal
//   "#f97316", // orange
//   "#84cc16", // lime
//   "#a855f7", // purple
//   "#06b6d4"  // cyan
// ];

// // Month names for display
// const monthNames = ["January", "February", "March", "April", "May", "June", 
//                    "July", "August", "September", "October", "November", "December"];

// // Custom styled dashboard card with gradient and hover effects
// const DashboardCard = styled(Paper)(({ theme }) => ({
//   padding: theme.spacing(3),
//   height: "100%",
//   display: "flex",
//   flexDirection: "column",
//   borderRadius: "16px",
//   background: `linear-gradient(145deg, ${theme.palette.background.paper} 0%, ${alpha(theme.palette.background.default, 0.7)} 100%)`,
//   boxShadow: `0 6px 16px ${alpha(theme.palette.primary.light, 0.1)}`,
//   border: `1px solid ${alpha(theme.palette.primary.light, 0.2)}`,
//   transition: "all 0.3s ease-in-out",
//   "&:hover": {
//     transform: "translateY(-5px)",
//     boxShadow: `0 12px 28px ${alpha(theme.palette.primary.main, 0.2)}`,
//     borderColor: theme.palette.primary.main,
//     background: `linear-gradient(145deg, ${alpha(theme.palette.primary.light, 0.08)} 0%, ${alpha(theme.palette.background.paper, 0.95)} 100%)`
//   }
// }));

// const Header = styled(Box)(({ theme }) => ({
//   display: "flex",
//   justifyContent: "space-between",
//   alignItems: "center",
//   marginBottom: theme.spacing(4),
//   paddingBottom: theme.spacing(2),
//   borderBottom: `1px solid ${theme.palette.divider}`
// }));

// const drawerWidth = 260;

// // Stats card component with dynamic coloring
// const StatsCard = ({ icon, title, value, subValue, change, color }) => {
//   const theme = useTheme();
//   const isPositive = change >= 0;
  
//   return (
//     <DashboardCard sx={{
//       background: `linear-gradient(135deg, 
//         ${alpha(theme.palette[color].light, 0.12)} 0%, 
//         ${alpha(theme.palette[color].dark, 0.08)} 100%)`,
//       borderColor: alpha(theme.palette[color].main, 0.3),
//       '&:hover': {
//         borderColor: theme.palette[color].main
//       }
//     }}>
//       <Box display="flex" justifyContent="space-between" alignItems="center">
//         <Avatar sx={{ 
//           bgcolor: alpha(theme.palette[color].main, 0.15),
//           color: theme.palette[color].main,
//           width: 50,
//           height: 50,
//           boxShadow: `0 4px 16px ${alpha(theme.palette[color].main, 0.25)}`,
//           transition: 'all 0.3s ease'
//         }}>
//           {icon}
//         </Avatar>
//         <Box textAlign="right">
//           <Typography variant="subtitle2" color="text.secondary">
//             {title}
//           </Typography>
//           <Typography variant="h4" fontWeight={700} sx={{ mt: 0.5 }}>
//             {value}
//           </Typography>
//           {subValue && (
//             <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
//               {subValue}
//             </Typography>
//           )}
//         </Box>
//       </Box>
//       <Box mt={2} display="flex" alignItems="center">
//         <Box
//           component="span"
//           sx={{
//             display: "inline-flex",
//             alignItems: "center",
//             justifyContent: "center",
//             width: 26,
//             height: 26,
//             borderRadius: "50%",
//             bgcolor: isPositive ? alpha(theme.palette.success.main, 0.15) : alpha(theme.palette.error.main, 0.15),
//             mr: 1,
//             boxShadow: `0 2px 10px ${alpha(isPositive ? theme.palette.success.main : theme.palette.error.main, 0.25)}`,
//             transition: 'all 0.3s ease'
//           }}
//         >
//           <FiTrendingUp 
//             size={16} 
//             color={isPositive ? theme.palette.success.main : theme.palette.error.main} 
//           />
//         </Box>
//         <Typography
//           variant="body2"
//           sx={{
//             color: isPositive ? "success.main" : "error.main",
//             fontWeight: 600
//           }}
//         >
//           {isPositive ? "+" : ""}{change}% vs last month
//         </Typography>
//       </Box>
//     </DashboardCard>
//   );
// };

// const AdminDashboard = () => {
//   const theme = useTheme();
//   const [loading, setLoading] = useState(true);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [data, setData] = useState({
//     stats: [],
//     bestSellingItems: [],
//     barData: []
//   });

//   const handleDrawerToggle = () => {
//     setMobileOpen(!mobileOpen);
//   };

//   // Data generation function with month-to-date revenue calculation
//   const generateData = () => {
//     setLoading(true);
    
//     // Get current date information
//     const currentDate = new Date();
//     const currentMonth = currentDate.getMonth();
//     const currentYear = currentDate.getFullYear();
//     const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
//     const currentDay = currentDate.getDate();
    
//     // Generate realistic monthly revenue
//     const monthlyRevenue = Math.random() * 50000 + 10000;
    
//     // Calculate month-to-date revenue (proportional to days passed)
//     const monthToDateRevenue = (monthlyRevenue * (currentDay / daysInMonth)).toFixed(2);
    
//     // Calculate daily average for the month
//     const dailyAverage = (monthlyRevenue / daysInMonth).toFixed(2);
    
//     const stats = [
//       {
//         title: `Total Revenue (${monthNames[currentMonth]} MTD)`,
//         value: `$${monthToDateRevenue}`,
//         subValue: `Avg: $${dailyAverage}/day (${currentDay}/${daysInMonth} days)`,
//         change: (Math.random() * 15 + 5).toFixed(1),
//         icon: <FiDollarSign size={22} />,
//         color: "primary"
//       },
//       {
//         title: "Delivery",
//         value: Math.floor(Math.random() * 300 + 100),
//         change: (Math.random() * 12 + 3).toFixed(1),
//         icon: <FiTruck size={22} />,
//         color: "secondary"
//       },
//       {
//         title: "Dine-In",
//         value: Math.floor(Math.random() * 250 + 80),
//         change: (Math.random() * 8 + 2).toFixed(1),
//         icon: <FiCoffee size={22} />,
//         color: "info"
//       },
//       {
//         title: "Take Away",
//         value: Math.floor(Math.random() * 200 + 50),
//         change: (Math.random() * 10 + 5).toFixed(1),
//         icon: <FiPackage size={22} />,
//         color: "warning"
//       }
//     ];

//     const bestSellingItems = [
//       { name: "Chicken Burger", value: Math.floor(Math.random() * 120 + 80) },
//       { name: "Pizza Margherita", value: Math.floor(Math.random() * 100 + 60) },
//       { name: "Chocolate Cake", value: Math.floor(Math.random() * 80 + 40) },
//       { name: "Other Items", value: Math.floor(Math.random() * 60 + 20) }
//     ];

//     const barData = [
//       { name: "Jan", delivery: Math.floor(Math.random() * 300 + 100), dineIn: Math.floor(Math.random() * 250 + 80), takeAway: Math.floor(Math.random() * 200 + 50) },
//       { name: "Feb", delivery: Math.floor(Math.random() * 300 + 100), dineIn: Math.floor(Math.random() * 250 + 80), takeAway: Math.floor(Math.random() * 200 + 50) },
//       { name: "Mar", delivery: Math.floor(Math.random() * 300 + 100), dineIn: Math.floor(Math.random() * 250 + 80), takeAway: Math.floor(Math.random() * 200 + 50) },
//       { name: "Apr", delivery: Math.floor(Math.random() * 300 + 100), dineIn: Math.floor(Math.random() * 250 + 80), takeAway: Math.floor(Math.random() * 200 + 50) },
//       { name: "May", delivery: Math.floor(Math.random() * 300 + 100), dineIn: Math.floor(Math.random() * 250 + 80), takeAway: Math.floor(Math.random() * 200 + 50) },
//       { name: "Jun", delivery: Math.floor(Math.random() * 300 + 100), dineIn: Math.floor(Math.random() * 250 + 80), takeAway: Math.floor(Math.random() * 200 + 50) }
//     ];

//     setTimeout(() => {
//       setData({
//         stats,
//         bestSellingItems,
//         barData
//       });
//       setLoading(false);
//     }, 1200);
//   };

//   useEffect(() => {
//     generateData();
//   }, []);

//   // Sidebar drawer content
//   const drawer = (
//     <Box sx={{ 
//       width: drawerWidth,
//       background: `linear-gradient(180deg, ${theme.palette.background.default} 0%, ${alpha(theme.palette.primary.light, 0.08)} 100%)`,
//       height: '100%',
//       borderRight: `1px solid ${alpha(theme.palette.divider, 0.5)}`
//     }}>
//       <Toolbar sx={{ 
//         display: 'flex', 
//         alignItems: 'center',
//         justifyContent: 'center',
//         minHeight: '80px !important'
//       }}>
//         <Typography variant="h5" fontWeight={700} sx={{
//           background: `linear-gradient(90deg, ${COLORS[0]}, ${COLORS[5]})`,
//           WebkitBackgroundClip: 'text',
//           WebkitTextFillColor: 'transparent'
//         }}>
//           Food Court
//         </Typography>
//       </Toolbar>
//       <Divider sx={{ 
//         background: `linear-gradient(90deg, transparent, ${COLORS[0]}, ${COLORS[5]}, transparent)`,
//         height: '2px'
//       }} />
//       <List sx={{ px: 2 }}>
//         <ListItem 
//           button 
//           key="Dashboard"
//           sx={{
//             borderRadius: '10px',
//             margin: '6px 0',
//             py: 1.5,
//             '&:hover': {
//               background: `linear-gradient(90deg, ${alpha(theme.palette.primary.light, 0.25)}, transparent)`,
//               '& .MuiListItemIcon-root': {
//                 color: theme.palette.primary.main,
//                 transform: 'scale(1.1)'
//               }
//             }
//           }}
//         >
//           <ListItemIcon sx={{ 
//             minWidth: '40px', 
//             color: theme.palette.text.secondary,
//             transition: 'all 0.3s ease'
//           }}>
//             <FiHome size={20} />
//           </ListItemIcon>
//           <ListItemText 
//             primary="Dashboard" 
//             primaryTypographyProps={{ fontWeight: 600 }}
//           />
//         </ListItem>
//         <ListItem 
//           button 
//           key="Orders"
//           sx={{
//             borderRadius: '10px',
//             margin: '6px 0',
//             py: 1.5,
//             '&:hover': {
//               background: `linear-gradient(90deg, ${alpha(theme.palette.secondary.light, 0.25)}, transparent)`,
//               '& .MuiListItemIcon-root': {
//                 color: theme.palette.secondary.main,
//                 transform: 'scale(1.1)'
//               }
//             }
//           }}>
//           <ListItemIcon sx={{ 
//             minWidth: '40px', 
//             color: theme.palette.text.secondary,
//             transition: 'all 0.3s ease'
//           }}>
//             <FiShoppingBag size={20} />
//           </ListItemIcon>
//           <ListItemText 
//             primary="Orders" 
//             primaryTypographyProps={{ fontWeight: 600 }}
//           />
//         </ListItem>
//         <ListItem 
//           button 
//           key="Customers"
//           sx={{
//             borderRadius: '10px',
//             margin: '6px 0',
//             py: 1.5,
//             '&:hover': {
//               background: `linear-gradient(90deg, ${alpha(theme.palette.success.light, 0.25)}, transparent)`,
//               '& .MuiListItemIcon-root': {
//                 color: theme.palette.success.main,
//                 transform: 'scale(1.1)'
//               }
//             }
//           }}>
//           <ListItemIcon sx={{ 
//             minWidth: '40px', 
//             color: theme.palette.text.secondary,
//             transition: 'all 0.3s ease'
//           }}>
//             <FiUsers size={20} />
//           </ListItemIcon>
//           <ListItemText 
//             primary="Waiter" 
//             primaryTypographyProps={{ fontWeight: 600 }}
//           />
//         </ListItem>
//         <ListItem 
//           button 
//           key="Reports"
//           sx={{
//             borderRadius: '10px',
//             margin: '6px 0',
//             py: 1.5,
//             '&:hover': {
//               background: `linear-gradient(90deg, ${alpha(theme.palette.warning.light, 0.25)}, transparent)`,
//               '& .MuiListItemIcon-root': {
//                 color: theme.palette.warning.main,
//                 transform: 'scale(1.1)'
//               }
//             }
//           }}>
//           <ListItemIcon sx={{ 
//             minWidth: '40px', 
//             color: theme.palette.text.secondary,
//             transition: 'all 0.3s ease'
//           }}>
//             <FiFileText size={20} />
//           </ListItemIcon>
//           <ListItemText 
//             primary="Reports" 
//             primaryTypographyProps={{ fontWeight: 600 }}
//           />
//         </ListItem>
//       </List>
//     </Box>
//   );

//   if (loading) {
//     return (
//       <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" sx={{
//         background: `linear-gradient(135deg, ${theme.palette.background.default} 0%, ${alpha(theme.palette.primary.light, 0.05)} 100%)`
//       }}>
//         <CircularProgress 
//           size={64} 
//           thickness={4}
//           sx={{
//             color: COLORS[0],
//             animationDuration: '1.2s',
//             '& .MuiCircularProgress-circle': {
//               strokeLinecap: 'round'
//             }
//           }}
//         />
//       </Box>
//     );
//   }

//   return (
//     <Box sx={{ display: 'flex', minHeight: '100vh' }}>
//       <CssBaseline />
//       <AppBar
//         position="fixed"
//         sx={{
//           width: { sm: `calc(100% - ${drawerWidth}px)` },
//           ml: { sm: `${drawerWidth}px` },
//           background: `linear-gradient(90deg, ${theme.palette.primary.dark}, ${theme.palette.primary.main})`,
//           boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
//           color: theme.palette.primary.contrastText,
//           borderBottom: 'none',
//           borderRadius: 0,
//           zIndex: theme.zIndex.drawer + 1
//         }}
//       >
//         <Toolbar sx={{ minHeight: '80px !important' }}>
//           <IconButton
//             color="inherit"
//             aria-label="open drawer"
//             edge="start"
//             onClick={handleDrawerToggle}
//             sx={{ 
//               mr: 2, 
//               display: { sm: 'none' },
//               '&:hover': {
//                 background: alpha(theme.palette.primary.contrastText, 0.15)
//               }
//             }}
//           >
//             <FiMenu size={22} />
//           </IconButton>
//           <Header sx={{ 
//             width: '100%', 
//             borderBottom: 'none', 
//             mb: 0, 
//             pb: 0,
//             alignItems: 'center'
//           }}>
//             <Box>
//               <Typography variant="h4" component="h1" fontWeight={700} sx={{ 
//                 mb: 0.5,
//                 letterSpacing: '0.5px'
//               }}>
//                 Melissa's Food Court
//               </Typography>
//               <Typography variant="body2" sx={{ 
//                 color: alpha(theme.palette.primary.contrastText, 0.85),
//                 fontSize: '0.9rem'
//               }}>
//                 Welcome back! Here's your business overview.
//               </Typography>
//             </Box>
//             <Stack direction="row" spacing={1.5}>
//               <Tooltip title="Refresh data" arrow>
//                 <IconButton 
//                   onClick={generateData}
//                   sx={{ 
//                     bgcolor: alpha(theme.palette.primary.contrastText, 0.12),
//                     color: theme.palette.primary.contrastText,
//                     "&:hover": {
//                       bgcolor: alpha(theme.palette.primary.contrastText, 0.2),
//                       transform: 'rotate(180deg)'
//                     },
//                     transition: 'all 0.5s ease'
//                   }}
//                 >
//                   <FiRefreshCw size={20} />
//                 </IconButton>
//               </Tooltip>
//               <Avatar 
//                 src="https://randomuser.me/api/portraits/women/44.jpg" 
//                 sx={{ 
//                   width: 42, 
//                   height: 42, 
//                   ml: 1,
//                   border: `2px solid ${alpha(theme.palette.primary.contrastText, 0.3)}`,
//                   boxShadow: `0 4px 12px ${alpha(theme.palette.primary.dark, 0.3)}`
//                 }}
//               />
//             </Stack>
//           </Header>
//         </Toolbar>
//       </AppBar>
//       <Box
//         component="nav"
//         sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
//         aria-label="mailbox folders"
//       >
//         <Drawer
//           variant="temporary"
//           open={mobileOpen}
//           onClose={handleDrawerToggle}
//           ModalProps={{
//             keepMounted: true,
//           }}
//           sx={{
//             display: { xs: 'block', sm: 'none' },
//             '& .MuiDrawer-paper': { 
//               boxSizing: 'border-box', 
//               width: drawerWidth,
//               background: `linear-gradient(180deg, ${theme.palette.background.default} 0%, ${alpha(theme.palette.primary.light, 0.08)} 100%)`,
//               borderRight: `1px solid ${alpha(theme.palette.divider, 0.5)}`
//             },
//           }}
//         >
//           {drawer}
//         </Drawer>
//         <Drawer
//           variant="permanent"
//           sx={{
//             display: { xs: 'none', sm: 'block' },
//             '& .MuiDrawer-paper': { 
//               boxSizing: 'border-box', 
//               width: drawerWidth,
//               background: `linear-gradient(180deg, ${theme.palette.background.default} 0%, ${alpha(theme.palette.primary.light, 0.08)} 100%)`,
//               borderRight: `1px solid ${alpha(theme.palette.divider, 0.5)}`
//             },
//           }}
//           open
//         >
//           {drawer}
//         </Drawer>
//       </Box>
//       <Box
//         component="main"
//         sx={{ 
//           flexGrow: 1, 
//           p: 3, 
//           width: { sm: `calc(100% - ${drawerWidth}px)` },
//           background: `linear-gradient(135deg, ${theme.palette.background.default} 0%, ${alpha(theme.palette.primary.light, 0.03)} 100%)`,
//           minHeight: '100vh'
//         }}
//       >
//         <Toolbar sx={{ minHeight: '80px !important' }} />
//         <Container maxWidth="xl" sx={{ py: 4 }}>
//           {/* Stats Cards */}
//           <Grid container spacing={3} sx={{ mb: 4 }}>
//             {data.stats.map((stat, index) => (
//               <Grid key={index} item xs={12} sm={6} md={3}>
//                 <StatsCard
//                   icon={stat.icon}
//                   title={stat.title}
//                   value={stat.value}
//                   subValue={stat.subValue}
//                   change={parseFloat(stat.change)}
//                   color={stat.color}
//                 />
//               </Grid>
//             ))}
//           </Grid>

//           {/* Charts Section */}
//           <Grid container spacing={3}>
//             {/* Best Selling Items Pie Chart */}
//             <Grid item xs={12} md={6}>
//               <DashboardCard sx={{
//                 background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.95)} 0%, ${alpha(COLORS[5], 0.06)} 100%)`,
//                 borderColor: alpha(COLORS[5], 0.2)
//               }}>
//                 <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
//                   <Typography variant="h6" fontWeight={600} sx={{
//                     background: `linear-gradient(90deg, ${COLORS[5]}, ${COLORS[7]})`,
//                     WebkitBackgroundClip: 'text',
//                     WebkitTextFillColor: 'transparent',
//                     display: 'inline',
//                     letterSpacing: '0.5px'
//                   }}>
//                     Best Selling Items
//                   </Typography>
//                   <IconButton size="small" sx={{ 
//                     color: "text.secondary",
//                     "&:hover": {
//                       color: COLORS[5],
//                       background: alpha(COLORS[5], 0.1),
//                       transform: 'translateY(-2px)'
//                     },
//                     transition: 'all 0.3s ease'
//                   }}>
//                     <FiDownload size={18} />
//                   </IconButton>
//                 </Box>
//                 <Divider sx={{ 
//                   mb: 3,
//                   background: `linear-gradient(90deg, transparent, ${COLORS[5]}, ${COLORS[7]}, transparent)`,
//                   height: '2px'
//                 }} />
//                 <ResponsiveContainer width={450} height={350}>
//                   <PieChart>
//                     <Pie
//                       data={data.bestSellingItems}
//                       innerRadius={70}
//                       outerRadius={90}
//                       paddingAngle={3}
//                       dataKey="value"
//                       label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
//                       labelLine={false}
//                     >
//                       {data.bestSellingItems.map((entry, index) => (
//                         <Cell 
//                           key={`cell-${index}`} 
//                           fill={COLORS[index % COLORS.length]} 
//                           stroke={theme.palette.background.paper}
//                           strokeWidth={2}
//                         />
//                       ))}
//                     </Pie>
//                     <RechartsTooltip
//                       contentStyle={{
//                         background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${alpha(theme.palette.primary.light, 0.1)} 100%)`,
//                         border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
//                         borderRadius: 10,
//                         boxShadow: theme.shadows[3],
//                         color: theme.palette.text.primary,
//                         fontSize: 14
//                       }}
//                       formatter={(value, name, props) => [
//                         `${value} orders`, 
//                         name
//                       ]}
//                     />
//                     <Legend 
//                       wrapperStyle={{
//                         paddingTop: 20,
//                         fontSize: 12
//                       }}
//                       formatter={(value) => <span style={{ color: theme.palette.text.secondary }}>{value}</span>}
//                     />
//                   </PieChart>
//                 </ResponsiveContainer>
//               </DashboardCard>
//             </Grid>

//             {/* Monthly Orders Bar Chart */}
//             <Grid item xs={12} md={6}>
//               <DashboardCard sx={{
//                 background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.95)} 0%, ${alpha(COLORS[2], 0.06)} 100%)`,
//                 borderColor: alpha(COLORS[2], 0.2)
//               }}>
//                 <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
//                   <Typography variant="h6" fontWeight={600} sx={{
//                     background: `linear-gradient(90deg, ${COLORS[2]}, ${COLORS[8]})`,
//                     WebkitBackgroundClip: 'text',
//                     WebkitTextFillColor: 'transparent',
//                     display: 'inline',
//                     letterSpacing: '0.5px'
//                   }}>
//                     Monthly Orders
//                   </Typography>
//                   <IconButton size="small" sx={{ 
//                     color: "text.secondary",
//                     "&:hover": {
//                       color: COLORS[2],
//                       background: alpha(COLORS[2], 0.1),
//                       transform: 'translateY(-2px)'
//                     },
//                     transition: 'all 0.3s ease'
//                   }}>
//                     <FiDownload size={18} />
//                   </IconButton>
//                 </Box>
//                 <Divider sx={{ 
//                   mb: 3,
//                   background: `linear-gradient(90deg, transparent, ${COLORS[2]}, ${COLORS[8]}, transparent)`,
//                   height: '2px'
//                 }} />
//                 <ResponsiveContainer width={450}height={350}>
//                   <BarChart data={data.barData}>
//                     <CartesianGrid 
//                       strokeDasharray="3 3" 
//                       stroke={alpha(theme.palette.divider, 0.4)} 
//                       vertical={false}
//                     />
//                     <XAxis 
//                       dataKey="name" 
//                       tick={{ 
//                         fill: theme.palette.text.secondary,
//                         fontSize: 12
//                       }} 
//                       axisLine={false}
//                       tickLine={false}
//                     />
//                     <YAxis 
//                       tick={{ 
//                         fill: theme.palette.text.secondary,
//                         fontSize: 12
//                       }} 
//                       axisLine={false}
//                       tickLine={false}
//                     />
//                     <RechartsTooltip
//                       contentStyle={{
//                         background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${alpha(theme.palette.primary.light, 0.1)} 100%)`,
//                         border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
//                         borderRadius: 10,
//                         boxShadow: theme.shadows[3],
//                         color: theme.palette.text.primary,
//                         fontSize: 14
//                       }}
//                       formatter={(value, name) => [
//                         `${value} orders`,
//                         name === 'Delivery' ? 'Delivery' : name === 'DineIn' ? 'Dine-In' : 'Take Away'
//                       ]}
//                     />
//                     <Legend 
//                       wrapperStyle={{
//                         paddingTop: 20,
//                         fontSize: 12
//                       }}
//                       formatter={(value) => <span style={{ color: theme.palette.text.secondary }}>{value === 'DineIn' ? 'Dine-In' : value === 'TakeAway' ? 'Take Away' : value}</span>}
//                     />
//                     <Bar 
//                       dataKey="delivery" 
//                       fill={COLORS[0]} 
//                       radius={[6, 6, 0, 0]} 
//                       name="Delivery" 
//                     />
//                     <Bar 
//                       dataKey="dineIn" 
//                       fill={COLORS[2]} 
//                       radius={[6, 6, 0, 0]} 
//                       name="DineIn" 
//                     />
//                     <Bar 
//                       dataKey="takeAway" 
//                       fill={COLORS[8]} 
//                       radius={[6, 6, 0, 0]} 
//                       name="TakeAway" 
//                     />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </DashboardCard>
//             </Grid>
//           </Grid>
//         </Container>
//       </Box>
//     </Box>
//   );
// };

// export default AdminDashboard;





















import React, { useState, useEffect } from "react";
import {
  Box,
  Grid,
  Paper,
  Typography,
  IconButton,
  Container,
  CircularProgress,
  useTheme,
  Avatar,
  Divider,
  Tooltip,
  Stack,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Drawer,
  CssBaseline,
  AppBar,
  Toolbar
} from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer
} from "recharts";
import {
  FiRefreshCw,
  FiDownload,
  FiShoppingBag,
  FiDollarSign,
  FiTrendingUp,
  FiUsers,
  FiHome,
  FiFileText,
  FiMenu,
  FiTruck,
  FiCoffee,
  FiPackage
} from "react-icons/fi";
import axios from "axios";

// Expanded vibrant color palette for charts and UI elements
const COLORS = [
  "#6366f1", // indigo
  "#8b5cf6", // violet
  "#10b981", // emerald
  "#f59e0b", // amber
  "#ef4444", // red
  "#3b82f6", // blue
  "#ec4899", // pink
  "#14b8a6", // teal
  "#f97316", // orange
  "#84cc16", // lime
  "#a855f7", // purple
  "#06b6d4"  // cyan
];

// Month names for display purposes
const monthNames = ["January", "February", "March", "April", "May", "June", 
                   "July", "August", "September", "October", "November", "December"];

/**
 * Custom styled dashboard card with gradient and hover effects
 * @param {Object} theme - MUI theme object
 */
const DashboardCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  height: "100%",
  display: "flex",
  flexDirection: "column",
  borderRadius: "16px",
  background: `linear-gradient(145deg, ${theme.palette.background.paper} 0%, ${alpha(theme.palette.background.default, 0.7)} 100%)`,
  boxShadow: `0 6px 16px ${alpha(theme.palette.primary.light, 0.1)}`,
  border: `1px solid ${alpha(theme.palette.primary.light, 0.2)}`,
  transition: "all 0.3s ease-in-out",
  "&:hover": {
    transform: "translateY(-5px)",
    boxShadow: `0 12px 28px ${alpha(theme.palette.primary.main, 0.2)}`,
    borderColor: theme.palette.primary.main,
    background: `linear-gradient(145deg, ${alpha(theme.palette.primary.light, 0.08)} 0%, ${alpha(theme.palette.background.paper, 0.95)} 100%)`
  }
}));

// Styled header component for the dashboard
const Header = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: theme.spacing(4),
  paddingBottom: theme.spacing(2),
  borderBottom: `1px solid ${theme.palette.divider}`
}));

// Width of the sidebar drawer
const drawerWidth = 260;

/**
 * StatsCard component - Displays a single statistic with icon, value, and trend indicator
 * @param {Object} props - Component props
 * @param {ReactNode} props.icon - Icon to display
 * @param {string} props.title - Title of the stat card
 * @param {string|number} props.value - Main value to display
 * @param {string} [props.subValue] - Optional secondary value
 * @param {number} props.change - Percentage change (positive or negative)
 * @param {string} props.color - Color theme for the card
 */
const StatsCard = ({ icon, title, value, subValue, change, color }) => {
  const theme = useTheme();
  const isPositive = change >= 0;
  
  return (
    <DashboardCard sx={{
      background: `linear-gradient(135deg, 
        ${alpha(theme.palette[color].light, 0.12)} 0%, 
        ${alpha(theme.palette[color].dark, 0.08)} 100%)`,
      borderColor: alpha(theme.palette[color].main, 0.3),
      '&:hover': {
        borderColor: theme.palette[color].main
      }
    }}>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Avatar sx={{ 
          bgcolor: alpha(theme.palette[color].main, 0.15),
          color: theme.palette[color].main,
          width: 50,
          height: 50,
          boxShadow: `0 4px 16px ${alpha(theme.palette[color].main, 0.25)}`,
          transition: 'all 0.3s ease'
        }}>
          {icon}
        </Avatar>
        <Box textAlign="right">
          <Typography variant="subtitle2" color="text.secondary">
            {title}
          </Typography>
          <Typography variant="h4" fontWeight={700} sx={{ mt: 0.5 }}>
            {value}
          </Typography>
          {subValue && (
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
              {subValue}
            </Typography>
          )}
        </Box>
      </Box>
      <Box mt={2} display="flex" alignItems="center">
        <Box
          component="span"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 26,
            height: 26,
            borderRadius: "50%",
            bgcolor: isPositive ? alpha(theme.palette.success.main, 0.15) : alpha(theme.palette.error.main, 0.15),
            mr: 1,
            boxShadow: `0 2px 10px ${alpha(isPositive ? theme.palette.success.main : theme.palette.error.main, 0.25)}`,
            transition: 'all 0.3s ease'
          }}
        >
          <FiTrendingUp 
            size={16} 
            color={isPositive ? theme.palette.success.main : theme.palette.error.main} 
          />
        </Box>
        <Typography
          variant="body2"
          sx={{
            color: isPositive ? "success.main" : "error.main",
            fontWeight: 600
          }}
        >
          {isPositive ? "+" : ""}{change}% vs last month
        </Typography>
      </Box>
    </DashboardCard>
  );
};

/**
 * Main AdminDashboard component - The primary dashboard for the food court admin
 */
const AdminDashboard = () => {
  const theme = useTheme();
  const [loading, setLoading] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [data, setData] = useState({
    stats: [],          // Array of statistic cards data
    bestSellingItems: [], // Data for pie chart
    barData: []         // Data for bar chart
  });

  // Toggle mobile drawer visibility
  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  /**
   * Fetch data from backend API and update state
   * Uses mock data as fallback if API fails
   */
  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch total revenue for current month from API
      const revenueResponse = await axios.get("http://localhost:5000/api/melissa/total-revenue");
      const { totalRevenue, month, daysProcessed, totalDays } = revenueResponse.data.data;

      // Calculate daily average revenue
      const dailyAverage = daysProcessed > 0 ? (totalRevenue / daysProcessed).toFixed(2) : 0;

      // Stats data with real total revenue and mock data for others
      const stats = [
        {
          title: `Total Revenue (${month} MTD)`,
          value: `$${totalRevenue.toFixed(2)}`,
          subValue: `Avg: $${dailyAverage}/day (${daysProcessed}/${totalDays} days)`,
          change: (Math.random() * 15 + 5).toFixed(1), // Mock change percentage
          icon: <FiDollarSign size={22} />,
          color: "primary"
        },
        {
          title: "Delivery",
          value: Math.floor(Math.random() * 300 + 100),
          change: (Math.random() * 12 + 3).toFixed(1),
          icon: <FiTruck size={22} />,
          color: "secondary"
        },
        {
          title: "Dine-In",
          value: Math.floor(Math.random() * 250 + 80),
          change: (Math.random() * 8 + 2).toFixed(1),
          icon: <FiCoffee size={22} />,
          color: "info"
        },
        {
          title: "Take Away",
          value: Math.floor(Math.random() * 200 + 50),
          change: (Math.random() * 10 + 5).toFixed(1),
          icon: <FiPackage size={22} />,
          color: "warning"
        }
      ];

      
      // Mock data for best selling items pie chart
      const bestSellingItems = [
        { name: "Chicken Burger", value: Math.floor(Math.random() * 120 + 80) },
        { name: "Pizza Margherita", value: Math.floor(Math.random() * 100 + 60) },
        { name: "Chocolate Cake", value: Math.floor(Math.random() * 80 + 40) },
        { name: "Other Items", value: Math.floor(Math.random() * 60 + 20) }
      ];

      // Mock data for monthly orders bar chart
      const barData = [
        { name: "Jan", delivery: Math.floor(Math.random() * 300 + 100), dineIn: Math.floor(Math.random() * 250 + 80), takeAway: Math.floor(Math.random() * 200 + 50) },
        { name: "Feb", delivery: Math.floor(Math.random() * 300 + 100), dineIn: Math.floor(Math.random() * 250 + 80), takeAway: Math.floor(Math.random() * 200 + 50) },
        { name: "Mar", delivery: Math.floor(Math.random() * 300 + 100), dineIn: Math.floor(Math.random() * 250 + 80), takeAway: Math.floor(Math.random() * 200 + 50) },
        { name: "Apr", delivery: Math.floor(Math.random() * 300 + 100), dineIn: Math.floor(Math.random() * 250 + 80), takeAway: Math.floor(Math.random() * 200 + 50) },
        { name: "May", delivery: Math.floor(Math.random() * 300 + 100), dineIn: Math.floor(Math.random() * 250 + 80), takeAway: Math.floor(Math.random() * 200 + 50) },
        { name: "Jun", delivery: Math.floor(Math.random() * 300 + 100), dineIn: Math.floor(Math.random() * 250 + 80), takeAway: Math.floor(Math.random() * 200 + 50) }
      ];

      setData({
        stats,
        bestSellingItems,
        barData
      });
    } catch (error) {
      console.error("Error fetching data:", error);
      // Fallback mock data in case of API error
      const currentDate = new Date();
      const month = monthNames[currentDate.getMonth()];
      const daysProcessed = currentDate.getDate();
      const totalDays = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
      const totalRevenue = Math.random() * 50000 + 10000;
      const dailyAverage = (totalRevenue / daysProcessed).toFixed(2);

      const stats = [
        {
          title: `Total Revenue (${month} MTD)`,
          value: `$${totalRevenue.toFixed(2)}`,
          subValue: `Avg: $${dailyAverage}/day (${daysProcessed}/${totalDays} days)`,
          change: (Math.random() * 15 + 5).toFixed(1),
          icon: <FiDollarSign size={22} />,
          color: "primary"
        },
        {
          title: "Delivery",
          value: Math.floor(Math.random() * 300 + 100),
          change: (Math.random() * 12 + 3).toFixed(1),
          icon: <FiTruck size={22} />,
          color: "secondary"
        },
        {
          title: "Dine-In",
          value: Math.floor(Math.random() * 250 + 80),
          change: (Math.random() * 8 + 2).toFixed(1),
          icon: <FiCoffee size={22} />,
          color: "info"
        },
        {
          title: "Take Away",
          value: Math.floor(Math.random() * 200 + 50),
          change: (Math.random() * 10 + 5).toFixed(1),
          icon: <FiPackage size={22} />,
          color: "warning"
        }
      ];

      const bestSellingItems = [
        { name: "Chicken Burger", value: Math.floor(Math.random() * 120 + 80) },
        { name: "Pizza Margherita", value: Math.floor(Math.random() * 100 + 60) },
        { name: "Chocolate Cake", value: Math.floor(Math.random() * 80 + 40) },
        { name: "Other Items", value: Math.floor(Math.random() * 60 + 20) }
      ];

      const barData = [
        { name: "Jan", delivery: Math.floor(Math.random() * 300 + 100), dineIn: Math.floor(Math.random() * 250 + 80), takeAway: Math.floor(Math.random() * 200 + 50) },
        { name: "Feb", delivery: Math.floor(Math.random() * 300 + 100), dineIn: Math.floor(Math.random() * 250 + 80), takeAway: Math.floor(Math.random() * 200 + 50) },
        { name: "Mar", delivery: Math.floor(Math.random() * 300 + 100), dineIn: Math.floor(Math.random() * 250 + 80), takeAway: Math.floor(Math.random() * 200 + 50) },
        { name: "Apr", delivery: Math.floor(Math.random() * 300 + 100), dineIn: Math.floor(Math.random() * 250 + 80), takeAway: Math.floor(Math.random() * 200 + 50) },
        { name: "May", delivery: Math.floor(Math.random() * 300 + 100), dineIn: Math.floor(Math.random() * 250 + 80), takeAway: Math.floor(Math.random() * 200 + 50) },
        { name: "Jun", delivery: Math.floor(Math.random() * 300 + 100), dineIn: Math.floor(Math.random() * 250 + 80), takeAway: Math.floor(Math.random() * 200 + 50) }
      ];

      setData({
        stats,
        bestSellingItems,
        barData
      });
    } finally {
      setLoading(false);
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    fetchData();
  }, []);

  /**
   * Sidebar drawer content with navigation links
   */
  const drawer = (
    <Box sx={{ 
      width: drawerWidth,
      background: `linear-gradient(180deg, ${theme.palette.background.default} 0%, ${alpha(theme.palette.primary.light, 0.08)} 100%)`,
      height: '100%',
      borderRight: `1px solid ${alpha(theme.palette.divider, 0.5)}`
    }}>
      <Toolbar sx={{ 
        display: 'flex', 
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '80px !important'
      }}>
        <Typography variant="h5" fontWeight={700} sx={{
          background: `linear-gradient(90deg, ${COLORS[0]}, ${COLORS[5]})`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Food Court
        </Typography>
      </Toolbar>
      <Divider sx={{ 
        background: `linear-gradient(90deg, transparent, ${COLORS[0]}, ${COLORS[5]}, transparent)`,
        height: '2px'
      }} />
      <List sx={{ px: 2 }}>
        {/* Dashboard navigation item */}
        <ListItem 
          button 
          key="Dashboard"
          sx={{
            borderRadius: '10px',
            margin: '6px 0',
            py: 1.5,
            '&:hover': {
              background: `linear-gradient(90deg, ${alpha(theme.palette.primary.light, 0.25)}, transparent)`,
              '& .MuiListItemIcon-root': {
                color: theme.palette.primary.main,
                transform: 'scale(1.1)'
              }
            }
          }}
        >
          <ListItemIcon sx={{ 
            minWidth: '40px', 
            color: theme.palette.text.secondary,
            transition: 'all 0.3s ease'
          }}>
            <FiHome size={20} />
          </ListItemIcon>
          <ListItemText 
            primary="Dashboard" 
            primaryTypographyProps={{ fontWeight: 600 }}
          />
        </ListItem>
        
        {/* Orders navigation item */}
        <ListItem 
          button 
          key="Orders"
          sx={{
            borderRadius: '10px',
            margin: '6px 0',
            py: 1.5,
            '&:hover': {
              background: `linear-gradient(90deg, ${alpha(theme.palette.secondary.light, 0.25)}, transparent)`,
              '& .MuiListItemIcon-root': {
                color: theme.palette.secondary.main,
                transform: 'scale(1.1)'
              }
            }
          }}>
          <ListItemIcon sx={{ 
            minWidth: '40px', 
            color: theme.palette.text.secondary,
            transition: 'all 0.3s ease'
          }}>
            <FiShoppingBag size={20} />
          </ListItemIcon>
          <ListItemText 
            primary="Orders" 
            primaryTypographyProps={{ fontWeight: 600 }}
          />
        </ListItem>
        
        {/* Waiter navigation item */}
        <ListItem 
          button 
          key="Customers"
          sx={{
            borderRadius: '10px',
            margin: '6px 0',
            py: 1.5,
            '&:hover': {
              background: `linear-gradient(90deg, ${alpha(theme.palette.success.light, 0.25)}, transparent)`,
              '& .MuiListItemIcon-root': {
                color: theme.palette.success.main,
                transform: 'scale(1.1)'
              }
            }
          }}>
          <ListItemIcon sx={{ 
            minWidth: '40px', 
            color: theme.palette.text.secondary,
            transition: 'all 0.3s ease'
          }}>
            <FiUsers size={20} />
          </ListItemIcon>
          <ListItemText 
            primary="Waiter" 
            primaryTypographyProps={{ fontWeight: 600 }}
          />
        </ListItem>
        
        {/* Reports navigation item */}
        <ListItem 
          button 
          key="Reports"
          sx={{
            borderRadius: '10px',
            margin: '6px 0',
            py: 1.5,
            '&:hover': {
              background: `linear-gradient(90deg, ${alpha(theme.palette.warning.light, 0.25)}, transparent)`,
              '& .MuiListItemIcon-root': {
                color: theme.palette.warning.main,
                transform: 'scale(1.1)'
              }
            }
          }}>
          <ListItemIcon sx={{ 
            minWidth: '40px', 
            color: theme.palette.text.secondary,
            transition: 'all 0.3s ease'
          }}>
            <FiFileText size={20} />
          </ListItemIcon>
          <ListItemText 
            primary="Reports" 
            primaryTypographyProps={{ fontWeight: 600 }}
          />
        </ListItem>
      </List>
    </Box>
  );

  // Loading state display
  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" sx={{
        background: `linear-gradient(135deg, ${theme.palette.background.default} 0%, ${alpha(theme.palette.primary.light, 0.05)} 100%)`
      }}>
        <CircularProgress 
          size={64} 
          thickness={4}
          sx={{
            color: COLORS[0],
            animationDuration: '1.2s',
            '& .MuiCircularProgress-circle': {
              strokeLinecap: 'round'
            }
          }}
        />
      </Box>
    );
  }

  // Main dashboard layout
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', justifyContent: 'center', alignItems: 'center' }}>
      <CssBaseline />
      {/* App bar at the top */}
      <AppBar
        position="fixed"
        sx={{
          width: '100%',
          ml: 0,
          background: `linear-gradient(90deg, ${theme.palette.primary.dark}, ${theme.palette.primary.main})`,
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          color: theme.palette.primary.contrastText,
          borderBottom: 'none',
          borderRadius: 0,
          zIndex: theme.zIndex.drawer + 1
        }}
      >
        <Toolbar sx={{ minHeight: '80px !important' }}>
          {/* Mobile menu button (hidden on larger screens) */}
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ 
              mr: 2, 
              display: { sm: 'none' },
              '&:hover': {
                background: alpha(theme.palette.primary.contrastText, 0.15)
              }
            }}
          >
            <FiMenu size={22} />
          </IconButton>
          <Header sx={{ 
            width: '100%', 
            borderBottom: 'none', 
            mb: 0, 
            pb: 0,
            alignItems: 'center'
          }}>
            <Box>
              <Typography variant="h4" component="h1" fontWeight={700} sx={{ 
                mb: 0.5,
                letterSpacing: '0.5px'
              }}>
                Melissa's Food Court
              </Typography>
              <Typography variant="body2" sx={{ 
                color: alpha(theme.palette.primary.contrastText, 0.85),
                fontSize: '0.9rem'
              }}>
                Welcome back! Here's your business overview.
              </Typography>
            </Box>
            <Stack direction="row" spacing={1.5}>
              {/* Refresh data button */}
              <Tooltip title="Refresh data" arrow>
                <IconButton 
                  onClick={fetchData}
                  sx={{ 
                    bgcolor: alpha(theme.palette.primary.contrastText, 0.12),
                    color: theme.palette.primary.contrastText,
                    "&:hover": {
                      bgcolor: alpha(theme.palette.primary.contrastText, 0.2),
                      transform: 'rotate(180deg)'
                    },
                    transition: 'all 0.5s ease'
                  }}
                >
                  <FiRefreshCw size={20} />
                </IconButton>
              </Tooltip>
              {/* User avatar */}
              <Avatar 
                src="https://randomuser.me/api/portraits/women/44.jpg" 
                sx={{ 
                  width: 42, 
                  height: 42, 
                  ml: 1,
                  border: `2px solid ${alpha(theme.palette.primary.contrastText, 0.3)}`,
                  boxShadow: `0 4px 12px ${alpha(theme.palette.primary.dark, 0.3)}`
                }}
              />
            </Stack>
          </Header>
        </Toolbar>
      </AppBar>
      
      {/* Main content area */}
      <Box
        component="main"
        sx={{ 
          flexGrow: 1, 
          p: 3, 
          width: '100%',
          maxWidth: 1200,
          mx: 'auto',
          background: `linear-gradient(135deg, ${theme.palette.background.default} 0%, ${alpha(theme.palette.primary.light, 0.03)} 100%)`,
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}
      >
        <Toolbar sx={{ minHeight: '80px !important' }} />
        <Container maxWidth="xl" sx={{ py: 4 }}>
          {/* Stats Cards Grid */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {data.stats.map((stat, index) => (
              <Grid key={index} item xs={12} sm={6} md={3}>
                <StatsCard
                  icon={stat.icon}
                  title={stat.title}
                  value={stat.value}
                  subValue={stat.subValue}
                  change={parseFloat(stat.change)}
                  color={stat.color}
                />
              </Grid>
            ))}
          </Grid>

          {/* Charts Section */}
          <Grid container spacing={3}>
            {/* Best Selling Items Pie Chart */}
            <Grid item xs={12} md={6}>
              <DashboardCard sx={{
                background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.95)} 0%, ${alpha(COLORS[5], 0.06)} 100%)`,
                borderColor: alpha(COLORS[5], 0.2)
              }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                  <Typography variant="h6" fontWeight={600} sx={{
                    background: `linear-gradient(90deg, ${COLORS[5]}, ${COLORS[7]})`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    display: 'inline',
                    letterSpacing: '0.5px'
                  }}>
                    Best Selling Items
                  </Typography>
                  <IconButton size="small" sx={{ 
                    color: "text.secondary",
                    "&:hover": {
                      color: COLORS[5],
                      background: alpha(COLORS[5], 0.1),
                      transform: 'translateY(-2px)'
                    },
                    transition: 'all 0.3s ease'
                  }}>
                    <FiDownload size={18} />
                  </IconButton>
                </Box>
                <Divider sx={{ 
                  mb: 3,
                  background: `linear-gradient(90deg, transparent, ${COLORS[5]}, ${COLORS[7]}, transparent)`,
                  height: '2px'
                }} />
                <ResponsiveContainer width="100%" height={350}>
                  <PieChart>
                    <Pie
                      data={data.bestSellingItems}
                      innerRadius={70}
                      outerRadius={90}
                      paddingAngle={3}
                      dataKey="value"
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      labelLine={false}
                    >
                      {data.bestSellingItems.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={COLORS[index % COLORS.length]} 
                          stroke={theme.palette.background.paper}
                          strokeWidth={2}
                        />
                      ))}
                    </Pie>
                    <RechartsTooltip
                      contentStyle={{
                        background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${alpha(theme.palette.primary.light, 0.1)} 100%)`,
                        border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                        borderRadius: 10,
                        boxShadow: theme.shadows[3],
                        color: theme.palette.text.primary,
                        fontSize: 14
                      }}
                      formatter={(value, name, props) => [
                        `${value} orders`, 
                        name
                      ]}
                    />
                    <Legend 
                      wrapperStyle={{
                        paddingTop: 20,
                        fontSize: 12
                      }}
                      formatter={(value) => <span style={{ color: theme.palette.text.secondary }}>{value}</span>}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </DashboardCard>
            </Grid>

            {/* Monthly Orders Bar Chart */}
            <Grid item xs={12} md={6}>
              <DashboardCard sx={{
                background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.95)} 0%, ${alpha(COLORS[2], 0.06)} 100%)`,
                borderColor: alpha(COLORS[2], 0.2)
              }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                  <Typography variant="h6" fontWeight={600} sx={{
                    background: `linear-gradient(90deg, ${COLORS[2]}, ${COLORS[8]})`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    display: 'inline',
                    letterSpacing: '0.5px'
                  }}>
                    Monthly Orders
                  </Typography>
                  <IconButton size="small" sx={{ 
                    color: "text.secondary",
                    "&:hover": {
                      color: COLORS[2],
                      background: alpha(COLORS[2], 0.1),
                      transform: 'translateY(-2px)'
                    },
                    transition: 'all 0.3s ease'
                  }}>
                    <FiDownload size={18} />
                  </IconButton>
                </Box>
                <Divider sx={{ 
                  mb: 3,
                  background: `linear-gradient(90deg, transparent, ${COLORS[2]}, ${COLORS[8]}, transparent)`,
                  height: '2px'
                }} />
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={data.barData}>
                    <CartesianGrid 
                      strokeDasharray="3 3" 
                      stroke={alpha(theme.palette.divider, 0.4)} 
                      vertical={false}
                    />
                    <XAxis 
                      dataKey="name" 
                      tick={{ 
                        fill: theme.palette.text.secondary,
                        fontSize: 12
                      }} 
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis 
                      tick={{ 
                        fill: theme.palette.text.secondary,
                        fontSize: 12
                      }} 
                      axisLine={false}
                      tickLine={false}
                    />
                    <RechartsTooltip
                      contentStyle={{
                        background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${alpha(theme.palette.primary.light, 0.1)} 100%)`,
                        border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                        borderRadius: 10,
                        boxShadow: theme.shadows[3],
                        color: theme.palette.text.primary,
                        fontSize: 14
                      }}
                      formatter={(value, name) => [
                        `${value} orders`,
                        name === 'delivery' ? 'Delivery' : name === 'dineIn' ? 'Dine-In' : 'Take Away'
                      ]}
                    />
                    <Legend 
                      wrapperStyle={{
                        paddingTop: 20,
                        fontSize: 12
                      }}
                      formatter={(value) => <span style={{ color: theme.palette.text.secondary }}>{value === 'dineIn' ? 'Dine-In' : value === 'takeAway' ? 'Take Away' : value}</span>}
                    />
                    <Bar 
                      dataKey="delivery" 
                      fill={COLORS[0]} 
                      radius={[6, 6, 0, 0]} 
                      name="Delivery" 
                    />
                    <Bar 
                      dataKey="dineIn" 
                      fill={COLORS[2]} 
                      radius={[6, 6, 0, 0]} 
                      name="DineIn" 
                    />
                    <Bar 
                      dataKey="takeAway" 
                      fill={COLORS[8]} 
                      radius={[6, 6, 0, 0]} 
                      name="TakeAway" 
                    />
                  </BarChart>
                </ResponsiveContainer>
              </DashboardCard>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default AdminDashboard;