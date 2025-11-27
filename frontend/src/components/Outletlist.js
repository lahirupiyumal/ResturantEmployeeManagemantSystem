



// import React, { useEffect, useState } from "react";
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
//   Grid,
//   Card,
//   CardContent,
//   Avatar,
//   LinearProgress,
//   Container,
//   Snackbar,
//   Alert,
  
// } from "@mui/material";
// import {
//   Refresh,
//   Search,
//   FileDownload,
//   LocalDining,
//   LocalShipping,
//   TakeoutDining,
//   AttachMoney,
//   Today,
// } from "@mui/icons-material";
// import axios from "axios";

// const formatDate = (dateString) => {
//   if (!dateString || dateString === "N/A") return "N/A";
//   const dateObj = new Date(dateString);
//   if (!isNaN(dateObj)) {
//     const day = String(dateObj.getDate()).padStart(2, '0');
//     const month = String(dateObj.getMonth() + 1).padStart(2, '0');
//     const year = dateObj.getFullYear();
//     return `${day}-${month}-${year}`;
//   }
//   if (dateString.match(/^\d{1,2}-\d{1,2}-\d{4}$/)) return dateString;
//   if (dateString.match(/^\d{1,2}\/\d{1,2}\/\d{4}$/)) {
//     const [month, day, year] = dateString.split('/');
//     return `${day.padStart(2, '0')}-${month.padStart(2, '0')}-${year}`;
//   }
//   return dateString;
// };

// const Outletlist = () => {
//   const theme = useTheme();
//   const [records, setRecords] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(100);
//   const [order, setOrder] = useState("asc");
//   const [orderBy, setOrderBy] = useState("Outlet");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: "",
//     severity: "success"
//   });

//   const columns = [
//     { id: "InvoiceNumber", label: "Invoice #", minWidth: 120, sortable: true },
//     { id: "Date", label: "Date", minWidth: 120, sortable: true },
//     { id: "Item", label: "Item", minWidth: 180, sortable: true },
//     { 
//       id: "Quantity", 
//       label: "Quantity", 
//       minWidth: 100, 
//       align: "right", 
//       sortable: true,
//       format: (value) => value || 0
//     },
//     { 
//       id: "Agent_Waiter", 
//       label: "Agent/Waiter", 
//       minWidth: 150, 
//       sortable: true,
//       format: (value) => value || "Not specified"
//     },
//     { id: "OrderType", label: "Order Type", minWidth: 150, sortable: true },
//     {
//       id: "NetTotal",
//       label: "Net Total",
//       minWidth: 120,
//       align: "right",
//       sortable: true,
//       format: (value) => `$${parseFloat(value || 0).toFixed(2)}`,
//     },
//   ];

//   const fetchRecords = async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const res = await axios.get("http://localhost:8070/melissa/");
      
//       const transformedData = res.data.data
//         .filter(item => {
//           const invoiceNumber = String(item.InvoiceNumber || item.invoiceNumber || "").toLowerCase();
//           const outletName = String(item.Outlet || item.outlet || "").trim();
//           return !invoiceNumber.includes('total') && 
//                  outletName === "Melissa's Food Court - Outlet";
//         })
//         .map(item => ({
//           InvoiceNumber: item.InvoiceNumber || item.invoiceNumber || "N/A",
//           Date: formatDate(item.Date || item.date || "N/A"),
//           Item: item.Item || item.item || "N/A",
//           Quantity: item.Quantity || item.quantity || 0,
//           Agent_Waiter: item.Agent_Waiter || item["Agent/Waiter"] || item.agent_waiter || "Not specified",
//           OrderType: item.OrderType || item.orderType || item["Order Type"] || "N/A",
//           NetTotal: item.NetTotal || item.netTotal || item["Net Total"] || 0,
//         }));
      
//       setRecords(transformedData);
//     } catch (err) {
//       console.error("Error fetching records:", err);
//       setError(
//         err.response?.data?.message ||
//         "Failed to fetch records. Please try again later."
//       );
//       setSnackbar({
//         open: true,
//         message: "Failed to fetch records",
//         severity: "error"
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchRecords();
//   }, []);

