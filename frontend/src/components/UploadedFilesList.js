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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Chip,
  Divider,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Badge,
  Fade,
  Zoom,
  Slide,
  Grow,
  Skeleton,
  Fab,
  AppBar,
  Toolbar,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  alpha,
  styled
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
  DeleteForever,
  Clear,
  FilterAlt,
  CalendarToday,
  DateRange,
  Event,
  ChevronLeft,
  ChevronRight,
  MoreVert,
  Download,
  Upload,
  Print,
  Info,
  BarChart,
  PieChart,
  ShowChart,
  TrendingUp,
  Receipt,
  CheckCircleOutline,
  ErrorOutline,
  WarningAmber,
  InfoOutlined,
  TableChart,
  Error,
  Add,
  Dashboard,
  ViewWeek,
  Timeline,
  BubbleChart,
  DonutLarge,
  Money,
  Restaurant,
  ShoppingCart,
  PointOfSale,
 
  Brightness4,
  Brightness7,
  Notifications,
  RestaurantMenu,
  CloudUpload,
  Person,
  Settings,
  Logout
} from "@mui/icons-material";
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { format, subDays, addDays, isToday, isYesterday, isThisWeek, isThisMonth, startOfWeek, endOfWeek } from 'date-fns';
import axios from "axios";
import { motion } from "framer-motion";

// Styled components
const drawerWidth = 240;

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

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

// Custom styled components with animations
const StyledCard = ({ children, ...props }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    transition={{ duration: 0.3 }}
  >
    <Card 
      elevation={3} 
      sx={{ 
        borderRadius: 3, 
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        background: props.gradient ? 
          `linear-gradient(135deg, ${props.theme.palette[props.color].light} 0%, ${props.theme.palette[props.color].main} 100%)` : 
          props.theme.palette.background.paper,
        color: props.gradient ? props.theme.palette[props.color].contrastText : 'inherit',
        boxShadow: props.theme.shadows[4],
        border: `1px solid ${props.theme.palette.divider}`,
        ...props.sx 
      }}
      {...props}
    >
      {children}
      {props.gradient && (
        <Box sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: `linear-gradient(90deg, ${props.theme.palette[props.color].light}, ${props.theme.palette[props.color].main})`
        }} />
      )}
    </Card>
  </motion.div>
);

const GradientDivider = ({ color = 'primary', height = 4, ...props }) => {
  const theme = useTheme();
  return (
    <Divider 
      sx={{
        height: height,
        background: `linear-gradient(90deg, ${theme.palette[color].light}, ${theme.palette[color].main})`,
        border: 'none',
        opacity: 0.8,
        borderRadius: height,
        ...props.sx
      }}
      {...props}
    />
  );
};

const AnimatedTableCell = ({ children, delay = 0, ...props }) => {
  return (
    <Grow in timeout={500} style={{ transitionDelay: `${delay * 50}ms` }}>
      <TableCell {...props}>
        {children}
      </TableCell>
    </Grow>
  );
};

const FloatingActionButton = ({ icon, color = 'primary', onClick, tooltip }) => {
  return (
    <Tooltip title={tooltip} arrow placement="left">
      <Fab 
        color={color} 
        onClick={onClick}
        sx={{
          position: 'fixed',
          bottom: 32,
          right: 32,
          boxShadow: 3,
          '&:hover': {
            transform: 'scale(1.1)'
          }
        }}
      >
        {icon}
      </Fab>
    </Tooltip>
  );
};

// Enhanced date formatting with more options
const formatDate = (dateString, formatType = 'dd-MM-yyyy') => {
  if (!dateString || dateString === "N/A") return "N/A";
  
  try {
    const dateObj = new Date(dateString);
    if (!isNaN(dateObj)) {
      return format(dateObj, formatType);
    }
    
    // Handle different string formats
    if (dateString.match(/^\d{1,2}-\d{1,2}-\d{4}$/)) {
      const [day, month, year] = dateString.split('-');
      return format(new Date(`${year}-${month}-${day}`), formatType);
    }
    
    if (dateString.match(/^\d{1,2}\/\d{1,2}\/\d{4}$/)) {
      const [month, day, year] = dateString.split('/');
      return format(new Date(`${year}-${month}-${day}`), formatType);
    }
    
    return dateString;
  } catch (e) {
    console.error("Date formatting error:", e);
    return dateString;
  }
};

