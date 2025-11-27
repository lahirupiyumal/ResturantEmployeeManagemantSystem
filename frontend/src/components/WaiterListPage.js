// import React, { useEffect, useState, useMemo, useCallback } from "react";
// import {
//   Box,
//   Paper,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Typography,
//   CircularProgress,
//   TablePagination,
//   TableSortLabel,
//   Tooltip,
//   IconButton,
//   useTheme,
//   Stack,
//   TextField,
//   InputAdornment,
//   Container,
//   Snackbar,
//   Alert,
//   Button,
//   Chip,
//   ButtonGroup
// } from "@mui/material";
// import {
//   Refresh,
//   Search,
//   FileDownload,
//   People,
//   ChevronLeft,
//   Info,
//   Star,
//   StarHalf,
//   StarBorder,
//   CheckCircleOutline,
//   ErrorOutline,
//   WarningAmber,
//   InfoOutlined,
//   Error
// } from "@mui/icons-material";
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip as RechartsTooltip,
//   Legend,
//   ResponsiveContainer,
//   Cell
// } from 'recharts';

// const WaiterListPage = () => {
//   const theme = useTheme();
//   const navigate = useNavigate();

//   const [waiters, setWaiters] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [order, setOrder] = useState("desc");
//   const [orderBy, setOrderBy] = useState("totalSales");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: "",
//     severity: "success"
//   });
//   const [chartView, setChartView] = useState('totalSales');
//   const [chartType, setChartType] = useState('vertical');

//   const COLORS = [
//     theme.palette.primary.main,
//     theme.palette.secondary.main,
//     theme.palette.success.main,
//     theme.palette.warning.main,
//     theme.palette.error.main,
//     theme.palette.info.main
//   ];

//   const columns = [
//     { id: "name", label: "Waiter Name", minWidth: 150, sortable: true },
//     { id: "totalOrders", label: "Total Orders", minWidth: 120, align: "center", sortable: true },
//     { id: "totalSales", label: "Total Sales ($)", minWidth: 120, align: "right", sortable: true, 
//       format: (value) => `$${parseFloat(value || 0).toFixed(2)}` 
//     },
//     { id: "avgSale", label: "Avg. Sale ($)", minWidth: 120, align: "right", sortable: true,
//       format: (value) => `$${parseFloat(value || 0).toFixed(2)}` 
//     },
//     { id: "invoiceNumbers", label: "Invoice Numbers", minWidth: 180, sortable: false,
//       format: (value) => (
//         <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//           {value.map((invoice, i) => (
//             <Chip 
//               key={i} 
//               label={invoice} 
//               size="small" 
//               variant="outlined"
//               sx={{ 
//                 borderRadius: 1,
//                 borderColor: theme.palette.secondary.light,
//                 color: theme.palette.secondary.main,
//                 maxWidth: 100,
//                 overflow: 'hidden',
//                 textOverflow: 'ellipsis'
//               }}
//             />
//           ))}
//         </Box>
//       )
//     },
//     { id: "performance", label: "Performance", minWidth: 150, align: "center", sortable: false,
//       format: (value) => {
//         if (value >= 4.5) return <Star color="warning" fontSize="large" />;
//         if (value >= 3.5) return <StarHalf color="warning" fontSize="large" />;
//         return <StarBorder color="warning" fontSize="large" />;
//       }
//     },
//     { id: "outlets", label: "Outlets Worked", minWidth: 150, sortable: false,
//       format: (value) => (
//         <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//           {value.map((outlet, i) => (
//             <Chip 
//               key={i} 
//               label={outlet} 
//               size="small" 
//               variant="outlined"
//               sx={{ 
//                 borderRadius: 1,
//                 borderColor: theme.palette.primary.light,
//                 color: theme.palette.primary.main
//               }}
//             />
//           ))}
//         </Box>
//       )
//     }
//   ];

//   const fetchWaitersData = useCallback(async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const res = await axios.get("http://localhost:8070/melissa/");
      
//       const waiterMap = {};
      
//       res.data.data.forEach(item => {
//         const invoiceNumber = item.InvoiceNo || item.invoiceNo || item["Invoice No"] || item["Invoice Number"] || "";
//         // Skip rows where invoice number is "Total" (case insensitive)
//         if (invoiceNumber.toString().toLowerCase() === "total") {
//           return;
//         }
        
//         const waiterName = item.Agent_Waiter || item["Agent/Waiter"] || item.agent_waiter || "Not specified";
//         const outlet = item.Outlet || item.outlet || "Unknown";
//         const saleAmount = parseFloat(item.NetTotal || item.netTotal || item["Net Total"] || 0);
        
//         if (!waiterMap[waiterName]) {
//           waiterMap[waiterName] = {
//             name: waiterName,
//             totalOrders: 0,
//             totalSales: 0,
//             outlets: new Set(),
//             invoiceNumbers: new Set(),
//             dates: new Set()
//           };
//         }
        
//         waiterMap[waiterName].totalOrders += 1;
//         waiterMap[waiterName].totalSales += saleAmount;
//         waiterMap[waiterName].outlets.add(outlet);
//         waiterMap[waiterName].invoiceNumbers.add(invoiceNumber);
//       });
      