//   const summaryStats = React.useMemo(() => {
//     return {
//       totalRevenue: {
//         value: records.reduce((sum, record) => sum + (parseFloat(record.NetTotal) || 0), 0)
//       },
//       totalRecords: {
//         value: records.length
//       },
//       delivery: {
//         value: records.filter(record => record.OrderType?.toLowerCase() === 'delivery').length
//       },
//       dineIn: {
//         value: records.filter(record => record.OrderType?.toLowerCase() === 'dinein' || record.OrderType?.toLowerCase() === 'dine in').length
//       },
//       takeAway: {
//         value: records.filter(record => record.OrderType?.toLowerCase() === 'takeaway' || record.OrderType?.toLowerCase() === 'take away').length
//       },
//     };
//   }, [records]);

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

//   const filteredRecords = records.filter((row) => {
//     return columns.some((column) => {
//       const value = row[column.id]?.toString().toLowerCase() || "";
//       return value.includes(searchTerm.toLowerCase());
//     });
//   });

//   const sortedRecords = React.useMemo(() => {
//     return filteredRecords.sort((a, b) => {
//       if (a[orderBy] === null || a[orderBy] === undefined) return 1;
//       if (b[orderBy] === null || b[orderBy] === undefined) return -1;

//       if (!isNaN(a[orderBy])) {
//         return order === "asc"
//           ? parseFloat(a[orderBy]) - parseFloat(b[orderBy])
//           : parseFloat(b[orderBy]) - parseFloat(a[orderBy]);
//       }

//       if (a[orderBy].toString().toLowerCase() < b[orderBy].toString().toLowerCase()) {
//         return order === "asc" ? -1 : 1;
//       }
//       if (a[orderBy].toString().toLowerCase() > b[orderBy].toString().toLowerCase()) {
//         return order === "asc" ? 1 : -1;
//       }
//       return 0;
//     });
//   }, [filteredRecords, order, orderBy]);

//   const paginatedRecords = sortedRecords.slice(
//     page * rowsPerPage,
//     page * rowsPerPage + rowsPerPage
//   );

//   const handleCloseSnackbar = () => {
//     setSnackbar({ ...snackbar, open: false });
//   };

//   const statsCards = [
//     {
//       title: "Total Revenue",
//       value: `$${summaryStats.totalRevenue.value.toFixed(2)}`,
//       icon: <AttachMoney fontSize="medium" />,
//       color: "primary",
//       progress: 75
//     },
//     {
//       title: "Total Records",
//       value: summaryStats.totalRecords.value,
//       icon: <Today fontSize="medium" />,
//       color: "secondary",
//       progress: 60
//     },
//     {
//       title: "Delivery",
//       value: summaryStats.delivery.value,
//       icon: <LocalShipping fontSize="medium" />,
//       color: "success",
//       progress: 45
//     },
//     {
//       title: "Dine-In",
//       value: summaryStats.dineIn.value,
//       icon: <LocalDining fontSize="medium" />,
//       color: "warning",
//       progress: 30
//     },
//     {
//       title: "Take Away",
//       value: summaryStats.takeAway.value,
//       icon: <TakeoutDining fontSize="medium" />,
//       color: "info",
//       progress: 55
//     }
//   ];

//   return (
//     <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: '100%', margin: "auto", backgroundColor: theme.palette.background.default, minHeight: "100vh" }}>
//       {/* Snackbar for notifications */}
//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={6000}
//         onClose={handleCloseSnackbar}
//         anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
//       >
//         <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
//           {snackbar.message}
//         </Alert>
//       </Snackbar>

//       {/* Page Header */}
//       <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 4, fontWeight: 'bold', color: theme.palette.primary.main }}>
//         Melissa's Food Court-Outlet Sales Records
//       </Typography>

