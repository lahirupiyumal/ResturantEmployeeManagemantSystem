// import React, { useState } from "react";
// import {
//   Box,
//   Button,
//   Typography,
//   Paper,
//   FormControl,
//   FormHelperText,
//   LinearProgress,
//   Alert,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   IconButton,
//   Tooltip,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow
// } from "@mui/material";
// import { CloudUpload, HelpOutline, Close } from "@mui/icons-material";
// import { styled } from "@mui/material/styles";
// import axios from "axios";
// import Papa from "papaparse";

// const VisuallyHiddenInput = styled("input")({
//   clip: "rect(0 0 0 0)",
//   clipPath: "inset(50%)",
//   height: 1,
//   overflow: "hidden",
//   position: "absolute",
//   bottom: 0,
//   left: 0,
//   whiteSpace: "nowrap",
//   width: 1,
// });

// export default function AddCSV() {
//   const [file, setFile] = useState(null);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [result, setResult] = useState(null);
//   const [helpOpen, setHelpOpen] = useState(false);
//   const [previewData, setPreviewData] = useState([]);
//   const [headers, setHeaders] = useState([]);
//   const [previewOpen, setPreviewOpen] = useState(false);

//   const handleFileChange = (e) => {
//     const selectedFile = e.target.files[0];
//     if (selectedFile) {
//       // Check file type and size (max 5MB)
//       if (
//         (selectedFile.type === "text/csv" || selectedFile.name.endsWith(".csv")) &&
//         selectedFile.size <= 5 * 1024 * 1024
//       ) {
//         setFile(selectedFile);
//         setError("");
//         setSuccess("");
//         setResult(null);
        
//         // Parse the CSV for preview
//         Papa.parse(selectedFile, {
//           header: true,
//           preview: 5, // Only preview first 5 rows
//           complete: (results) => {
//             if (results.data.length > 0) {
//               setHeaders(Object.keys(results.data[0]));
//               setPreviewData(results.data);
//               setPreviewOpen(true);
//             }
//           },
//           error: (error) => {
//             setError("Error parsing CSV file: " + error.message);
//           }
//         });
//       } else {
//         setError(
//           selectedFile.size > 5 * 1024 * 1024
//             ? "File size too large (max 5MB)"
//             : "Please upload a valid CSV file"
//         );
//         setFile(null);
//         setSuccess("");
//         setResult(null);
//       }
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setSuccess("");
//     setIsLoading(true);

//     if (!file) {
//       setError("Please select a CSV file first");
//       setIsLoading(false);
//       return;
//     }

//     const reader = new FileReader();

//     reader.onload = async (event) => {
//       try {
//         const response = await axios.post(
//           "http://localhost:8070/melissa/upload-csv",
//           { csvData: event.target.result },
//           {
//             headers: {
//               "Content-Type": "application/json",
//             },
//           }
//         );

//         setSuccess("CSV uploaded successfully!");
//         setResult(response.data);
//         setFile(null);
//         setPreviewData([]);
//         setHeaders([]);
//       } catch (err) {
//         let errorMessage = "Upload failed";
//         if (err.response) {
//           errorMessage = err.response.data.message || errorMessage;
//           if (err.response.data.error) {
//             errorMessage += `: ${err.response.data.error}`;
//           }
//         } else if (err.request) {
//           errorMessage = "No response from server";
//         } else {
//           errorMessage = err.message;
//         }
//         setError(errorMessage);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     reader.onerror = () => {
//       setError("Error reading file");
//       setIsLoading(false);
//     };

//     reader.readAsText(file);
//   };

//   const handleReset = () => {
//     setFile(null);
//     setError("");
//     setSuccess("");
//     setResult(null);
//     setPreviewData([]);
//     setHeaders([]);
//   };

//   const handlePreviewClose = () => {
//     setPreviewOpen(false);
//   };

//   const handleConfirmUpload = () => {
//     setPreviewOpen(false);
//     // You could directly submit here if you prefer
//     // handleSubmit(new Event('submit'));
//   };

//   return (
//     <Box sx={{ maxWidth: 800, mx: "auto", p: 3 }}>
//       <Paper elevation={3} sx={{ p: 4, position: "relative" }}>
//         <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//           <Typography variant="h5" component="h1" gutterBottom>
//             Melissa's Food Court Data Upload
//           </Typography>
//           <Tooltip title="CSV Format Help">
//             <IconButton onClick={() => setHelpOpen(true)}>
//               <HelpOutline />
//             </IconButton>
//           </Tooltip>
//         </Box>

//         <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
//           Upload sales data in CSV format from Melissa's Food Court system
//         </Typography>

//         <form onSubmit={handleSubmit}>
//           <FormControl fullWidth error={!!error} sx={{ my: 2 }}>
//             <Button
//               component="label"
//               variant="outlined"
//               color="primary"
//               startIcon={<CloudUpload />}
//               fullWidth
//               sx={{ py: 2 }}
//               disabled={isLoading}
//             >
//               {file ? file.name : "Choose CSV File"}
//               <VisuallyHiddenInput
//                 type="file"
//                 accept=".csv"
//                 onChange={handleFileChange}
//                 required
//               />
//             </Button>
//             <FormHelperText>
//               {error || "Select a CSV file to upload (max 5MB)"}
//             </FormHelperText>
//           </FormControl>