//       const waiterList = Object.values(waiterMap).map(waiter => ({
//         ...waiter,
//         outlets: Array.from(waiter.outlets),
//         invoiceNumbers: Array.from(waiter.invoiceNumbers),
//         avgSale: waiter.totalSales / waiter.totalOrders,
//         performance: waiter.totalOrders > 0 
//           ? Math.min(5, (waiter.totalSales) / (waiter.totalOrders * 10)) * 5 
//           : 0
//       }));
      
//       setWaiters(waiterList);
//       setSnackbar({
//         open: true,
//         message: `Loaded data for ${waiterList.length} waiters`,
//         severity: "success"
//       });
//     } catch (err) {
//       console.error("Error fetching waiter data:", err);
//       const errorMessage = err.response?.data?.message || 
//                           err.message || 
//                           "Failed to fetch waiter data. Please try again later.";
//       setError(errorMessage);
//       setSnackbar({
//         open: true,
//         message: errorMessage,
//         severity: "error"
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchWaitersData();
//   }, [fetchWaitersData]);

//   const handleRequestSort = (property) => {
//     const isAsc = orderBy === property && order === "asc";
//     setOrder(isAsc ? "desc" : "asc");
//     setOrderBy(property);
//   };

//   const handleChangePage = (event, newPage) => {
//     setPage(newPage);
//   };

//   const handleChangeRowsPerPage = (event) => {
//     setRowsPerPage(parseInt(event.target.value, 10));
//     setPage(0);
//   };

//   const handleSearch = (event) => {
//     setSearchTerm(event.target.value);
//     setPage(0);
//   };

//   const handleCloseSnackbar = () => {
//     setSnackbar({ ...snackbar, open: false });
//   };

//   const handleExportData = () => {
//     setSnackbar({
//       open: true,
//       message: "Data exported successfully",
//       severity: "success"
//     });
//   };

//   const handleToggleChartType = () => {
//     setChartType(prev => prev === 'vertical' ? 'horizontal' : 'vertical');
//   };

//   const searchedWaiters = useMemo(() => {
//     return waiters.filter((waiter) => 
//       waiter.name.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//   }, [waiters, searchTerm]);

//   const sortedWaiters = useMemo(() => {
//     return [...searchedWaiters].sort((a, b) => {
//       if (!a[orderBy] && !b[orderBy]) return 0;
//       if (!a[orderBy]) return order === "asc" ? -1 : 1;
//       if (!b[orderBy]) return order === "asc" ? 1 : -1;
      
//       if (a[orderBy] < b[orderBy]) return order === "asc" ? -1 : 1;
//       if (a[orderBy] > b[orderBy]) return order === "asc" ? 1 : -1;
//       return 0;
//     });
//   }, [searchedWaiters, order, orderBy]);

//   const paginatedWaiters = useMemo(() => {
//     return sortedWaiters.slice(
//       page * rowsPerPage,
//       page * rowsPerPage + rowsPerPage
//     );
//   }, [sortedWaiters, page, rowsPerPage]);

//   const chartData = useMemo(() => {
//     return sortedWaiters.slice(0, 10).map(waiter => ({
//       name: waiter.name,
//       totalSales: waiter.totalSales,
//       avgSale: waiter.avgSale,
//       totalOrders: waiter.totalOrders,
//       performance: waiter.performance
//     }));
//   }, [sortedWaiters]);

//   return (
//     <LocalizationProvider dateAdapter={AdapterDateFns}>
//       <Box sx={{ 
//         p: { xs: 2, md: 4 }, 
//         maxWidth: '100%', 
//         margin: "auto", 
//         backgroundColor: theme.palette.background.default, 
//         minHeight: "100vh",
//         backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05))'
//       }}>
//         {/* Header Section */}
//         <Box sx={{ 
//           display: 'flex', 
//           justifyContent: 'space-between', 
//           alignItems: 'center', 
//           mb: 4,
//           pb: 2,
//           flexWrap: 'wrap',
//           gap: 2,
//           position: 'relative',
//           '&::after': {
//             content: '""',
//             position: 'absolute',
//             bottom: 0,
//             left: 0,
//             right: 0,
//             height: '1px',
//             background: `linear-gradient(90deg, transparent, ${theme.palette.divider}, transparent)`
//           }
//         }}>
//           <Box>
//             <Typography variant="h4" component="h1" sx={{ 
//               fontWeight: 700,
//               color: theme.palette.text.primary,
//               mb: 0.5,
//               letterSpacing: '0.5px'
//             }}>
//               Waiters Performance
//             </Typography>
//             <Typography variant="subtitle1" sx={{ 
//               color: theme.palette.text.secondary,
//               display: 'flex',
//               alignItems: 'center',
//               gap: 1
//             }}>
//               <Info fontSize="small" color="action" />
//               Detailed performance metrics for all waiters
//             </Typography>
//           </Box>
          
//           <Stack direction="row" alignItems="center" spacing={2}>
//             <Button 
//               variant="outlined" 
//               startIcon={<ChevronLeft />}
//               onClick={() => navigate(-1)}
//               sx={{
//                 borderRadius: 2,
//                 textTransform: 'none',
//                 px: 3
//               }}
//             >
//               Back to Sales
//             </Button>
//           </Stack>
//         </Box>