//       {/* Dashboard Summary Cards */}
//       <Container maxWidth="lg" sx={{ mb: 4 }}>
//         <Grid container spacing={3} justifyContent="center">
//           {statsCards.map((stat, index) => (
//             <Grid item xs={12} sm={6} md={4} lg={2.4} key={index}>
//               <Card elevation={3} sx={{ 
//                 borderRadius: 2, 
//                 height: '100%',
//                 position: 'relative',
//                 overflow: 'hidden',
//                 '&:hover': {
//                   boxShadow: theme.shadows[6]
//                 }
//               }}>
//                 <Box sx={{
//                   position: 'absolute',
//                   top: 0,
//                   left: 0,
//                   right: 0,
//                   height: 4,
//                   background: theme.palette[stat.color].main
//                 }} />
//                 <CardContent>
//                   <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
//                     <Avatar sx={{ 
//                       bgcolor: theme.palette[stat.color].light, 
//                       color: theme.palette[stat.color].dark,
//                       width: 48,
//                       height: 48
//                     }}>
//                       {stat.icon}
//                     </Avatar>
//                     <Box sx={{ textAlign: 'right' }}>
//                       <Typography variant="h6" color="textSecondary" gutterBottom>
//                         {stat.title}
//                       </Typography>
//                       <Typography variant="h4" component="div">
//                         {stat.value}
//                       </Typography>
//                     </Box>
//                   </Stack>

                  
//                   <Box sx={{ mt: 2 }}>
//                     <LinearProgress 
//                       variant="determinate" 
//                       value={stat.progress} 
//                       sx={{ 
//                         mt: 1,
//                         height: 6,
//                         borderRadius: 3,
//                         backgroundColor: theme.palette.grey[200],
//                         '& .MuiLinearProgress-bar': {
//                           backgroundColor: theme.palette[stat.color].main
//                         }
//                       }} 
//                     />
//                   </Box>
//                 </CardContent>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       </Container>

//       {/* Records Table Section */}
//       <Container maxWidth="lg">
//         <Paper elevation={4} sx={{
//           p: 3,
//           mb: 4,
//           borderRadius: 2,
//           backgroundColor: theme.palette.background.paper,
//           border: `1px solid ${theme.palette.divider}`,
//           boxShadow: theme.shadows[3],
//         }}>
//           <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" alignItems="center" spacing={2} mb={3}>
//             <Stack direction="row" spacing={2} alignItems="center" sx={{ width: { xs: '100%', md: 'auto' } }}>
//               <TextField
//                 variant="outlined"
//                 size="small"
//                 placeholder="Search records..."
//                 value={searchTerm}
//                 onChange={handleSearch}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <Search color="primary" />
//                     </InputAdornment>
//                   )
//                 }}
//                 sx={{ width: { xs: "100%", md: 300 } }}
//               />
//             </Stack>
            
//             <Stack direction="row" spacing={1}>
//               <Tooltip title="Refresh data">
//                 <IconButton onClick={fetchRecords} disabled={loading} color="primary">
//                   <Refresh />
//                 </IconButton>
//               </Tooltip>
//               <Tooltip title="Export data as CSV">
//                 <IconButton
//                   color="primary"
//                   onClick={() => {
//                     const headers = columns.map(c => c.label).join(',');
//                     const csvContent = [
//                       headers,
//                       ...records.map(row =>
//                         columns.map(col =>
//                           `"${(row[col.id] || '').toString().replace(/"/g, '""')}"`
//                         ).join(',')
//                       )
//                     ].join('\n');

//                     const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
//                     const link = document.createElement('a');
//                     link.href = URL.createObjectURL(blob);
//                     link.download = 'melissas_foodcourt_records.csv';
//                     link.click();
//                   }}
//                   disabled={records.length === 0}
//                 >
//                   <FileDownload />
//                 </IconButton>
//               </Tooltip>
//             </Stack>
//           </Stack>

//           {loading && (
//             <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: 200 }}>
//               <CircularProgress size={60} thickness={4} />
//             </Box>
//           )}

//           {error && (
//             <Paper elevation={0} sx={{ p: 3, mb: 3, backgroundColor: theme.palette.error.dark, color: theme.palette.error.contrastText, borderRadius: 2 }}>
//               <Typography align="center">{error}</Typography>
//             </Paper>
//           )}

//           {!loading && !error && records.length === 0 && (
//             <Paper elevation={0} sx={{ p: 4, textAlign: "center", backgroundColor: theme.palette.action.selected, borderRadius: 2 }}>
//               <Typography variant="h6" color="textSecondary">No sales records found for Melissa's Food Court</Typography>
//               <Typography variant="body1" color="textSecondary" mt={1}>Upload your sales data to get started</Typography>
//             </Paper>
//           )}