//           {isLoading && <LinearProgress sx={{ my: 2 }} />}

//           <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
//             <Button
//               type="submit"
//               variant="contained"
//               color="primary"
//               size="large"
//               disabled={!file || isLoading}
//               sx={{ flex: 1 }}
//             >
//               {isLoading ? "Uploading..." : "Upload"}
//             </Button>
//             <Button
//               variant="outlined"
//               color="secondary"
//               size="large"
//               onClick={handleReset}
//               disabled={isLoading}
//             >
//               Reset
//             </Button>
//           </Box>
//         </form>

//         {success && (
//           <Alert severity="success" sx={{ mt: 3 }}>
//             {success}
//             {result?.recordsProcessed && (
//               <Typography variant="body2" sx={{ mt: 1 }}>
//                 <strong>{result.recordsProcessed}</strong> records processed
//                 {result.recordsSkipped > 0 && (
//                   <>, <strong>{result.recordsSkipped}</strong> records skipped</>
//                 )}
//               </Typography>
//             )}
//           </Alert>
//         )}

//         {file && (
//           <Box sx={{ mt: 3, p: 2, border: "1px dashed #ccc", borderRadius: 1 }}>
//             <Typography variant="subtitle1">File ready for upload:</Typography>
//             <Typography variant="body2">
//               <strong>Name:</strong> {file.name}
//             </Typography>
//             <Typography variant="body2">
//               <strong>Size:</strong> {(file.size / 1024).toFixed(2)} KB
//             </Typography>
//             <Typography variant="body2">
//               <strong>Type:</strong> {file.type || "text/csv"}
//             </Typography>
//           </Box>
//         )}
//       </Paper>