// Enhanced Date Filter Section with quick select options
const DateFilterSection = ({ 
  selectedMonth, 
  onMonthChange, 
  onClearMonth,
  selectedDate,
  onDateChange,
  onClearDate,
  theme 
}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  
  const months = [
    { value: 0, label: "January" },
    { value: 1, label: "February" },
    { value: 2, label: "March" },
    { value: 3, label: "April" },
    { value: 4, label: "May" },
    { value: 5, label: "June" },
    { value: 6, label: "July" },
    { value: 7, label: "August" },
    { value: 8, label: "September" },
    { value: 9, label: "October" },
    { value: 10, label: "November" },
    { value: 11, label: "December" }
  ];

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

  const handleQuickSelect = (period) => {
    switch (period) {
      case 'today':
        onDateChange(new Date());
        break;
      case 'yesterday':
        onDateChange(subDays(new Date(), 1));
        break;
      case 'thisWeek':
        onMonthChange(null);
        onDateChange(null);
        break;
      case 'thisMonth':
        onMonthChange({ 
          month: new Date().getMonth(), 
          year: new Date().getFullYear() 
        });
        onDateChange(null);
        break;
      default:
        break;
    }
    setAnchorEl(null);
  };

  return (
    <Stack direction="row" alignItems="center" spacing={2} sx={{ flexWrap: 'wrap', gap: 2 }}>
      {/* Quick Date Select Button */}
      <Button
        variant="outlined"
        color="inherit"
        startIcon={<FilterAlt />}
        endIcon={<ChevronRight />}
        onClick={(e) => setAnchorEl(e.currentTarget)}
        sx={{
          borderRadius: 2,
          textTransform: 'none',
          px: 2,
          borderColor: theme.palette.divider,
          backgroundColor: theme.palette.background.paper,
          '&:hover': {
            backgroundColor: theme.palette.action.hover
          }
        }}
      >
        Quick Select
      </Button>
      
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        MenuListProps={{
          'aria-labelledby': 'quick-select-button',
        }}
        PaperProps={{
          sx: {
            borderRadius: 3,
            p: 1,
            minWidth: 200,
            boxShadow: theme.shadows[4],
            background: theme.palette.background.paper,
            border: `1px solid ${theme.palette.divider}`
          }
        }}
      >
        <MenuItem onClick={() => handleQuickSelect('today')}>
          <ListItemIcon>
            <Today fontSize="small" />
          </ListItemIcon>
          <ListItemText>Today</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleQuickSelect('yesterday')}>
          <ListItemIcon>
            <Today fontSize="small" />
          </ListItemIcon>
          <ListItemText>Yesterday</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleQuickSelect('thisWeek')}>
          <ListItemIcon>
            <DateRange fontSize="small" />
          </ListItemIcon>
          <ListItemText>This Week</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleQuickSelect('thisMonth')}>
          <ListItemIcon>
            <CalendarToday fontSize="small" />
          </ListItemIcon>
          <ListItemText>This Month</ListItemText>
        </MenuItem>
      </Menu>

      {/* Date Picker */}
      <DatePicker
        label="Select Date"
        value={selectedDate}
        onChange={onDateChange}
        renderInput={(params) => (
          <TextField
            {...params}
            size="small"
            sx={{ 
              width: 180,
              '& .MuiInputBase-root': {
                pr: 1,
                borderRadius: 2,
                backgroundColor: theme.palette.background.paper
              }
            }}
            InputProps={{
              ...params.InputProps,
              startAdornment: (
                <InputAdornment position="start">
                  <Event color="primary" fontSize="small" />
                </InputAdornment>
              ),
              endAdornment: selectedDate && (
                <InputAdornment position="end">
                  <IconButton 
                    size="small"
                    onClick={onClearDate}
                    edge="end"
                  >
                    <Clear fontSize="small" />
                  </IconButton>
                </InputAdornment>
              )
            }}
          />
        )}
      />

      {/* Month/Year Selector */}
      <Box sx={{ position: 'relative' }}>
        <TextField
          select
          label="Select Month"
          value={selectedMonth?.month ?? ''}
          onChange={(e) => onMonthChange({ 
            month: parseInt(e.target.value), 
            year: selectedMonth?.year || currentYear 
          })}
          size="small"
          sx={{ 
            width: 150,
            '& .MuiInputBase-root': {
              pr: 1,
              borderRadius: 2,
              backgroundColor: theme.palette.background.paper
            }
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <CalendarToday color="primary" fontSize="small" />
              </InputAdornment>
            ),
            endAdornment: selectedMonth && (
              <InputAdornment position="end">
                <IconButton 
                  size="small"
                  onClick={onClearMonth}
                  edge="end"
                >
                  <Clear fontSize="small" />
                </IconButton>
              </InputAdornment>
            )
          }}
        >
          {months.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      <TextField
        select
        label="Year"
        value={selectedMonth?.year || currentYear}
        onChange={(e) => onMonthChange({ 
          month: selectedMonth?.month || 0, 
          year: parseInt(e.target.value) 
        })}
        size="small"
        sx={{ 
          width: 120,
          '& .MuiInputBase-root': {
            pr: 1,
            borderRadius: 2,
            backgroundColor: theme.palette.background.paper
          }
        }}
      >
        {years.map((year) => (
          <MenuItem key={year} value={year}>
            {year}
          </MenuItem>
        ))}
      </TextField>

      {selectedMonth && (
        <Chip
          label={`${months[selectedMonth.month].label} ${selectedMonth.year}`}
          onDelete={onClearMonth}
          size="small"
          sx={{
            fontSize: '0.7rem',
            height: 24,
            bgcolor: theme.palette.primary.light,
            color: theme.palette.primary.contrastText,
            boxShadow: theme.shadows[1],
            '& .MuiChip-deleteIcon': {
              color: theme.palette.primary.contrastText,
              fontSize: '0.8rem'
            }
          }}
        />
      )}

      {selectedDate && (
        <Chip
          label={format(selectedDate, 'MMM dd, yyyy')}
          onDelete={onClearDate}
          size="small"
          sx={{
            fontSize: '0.7rem',
            height: 24,
            bgcolor: theme.palette.secondary.light,
            color: theme.palette.secondary.contrastText,
            boxShadow: theme.shadows[1],
            '& .MuiChip-deleteIcon': {
              color: theme.palette.secondary.contrastText,
              fontSize: '0.8rem'
            }
          }}
        />
      )}
    </Stack>
  );
};