//           {!loading && records.length > 0 && (
//             <>
//               <TableContainer component={Paper} elevation={0} sx={{ border: `1px solid ${theme.palette.divider}`, borderRadius: 2, overflow: "auto" }}>
//                 <Table stickyHeader>
//                   <TableHead>
//                     <TableRow>
//                       {columns.map((column) => (
//                         <TableCell
//                           key={column.id}
//                           align={column.align || "left"}
//                           sortDirection={orderBy === column.id ? order : false}
//                           sx={{ backgroundColor: theme.palette.grey[900], color: theme.palette.getContrastText(theme.palette.grey[900]) }}
//                         >
//                           {column.sortable ? (
//                             <TableSortLabel
//                               active={orderBy === column.id}
//                               direction={orderBy === column.id ? order : "asc"}
//                               onClick={() => handleRequestSort(column.id)}
//                             >
//                               {column.label}
//                             </TableSortLabel>
//                           ) : (
//                             column.label
//                           )}
//                         </TableCell>
//                       ))}
//                     </TableRow>
//                   </TableHead>
//                   <TableBody>
//                     {paginatedRecords.map((row, index) => (
//                       <TableRow key={index} hover>
//                         {columns.map((column) => (
//                           <TableCell key={`${index}-${column.id}`} align={column.align || "left"}>
//                             {column.format ? column.format(row[column.id]) : row[column.id] || "N/A"}
//                           </TableCell>
//                         ))}
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </TableContainer>
//               <TablePagination
//                 rowsPerPageOptions={[10, 25, 50, 100, 200, 500]}
//                 count={filteredRecords.length}
//                 rowsPerPage={rowsPerPage}
//                 page={page}
//                 onPageChange={handleChangePage}
//                 onRowsPerPageChange={handleChangeRowsPerPage}
//                 component="div"
//                 sx={{ mt: 2 }}
//               />
//             </>
//           )}
//         </Paper>
//       </Container>
//     </Box>
//   );
// };

// export default Outletlist;




import React, { useEffect, useState } from "react";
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
  Grid,
  Card,
  CardContent,
  Avatar,
  LinearProgress,
  Container,
  Snackbar,
  Alert,
  Button
} from "@mui/material";
import {
  Refresh,
  Search,
  FileDownload,
  LocalDining,
  LocalShipping,
  TakeoutDining,
  AttachMoney,
  Today,
} from "@mui/icons-material";
import axios from "axios";

const formatDate = (dateString) => {
  if (!dateString || dateString === "N/A") return "N/A";
  const dateObj = new Date(dateString);
  if (!isNaN(dateObj)) {
    const day = String(dateObj.getDate()).padStart(2, '0');
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const year = dateObj.getFullYear();
    return `${day}-${month}-${year}`;
  }
  if (dateString.match(/^\d{1,2}-\d{1,2}-\d{4}$/)) return dateString;
  if (dateString.match(/^\d{1,2}\/\d{1,2}\/\d{4}$/)) {
    const [month, day, year] = dateString.split('/');
    return `${day.padStart(2, '0')}-${month.padStart(2, '0')}-${year}`;
  }
  return dateString;
};