//         <Snackbar
//           open={snackbar.open}
//           autoHideDuration={6000}
//           onClose={handleCloseSnackbar}
//           anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
//         >
//           <Alert 
//             onClose={handleCloseSnackbar} 
//             severity={snackbar.severity}
//             sx={{
//               borderRadius: 2,
//               boxShadow: theme.shadows[4],
//               alignItems: 'center'
//             }}
//             iconMapping={{
//               success: <CheckCircleOutline fontSize="inherit" />,
//               error: <ErrorOutline fontSize="inherit" />,
//               warning: <WarningAmber fontSize="inherit" />,
//               info: <InfoOutlined fontSize="inherit" />,
//             }}
//           >
//             <Typography variant="body1" fontWeight={500}>
//               {snackbar.message}
//             </Typography>
//           </Alert>
//         </Snackbar>

//         {/* Main Data Section */}
//         <Container maxWidth="lg">
//           <Paper elevation={4} sx={{
//             p: 3,
//             mb: 4,
//             borderRadius: 3,
//             backgroundColor: theme.palette.background.paper,
//             border: `1px solid ${theme.palette.divider}`,
//             boxShadow: theme.shadows[4],
//           }}>
//             <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2} mb={3}>
//               <TextField
//                 variant="outlined"
//                 size="small"
//                 placeholder="Search waiters..."
//                 value={searchTerm}
//                 onChange={handleSearch}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <Search color="primary" />
//                     </InputAdornment>
//                   ),
//                   sx: {
//                     borderRadius: 2,
//                     backgroundColor: theme.palette.background.paper
//                   }
//                 }}
//                 sx={{ width: 300 }}
//               />
              
//               <Stack direction="row" spacing={1}>
//                 <Tooltip title="Refresh data" arrow>
//                   <span>
//                     <IconButton 
//                       onClick={fetchWaitersData} 
//                       disabled={loading} 
//                       color="primary"
//                       aria-label="Refresh data"
//                       sx={{
//                         backgroundColor: theme.palette.background.paper,
//                         '&:hover': {
//                           backgroundColor: theme.palette.action.hover
//                         }
//                       }}
//                     >
//                       <Refresh />
//                     </IconButton>
//                   </span>
//                 </Tooltip>
                
//                 <Tooltip title="Export waiter data" arrow>
//                   <span>
//                     <IconButton
//                       color="primary"
//                       aria-label="Export data"
//                       onClick={handleExportData}
//                       disabled={waiters.length === 0}
//                       sx={{
//                         backgroundColor: theme.palette.background.paper,
//                         '&:hover': {
//                           backgroundColor: theme.palette.action.hover
//                         }
//                       }}
//                     >
//                       <FileDownload />
//                     </IconButton>
//                   </span>
//                 </Tooltip>
//               </Stack>
//             </Stack>

//             {loading && (
//               <Box sx={{ 
//                 display: "flex", 
//                 justifyContent: "center", 
//                 alignItems: "center", 
//                 minHeight: 200,
//                 borderRadius: 2,
//                 backgroundColor: theme.palette.action.hover
//               }}>
//                 <Stack alignItems="center" spacing={2}>
//                   <CircularProgress size={60} thickness={4} />
//                   <Typography color="textSecondary">Loading waiter data...</Typography>
//                 </Stack>
//               </Box>
//             )}

//             {error && (
//               <Paper elevation={0} sx={{ 
//                 p: 3, 
//                 mb: 3, 
//                 backgroundColor: theme.palette.error.dark, 
//                 color: theme.palette.error.contrastText, 
//                 borderRadius: 2,
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: 2
//               }}>
//                 <Error fontSize="large" />
//                 <Typography align="center">{error}</Typography>
//               </Paper>
//             )}

//             {!loading && !error && waiters.length === 0 && (
//               <Paper elevation={0} sx={{ 
//                 p: 4, 
//                 textAlign: "center", 
//                 backgroundColor: theme.palette.action.selected, 
//                 borderRadius: 2,
//                 display: 'flex',
//                 flexDirection: 'column',
//                 alignItems: 'center',
//                 gap: 2
//               }}>
//                 <Box sx={{
//                   width: 80,
//                   height: 80,
//                   borderRadius: '50%',
//                   backgroundColor: theme.palette.action.hover,
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center'
//                 }}>
//                   <People color="disabled" fontSize="large" />
//                 </Box>
//                 <Typography variant="h6" color="textSecondary">No waiter data found</Typography>
//                 <Typography variant="body1" color="textSecondary">Upload sales data to see waiter statistics</Typography>
//               </Paper>
//             )}