const UploadedFilesList = () => {
  const theme = useTheme();
  const [records, setRecords] = useState([]);
  const [filteredRecords, setFilteredRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(100);
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("Outlet");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success"
  });
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteDateDialogOpen, setDeleteDateDialogOpen] = useState(false);
  const [deleteDate, setDeleteDate] = useState(null);
  const [viewMode, setViewMode] = useState('table');
  const [statsLoading, setStatsLoading] = useState(true);
  const [exportLoading, setExportLoading] = useState(false);
  
  // Sidebar state
  const [open, setOpen] = useState(true);
  const [activeNavItem, setActiveNavItem] = useState("Dashboard");
  const [themeMode, setThemeMode] = useState("light");

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  const handleThemeToggle = () => {
    setThemeMode(themeMode === "light" ? "dark" : "light");
  };

  const handleNavItemClick = (itemId) => {
    setActiveNavItem(itemId);
  };

  const months = [
    { value: 0, label: "January" },
    { value: 1, label: "February" },
    { value: 2, label: "March" },
    { value: 3, label: "April" },
    { value: 4, label: "May" },
    { value: 5, label: "June" },
    { value: 6, label: "July" },
    { value: 7, label: "August" },
    { value: 8, label: "September" },
    { value: 9, label: "October" },
    { value: 10, label: "November" },
    { value: 11, label: "December" }
  ];

  const columns = [
    { id: "Outlet", label: "Outlet Name", minWidth: 150, sortable: true },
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
    setStatsLoading(true);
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
          OriginalDate: item.Date || item.date || "N/A",
          Item: item.Item || item.item || "N/A",
          Quantity: item.Quantity || item.quantity || 0,
          Agent_Waiter: item.Agent_Waiter || item["Agent/Waiter"] || item.agent_waiter || "Not specified",
          OrderType: item.OrderType || item.orderType || item["Order Type"] || "N/A",
          NetTotal: item.NetTotal || item.netTotal || item["Net Total"] || 0,
          Category: item.Category || item.category || "outlet"
        }));
      
      setRecords(transformedData);
      setFilteredRecords(transformedData);
      setSnackbar({
        open: true,
        message: `Successfully loaded ${transformedData.length} records`,
        severity: "success"
      });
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
      setStatsLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  useEffect(() => {
    if (!selectedDate && !selectedMonth) {
      setFilteredRecords(records);
      return;
    }

    const filtered = records.filter(record => {
      if (!record.OriginalDate || record.OriginalDate === "N/A") return false;
      
      try {
        const recordDate = new Date(record.OriginalDate);
        
        if (selectedDate) {
          return (
            recordDate.getFullYear() === selectedDate.getFullYear() &&
            recordDate.getMonth() === selectedDate.getMonth() &&
            recordDate.getDate() === selectedDate.getDate()
          );
        }
        
        if (selectedMonth) {
          return (
            recordDate.getFullYear() === selectedMonth.year &&
            recordDate.getMonth() === selectedMonth.month
          );
        }
        
        return false;
      } catch (e) {
        console.error("Error parsing date:", e);
        return false;
      }
    });

    setFilteredRecords(filtered);
    setPage(0);
  }, [selectedDate, selectedMonth, records]);

  const handleMonthChange = (monthYear) => {
    setSelectedMonth(monthYear);
    setSelectedDate(null);
  };

  const clearMonthFilter = () => {
    setSelectedMonth(null);
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
    setSelectedMonth(null);
  };

  const clearDateFilter = () => {
    setSelectedDate(null);
  };

  const calculateTotal = () => {
    return filteredRecords.reduce((sum, record) => sum + (parseFloat(record.NetTotal) || 0), 0);
  };

  const calculateOutletTotals = () => {
    const outletMap = {};
    
    filteredRecords.forEach(record => {
      const outlet = record.Outlet || 'Unknown';
      const amount = parseFloat(record.NetTotal) || 0;
      
      if (!outletMap[outlet]) {
        outletMap[outlet] = 0;
      }
      outletMap[outlet] += amount;
    });
    
    return Object.entries(outletMap).map(([outlet, total]) => ({
      outlet,
      total: parseFloat(total.toFixed(2))
    }));
  };

  const calculateOrderTypeTotals = () => {
    const typeMap = {};
    
    filteredRecords.forEach(record => {
      const type = record.OrderType?.toLowerCase() || 'unknown';
      const amount = parseFloat(record.NetTotal) || 0;
      
      if (!typeMap[type]) {
        typeMap[type] = 0;
      }
      typeMap[type] += amount;
    });
    
    return Object.entries(typeMap).map(([type, total]) => ({
      type,
      total: parseFloat(total.toFixed(2))
    }));
  };

  const summaryStats = React.useMemo(() => {
    const outletTotals = calculateOutletTotals();
    const orderTypeTotals = calculateOrderTypeTotals();
    
    return {
      totalRevenue: {
        value: filteredRecords.reduce((sum, record) => sum + (parseFloat(record.NetTotal) || 0), 0),
        details: outletTotals
      },
      totalRecords: {
        value: filteredRecords.length
      },
      delivery: {
        value: filteredRecords.filter(record => record.OrderType?.toLowerCase() === 'delivery').length,
        total: orderTypeTotals.find(item => item.type === 'delivery')?.total || 0
      },
      dineIn: {
        value: filteredRecords.filter(record => record.OrderType?.toLowerCase() === 'dinein' || record.OrderType?.toLowerCase() === 'dine in').length,
        total: orderTypeTotals.find(item => item.type === 'dinein' || item.type === 'dine in')?.total || 0
      },
      takeAway: {
        value: filteredRecords.filter(record => record.OrderType?.toLowerCase() === 'takeaway' || record.OrderType?.toLowerCase() === 'take away').length,
        total: orderTypeTotals.find(item => item.type === 'takeaway' || item.type === 'take away')?.total || 0
      },
      outletTotals,
      orderTypeTotals
    };
  }, [filteredRecords]);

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

  const searchedRecords = filteredRecords.filter((row) => {
    return columns.some((column) => {
      const value = row[column.id]?.toString().toLowerCase() || "";
      return value.includes(searchTerm.toLowerCase());
    });
  });

  const sortedRecords = React.useMemo(() => {
    return searchedRecords.sort((a, b) => {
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
  }, [searchedRecords, order, orderBy]);

  const paginatedRecords = sortedRecords.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const handleDeleteAll = async () => {
    setDeleteDialogOpen(false);
    try {
      setLoading(true);
      const response = await axios.delete("http://localhost:8070/melissa/delete-all", {
        data: { confirmation: "CONFIRM_DELETE_ALL" }
      });
      
      setSnackbar({
        open: true,
        message: `Successfully deleted ${response.data.deletedCount} records`,
        severity: "success"
      });
      
      await fetchRecords();
    } catch (err) {
      console.error("Error deleting records:", err);
      setSnackbar({
        open: true,
        message: err.response?.data?.message || "Failed to delete records",
        severity: "error"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteByDate = async () => {
    if (!deleteDate) {
      setSnackbar({
        open: true,
        message: "Please select a date to delete records",
        severity: "warning"
      });
      return;
    }

    try {
      setLoading(true);
      setDeleteDateDialogOpen(false);
      const response = await axios.delete("http://localhost:8070/melissa/delete-by-date", {
        data: { date: format(deleteDate, 'dd/MM/yyyy') }
      });
      
      setSnackbar({
        open: true,
        message: `Successfully deleted ${response.data.deletedCount} records for ${format(deleteDate, 'MMM dd, yyyy')}`,
        severity: "success"
      });
      
      setDeleteDate(null);
      await fetchRecords();
    } catch (err) {
      console.error("Error deleting records by date:", err);
      setSnackbar({
        open: true,
        message: err.response?.data?.message || "Failed to delete records for selected date",
        severity: "error"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const exportFilteredData = async () => {
    setExportLoading(true);
    
    try {
      let dataToExport = records;
      
      if (selectedDate) {
        dataToExport = records.filter(record => {
          if (!record.OriginalDate || record.OriginalDate === "N/A") return false;
          
          try {
            const recordDate = new Date(record.OriginalDate);
            return (
              recordDate.getFullYear() === selectedDate.getFullYear() &&
              recordDate.getMonth() === selectedDate.getMonth() &&
              recordDate.getDate() === selectedDate.getDate()
            );
          } catch (e) {
            console.error("Error parsing date:", e);
            return false;
          }
        });
      } else if (selectedMonth) {
        dataToExport = records.filter(record => {
          if (!record.OriginalDate || record.OriginalDate === "N/A") return false;
          
          try {
            const recordDate = new Date(record.OriginalDate);
            return (
              recordDate.getFullYear() === selectedMonth.year &&
              recordDate.getMonth() === selectedMonth.month
            );
          } catch (e) {
            console.error("Error parsing date:", e);
            return false;
          }
        });
      }
      
      const exportTotal = dataToExport.reduce((sum, record) => sum + (parseFloat(record.NetTotal) || 0), 0);
      
      const outletTotals = {};
      dataToExport.forEach(record => {
        const outlet = record.Outlet || 'Unknown';
        const amount = parseFloat(record.NetTotal) || 0;
        outletTotals[outlet] = (outletTotals[outlet] || 0) + amount;
      });
      
      const headers = columns.map(c => c.label).join(',');
      const csvContent = [
        headers,
        ...dataToExport.map(row =>
          columns.map(col =>
            `"${(row[col.id] || '').toString().replace(/"/g, '""')}"`
          ).join(',')
        ),
        `"","","","","","","",""`,
        `"SUMMARY TOTALS","","","","","",""`,
        `"","","","","","","Grand Total","$${exportTotal.toFixed(2)}"`,
        ...Object.entries(outletTotals).map(([outlet, total]) => 
          `"","","","","","","${outlet}","$${total.toFixed(2)}"`
        )
      ].join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = selectedDate 
        ? `sales_records_${format(selectedDate, 'yyyy-MM-dd')}.csv`
        : selectedMonth 
          ? `sales_records_${months[selectedMonth.month].label}_${selectedMonth.year}.csv`
          : 'sales_records_all.csv';
      link.click();
      
      setSnackbar({
        open: true,
        message: selectedDate 
          ? `Exported data for ${format(selectedDate, 'MMM dd, yyyy')}`
          : selectedMonth 
            ? `Exported data for ${months[selectedMonth.month].label} ${selectedMonth.year}`
            : 'Exported all data',
        severity: "success"
      });
    } finally {
      setExportLoading(false);
    }
  };

  const statsCards = [
    {
      title: "Total Revenue",
      value: `$${summaryStats.totalRevenue.value.toFixed(2)}`,
      icon: <Money fontSize="medium" />,
      color: "primary",
      progress: 75,
      details: summaryStats.totalRevenue.details,
      trend: "up"
    },
    {
      title: "Total Records",
      value: summaryStats.totalRecords.value,
      icon: <Receipt fontSize="medium" />,
      color: "secondary",
      progress: 60,
      trend: "neutral"
    },
    {
      title: "Delivery",
      value: summaryStats.delivery.value,
      subtitle: `$${summaryStats.delivery.total.toFixed(2)}`,
      icon: <LocalShipping fontSize="medium" />,
      color: "success",
      progress: 45,
      trend: "up"
    },
    {
      title: "Dine-In",
      value: summaryStats.dineIn.value,
      subtitle: `$${summaryStats.dineIn.total.toFixed(2)}`,
      icon: <Restaurant fontSize="medium" />,
      color: "warning",
      progress: 30,
      trend: "down"
    },
    {
      title: "Take Away",
      value: summaryStats.takeAway.value,
      subtitle: `$${summaryStats.takeAway.total.toFixed(2)}`,
      icon: <ShoppingCart fontSize="medium" />,
      color: "info",
      progress: 55,
      trend: "up"
    }
  ];

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box sx={{ display: 'flex' }}>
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
        <Box 
          component="main" 
          sx={{ 
            p: { xs: 2, md: 4 }, 
            width: '100%',
            maxWidth: 1200,
            mx: 'auto',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            backgroundColor: theme.palette.background.default, 
            minHeight: "100vh",
            backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05))'
          }}
        >
          <DrawerHeader /> {/* This adds spacing below the app bar */}

          {/* Header Section */}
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
            <Box>
              <Typography variant="h4" component="h1" sx={{ 
                fontWeight: 700,
                color: theme.palette.text.primary,
                mb: 0.5,
                letterSpacing: '0.5px',
                background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'inline-block'
              }}>
                Sales Records Dashboard
              </Typography>
              <Typography variant="subtitle1" sx={{ 
                color: theme.palette.text.secondary,
                display: 'flex',
                alignItems: 'center',
                gap: 1
              }}>
                <Info fontSize="small" color="action" />
                {new Date().toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </Typography>
            </Box>
            
            <Stack direction="row" alignItems="center" spacing={2}>
              <DateFilterSection 
                selectedMonth={selectedMonth}
                onMonthChange={handleMonthChange}
                onClearMonth={clearMonthFilter}
                selectedDate={selectedDate}
                onDateChange={handleDateChange}
                onClearDate={clearDateFilter}
                theme={theme}
              />
            </Stack>
          </Box>

          {/* Delete All Dialog */}
          <Dialog
            open={deleteDialogOpen}
            onClose={() => setDeleteDialogOpen(false)}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
            PaperProps={{
              sx: {
                borderRadius: 3,
                background: theme.palette.background.paper,
                boxShadow: theme.shadows[10]
              }
            }}
          >
            <DialogTitle id="alert-dialog-title" sx={{ 
              backgroundColor: theme.palette.error.dark,
              color: theme.palette.error.contrastText,
              borderTopLeftRadius: 3,
              borderTopRightRadius: 3,
              display: 'flex',
              alignItems: 'center',
              gap: 2
            }}>
              <ErrorOutline fontSize="large" />
              {"Confirm Delete All Records"}
            </DialogTitle>
            <DialogContent sx={{ py: 3 }}>
              <DialogContentText id="alert-dialog-description" sx={{ color: theme.palette.text.primary }}>
                Are you sure you want to delete ALL records? This action cannot be undone and will permanently remove all data from the system.
              </DialogContentText>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 3 }}>
              <Button 
                onClick={() => setDeleteDialogOpen(false)} 
                variant="outlined"
                sx={{
                  borderRadius: 2,
                  px: 3,
                  textTransform: 'none',
                  borderColor: theme.palette.divider
                }}
              >
                Cancel
              </Button>
              <Button 
                onClick={handleDeleteAll} 
                color="error" 
                variant="contained"
                autoFocus
                sx={{
                  borderRadius: 2,
                  px: 3,
                  textTransform: 'none',
                  boxShadow: theme.shadows[2]
                }}
              >
                Delete All
              </Button>
            </DialogActions>
          </Dialog>

          {/* Delete by Date Dialog */}
          <Dialog
            open={deleteDateDialogOpen}
            onClose={() => {
              setDeleteDateDialogOpen(false);
              setDeleteDate(null);
            }}
            aria-labelledby="delete-date-dialog-title"
            aria-describedby="delete-date-dialog-description"
            PaperProps={{
              sx: {
                borderRadius: 3,
                background: theme.palette.background.paper,
                boxShadow: theme.shadows[10]
              }
            }}
          >
            <DialogTitle id="delete-date-dialog-title" sx={{ 
              backgroundColor: theme.palette.error.dark,
              color: theme.palette.error.contrastText,
              borderTopLeftRadius: 3,
              borderTopRightRadius: 3,
              display: 'flex',
              alignItems: 'center',
              gap: 2
            }}>
              <ErrorOutline fontSize="large" />
              {"Delete Records by Date"}
            </DialogTitle>
            <DialogContent sx={{ py: 3, minWidth: 400 }}>
              <DialogContentText sx={{ color: theme.palette.text.primary, mb: 3 }}>
                Select a date to delete all records for that day. This action cannot be undone.
              </DialogContentText>
              <DatePicker
                label="Select Date to Delete"
                value={deleteDate}
                onChange={(newDate) => setDeleteDate(newDate)}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    fullWidth
                    size="small"
                    sx={{ 
                      '& .MuiInputBase-root': {
                        borderRadius: 2,
                        backgroundColor: theme.palette.background.paper
                      }
                    }}
                    InputProps={{
                      ...params.InputProps,
                      startAdornment: (
                        <InputAdornment position="start">
                          <Event color="primary" fontSize="small" />
                        </InputAdornment>
                      )
                    }}
                  />
                )}
              />
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 3 }}>
              <Button 
                onClick={() => {
                  setDeleteDateDialogOpen(false);
                  setDeleteDate(null);
                }} 
                variant="outlined"
                sx={{
                  borderRadius: 2,
                  px: 3,
                  textTransform: 'none',
                  borderColor: theme.palette.divider
                }}
              >
                Cancel
              </Button>
              <Button 
                onClick={handleDeleteByDate} 
                color="error" 
                variant="contained"
                disabled={!deleteDate}
                sx={{
                  borderRadius: 2,
                  px: 3,
                  textTransform: 'none',
                  boxShadow: theme.shadows[2]
                }}
              >
                Delete Records
              </Button>
            </DialogActions>
          </Dialog>

          <Snackbar
            open={snackbar.open}
            autoHideDuration={6000}
            onClose={handleCloseSnackbar}
            anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            TransitionComponent={Slide}
          >
            <Alert 
              onClose={handleCloseSnackbar} 
              severity={snackbar.severity}
              sx={{
                borderRadius: 2,
                boxShadow: theme.shadows[4],
                alignItems: 'center',
                width: '100%'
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

          {/* Stats Cards Section */}
          <Container maxWidth="lg" sx={{ mb: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Grid container spacing={3} justifyContent="center" alignItems="center" sx={{ mx: 'auto' }}>
              {statsLoading ? (
                Array(5).fill(0).map((_, index) => (
                  <Grid item xs={12} sm={6} md={4} lg={2.4} key={index}>
                    <Skeleton 
                      variant="rectangular" 
                      width="100%" 
                      height="150" 
                      sx={{ 
                        borderRadius: 3,
                        bgcolor: theme.palette.action.hover
                      }} 
                    />
                  </Grid>
                ))
              ) : (
                statsCards.map((stat, index) => (
                  <Grid item xs={12} sm={6} md={4} lg={2.4} key={index}>
                    <StyledCard theme={theme} color={stat.color} gradient>
                      <CardContent>
                        <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
                          <Avatar sx={{ 
                            bgcolor: theme.palette.background.paper, 
                            color: theme.palette[stat.color].main,
                            width: 48,
                            height: 48,
                            boxShadow: theme.shadows[2]
                          }}>
                            {stat.icon}
                          </Avatar>
                          <Box sx={{ textAlign: 'right' }}>
                            <Typography variant="subtitle2" color="inherit" gutterBottom sx={{ opacity: 0.8 }}>
                              {stat.title}
                            </Typography>
                            <Typography variant="h4" component="div" fontWeight={600} color="inherit">
                              {stat.value}
                            </Typography>
                            {stat.subtitle && (
                              <Typography variant="subtitle2" color="inherit" sx={{ opacity: 0.8 }}>
                                {stat.subtitle}
                              </Typography>
                            )}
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
                              backgroundColor: 'rgba(255,255,255,0.2)',
                              '& .MuiLinearProgress-bar': {
                                backgroundColor: theme.palette.background.paper
                              }
                            }} 
                          />
                        </Box>
                      </CardContent>
                    </StyledCard>
                  </Grid>
                ))
              )}
            </Grid>
          </Container>

          {/* Outlet Totals Section */}
          <Container maxWidth="lg" sx={{ mb: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Paper elevation={3} sx={{ 
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              p: 3, 
              borderRadius: 3,
              background: `linear-gradient(${theme.palette.background.paper}, ${theme.palette.background.default})`,
              border: `1px solid ${theme.palette.divider}`,
              boxShadow: theme.shadows[2],
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 4,
                background: `linear-gradient(90deg, ${theme.palette.primary.light}, ${theme.palette.secondary.light})`
              }
            }}>
              <Typography variant="h6" gutterBottom sx={{ 
                mb: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                fontWeight: 600
              }}>
                <BarChart color="primary" />
                Revenue by Outlet
              </Typography>
              <Grid container spacing={2}>
                {summaryStats.outletTotals.map((outlet, index) => (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={index} sx={{ display: 'flex', justifyContent: 'center' }}>
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Paper sx={{ 
                        p: 2, 
                        borderRadius: 2,
                        transition: 'all 0.3s ease',
                        border: `1px solid ${theme.palette.divider}`,
                        background: theme.palette.background.paper,
                        height: '100%'
                      }}>
                        <Stack direction="row" alignItems="center" spacing={2}>
                          <Avatar sx={{ 
                            bgcolor: theme.palette.primary.light, 
                            color: theme.palette.primary.contrastText,
                            width: 40,
                            height: 40
                          }}>
                            <PointOfSale fontSize="small" />
                          </Avatar>
                          <Box>
                            <Typography variant="subtitle2" color="textSecondary">
                              {outlet.outlet}
                            </Typography>
                            <Typography variant="h5" fontWeight={600}>
                              ${outlet.total.toFixed(2)}
                            </Typography>
                          </Box>
                        </Stack>
                        <LinearProgress 
                          variant="determinate" 
                          value={Math.min((outlet.total / summaryStats.totalRevenue.value) * 100, 100)} 
                          sx={{ 
                            mt: 2,
                            height: 6,
                            borderRadius: 2,
                            backgroundColor: theme.palette.grey[200],
                            '& .MuiLinearProgress-bar': {
                              background: `linear-gradient(90deg, ${theme.palette.primary.light}, ${theme.palette.secondary.light})`
                            }
                          }} 
                        />
                        <Typography variant="caption" color="textSecondary" sx={{ mt: 0.5, display: 'block' }}>
                          {((outlet.total / summaryStats.totalRevenue.value) * 100).toFixed(1)}% of total
                        </Typography>
                      </Paper>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </Paper>
          </Container>

          {/* Main Data Section */}
          <Container maxWidth="lg" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Paper elevation={4} sx={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              p: 3,
              mb: 4,
              borderRadius: 3,
              backgroundColor: theme.palette.background.paper,
              border: `1px solid ${theme.palette.divider}`,
              boxShadow: theme.shadows[4],
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 4,
                background: `linear-gradient(90deg, ${theme.palette.primary.light}, ${theme.palette.secondary.light})`
              }
            }}>
              <Stack direction={{ xs: "column", md: "row" }} justifyContent="center" alignItems="center" spacing={2} mb={3}>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ width: { xs: '100%', md: 'auto' } }}>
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
                      ),
                      sx: {
                        borderRadius: 2,
                        backgroundColor: theme.palette.background.paper,
                        boxShadow: theme.shadows[1]
                      }
                    }}
                    sx={{ width: { xs: "100%", md: 300 } }}
                  />
                  
                  <Tooltip title="Toggle view mode" arrow>
                    <IconButton
                      color="primary"
                      onClick={() => setViewMode(viewMode === 'table' ? 'chart' : 'table')}
                      sx={{
                        border: `1px solid ${theme.palette.divider}`,
                        borderRadius: 2,
                        backgroundColor: theme.palette.background.paper,
                        '&:hover': {
                          backgroundColor: theme.palette.action.hover
                        }
                      }}
                    >
                      {viewMode === 'table' ? <PieChart /> : <TableChart />}
                    </IconButton>
                  </Tooltip>
                </Stack>
                
                <Stack direction="row" spacing={2} alignItems="center" sx={{ width: { xs: '100%', md: 'auto' } }}>
                  <Button 
                    variant={viewMode === 'table' ? "contained" : "outlined"}
                    color="primary"
                    startIcon={<Today />}
                    onClick={() => console.log("All records clicked")}
                    sx={{
                      borderRadius: 2,
                      textTransform: 'none',
                      px: 3
                    }}
                  >
                    All
                  </Button>
                  
                  <Button 
                    variant="outlined" 
                    color="secondary"
                    startIcon={<LocalDining />}
                    onClick={() => console.log("Food court clicked")}
                    sx={{
                      borderRadius: 2,
                      textTransform: 'none',
                      px: 3
                    }}
                  >
                    Food court
                  </Button>
                  
                  <Button 
                    variant="outlined" 
                    color="success"
                    startIcon={<LocalShipping />}
                    onClick={() => console.log("Outlet clicked")}
                    sx={{
                      borderRadius: 2,
                      textTransform: 'none',
                      px: 3
                    }}
                  >
                    Outlet
                  </Button>
                </Stack>

                <Stack direction="row" spacing={1}>
                  <Tooltip title="Refresh data" arrow>
                    <IconButton 
                      onClick={fetchRecords} 
                      disabled={loading} 
                      color="primary"
                      sx={{
                        backgroundColor: theme.palette.background.paper,
                        border: `1px solid ${theme.palette.divider}`,
                        '&:hover': {
                          backgroundColor: theme.palette.action.hover
                        }
                      }}
                    >
                      <Refresh />
                    </IconButton>
                  </Tooltip>
                  
                <Tooltip title={
      selectedDate 
        ? `Export data for ${format(selectedDate, 'dd/MM/yyyy')}` // DD/MM/YYYY format
        : selectedMonth 
          ? `Export data for ${months[selectedMonth.month].label} ${selectedMonth.year}`
          : "Export all data"
    } arrow>
                    <span>
                      <IconButton
                        color="primary"
                        onClick={exportFilteredData}
                        disabled={records.length === 0 || exportLoading}
                        sx={{
                          backgroundColor: theme.palette.background.paper,
                          border: `1px solid ${theme.palette.divider}`,
                          '&:hover': {
                            backgroundColor: theme.palette.action.hover
                          }
                        }}
                      >
                        {exportLoading ? <CircularProgress size={24} /> : <FileDownload />}
                      </IconButton>
                    </span>
                  </Tooltip>
                  
                  <Tooltip title="Delete records by date" arrow>
                    <IconButton
                      color="error"
                      onClick={() => setDeleteDateDialogOpen(true)}
                      disabled={loading || records.length === 0}
                      sx={{
                        backgroundColor: theme.palette.background.paper,
                        border: `1px solid ${theme.palette.divider}`,
                        '&:hover': {
                          backgroundColor: theme.palette.action.hover
                        }
                      }}
                    >
                      <DeleteForever />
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
                    <Typography color="textSecondary">Loading sales data...</Typography>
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
                  <Typography>{error}</Typography>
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
                  <Typography variant="h6" color="textSecondary">No sales records found</Typography>
                  <Typography variant="body1" color="textSecondary">Upload your sales data to get started</Typography>
                  <Button 
                    variant="contained" 
                    color="primary" 
                    startIcon={<Upload />}
                    sx={{ mt: 2 }}
                  >
                    Upload Data
                  </Button>
                </Paper>
              )}

              {!loading && records.length > 0 && viewMode === 'table' && (
                <>
                  <TableContainer 
                    component={Paper} 
                    elevation={0} 
                    sx={{ 
                      border: `1px solid ${theme.palette.divider}`, 
                      borderRadius: 2, 
                      overflow: "auto",
                      maxHeight: 'calc(100vh - 400px)',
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
                          {columns.map((column, colIndex) => (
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
                        {paginatedRecords.map((row, rowIndex) => (
                          <TableRow 
                            key={rowIndex} 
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
                            {columns.map((column, colIndex) => (
                              <AnimatedTableCell 
                                key={`${rowIndex}-${column.id}`} 
                                align={column.align || "left"}
                                delay={colIndex}
                              >
                                {column.format ? column.format(row[column.id]) : row[column.id] || "N/A"}
                              </AnimatedTableCell>
                            ))}
                          </TableRow>
                        ))}
                        
                        {/* Total row */}
                        {filteredRecords.length > 0 && (
                          <TableRow sx={{ 
                            backgroundColor: theme.palette.primary.light,
                            '&:hover': {
                              backgroundColor: theme.palette.primary.light
                            }
                          }}>
                            <TableCell 
                              colSpan={columns.length - 1} 
                              align="right" 
                              sx={{ 
                                fontWeight: 'bold',
                                color: theme.palette.primary.contrastText
                              }}
                            >
                              <Typography variant="subtitle1">
                                Total for {selectedDate ? 
                                  format(selectedDate, 'MMM dd, yyyy') : 
                                  selectedMonth ? 
                                    `${months[selectedMonth.month].label} ${selectedMonth.year}` : 
                                    'All Records'}:
                              </Typography>
                            </TableCell>
                            <TableCell 
                              align="right" 
                              sx={{ 
                                fontWeight: 'bold',
                                color: theme.palette.primary.contrastText
                              }}
                            >
                              <Typography variant="subtitle1">
                                ${calculateTotal().toFixed(2)}
                              </Typography>
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </TableContainer>
                  <TablePagination
                    rowsPerPageOptions={[10, 25, 50, 100, 200, 500]}
                    component="div"
                    count={searchedRecords.length}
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
                </>
              )}

              {!loading && records.length > 0 && viewMode === 'chart' && (
                <Box sx={{ 
                  height: 400, 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  backgroundColor: theme.palette.action.hover,
                  borderRadius: 2,
                  p: 4,
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <Box sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: `linear-gradient(135deg, ${theme.palette.primary.light}20, ${theme.palette.secondary.light}20)`,
                    zIndex: 0
                  }} />
                  <Stack alignItems="center" spacing={2} sx={{ position: 'relative', zIndex: 1 }}>
                    <DonutLarge color="primary" sx={{ fontSize: 80, opacity: 0.2 }} />
                    <Typography variant="h6" color="textSecondary">
                      Chart visualization coming soon
                    </Typography>
                    <Button 
                      variant="outlined" 
                      color="primary"
                      onClick={() => setViewMode('table')}
                      startIcon={<TableChart />}
                    >
                      Switch to Table View
                    </Button>
                  </Stack>
                </Box>
              )}
            </Paper>
          </Container>

          {/* Floating Action Button */}
          <FloatingActionButton 
            icon={<Add />} 
            color="primary" 
            onClick={() => console.log("Add new record")}
            tooltip="Add new record"
          />
        </Box>
      </Box>
    </LocalizationProvider>
  );
};

export default UploadedFilesList;