const Outletlist = () => {
  const theme = useTheme();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(100);
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("Outlet");
  const [searchTerm, setSearchTerm] = useState("");
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success"
  });

  const columns = [
    { id: "InvoiceNumber", label: "Invoice #", minWidth: 120, sortable: true },
    { id: "Date", label: "Date", minWidth: 120, sortable: true },
    { id: "Item", label: "Item", minWidth: 180, sortable: true },
    { 
      id: "Quantity", 
      label: "Quantity", 
      minWidth: 100, 
      align: "right", 
      sortable: true,
      format: (value) => value || 0
    },
    { 
      id: "Agent_Waiter", 
      label: "Agent/Waiter", 
      minWidth: 150, 
      sortable: true,
      format: (value) => value || "Not specified"
    },
    { id: "OrderType", label: "Order Type", minWidth: 150, sortable: true },
    {
      id: "NetTotal",
      label: "Net Total",
      minWidth: 120,
      align: "right",
      sortable: true,
      format: (value) => `$${parseFloat(value || 0).toFixed(2)}`,
    },
  ];

  const fetchRecords = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get("http://localhost:8070/melissa/");
      
      const transformedData = res.data.data
        .filter(item => {
          const invoiceNumber = String(item.InvoiceNumber || item.invoiceNumber || "").toLowerCase();
          const outletName = String(item.Outlet || item.outlet || "").trim();
          return !invoiceNumber.includes('total') && 
                 outletName === "Melissa's Food Court - Outlet";
        })
        .map(item => ({
          InvoiceNumber: item.InvoiceNumber || item.invoiceNumber || "N/A",
          Date: formatDate(item.Date || item.date || "N/A"),
          Item: item.Item || item.item || "N/A",
          Quantity: item.Quantity || item.quantity || 0,
          Agent_Waiter: item.Agent_Waiter || item["Agent/Waiter"] || item.agent_waiter || "Not specified",
          OrderType: item.OrderType || item.orderType || item["Order Type"] || "N/A",
          NetTotal: item.NetTotal || item.netTotal || item["Net Total"] || 0,
        }));
      
      setRecords(transformedData);
    } catch (err) {
      console.error("Error fetching records:", err);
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

  const summaryStats = React.useMemo(() => {
    return {
      totalRevenue: {
        value: records.reduce((sum, record) => sum + (parseFloat(record.NetTotal) || 0), 0)
      },
      totalRecords: {
        value: records.length
      },
      delivery: {
        value: records.filter(record => record.OrderType?.toLowerCase() === 'delivery').length
      },
      dineIn: {
        value: records.filter(record => record.OrderType?.toLowerCase() === 'dinein' || record.OrderType?.toLowerCase() === 'dine in').length
      },
      takeAway: {
        value: records.filter(record => record.OrderType?.toLowerCase() === 'takeaway' || record.OrderType?.toLowerCase() === 'take away').length
      },
    };
  }, [records]);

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

  const filteredRecords = records.filter((row) => {
    return columns.some((column) => {
      const value = row[column.id]?.toString().toLowerCase() || "";
      return value.includes(searchTerm.toLowerCase());
    });
  });

  const sortedRecords = React.useMemo(() => {
    return filteredRecords.sort((a, b) => {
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
  }, [filteredRecords, order, orderBy]);

  const paginatedRecords = sortedRecords.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const statsCards = [
    {
      title: "Total Revenue",
      value: `$${summaryStats.totalRevenue.value.toFixed(2)}`,
      icon: <AttachMoney fontSize="medium" />,
      color: "primary",
      progress: 75
    },
    {
      title: "Total Records",
      value: summaryStats.totalRecords.value,
      icon: <Today fontSize="medium" />,
      color: "secondary",
      progress: 60
    },
    {
      title: "Delivery",
      value: summaryStats.delivery.value,
      icon: <LocalShipping fontSize="medium" />,
      color: "success",
      progress: 45
    },
    {
      title: "Dine-In",
      value: summaryStats.dineIn.value,
      icon: <LocalDining fontSize="medium" />,
      color: "warning",
      progress: 30
    },
    {
      title: "Take Away",
      value: summaryStats.takeAway.value,
      icon: <TakeoutDining fontSize="medium" />,
      color: "info",
      progress: 55
    }
  ];

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 1200, mx: 'auto', margin: "auto", backgroundColor: theme.palette.background.default, minHeight: "100vh", display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>

      {/* Page Header */}
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 4, fontWeight: 'bold', color: theme.palette.primary.main }}>
        Melissa's Food Court-Outlet Sales Records
      </Typography>

      {/* Dashboard Summary Cards */}
      <Container maxWidth="lg" sx={{ mb: 4 }}>
        <Grid container spacing={3} justifyContent="center">
          {statsCards.map((stat, index) => (
            <Grid item xs={12} sm={6} md={4} lg={2.4} key={index}>
              <Card elevation={3} sx={{ 
                borderRadius: 2, 
                height: '100%',
                position: 'relative',
                overflow: 'hidden',
                '&:hover': {
                  boxShadow: theme.shadows[6]
                }
              }}>
                <Box sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 4,
                  background: theme.palette[stat.color].main
                }} />
                <CardContent>
                  <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
                    <Avatar sx={{ 
                      bgcolor: theme.palette[stat.color].light, 
                      color: theme.palette[stat.color].dark,
                      width: 48,
                      height: 48
                    }}>
                      {stat.icon}
                    </Avatar>
                    <Box sx={{ textAlign: 'right' }}>
                      <Typography variant="h6" color="textSecondary" gutterBottom>
                        {stat.title}
                      </Typography>
                      <Typography variant="h4" component="div">
                        {stat.value}
                      </Typography>
                    </Box>
                  </Stack>

                  
                  <Box sx={{ mt: 2 }}>
                    <LinearProgress 
                      variant="determinate" 
                      value={stat.progress} 
                      sx={{ 
                        mt: 1,
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: theme.palette.grey[200],
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: theme.palette[stat.color].main
                        }
                      }} 
                    />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Records Table Section */}
      <Container maxWidth="lg">
        <Paper elevation={4} sx={{
          p: 3,
          mb: 4,
          borderRadius: 2,
          backgroundColor: theme.palette.background.paper,
          border: `1px solid ${theme.palette.divider}`,
          boxShadow: theme.shadows[3],
        }}>
          <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" alignItems="center" spacing={2} mb={3}>
            <Stack direction="row" spacing={2} alignItems="center" sx={{ width: { xs: '100%', md: 'auto' } }}>
              {/* Added the three buttons here */}
              <TextField
                variant="outlined"
                size="small"
                placeholder="Search records..."
                value={searchTerm}
                onChange={handleSearch}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search color="primary" />
                    </InputAdornment>
                  )
                }}
                sx={{ width: { xs: "100%", md: 300 } }}
              />
              <Button 
                variant="contained" 
                color="primary"
                startIcon={<Today />}
                onClick={() => console.log("Today button clicked")}
              >
                All
              </Button>
              
              <Button 
                variant="outlined" 
                color="secondary"
                startIcon={<LocalDining />}
                onClick={() => console.log("Dine In button clicked")}
              >
                Food court
              </Button>
              
              <Button 
                variant="outlined" 
                color="success"
                startIcon={<LocalShipping />}
                onClick={() => console.log("Delivery button clicked")}
              >
                Outlet
              </Button>

              
            </Stack>
            
            <Stack direction="row" spacing={1}>
              <Tooltip title="Refresh data">
                <IconButton onClick={fetchRecords} disabled={loading} color="primary">
                  <Refresh />
                </IconButton>
              </Tooltip>
              <Tooltip title="Export data as CSV">
                <IconButton
                  color="primary"
                  onClick={() => {
                    const headers = columns.map(c => c.label).join(',');
                    const csvContent = [
                      headers,
                      ...records.map(row =>
                        columns.map(col =>
                          `"${(row[col.id] || '').toString().replace(/"/g, '""')}"`
                        ).join(',')
                      )
                    ].join('\n');

                    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
                    const link = document.createElement('a');
                    link.href = URL.createObjectURL(blob);
                    link.download = 'melissas_foodcourt_records.csv';
                    link.click();
                  }}
                  disabled={records.length === 0}
                >
                  <FileDownload />
                </IconButton>
              </Tooltip>
            </Stack>
          </Stack>

          {loading && (
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: 200 }}>
              <CircularProgress size={60} thickness={4} />
            </Box>
          )}

          {error && (
            <Paper elevation={0} sx={{ p: 3, mb: 3, backgroundColor: theme.palette.error.dark, color: theme.palette.error.contrastText, borderRadius: 2 }}>
              <Typography align="center">{error}</Typography>
            </Paper>
          )}

          {!loading && !error && records.length === 0 && (
            <Paper elevation={0} sx={{ p: 4, textAlign: "center", backgroundColor: theme.palette.action.selected, borderRadius: 2 }}>
              <Typography variant="h6" color="textSecondary">No sales records found for Melissa's Food Court</Typography>
              <Typography variant="body1" color="textSecondary" mt={1}>Upload your sales data to get started</Typography>
            </Paper>
          )}

          {!loading && records.length > 0 && (
            <>
              <TableContainer component={Paper} elevation={0} sx={{ border: `1px solid ${theme.palette.divider}`, borderRadius: 2, overflow: "auto" }}>
                <Table stickyHeader>
                  <TableHead>
                    <TableRow>
                      {columns.map((column) => (
                        <TableCell
                          key={column.id}
                          align={column.align || "left"}
                          sortDirection={orderBy === column.id ? order : false}
                          sx={{ backgroundColor: theme.palette.grey[900], color: theme.palette.getContrastText(theme.palette.grey[900]) }}
                        >
                          {column.sortable ? (
                            <TableSortLabel
                              active={orderBy === column.id}
                              direction={orderBy === column.id ? order : "asc"}
                              onClick={() => handleRequestSort(column.id)}
                            >
                              {column.label}
                            </TableSortLabel>
                          ) : (
                            column.label
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {paginatedRecords.map((row, index) => (
                      <TableRow key={index} hover>
                        {columns.map((column) => (
                          <TableCell key={`${index}-${column.id}`} align={column.align || "left"}>
                            {column.format ? column.format(row[column.id]) : row[column.id] || "N/A"}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              <TablePagination
                rowsPerPageOptions={[10, 25, 50, 100, 200, 500]}
                count={filteredRecords.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                component="div"
                sx={{ mt: 2 }}
              />
            </>
          )}
        </Paper>
      </Container>
    </Box>
  );
};

export default Outletlist;