//             {!loading && waiters.length > 0 && (
//               <>
//                 {/* Bar Chart Section */}
//                 <Paper elevation={4} sx={{ 
//                   p: 3, 
//                   mb: 4, 
//                   borderRadius: 3,
//                   backgroundColor: theme.palette.background.paper,
//                   border: `1px solid ${theme.palette.divider}`,
//                 }}>
//                   <Box sx={{ 
//                     display: 'flex', 
//                     justifyContent: 'space-between', 
//                     alignItems: 'center',
//                     mb: 3,
//                     flexWrap: 'wrap',
//                     gap: 2
//                   }}>
//                     <Typography variant="h6" gutterBottom>
//                       Waiter Performance Overview
//                     </Typography>
//                     <Stack direction="row" spacing={2}>
//                       <ButtonGroup variant="outlined" size="small">
//                         <Button 
//                           onClick={() => setChartView('totalSales')}
//                           variant={chartView === 'totalSales' ? 'contained' : 'outlined'}
//                         >
//                           Total Sales
//                         </Button>
//                         <Button 
//                           onClick={() => setChartView('avgSale')}
//                           variant={chartView === 'avgSale' ? 'contained' : 'outlined'}
//                         >
//                           Avg. Sale
//                         </Button>
//                         <Button 
//                           onClick={() => setChartView('totalOrders')}
//                           variant={chartView === 'totalOrders' ? 'contained' : 'outlined'}
//                         >
//                           Total Orders
//                         </Button>
//                       </ButtonGroup>
//                       <Button 
//                         variant="outlined" 
//                         size="small"
//                         onClick={handleToggleChartType}
//                       >
//                         {chartType === 'vertical' ? 'Horizontal View' : 'Vertical View'}
//                       </Button>
//                     </Stack>
//                   </Box>
//                   <ResponsiveContainer width="100%" height={400}>
//                     {chartType === 'vertical' ? (
//                       <BarChart
//                         data={chartData}
//                         layout="vertical"
//                         margin={{
//                           top: 20,
//                           right: 30,
//                           left: 20,
//                           bottom: 60,
//                         }}
//                       >
//                         <CartesianGrid strokeDasharray="3 3" />
//                         <XAxis type="number" />
//                         <YAxis 
//                           dataKey="name" 
//                           type="category" 
//                           width={150}
//                           tick={{ fontSize: 12 }}
//                         />
//                         <RechartsTooltip 
//                           formatter={(value) => {
//                             if (chartView === 'totalSales' || chartView === 'avgSale') {
//                               return [`$${value.toFixed(2)}`, chartView === 'totalSales' ? 'Total Sales' : 'Average Sale'];
//                             }
//                             return [value, 'Total Orders'];
//                           }}
//                         />
//                         <Legend />
//                         <Bar 
//                           dataKey={chartView}
//                           name={
//                             chartView === 'totalSales' ? 'Total Sales ($)' : 
//                             chartView === 'avgSale' ? 'Average Sale ($)' : 'Total Orders'
//                           }
//                           radius={[0, 4, 4, 0]}
//                         >
//                           {chartData.map((entry, index) => (
//                             <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                           ))}
//                         </Bar>
//                       </BarChart>
//                     ) : (
//                       <BarChart
//                         data={chartData}
//                         layout="horizontal"
//                         margin={{
//                           top: 20,
//                           right: 30,
//                           left: 20,
//                           bottom: 60,
//                         }}
//                       >
//                         <CartesianGrid strokeDasharray="3 3" />
//                         <XAxis 
//                           dataKey="name" 
//                           angle={-45} 
//                           textAnchor="end" 
//                           height={70}
//                           tick={{ fontSize: 12 }}
//                         />
//                         <YAxis />
//                         <RechartsTooltip 
//                           formatter={(value) => {
//                             if (chartView === 'totalSales' || chartView === 'avgSale') {
//                               return [`$${value.toFixed(2)}`, chartView === 'totalSales' ? 'Total Sales' : 'Average Sale'];
//                             }
//                             return [value, 'Total Orders'];
//                           }}
//                         />
//                         <Legend />
//                         <Bar 
//                           dataKey={chartView}
//                           name={
//                             chartView === 'totalSales' ? 'Total Sales ($)' : 
//                             chartView === 'avgSale' ? 'Average Sale ($)' : 'Total Orders'
//                           }
//                           radius={[4, 4, 0, 0]}
//                         >
//                           {chartData.map((entry, index) => (
//                             <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                           ))}
//                         </Bar>
//                       </BarChart>
//                     )}
//                   </ResponsiveContainer>
//                 </Paper>