//       {/* Preview Dialog */}
//       <Dialog open={previewOpen} onClose={handlePreviewClose} maxWidth="lg" fullWidth>
//         <DialogTitle>
//           <Box display="flex" justifyContent="space-between" alignItems="center">
//             <Typography variant="h6">CSV Preview (First 5 Rows)</Typography>
//             <IconButton onClick={handlePreviewClose}>
//               <Close />
//             </IconButton>
//           </Box>
//         </DialogTitle>
//         <DialogContent dividers>
//           <TableContainer sx={{ maxHeight: 440 }}>
//             <Table stickyHeader size="small">
//               <TableHead>
//                 <TableRow>
//                   {headers.map((header) => (
//                     <TableCell key={header}>{header}</TableCell>
//                   ))}
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {previewData.map((row, index) => (
//                   <TableRow key={index}>
//                     {headers.map((header) => (
//                       <TableCell key={`${index}-${header}`}>
//                         {row[header] || ""}
//                       </TableCell>
//                     ))}
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           </TableContainer>
//           <Typography variant="body2" sx={{ mt: 2, fontStyle: 'italic' }}>
//             Showing first 5 rows of the CSV file. Please verify the data before submitting.
//           </Typography>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handlePreviewClose} color="secondary">
//             Cancel
//           </Button>
//           <Button onClick={handleConfirmUpload} color="primary" variant="contained">
//             Looks Good, Upload Now
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Help Dialog */}
//       <Dialog open={helpOpen} onClose={() => setHelpOpen(false)} maxWidth="md">
//         <DialogTitle>
//           <Box display="flex" justifyContent="space-between" alignItems="center">
//             <Typography variant="h6">CSV Format Help</Typography>
//             <IconButton onClick={() => setHelpOpen(false)}>
//               <Close />
//             </IconButton>
//           </Box>
//         </DialogTitle>
//         <DialogContent dividers>
//           <Typography variant="body1" gutterBottom>
//             The CSV file should follow this format:
//           </Typography>
//           <Box component="pre" sx={{ 
//             p: 2, 
//             bgcolor: '#f5f5f5', 
//             borderRadius: 1, 
//             overflowX: 'auto',
//             fontFamily: 'monospace'
//           }}>
//             Outlet,City,Invoice Number,Date,Category,Item,Rate,Quantity,Agent/Waiter,Order Type,Gross Price,Discount,Tax,Net Total
//             Melissa's Food Court,Yakkala,2506210001,21/06/2025,5. BEVERAGES,Milk Tea,400,1,Ashan,DINEIN,400,0,0,400
//             ,,,,,,,1,,,400,0,0,400
//             Melissa's Food Court - Outlet,Yakkala,2506210001,21/06/2025,Breakfast,String Hoppers 5 Pcs,50,3,Udani,TAKEAWAY,150,0,0,150
//           </Box>
//           <Typography variant="body1" sx={{ mt: 2 }}>
//             <strong>Note:</strong> The system automatically handles merged cells and summary rows.
//           </Typography>
//           <Typography variant="body1" sx={{ mt: 1 }}>
//             Required fields: Outlet, Invoice Number, Date, Item, Quantity, Gross Price
//           </Typography>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setHelpOpen(false)} color="primary">
//             Close
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// }


// import React, { useState } from "react";
// import {
//   AppBar,
//   Toolbar,
//   IconButton,
//   Typography,
//   Box,
//   Button,
//   Paper,
//   FormControl,
//   FormHelperText,
//   LinearProgress,
//   Alert,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Tooltip,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Drawer,
//   List,
//   ListItem,
//   ListItemIcon,
//   ListItemText,
//   Divider,
//   Container,
//   alpha,
//   useTheme,
//   Avatar,
//   Badge,
//   styled
// } from "@mui/material";
// import {
//   CloudUpload,
//   HelpOutline,
//   Close,
//   RestaurantMenu,
//   Dashboard,
//   ShoppingCart,
//   Person,
//   Settings,
//   Logout,
//   MonetizationOn,
//   Menu,
//   Notifications,
//   Brightness4,
//   Brightness7
// } from "@mui/icons-material";
// import axios from "axios";
// import Papa from "papaparse";

// const drawerWidth = 240;

// const Main = styled("main", { shouldForwardProp: (prop) => prop !== "open" })(
//   ({ theme, open }) => ({
//     flexGrow: 1,
//     padding: theme.spacing(3),
//     transition: theme.transitions.create("margin", {
//       easing: theme.transitions.easing.sharp,
//       duration: theme.transitions.duration.leavingScreen,
//     }),
//     marginLeft: `-${drawerWidth}px`,
//     ...(open && {
//       transition: theme.transitions.create("margin", {
//         easing: theme.transitions.easing.easeOut,
//         duration: theme.transitions.duration.enteringScreen,
//       }),
//       marginLeft: 0,
//     }),
//   })
// );

// const DrawerHeader = styled("div")(({ theme }) => ({
//   display: "flex",
//   alignItems: "center",
//   padding: theme.spacing(0, 1),
//   ...theme.mixins.toolbar,
//   justifyContent: "space-between",
// }));

// const AppBarStyled = styled(AppBar, {
//   shouldForwardProp: (prop) => prop !== 'open',
// })(({ theme, open }) => ({
//   zIndex: theme.zIndex.drawer + 1,
//   transition: theme.transitions.create(['width', 'margin'], {
//     easing: theme.transitions.easing.sharp,
//     duration: theme.transitions.duration.leavingScreen,
//   }),
//   ...(open && {
//     marginLeft: drawerWidth,
//     width: `calc(100% - ${drawerWidth}px)`,
//     transition: theme.transitions.create(['width', 'margin'], {
//       easing: theme.transitions.easing.sharp,
//       duration: theme.transitions.duration.enteringScreen,
//     }),
//   }),
// }));

// const VisuallyHiddenInput = styled("input")({
//   clip: "rect(0 0 0 0)",
//   clipPath: "inset(50%)",
//   height: 1,
//   overflow: "hidden",
//   position: "absolute",
//   bottom: 0,
//   left: 0,
//   whiteSpace: "nowrap",
//   width: 1,
// });

// export default function DashboardLayout() {
//   const theme = useTheme();
//   const [open, setOpen] = useState(true);
//   const [file, setFile] = useState(null);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [result, setResult] = useState(null);
//   const [helpOpen, setHelpOpen] = useState(false);
//   const [previewData, setPreviewData] = useState([]);
//   const [headers, setHeaders] = useState([]);
//   const [previewOpen, setPreviewOpen] = useState(false);
//   const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "info" });
//   const [themeMode, setThemeMode] = useState("light");
//   const [activeNavItem, setActiveNavItem] = useState("Add CSV");

//   const handleDrawerOpen = () => {
//     setOpen(true);
//   };

//   const handleDrawerClose = () => {
//     setOpen(false);
//   };

//   const handleThemeToggle = () => {
//     setThemeMode(themeMode === "light" ? "dark" : "light");
//   };

//   const handleFileChange = (e) => {
//     const selectedFile = e.target.files[0];
//     if (selectedFile) {
//       if (
//         (selectedFile.type === "text/csv" || selectedFile.name.endsWith(".csv")) &&
//         selectedFile.size <= 5 * 1024 * 1024
//       ) {
//         setFile(selectedFile);
//         setError("");
//         setSuccess("");
//         setResult(null);
        
//         Papa.parse(selectedFile, {
//           header: true,
//           preview: 5,
//           complete: (results) => {
//             if (results.data.length > 0) {
//               setHeaders(Object.keys(results.data[0]));
//               setPreviewData(results.data);
//               setPreviewOpen(true);
//             }
//           },
//           error: (error) => {
//             setError("Error parsing CSV file: " + error.message);
//           }
//         });
//       } else {
//         setError(
//           selectedFile.size > 5 * 1024 * 1024
//             ? "File size too large (max 5MB)"
//             : "Please upload a valid CSV file"
//         );
//         setFile(null);
//         setSuccess("");
//         setResult(null);
//       }
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setSuccess("");
//     setIsLoading(true);

//     if (!file) {
//       setError("Please select a CSV file first");
//       setIsLoading(false);
//       return;
//     }

//     const reader = new FileReader();

//     reader.onload = async (event) => {
//       try {
//         const response = await axios.post(
//           "http://localhost:8070/melissa/upload-csv",
//           { csvData: event.target.result },
//           {
//             headers: {
//               "Content-Type": "application/json",
//             },
//           }
//         );

//         setSuccess("CSV uploaded successfully!");
//         setResult(response.data);
//         setFile(null);
//         setPreviewData([]);
//         setHeaders([]);
//       } catch (err) {
//         let errorMessage = "Upload failed";
//         if (err.response) {
//           errorMessage = err.response.data.message || errorMessage;
//           if (err.response.data.error) {
//             errorMessage += `: ${err.response.data.error}`;
//           }
//         } else if (err.request) {
//           errorMessage = "No response from server";
//         } else {
//           errorMessage = err.message;
//         }
//         setError(errorMessage);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     reader.onerror = () => {
//       setError("Error reading file");
//       setIsLoading(false);
//     };

//     reader.readAsText(file);
//   };

//   const handleReset = () => {
//     setFile(null);
//     setError("");
//     setSuccess("");
//     setResult(null);
//     setPreviewData([]);
//     setHeaders([]);
//   };

//   const handlePreviewClose = () => {
//     setPreviewOpen(false);
//   };

//   const handleConfirmUpload = () => {
//     setPreviewOpen(false);
//   };

//   const handleNavItemClick = (item) => {
//     setActiveNavItem(item);
//   };

//   return (
//     <Box sx={{ display: "flex" }}>
//       {/* App Bar */}
//       <AppBarStyled
//         position="fixed"
//         open={open}
//         elevation={0}
//         sx={{
//           background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.primary.dark} 90%)`,
//           color: theme.palette.common.white,
//         }}
//       >
//         <Toolbar>
//           <IconButton
//             color="inherit"
//             aria-label="open drawer"
//             onClick={handleDrawerOpen}
//             edge="start"
//             sx={{ mr: 2, ...(open && { display: "none" }) }}
//           >
//             <Menu />
//           </IconButton>
//           <Typography
//             variant="h6"
//             noWrap
//             component="div"
//             sx={{ flexGrow: 1, fontWeight: "bold", letterSpacing: 1 }}
//           >
//             Restaurant Dashboard
//           </Typography>
//           <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//             <IconButton
//               color="inherit"
//               onClick={handleThemeToggle}
//               aria-label="toggle theme"
//             >
//               {themeMode === "light" ? <Brightness4 /> : <Brightness7 />}
//             </IconButton>
//             <IconButton size="large" color="inherit">
//               <Badge badgeContent={4} color="error">
//                 <Notifications />
//               </Badge>
//             </IconButton>
//             <Avatar
//               alt="Admin User"
//               src="/static/images/avatar/1.jpg"
//               sx={{ width: 40, height: 40, border: `2px solid ${theme.palette.primary.main}` }}
//             />
//           </Box>
//         </Toolbar>
//       </AppBarStyled>

//       {/* Sidebar */}
//       <Drawer
//         sx={{
//           width: drawerWidth,
//           flexShrink: 0,
//           "& .MuiDrawer-paper": {
//             width: drawerWidth,
//             boxSizing: "border-box",
//             backgroundColor: theme.palette.background.paper,
//             borderRight: `1px solid ${theme.palette.divider}`,
//             transition: theme.transitions.create("width", {
//               easing: theme.transitions.easing.sharp,
//               duration: theme.transitions.duration.enteringScreen,
//             }),
//           },
//         }}
//         variant="persistent"
//         anchor="left"
//         open={open}
//       >
//         <DrawerHeader sx={{ px: 2 }}>
//           <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//             <RestaurantMenu sx={{ color: theme.palette.text.primary }} />
//             <Typography
//               variant="subtitle1"
//               sx={{ fontWeight: "bold", color: theme.palette.text.primary }}
//             >
//               Gourmet House
//             </Typography>
//           </Box>
//           <IconButton onClick={handleDrawerClose} sx={{ color: theme.palette.text.primary }}>
//             <Menu />
//           </IconButton>
//         </DrawerHeader>

//         <Divider />

//         <List>
//           {[
//             { text: "Dashboard", icon: <Dashboard /> },
//             { text: "Add CSV", icon: <CloudUpload /> },
//             { text: "Orders", icon: <ShoppingCart /> },
//             { text: "Agent", icon: <Person /> },
//             { text: "Settings", icon: <Settings /> },
//           ].map((item) => (
//             <ListItem
//               button
//               key={item.text}
//               onClick={() => handleNavItemClick(item.text)}
//               sx={{
//                 backgroundColor: activeNavItem === item.text
//                   ? alpha(theme.palette.primary.main, 0.15)
//                   : "transparent",
//                 "&:hover": {
//                   backgroundColor: alpha(theme.palette.primary.main, 0.1),
//                   transform: "translateX(4px)",
//                   transition: "transform 0.2s ease-in-out",
//                 },
//                 borderRadius: 1,
//                 mx: 1,
//                 my: 0.5,
//               }}
//             >
//               <ListItemIcon
//                 sx={{
//                   minWidth: 40,
//                   color: activeNavItem === item.text ? theme.palette.primary.main : theme.palette.text.primary,
//                 }}
//               >
//                 {item.icon}
//               </ListItemIcon>
//               <ListItemText
//                 primary={item.text}
//                 primaryTypographyProps={{
//                   fontWeight: activeNavItem === item.text ? "medium" : "normal",
//                   color: activeNavItem === item.text ? theme.palette.primary.main : theme.palette.text.primary,
//                 }}
//               />
//             </ListItem>
//           ))}
//         </List>

//         <Divider sx={{ my: 1 }} />

//         <Box sx={{ p: 2, mt: "auto" }}>
//           <ListItem
//             button
//             sx={{
//               borderRadius: 1,
//               "&:hover": {
//                 backgroundColor: alpha(theme.palette.error.main, 0.1),
//               },
//             }}
//             onClick={() => setSnackbar({ open: true, message: "Logged out!", severity: "info" })}
//           >
//             <ListItemIcon sx={{ minWidth: 40 }}>
//               <Logout color="error" />
//             </ListItemIcon>
//             <ListItemText
//               primary="Logout"
//               primaryTypographyProps={{ color: theme.palette.error.main }}
//             />
//           </ListItem>
//         </Box>
//       </Drawer>

//       {/* Main Content */}
//       <Main open={open}>
//         <DrawerHeader />

//         <Container maxWidth="xl" sx={{ mt: 4, mb: 6 }}>
//           {/* Header */}
//           <Box
//             sx={{
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center",
//               mb: 4,
//               flexDirection: { xs: "column", sm: "row" },
//               gap: 2,
//             }}
//           >
//             <Box sx={{ textAlign: { xs: "center", sm: "left" } }}>
//               <Typography
//                 variant="h4"
//                 component="h1"
//                 sx={{
//                   fontWeight: "bold",
//                   color: theme.palette.text.primary,
//                   display: "flex",
//                   alignItems: "center",
//                   gap: 1,
//                   justifyContent: { xs: "center", sm: "flex-start" },
//                 }}
//               >
//                 <MonetizationOn fontSize="large" />
//                 {activeNavItem === "Add CSV" ? "CSV Upload" : activeNavItem}
//               </Typography>
//               <Typography variant="subtitle1" color="text.secondary" sx={{ mt: 1 }}>
//                 {activeNavItem === "Add CSV" 
//                   ? "Upload and process CSV files from Melissa's Food Court" 
//                   : `Manage your ${activeNavItem.toLowerCase()} data`}
//               </Typography>
//             </Box>
//           </Box>

//           {/* Conditional rendering based on active nav item */}
//           {activeNavItem === "Add CSV" ? (
//             <Paper elevation={3} sx={{ p: 4, position: "relative", mb: 4 }}>
//               <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//                 <Typography variant="h5" component="h1" gutterBottom>
//                   Melissa's Food Court Data Upload
//                 </Typography>
//                 <Tooltip title="CSV Format Help">
//                   <IconButton onClick={() => setHelpOpen(true)}>
//                     <HelpOutline />
//                   </IconButton>
//                 </Tooltip>
//               </Box>

//               <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
//                 Upload sales data in CSV format from Melissa's Food Court system
//               </Typography>

//               <form onSubmit={handleSubmit}>
//                 <FormControl fullWidth error={!!error} sx={{ my: 2 }}>
//                   <Button
//                     component="label"
//                     variant="outlined"
//                     color="primary"
//                     startIcon={<CloudUpload />}
//                     fullWidth
//                     sx={{ py: 2 }}
//                     disabled={isLoading}
//                   >
//                     {file ? file.name : "Choose CSV File"}
//                     <VisuallyHiddenInput
//                       type="file"
//                       accept=".csv"
//                       onChange={handleFileChange}
//                       required
//                     />
//                   </Button>
//                   <FormHelperText>
//                     {error || "Select a CSV file to upload (max 5MB)"}
//                   </FormHelperText>
//                 </FormControl>

//                 {isLoading && <LinearProgress sx={{ my: 2 }} />}

//                 <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
//                   <Button
//                     type="submit"
//                     variant="contained"
//                     color="primary"
//                     size="large"
//                     disabled={!file || isLoading}
//                     sx={{ flex: 1 }}
//                   >
//                     {isLoading ? "Uploading..." : "Upload"}
//                   </Button>
//                   <Button
//                     variant="outlined"
//                     color="secondary"
//                     size="large"
//                     onClick={handleReset}
//                     disabled={isLoading}
//                   >
//                     Reset
//                   </Button>
//                 </Box>
//               </form>

//               {success && (
//                 <Alert severity="success" sx={{ mt: 3 }}>
//                   {success}
//                   {result?.recordsProcessed && (
//                     <Typography variant="body2" sx={{ mt: 1 }}>
//                       <strong>{result.recordsProcessed}</strong> records processed
//                       {result.recordsSkipped > 0 && (
//                         <>, <strong>{result.recordsSkipped}</strong> records skipped</>
//                       )}
//                     </Typography>
//                   )}
//                 </Alert>
//               )}

//               {file && (
//                 <Box sx={{ mt: 3, p: 2, border: "1px dashed #ccc", borderRadius: 1 }}>
//                   <Typography variant="subtitle1">File ready for upload:</Typography>
//                   <Typography variant="body2">
//                     <strong>Name:</strong> {file.name}
//                   </Typography>
//                   <Typography variant="body2">
//                     <strong>Size:</strong> {(file.size / 1024).toFixed(2)} KB
//                   </Typography>
//                   <Typography variant="body2">
//                     <strong>Type:</strong> {file.type || "text/csv"}
//                   </Typography>
//                 </Box>
//               )}
//             </Paper>
//           ) : (
//             <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
//               <Typography variant="h5" component="h2" gutterBottom>
//                 {activeNavItem} Management
//               </Typography>
//               <Typography color="text.secondary">
//                 This section is under development. Coming soon!
//               </Typography>
//             </Paper>
//           )}
//         </Container>

//         {/* Preview Dialog */}
//         <Dialog open={previewOpen} onClose={handlePreviewClose} maxWidth="lg" fullWidth>
//           <DialogTitle>
//             <Box display="flex" justifyContent="space-between" alignItems="center">
//               <Typography variant="h6">CSV Preview (First 5 Rows)</Typography>
//               <IconButton onClick={handlePreviewClose}>
//                 <Close />
//               </IconButton>
//             </Box>
//           </DialogTitle>
//           <DialogContent dividers>
//             <TableContainer sx={{ maxHeight: 440 }}>
//               <Table stickyHeader size="small">
//                 <TableHead>
//                   <TableRow>
//                     {headers.map((header) => (
//                       <TableCell key={header}>{header}</TableCell>
//                     ))}
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {previewData.map((row, index) => (
//                     <TableRow key={index}>
//                       {headers.map((header) => (
//                         <TableCell key={`${index}-${header}`}>
//                           {row[header] || ""}
//                         </TableCell>
//                       ))}
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </TableContainer>
//             <Typography variant="body2" sx={{ mt: 2, fontStyle: 'italic' }}>
//               Showing first 5 rows of the CSV file. Please verify the data before submitting.
//             </Typography>
//           </DialogContent>
//           <DialogActions>
//             <Button onClick={handlePreviewClose} color="secondary">
//               Cancel
//             </Button>
//             <Button onClick={handleConfirmUpload} color="primary" variant="contained">
//               Looks Good, Upload Now
//             </Button>
//           </DialogActions>
//         </Dialog>

//         {/* Help Dialog */}
//         <Dialog open={helpOpen} onClose={() => setHelpOpen(false)} maxWidth="md">
//           <DialogTitle>
//             <Box display="flex" justifyContent="space-between" alignItems="center">
//               <Typography variant="h6">CSV Format Help</Typography>
//               <IconButton onClick={() => setHelpOpen(false)}>
//                 <Close />
//               </IconButton>
//             </Box>
//           </DialogTitle>
//           <DialogContent dividers>
//             <Typography variant="body1" gutterBottom>
//               The CSV file should follow this format:
//             </Typography>
//             <Box component="pre" sx={{ 
//               p: 2, 
//               bgcolor: '#f5f5f5', 
//               borderRadius: 1, 
//               overflowX: 'auto',
//               fontFamily: 'monospace'
//             }}>
//               Outlet,City,Invoice Number,Date,Category,Item,Rate,Quantity,Agent/Waiter,Order Type,Gross Price,Discount,Tax,Net Total
//               Melissa's Food Court,Yakkala,2506210001,21/06/2025,5. BEVERAGES,Milk Tea,400,1,Ashan,DINEIN,400,0,0,400
//               ,,,,,,,1,,,400,0,0,400
//               Melissa's Food Court - Outlet,Yakkala,2506210001,21/06/2025,Breakfast,String Hoppers 5 Pcs,50,3,Udani,TAKEAWAY,150,0,0,150
//             </Box>
//             <Typography variant="body1" sx={{ mt: 2 }}>
//               <strong>Note:</strong> The system automatically handles merged cells and summary rows.
//             </Typography>
//             <Typography variant="body1" sx={{ mt: 1 }}>
//               Required fields: Outlet, Invoice Number, Date, Item, Quantity, Gross Price
//             </Typography>
//           </DialogContent>
//           <DialogActions>
//             <Button onClick={() => setHelpOpen(false)} color="primary">
//               Close
//             </Button>
//           </DialogActions>
//         </Dialog>
//       </Main>
//     </Box>
//   );
// }




import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  Button,
  Paper,
  FormControl,
  FormHelperText,
  LinearProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tooltip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Container,
  alpha,
  useTheme,
  Avatar,
  Badge,
  styled
} from "@mui/material";
import {
  CloudUpload,
  HelpOutline,
  Close,
  RestaurantMenu,
  Dashboard,
  ShoppingCart,
  Person,
  Settings,
  Logout,
  MonetizationOn,
  Menu,
  Notifications,
  Brightness4,
  Brightness7
} from "@mui/icons-material";
import axios from "axios";
import Papa from "papaparse";

const drawerWidth = 240;

const Main = styled("main", { shouldForwardProp: (prop) => prop !== "open" })(
  ({ theme, open }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    transition: theme.transitions.create("margin", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    marginLeft: `${drawerWidth}px`,
    ...(open && {
      transition: theme.transitions.create("margin", {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen,
      }),
      marginLeft: 0,
    }),
  })
);

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
  justifyContent: "space-between",
}));

const AppBarStyled = styled(AppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

export default function DashboardLayout() {
  const theme = useTheme();
  const [open, setOpen] = useState(true);
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [previewData, setPreviewData] = useState([]);
  const [headers, setHeaders] = useState([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "info" });
  const [themeMode, setThemeMode] = useState("light");
  const [activeNavItem, setActiveNavItem] = useState("Upload");

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  const handleThemeToggle = () => {
    setThemeMode(themeMode === "light" ? "dark" : "light");
  };

  const handleNavItemClick = (item) => {
    setActiveNavItem(item);
    // Here you would typically add navigation logic
    // For example, using react-router's useNavigate hook
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (
        (selectedFile.type === "text/csv" || selectedFile.name.endsWith(".csv")) &&
        selectedFile.size <= 5 * 1024 * 1024
      ) {
        setFile(selectedFile);
        setError("");
        setSuccess("");
        setResult(null);
        
        Papa.parse(selectedFile, {
          header: true,
          preview: 5,
          complete: (results) => {
            if (results.data.length > 0) {
              setHeaders(Object.keys(results.data[0]));
              setPreviewData(results.data);
              setPreviewOpen(true);
            }
          },
          error: (error) => {
            setError("Error parsing CSV file: " + error.message);
          }
        });
      } else {
        setError(
          selectedFile.size > 5 * 1024 * 1024
            ? "File size too large (max 5MB)"
            : "Please upload a valid CSV file"
        );
        setFile(null);
        setSuccess("");
        setResult(null);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsLoading(true);

    if (!file) {
      setError("Please select a CSV file first");
      setIsLoading(false);
      return;
    }

    const reader = new FileReader();

    reader.onload = async (event) => {
      try {
        const response = await axios.post(
          "http://localhost:8070/melissa/upload-csv",
          { csvData: event.target.result },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        setSuccess("CSV uploaded successfully!");
        setResult(response.data);
        setFile(null);
        setPreviewData([]);
        setHeaders([]);
      } catch (err) {
        let errorMessage = "Upload failed";
        if (err.response) {
          errorMessage = err.response.data.message || errorMessage;
          if (err.response.data.error) {
            errorMessage += `: ${err.response.data.error}`;
          }
        } else if (err.request) {
          errorMessage = "No response from server";
        } else {
          errorMessage = err.message;
        }
        setError(errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    reader.onerror = () => {
      setError("Error reading file");
      setIsLoading(false);
    };

    reader.readAsText(file);
  };

  const handleReset = () => {
    setFile(null);
    setError("");
    setSuccess("");
    setResult(null);
    setPreviewData([]);
    setHeaders([]);
  };

  const handlePreviewClose = () => {
    setPreviewOpen(false);
  };

  const handleConfirmUpload = () => {
    setPreviewOpen(false);
  };

  return (
    <Box sx={{ display: "flex" }}>
      {/* App Bar */}
      <AppBarStyled
        position="fixed"
        open={open}
        elevation={0}
        sx={{
          background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.primary.dark} 90%)`,
          color: theme.palette.common.white,
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={{ mr: 2, ...(open && { display: "none" }) }}
          >
            <Menu />
          </IconButton>
          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{ flexGrow: 1, fontWeight: "bold", letterSpacing: 1 }}
          >
            Restaurant Dashboard
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <IconButton
              color="inherit"
              onClick={handleThemeToggle}
              aria-label="toggle theme"
            >
              {themeMode === "light" ? <Brightness4 /> : <Brightness7 />}
            </IconButton>
            <IconButton size="large" color="inherit">
              <Badge badgeContent={4} color="error">
                <Notifications />
              </Badge>
            </IconButton>
            <Avatar
              alt="Admin User"
              src="/static/images/avatar/1.jpg"
              sx={{ width: 40, height: 40, border: `2px solid ${theme.palette.primary.main}` }}
            />
          </Box>
        </Toolbar>
      </AppBarStyled>

      {/* Main Content */}
      <Main open={false}>
        <DrawerHeader />

        <Container maxWidth="xl" sx={{ mt: 4, mb: 6, maxWidth: 1200, mx: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {/* Header */}
          <Box
            sx={{
              width: '100%',
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              mb: 4,
              flexDirection: { xs: "column", sm: "row" },
              gap: 2,
            }}
          >
            <Box sx={{ textAlign: { xs: "center", sm: "left" } }}>
              <Typography
                variant="h4"
                component="h1"
                sx={{
                  fontWeight: "bold",
                  color: theme.palette.text.primary,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  justifyContent: { xs: "center", sm: "flex-start" },
                }}
              >
                <MonetizationOn fontSize="large" />
                Sales Dashboard
              </Typography>
              <Typography variant="subtitle1" color="text.secondary" sx={{ mt: 1 }}>
                Comprehensive overview of sales and menu performance
              </Typography>
            </Box>
          </Box>

          {/* CSV Upload Component */}
          <Paper elevation={3} sx={{ p: 4, position: "relative", mb: 4 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Typography variant="h5" component="h1" gutterBottom>
                Melissa's Food Court Data Upload
              </Typography>
              <Tooltip title="CSV Format Help">
                <IconButton onClick={() => setHelpOpen(true)}>
                  <HelpOutline />
                </IconButton>
              </Tooltip>
            </Box>

            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Upload sales data in CSV format from Melissa's Food Court system
            </Typography>

            <form onSubmit={handleSubmit}>
              <FormControl fullWidth error={!!error} sx={{ my: 2 }}>
                <Button
                  component="label"
                  variant="outlined"
                  color="primary"
                  startIcon={<CloudUpload />}
                  fullWidth
                  sx={{ py: 2 }}
                  disabled={isLoading}
                >
                  {file ? file.name : "Choose CSV File"}
                  <VisuallyHiddenInput
                    type="file"
                    accept=".csv"
                    onChange={handleFileChange}
                    required
                  />
                </Button>
                <FormHelperText>
                  {error || "Select a CSV file to upload (max 5MB)"}
                </FormHelperText>
              </FormControl>

              {isLoading && <LinearProgress sx={{ my: 2 }} />}

              <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  size="large"
                  disabled={!file || isLoading}
                  sx={{ flex: 1 }}
                >
                  {isLoading ? "Uploading..." : "Upload"}
                </Button>
                <Button
                  variant="outlined"
                  color="secondary"
                  size="large"
                  onClick={handleReset}
                  disabled={isLoading}
                >
                  Reset
                </Button>
              </Box>
            </form>

            {success && (
              <Alert severity="success" sx={{ mt: 3 }}>
                {success}
                {result?.recordsProcessed && (
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    <strong>{result.recordsProcessed}</strong> records processed
                    {result.recordsSkipped > 0 && (
                      <>, <strong>{result.recordsSkipped}</strong> records skipped</>
                    )}
                  </Typography>
                )}
              </Alert>
            )}

            {file && (
              <Box sx={{ mt: 3, p: 2, border: "1px dashed #ccc", borderRadius: 1 }}>
                <Typography variant="subtitle1">File ready for upload:</Typography>
                <Typography variant="body2">
                  <strong>Name:</strong> {file.name}
                </Typography>
                <Typography variant="body2">
                  <strong>Size:</strong> {(file.size / 1024).toFixed(2)} KB
                </Typography>
                <Typography variant="body2">
                  <strong>Type:</strong> {file.type || "text/csv"}
                </Typography>
              </Box>
            )}
          </Paper>
        </Container>

        {/* Preview Dialog */}
        <Dialog open={previewOpen} onClose={handlePreviewClose} maxWidth="lg" fullWidth>
          <DialogTitle>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Typography variant="h6">CSV Preview (First 5 Rows)</Typography>
              <IconButton onClick={handlePreviewClose}>
                <Close />
              </IconButton>
            </Box>
          </DialogTitle>
          <DialogContent dividers>
            <TableContainer sx={{ maxHeight: 440 }}>
              <Table stickyHeader size="small">
                <TableHead>
                  <TableRow>
                    {headers.map((header) => (
                      <TableCell key={header}>{header}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {previewData.map((row, index) => (
                    <TableRow key={index}>
                      {headers.map((header) => (
                        <TableCell key={`${index}-${header}`}>
                          {row[header] || ""}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <Typography variant="body2" sx={{ mt: 2, fontStyle: 'italic' }}>
              Showing first 5 rows of the CSV file. Please verify the data before submitting.
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={handlePreviewClose} color="secondary">
              Cancel
            </Button>
            <Button onClick={handleConfirmUpload} color="primary" variant="contained">
              Looks Good, Upload Now
            </Button>
          </DialogActions>
        </Dialog>

        {/* Help Dialog */}
        <Dialog open={helpOpen} onClose={() => setHelpOpen(false)} maxWidth="md">
          <DialogTitle>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Typography variant="h6">CSV Format Help</Typography>
              <IconButton onClick={() => setHelpOpen(false)}>
                <Close />
              </IconButton>
            </Box>
          </DialogTitle>
          <DialogContent dividers>
            <Typography variant="body1" gutterBottom>
              The CSV file should follow this format:
            </Typography>
            <Box component="pre" sx={{ 
              p: 2, 
              bgcolor: '#f5f5f5', 
              borderRadius: 1, 
              overflowX: 'auto',
              fontFamily: 'monospace'
            }}>
              Outlet,City,Invoice Number,Date,Category,Item,Rate,Quantity,Agent/Waiter,Order Type,Gross Price,Discount,Tax,Net Total
              Melissa's Food Court,Yakkala,2506210001,21/06/2025,5. BEVERAGES,Milk Tea,400,1,Ashan,DINEIN,400,0,0,400
              ,,,,,,,1,,,400,0,0,400
              Melissa's Food Court - Outlet,Yakkala,2506210001,21/06/2025,Breakfast,String Hoppers 5 Pcs,50,3,Udani,TAKEAWAY,150,0,0,150
            </Box>
            <Typography variant="body1" sx={{ mt: 2 }}>
              <strong>Note:</strong> The system automatically handles merged cells and summary rows.
            </Typography>
            <Typography variant="body1" sx={{ mt: 1 }}>
              Required fields: Outlet, Invoice Number, Date, Item, Quantity, Gross Price
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setHelpOpen(false)} color="primary">
              Close
            </Button>
          </DialogActions>
        </Dialog>
      </Main>
    </Box>
  );
}