//                 {/* Table Section */}
//                 <TableContainer 
//                   component={Paper} 
//                   elevation={0} 
//                   sx={{ 
//                     border: `1px solid ${theme.palette.divider}`, 
//                     borderRadius: 2, 
//                     overflow: "auto",
//                     maxHeight: 'calc(100vh - 400px)',
//                     '&::-webkit-scrollbar': {
//                       width: '8px',
//                       height: '8px'
//                     },
//                     '&::-webkit-scrollbar-thumb': {
//                       backgroundColor: theme.palette.action.hover,
//                       borderRadius: '4px'
//                     },
//                     '&::-webkit-scrollbar-track': {
//                       backgroundColor: theme.palette.background.default
//                     }
//                   }}
//                 >
//                   <Table stickyHeader>
//                     <TableHead>
//                       <TableRow>
//                         {columns.map((column) => (
//                           <TableCell
//                             key={column.id}
//                             align={column.align || "left"}
//                             sortDirection={orderBy === column.id ? order : false}
//                             sx={{ 
//                               backgroundColor: theme.palette.grey[900], 
//                               color: theme.palette.getContrastText(theme.palette.grey[900]),
//                               '&:hover': {
//                                 backgroundColor: theme.palette.grey[800]
//                               }
//                             }}
//                           >
//                             {column.sortable ? (
//                               <TableSortLabel
//                                 active={orderBy === column.id}
//                                 direction={orderBy === column.id ? order : "asc"}
//                                 onClick={() => handleRequestSort(column.id)}
//                                 sx={{
//                                   '&:hover': {
//                                     color: theme.palette.primary.light
//                                   }
//                                 }}
//                               >
//                                 <Typography variant="subtitle2" fontWeight={600}>
//                                   {column.label}
//                                 </Typography>
//                               </TableSortLabel>
//                             ) : (
//                               <Typography variant="subtitle2" fontWeight={600}>
//                                 {column.label}
//                               </Typography>
//                             )}
//                           </TableCell>
//                         ))}
//                       </TableRow>
//                     </TableHead>
//                     <TableBody>
//                       {paginatedWaiters.map((waiter) => (
//                         <TableRow 
//                           key={waiter.name} 
//                           hover
//                           sx={{
//                             '&:nth-of-type(even)': {
//                               backgroundColor: theme.palette.action.hover
//                             },
//                             '&:hover': {
//                               backgroundColor: theme.palette.action.selected
//                             }
//                           }}
//                         >
//                           {columns.map((column) => (
//                             <TableCell 
//                               key={`${waiter.name}-${column.id}`} 
//                               align={column.align || "left"}
//                               sx={{
//                                 transition: 'all 0.3s ease',
//                                 '&:hover': {
//                                   backgroundColor: theme.palette.action.hover
//                                 }
//                               }}
//                             >
//                               {column.format ? column.format(waiter[column.id]) : waiter[column.id] || "N/A"}
//                             </TableCell>
//                           ))}
//                         </TableRow>
//                       ))}
//                     </TableBody>
//                   </Table>
//                 </TableContainer>
//                 <TablePagination
//                   rowsPerPageOptions={[10, 25, 50, 100]}
//                   component="div"
//                   count={searchedWaiters.length}
//                   rowsPerPage={rowsPerPage}
//                   page={page}
//                   onPageChange={handleChangePage}
//                   onRowsPerPageChange={handleChangeRowsPerPage}
//                   sx={{ 
//                     mt: 2,
//                     '& .MuiTablePagination-toolbar': {
//                       flexWrap: 'wrap',
//                       justifyContent: 'center'
//                     }
//                   }}
//                 />
//               </>
//             )}
//           </Paper>
//         </Container>
//       </Box>
//     </LocalizationProvider>
//   );
// };

// export default WaiterListPage;





import React, { useEffect, useState, useMemo } from "react";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  CircularProgress,
  TablePagination,
  TableSortLabel,
  Tooltip,
  IconButton,
  useTheme,
  Stack,
  TextField,
  InputAdornment,
  Container,
  Snackbar,
  Alert,
  Button,
  Chip,
  Select,
  MenuItem,
  FormControl,
  InputLabel
} from "@mui/material";
import {
  Refresh,
  Clear,
  Search,
  CheckCircleOutline,
  ErrorOutline,
  WarningAmber,
  InfoOutlined,
  Info,
  Error,
  CalendarToday,
  FileDownload
} from "@mui/icons-material";
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Cell,
  Legend
} from 'recharts';

const formatDate = (dateString) => {
  if (!dateString || dateString === "N/A") return "N/A";
  const dateObj = new Date(dateString);
  if (!isNaN(dateObj)) {
    const day = String(dateObj.getDate()).padStart(2, '0');
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const year = dateObj.getFullYear();
    return `${year}-${month}-${day}`;
  }
  return dateString;
};

const WaiterListPage = () => {
  const theme = useTheme();
  const [records, setRecords] = useState([]);
  const [filteredRecords, setFilteredRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("name");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [topWaiters, setTopWaiters] = useState([]);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success"
  });

  const columns = [
    { 
      id: "name", 
      label: "Waiter Name", 
      minWidth: 150, 
      sortable: true,
      format: (value) => value === "Unassigned" ? "Not Assigned" : value
    },
    { 
      id: "count", 
      label: "Orders", 
      minWidth: 100, 
      align: "right", 
      sortable: true,
      format: (value) => value || 0
    }
  ];

  const fetchRecords = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get("http://localhost:8070/melissa/");
      const transformedData = res.data.data
        .filter(item => {
          const invoiceNumber = String(item.InvoiceNumber || item.invoiceNumber || "").toLowerCase();
          return !invoiceNumber.includes('total');
        })
        .map(item => ({
          Outlet: item.Outlet || item.outlet || "N/A",
          InvoiceNumber: item.InvoiceNumber || item.invoiceNumber || "N/A",
          Date: formatDate(item.Date || item.date || "N/A"),
          Agent_Waiter: (item.Agent_Waiter || item["Agent/Waiter"] || item.agent_waiter || "").trim() || "Unassigned",
          NetTotal: item.NetTotal || item.netTotal || item["Net Total"] || 0,
        }));
      setRecords(transformedData);
      setFilteredRecords(transformedData);
      setSnackbar({
        open: true,
        message: `Successfully loaded ${transformedData.length} records`,
        severity: "success"
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to fetch records. Please try again later."
      );
      setSnackbar({
        open: true,
        message: "Failed to fetch records",
        severity: "error"
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  useEffect(() => {
    if (selectedDate) {
      const selected = new Date(selectedDate);
      const filtered = records.filter(record => {
        if (!record.Date || record.Date === "N/A") return false;
        const recordDate = new Date(record.Date);
        return (
          recordDate.getFullYear() === selected.getFullYear() &&
          recordDate.getMonth() === selected.getMonth() &&
          recordDate.getDate() === selected.getDate()
        );
      });
      setFilteredRecords(filtered);
      setPage(0);
      return;
    }
    if (selectedMonth) {
      const filtered = records.filter(record => {
        if (!record.Date || record.Date === "N/A") return false;
        return record.Date.startsWith(selectedMonth);
      });
      setFilteredRecords(filtered);
      setPage(0);
      
      const waiterStats = calculateWaiterStats(filtered);
      setTopWaiters(waiterStats.slice(0, 3));
      return;
    }
    setFilteredRecords(records);
    setTopWaiters([]);
  }, [selectedDate, selectedMonth, records]);

  const calculateWaiterStats = (records) => {
    const waiterMap = {};
    records.forEach(record => {
      const waiter = (record.Agent_Waiter || "").trim() || 'Unassigned';
      if (!waiterMap[waiter]) {
        waiterMap[waiter] = {
          name: waiter,
          count: 0
        };
      }
      waiterMap[waiter].count += 1;
    });
    return Object.values(waiterMap)
      .filter(waiter => waiter.name !== "Unassigned")
      .sort((a, b) => b.count - a.count);
  };

  const exportToCSV = () => {
    // Prepare CSV content
    const headers = ['Waiter Name', 'Order Count'];
    const data = sortedWaiterStats.map(waiter => [
      `"${waiter.name === "Unassigned" ? "Not Assigned" : waiter.name}"`,
      waiter.count || 0
    ]);

    // Create CSV string
    let csvContent = headers.join(',') + '\n';
    data.forEach(row => {
      csvContent += row.join(',') + '\n';
    });

    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `waiter_performance_${new Date().toISOString().slice(0,10)}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const TopWaitersSection = ({ waiters }) => {
    if (!waiters || waiters.length === 0) return null;
  
    return (
      <Paper elevation={4} sx={{
        p: 3,
        mb: 4,
        borderRadius: 3,
        backgroundColor: theme.palette.background.paper,
        border: `1px solid ${theme.palette.divider}`,
        boxShadow: theme.shadows[2],
      }}>
        <Typography variant="h6" gutterBottom sx={{ mb: 3, fontWeight: 600 }}>
          Top Waiters of the Month
        </Typography>
        <Stack direction="row" spacing={3} justifyContent="center" sx={{ flexWrap: 'wrap' }}>
          {waiters.slice(0, 3).map((waiter, index) => (
            <Box key={waiter.name} sx={{
              p: 3,
              borderRadius: 2,
              textAlign: 'center',
              minWidth: 200,
              backgroundColor: theme.palette.background.default,
              border: `1px solid ${theme.palette.divider}`,
              position: 'relative',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 4,
                background: [
                  theme.palette.warning.main,
                  theme.palette.secondary.main,
                  theme.palette.success.main
                ][index],
                borderTopLeftRadius: 8,
                borderTopRightRadius: 8
              }
            }}>
              <Chip 
                label={`#${index + 1}`} 
                color={
                  index === 0 ? 'warning' :
                  index === 1 ? 'secondary' : 'success'
                } 
                sx={{ mb: 2, fontWeight: 700 }}
              />
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                {waiter.name}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Total Orders
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 800, color: theme.palette.primary.main }}>
                {waiter.count}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Paper>
    );
  };

  const searchedWaiterStats = useMemo(() => {
    const waiterStats = calculateWaiterStats(filteredRecords);
    if (!searchTerm) return waiterStats;
    return waiterStats.filter(waiter => 
      waiter.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [filteredRecords, searchTerm]);

  const sortedWaiterStats = useMemo(() => {
    return [...searchedWaiterStats].sort((a, b) => {
      if (a[orderBy] === null || a[orderBy] === undefined) return 1;
      if (b[orderBy] === null || b[orderBy] === undefined) return -1;
      if (!isNaN(a[orderBy])) {
        return order === "asc"
          ? parseFloat(a[orderBy]) - parseFloat(b[orderBy])
          : parseFloat(b[orderBy]) - parseFloat(a[orderBy]);
      }
      if (a[orderBy].toString().toLowerCase() < b[orderBy].toString().toLowerCase()) {
        return order === "asc" ? -1 : 1;
      }
      if (a[orderBy].toString().toLowerCase() > b[orderBy].toString().toLowerCase()) {
        return order === "asc" ? 1 : -1;
      }
      return 0;
    });
  }, [searchedWaiterStats, order, orderBy]);

  const paginatedWaiterStats = sortedWaiterStats.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const barChartData = sortedWaiterStats.map(w => ({
    name: w.name,
    orders: w.count,
  }));

  const COLORS = [
    theme.palette.primary.main,
    theme.palette.secondary.main,
    theme.palette.success.main,
    theme.palette.warning.main,
    theme.palette.error.main,
    theme.palette.info.main
  ];

  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
    setPage(0);
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
    setSelectedMonth("");
    setTopWaiters([]);
  };

  const handleMonthChange = (event) => {
    setSelectedMonth(event.target.value);
    setSelectedDate(null);
  };

  const clearDateFilter = () => {
    setSelectedDate(null);
  };

  const clearMonthFilter = () => {
    setSelectedMonth("");
    setTopWaiters([]);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box sx={{ 
        p: { xs: 2, md: 4 }, 
        maxWidth: 1200, 
        mx: 'auto',
        margin: "auto", 
        backgroundColor: theme.palette.background.default, 
        minHeight: "100vh",
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        <Box sx={{ 
          width: '100%',
          display: 'flex', 
          justifyContent: 'center',
          alignItems: 'center', 
          mb: 4,
          pb: 2,
          flexWrap: 'wrap',
          gap: 2,
          position: 'relative',
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '1px',
            background: `linear-gradient(90deg, transparent, ${theme.palette.divider}, transparent)`
          }
        }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
            Waiter Performance Dashboard
          </Typography>
          <Stack direction="row" alignItems="center" spacing={2} flexWrap="wrap">
            <DatePicker
              label="Select Date"
              value={selectedDate}
              onChange={handleDateChange}
              renderInput={(params) => (
                <TextField
                  {...params}
                  size="small"
                  sx={{ width: 200 }}
                  InputProps={{
                    ...params.InputProps,
                    startAdornment: (
                      <InputAdornment position="start">
                        <CalendarToday color="primary" fontSize="small" />
                      </InputAdornment>
                    ),
                    endAdornment: selectedDate && (
                      <InputAdornment position="end">
                        <Tooltip title="දිනය ඉවත් කරන්න">
                          <IconButton size="small" onClick={clearDateFilter} edge="end">
                            <Clear fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </InputAdornment>
                    )
                  }}
                />
              )}
            />
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel id="month-select-label">Select month</InputLabel>
              <Select
                labelId="month-select-label"
                value={selectedMonth}
                label="මාසය තෝරන්න"
                onChange={handleMonthChange}
              >
                <MenuItem value="">
                  <em>All</em>
                </MenuItem>
                {Array.from({ length: 12 }, (_, i) => {
                  const monthNum = i + 1;
                  const monthStr = monthNum.toString().padStart(2, '0');
                  const yearMonth = `${new Date().getFullYear()}-${monthStr}`;
                  const monthName = new Date(new Date().getFullYear(), i).toLocaleString('si-LK', { month: 'long' });
                  return (
                    <MenuItem key={yearMonth} value={yearMonth}>
                      {monthName}
                    </MenuItem>
                  );
                })}
              </Select>
            </FormControl>
            {selectedMonth && (
              <Chip 
                label="මාසය ඉවත් කරන්න" 
                onDelete={clearMonthFilter} 
                color="primary" 
                variant="outlined"
                sx={{ ml: 1 }}
              />
            )}
          </Stack>
        </Box>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={6000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        >
          <Alert 
            onClose={handleCloseSnackbar} 
            severity={snackbar.severity}
            sx={{
              borderRadius: 2,
              boxShadow: theme.shadows[4],
              alignItems: 'center'
            }}
            iconMapping={{
              success: <CheckCircleOutline fontSize="inherit" />,
              error: <ErrorOutline fontSize="inherit" />,
              warning: <WarningAmber fontSize="inherit" />,
              info: <InfoOutlined fontSize="inherit" />,
            }}
          >
            <Typography variant="body1" fontWeight={500}>
              {snackbar.message}
            </Typography>
          </Alert>
        </Snackbar>

        {selectedMonth && topWaiters.length > 0 && (
          <Container maxWidth="lg">
            <TopWaitersSection waiters={topWaiters} />
          </Container>
        )}

        <Container maxWidth="lg">
          <Paper elevation={4} sx={{
            p: 3,
            mb: 4,
            borderRadius: 3,
            backgroundColor: theme.palette.background.paper,
            border: `1px solid ${theme.palette.divider}`,
            boxShadow: theme.shadows[4],
          }}>
            <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" alignItems="center" spacing={2} mb={3}>
              <TextField
                variant="outlined"
                size="small"
                placeholder="Search waiters..."
                value={searchTerm}
                onChange={handleSearch}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search color="primary" />
                    </InputAdornment>
                  ),
                  sx: {
                    borderRadius: 2,
                    backgroundColor: theme.palette.background.paper
                  }
                }}
                sx={{ width: { xs: "100%", md: 300 } }}
              />
              <Stack direction="row" spacing={1}>
                <Tooltip title="Export to CSV" arrow>
                  <Button
                    variant="outlined"
                    startIcon={<FileDownload />}
                    onClick={exportToCSV}
                    disabled={loading || sortedWaiterStats.length === 0}
                    sx={{
                      textTransform: 'none',
                      borderRadius: 2,
                      backgroundColor: theme.palette.background.paper,
                      '&:hover': {
                        backgroundColor: theme.palette.action.hover
                      }
                    }}
                  >
                    Export
                  </Button>
                </Tooltip>
                <Tooltip title="Refresh data" arrow>
                  <IconButton 
                    onClick={fetchRecords} 
                    disabled={loading} 
                    color="primary"
                    sx={{
                      backgroundColor: theme.palette.background.paper,
                      '&:hover': {
                        backgroundColor: theme.palette.action.hover
                      }
                    }}
                  >
                    <Refresh />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Stack>

            {loading && (
              <Box sx={{ 
                display: "flex", 
                justifyContent: "center", 
                alignItems: "center", 
                minHeight: 200,
                borderRadius: 2,
                backgroundColor: theme.palette.action.hover
              }}>
                <Stack alignItems="center" spacing={2}>
                  <CircularProgress size={60} thickness={4} />
                  <Typography color="textSecondary">Loading data...</Typography>
                </Stack>
              </Box>
            )}

            {error && (
              <Paper elevation={0} sx={{ 
                p: 3, 
                mb: 3, 
                backgroundColor: theme.palette.error.dark, 
                color: theme.palette.error.contrastText, 
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 2
              }}>
                <Error fontSize="large" />
                <Typography align="center">{error}</Typography>
              </Paper>
            )}

            {!loading && !error && records.length === 0 && (
              <Paper elevation={0} sx={{ 
                p: 4, 
                textAlign: "center", 
                backgroundColor: theme.palette.action.selected, 
                borderRadius: 2,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2
              }}>
                <Box sx={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  backgroundColor: theme.palette.action.hover,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Info color="disabled" fontSize="large" />
                </Box>
                <Typography variant="h6" color="textSecondary">No records found</Typography>
                <Typography variant="body1" color="textSecondary">Upload your data to get started</Typography>
              </Paper>
            )}

            {!loading && records.length > 0 && (
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', md: 'row' },
                  gap: 4,
                  alignItems: 'flex-start',
                  width: '100%',
                }}
              >
                <Paper
                  elevation={2}
                  sx={{
                    p: 2,
                    flex: 1,
                    minWidth: 0,
                    mb: { xs: 2, md: 0 },
                    backgroundColor: theme.palette.background.paper,
                  }}
                >
                  <Typography variant="h6" gutterBottom>
                    Orders by Waiter
                  </Typography>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart
                      data={barChartData}
                      layout="vertical"
                      margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis 
                        dataKey="name" 
                        type="category" 
                        width={150}
                        tick={{ fontSize: 12 }}
                      />
                      <RechartsTooltip />
                      <Legend />
                      <Bar dataKey="orders" name="Orders" radius={[0, 4, 4, 0]}>
                        {barChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </Paper>

                <TableContainer 
                  component={Paper} 
                  elevation={0} 
                  sx={{ 
                    border: `1px solid ${theme.palette.divider}`, 
                    borderRadius: 2, 
                    overflow: "auto",
                    flex: 1,
                    minWidth: 0,
                    maxHeight: 600,
                    '&::-webkit-scrollbar': {
                      width: '8px',
                      height: '8px'
                    },
                    '&::-webkit-scrollbar-thumb': {
                      backgroundColor: theme.palette.action.hover,
                      borderRadius: '4px'
                    },
                    '&::-webkit-scrollbar-track': {
                      backgroundColor: theme.palette.background.default
                    }
                  }}
                >
                  <Table stickyHeader>
                    <TableHead>
                      <TableRow>
                        {columns.map((column) => (
                          <TableCell
                            key={column.id}
                            align={column.align || "left"}
                            sortDirection={orderBy === column.id ? order : false}
                            sx={{ 
                              backgroundColor: theme.palette.grey[900], 
                              color: theme.palette.getContrastText(theme.palette.grey[900]),
                              '&:hover': {
                                backgroundColor: theme.palette.grey[800]
                              }
                            }}
                          >
                            {column.sortable ? (
                              <TableSortLabel
                                active={orderBy === column.id}
                                direction={orderBy === column.id ? order : "asc"}
                                onClick={() => handleRequestSort(column.id)}
                                sx={{
                                  '&:hover': {
                                    color: theme.palette.primary.light
                                  }
                                }}
                              >
                                <Typography variant="subtitle2" fontWeight={600}>
                                  {column.label}
                                </Typography>
                              </TableSortLabel>
                            ) : (
                              <Typography variant="subtitle2" fontWeight={600}>
                                {column.label}
                              </Typography>
                            )}
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {paginatedWaiterStats.map((waiter, index) => (
                        <TableRow 
                          key={index} 
                          hover
                          sx={{
                            '&:nth-of-type(even)': {
                              backgroundColor: theme.palette.action.hover
                            },
                            '&:hover': {
                              backgroundColor: theme.palette.action.selected
                            }
                          }}
                        >
                          {columns.map((column) => (
                            <TableCell key={`${index}-${column.id}`} align={column.align || "left"}>
                              {column.format ? column.format(waiter[column.id]) : waiter[column.id] || "N/A"}
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  <TablePagination
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    component="div"
                    count={searchedWaiterStats.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    sx={{ 
                      mt: 2,
                      '& .MuiTablePagination-toolbar': {
                        flexWrap: 'wrap',
                        justifyContent: 'center'
                      }
                    }}
                  />
                </TableContainer>
              </Box>
            )}
          </Paper>
        </Container>
      </Box>
    </LocalizationProvider>
  );
};

export default WaiterListPage;