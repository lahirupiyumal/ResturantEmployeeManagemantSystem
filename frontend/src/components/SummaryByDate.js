import React, { useEffect, useState, useMemo, useCallback } from "react";
import axios from "axios";
import {
  Container,
  Paper,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  CircularProgress,
  Box,
  Grid,
  useTheme,
  Chip,
  Divider,
  IconButton,
  Tooltip as MuiTooltip,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  CssBaseline,
  AppBar,
  Toolbar,
  Avatar,
  Badge,
  styled,
  Button,
  Snackbar,
  Alert,
  useMediaQuery,
} from "@mui/material";
import {
  Bar,
  Line,
  Doughnut,
} from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import {
  Refresh,
  Info,
  CalendarToday,
  MonetizationOn,
  LocalDining,
  Dashboard,
  RestaurantMenu,
  People,
  Settings,
  Inventory,
  Receipt,
  Menu,
  Notifications,
  Logout,
  Brightness4,
  Brightness7,
  FileDownload,
  Person,
  ShoppingCart,
  CloudUpload,
} from "@mui/icons-material";
import { alpha } from "@mui/material/styles";
import { debounce } from "lodash";
import { saveAs } from "file-saver";
import { jsPDF } from "jspdf";
import "jspdf-autotable";

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

// Styled components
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

const AppBarStyled = styled(AppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(["width", "margin"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.primary.dark} 90%)`,
  boxShadow: "0 4px 20px 0 rgba(0,0,0,0.1)",
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(["width", "margin"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
  justifyContent: "flex-end",
  background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.primary.light})`,
}));

// Helper functions
const formatDate = (dateString) => {
  const dateObj = new Date(dateString);
  if (!isNaN(dateObj)) {
    const day = String(dateObj.getDate()).padStart(2, "0");
    const month = String(dateObj.getMonth() + 1).padStart(2, "0");
    const year = dateObj.getFullYear();
    return `${day}-${month}-${year}`;
  }
  return "Invalid Date";
};

const getMonthName = (dateString) => {
  const [day, month, year] = dateString.split("-");
  const date = new Date(`${year}-${month}-${day}`);
  return date.toLocaleString("default", { month: "long" });
};

const getYear = (dateString) => {
  return dateString.split("-")[2];
};

const getMonthYear = (dateString) => {
  const month = getMonthName(dateString);
  const year = getYear(dateString);
  return `${month} ${year}`;
};

// Export data to CSV
const exportToCSV = (data, filename) => {
  const headers = ["Date", "Net Total", "Item", "Quantity"];
  const csv = [
    headers.join(","),
    ...data.map((row) =>
      [row.Date, row.NetTotal, `"${row.Item}"`, row.Quantity].join(",")
    ),
  ].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  saveAs(blob, filename);
};

// Export data to PDF
const exportToPDF = (data, summaryStats) => {
  const doc = new jsPDF();
  doc.setFontSize(18);
  doc.text("Sales Summary Report", 14, 22);
  
  doc.setFontSize(12);
  doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 32);
  
  // Summary stats
  doc.setFontSize(14);
  doc.text("Summary Statistics", 14, 42);
  const statsData = [
    ["Total Revenue", `$${summaryStats.totalSum.toLocaleString()}`],
    ["Average", `$${summaryStats.average.toLocaleString()}`],
    ["Highest", `$${summaryStats.max.toLocaleString()}`],
    ["Total Items Sold", summaryStats.count.toLocaleString()],
  ];
  
  doc.autoTable({
    startY: 50,
    head: [["Metric", "Value"]],
    body: statsData,
    theme: "striped",
  });
  
  // Sales data
  doc.setFontSize(14);
  doc.text("Detailed Sales Data", 14, doc.lastAutoTable.finalY + 10);
  doc.autoTable({
    startY: doc.lastAutoTable.finalY + 20,
    head: [["Date", "Net Total", "Item", "Quantity"]],
    body: data.map((row) => [
      row.Date,
      `$${row.NetTotal.toFixed(2)}`,
      row.Item,
      row.Quantity,
    ]),
    theme: "striped",
  });
  
  doc.save("sales_report.pdf");
};

const SummaryByDate = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [open, setOpen] = useState(!isMobile);
  const [records, setRecords] = useState([]);
  const [itemSales, setItemSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [chartType, setChartType] = useState("bar");
  const [lastUpdated, setLastUpdated] = useState(null);
  const [groupBy, setGroupBy] = useState("date");
  const [availableYears, setAvailableYears] = useState([]);
  const [selectedYear, setSelectedYear] = useState("all");
  const [themeMode, setThemeMode] = useState("light");
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "info" });
  const [activeNavItem, setActiveNavItem] = useState("Dashboard");

  const handleNavItemClick = (itemId) => {
    setActiveNavItem(itemId);
    setSnackbar({
      open: true,
      message: `Switched to ${itemId} view`,
      severity: "info",
    });
  };

  // Debounced fetch records
  const fetchRecords = useCallback(
    debounce(async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await axios.get("http://localhost:8070/melissa/");

        const cleaned = res.data.data
          .filter((item) => {
            const invoice = String(item.InvoiceNumber || item.invoiceNumber || "").toLowerCase();
            return invoice && !invoice.includes("total");
          })
          .map((item) => ({
            Date: formatDate(item.Date || item.date || ""),
            NetTotal: parseFloat(item.NetTotal || item.netTotal || item["Net Total"] || 0),
            Item: item.Item || item.item || "",
            Quantity: parseInt(item.Quantity || item.quantity || 0),
          }));

        setRecords(cleaned);

        const itemSalesMap = {};
        cleaned.forEach((item) => {
          if (item.Item && item.Quantity > 0) {
            if (!itemSalesMap[item.Item]) {
              itemSalesMap[item.Item] = 0;
            }
            itemSalesMap[item.Item] += item.Quantity;
          }
        });

        const sortedItemSales = Object.entries(itemSalesMap)
          .map(([item, quantity]) => ({ item, quantity }))
          .sort((a, b) => b.quantity - a.quantity);

        setItemSales(sortedItemSales);
        setLastUpdated(new Date());

        const years = [...new Set(cleaned.map((item) => getYear(item.Date)))].sort(
          (a, b) => b - a
        );
        setAvailableYears(years);

        setSnackbar({
          open: true,
          message: "Data refreshed successfully!",
          severity: "success",
        });
      } catch (error) {
        console.error("Error fetching data:", error);
        setError("Failed to load data. Please try again later.");
        setSnackbar({
          open: true,
          message: "Error fetching data!",
          severity: "error",
        });
      } finally {
        setLoading(false);
      }
    }, 500),
    []
  );

  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  // Filter records by selected year
  const filteredRecords = useMemo(() => {
    if (selectedYear === "all") return records;
    return records.filter((item) => getYear(item.Date) === selectedYear);
  }, [records, selectedYear]);

  // Group by selected option (date/month/year) and sum NetTotal
  const groupedTotals = useMemo(() => {
    const totals = {};

    filteredRecords.forEach((record) => {
      let groupKey;

      if (groupBy === "month") {
        groupKey = getMonthYear(record.Date);
      } else if (groupBy === "year") {
        groupKey = getYear(record.Date);
      } else {
        groupKey = record.Date;
      }

      const amount = parseFloat(record.NetTotal) || 0;
      if (!totals[groupKey]) {
        totals[groupKey] = 0;
      }
      totals[groupKey] += amount;
    });

    return Object.entries(totals).map(([key, total]) => ({
      key,
      total: parseFloat(total.toFixed(2)),
    }));
  }, [filteredRecords, groupBy]);

  // Prepare data for most sold items donut chart
  const donutChartData = useMemo(() => {
    const topItems = itemSales.slice(0, 5);
    const others = itemSales.slice(5).reduce((sum, item) => sum + item.quantity, 0);

    const labels = topItems.map((item) => item.item);
    const data = topItems.map((item) => item.quantity);

    if (others > 0) {
      labels.push("Others");
      data.push(others);
    }

    const backgroundColors = [
      theme.palette.primary.main,
      theme.palette.secondary.main,
      theme.palette.success.main,
      theme.palette.error.main,
      theme.palette.warning.main,
      theme.palette.info.main,
    ].slice(0, labels.length);

    return {
      labels,
      datasets: [
        {
          data,
          backgroundColor: backgroundColors,
          borderColor: theme.palette.background.paper,
          borderWidth: 2,
          hoverBackgroundColor: backgroundColors.map((color) => alpha(color, 0.8)),
          hoverOffset: 20,
        },
      ],
    };
  }, [itemSales, theme]);

  const donutChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "right",
        labels: {
          color: theme.palette.text.primary,
          font: {
            family: theme.typography.fontFamily,
            size: 14,
          },
          padding: 20,
          boxWidth: 20,
        },
      },
      title: {
        display: true,
        text: "Most Sold Items",
        color: theme.palette.text.primary,
        font: {
          family: theme.typography.fontFamily,
          size: 16,
          weight: "bold",
        },
        padding: {
          top: 10,
          bottom: 20,
        },
      },
      tooltip: {
        backgroundColor: theme.palette.background.paper,
        titleColor: theme.palette.text.primary,
        bodyColor: theme.palette.text.secondary,
        borderColor: theme.palette.divider,
        borderWidth: 1,
        padding: 10,
        displayColors: true,
        callbacks: {
          label: function (context) {
            const label = context.label || "";
            const value = context.raw || 0;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = Math.round((value / total) * 100);
            return `${label}: ${value} (${percentage}%)`;
          },
        },
      },
    },
    cutout: "65%",
    animation: {
      animateScale: true,
      animateRotate: true,
      duration: 1200,
      easing: "easeOutQuart",
    },
  };

  // Calculate summary stats
  const summaryStats = useMemo(() => {
    if (groupedTotals.length === 0) return null;

    const totals = groupedTotals.map((item) => item.total);
    const totalSum = totals.reduce((sum, val) => sum + val, 0);
    const average = totalSum / totals.length;
    const max = Math.max(...totals);
    const min = Math.min(...totals);

    return {
      totalSum: parseFloat(totalSum.toFixed(2)),
      average: parseFloat(average.toFixed(2)),
      max: parseFloat(max.toFixed(2)),
      min: parseFloat(min.toFixed(2)),
      count: groupedTotals.length,
    };
  }, [groupedTotals]);

  // Prepare chart data
  const chartData = useMemo(() => {
    let sortedData;

    if (groupBy === "month") {
      sortedData = [...groupedTotals].sort((a, b) => {
        const [monthA, yearA] = a.key.split(" ");
        const [monthB, yearB] = b.key.split(" ");
        const dateA = new Date(`${monthA} 1, ${yearA}`);
        const dateB = new Date(`${monthB} 1, ${yearB}`);
        return dateA - dateB;
      });
    } else if (groupBy === "year") {
      sortedData = [...groupedTotals].sort((a, b) => parseInt(a.key) - parseInt(b.key));
    } else {
      sortedData = [...groupedTotals].sort(
        (a, b) =>
          new Date(a.key.split("-").reverse().join("-")) -
          new Date(b.key.split("-").reverse().join("-"))
      );
    }

    return {
      labels: sortedData.map((item) => item.key),
      datasets: [
        {
          label: "Net Total ($)",
          data: sortedData.map((item) => item.total),
          backgroundColor: alpha(theme.palette.primary.main, 0.7),
          borderColor: theme.palette.primary.dark,
          borderWidth: 2,
          borderRadius: chartType === "bar" ? 8 : 0,
          hoverBackgroundColor: theme.palette.primary.light,
          hoverBorderColor: theme.palette.primary.dark,
          tension: chartType === "line" ? 0.4 : 0,
          fill: chartType === "line",
          pointRadius: chartType === "line" ? 4 : 0,
          pointHoverRadius: chartType === "line" ? 8 : 0,
        },
      ],
    };
  }, [groupedTotals, groupBy, theme, chartType]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "top",
        labels: {
          color: theme.palette.text.primary,
          font: {
            family: theme.typography.fontFamily,
            size: 14,
          },
          padding: 20,
        },
      },
      title: {
        display: true,
        text: `Net Total Summary by ${groupBy === "month" ? "Month" : groupBy === "year" ? "Year" : "Date"}`,
        color: theme.palette.text.primary,
        font: {
          family: theme.typography.fontFamily,
          size: 16,
          weight: "bold",
        },
        padding: {
          top: 10,
          bottom: 20,
        },
      },
      tooltip: {
        backgroundColor: theme.palette.background.paper,
        titleColor: theme.palette.text.primary,
        bodyColor: theme.palette.text.secondary,
        borderColor: theme.palette.divider,
        borderWidth: 1,
        padding: 12,
        displayColors: true,
        intersect: false,
        mode: "index",
        callbacks: {
          label: function (context) {
            return `$${context.parsed.y.toFixed(2)}`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        grid: {
          color: theme.palette.divider,
          drawBorder: false,
        },
        ticks: {
          color: theme.palette.text.secondary,
          callback: function (value) {
            return `$${value.toLocaleString()}`;
          },
          padding: 10,
        },
        title: {
          display: true,
          text: "Amount ($)",
          color: theme.palette.text.primary,
          font: {
            family: theme.typography.fontFamily,
            size: 14,
            weight: "bold",
          },
        },
      },
      x: {
        grid: {
          display: false,
          drawBorder: false,
        },
        ticks: {
          color: theme.palette.text.secondary,
          maxRotation: groupBy === "date" ? 45 : 0,
          minRotation: groupBy === "date" ? 45 : 0,
          padding: 10,
        },
        title: {
          display: true,
          text: groupBy === "month" ? "Month" : groupBy === "year" ? "Year" : "Date",
          color: theme.palette.text.primary,
          font: {
            family: theme.typography.fontFamily,
            size: 14,
            weight: "bold",
          },
        },
      },
    },
    animation: {
      duration: 1200,
      easing: "easeInOutQuart",
    },
  };

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  const toggleChartType = () => {
    setChartType((prev) => (prev === "bar" ? "line" : "bar"));
  };

  const handleThemeToggle = () => {
    setThemeMode((prev) => (prev === "light" ? "dark" : "light"));
    setSnackbar({
      open: true,
      message: `Switched to ${themeMode === "light" ? "dark" : "light"} theme`,
      severity: "info",
    });
  };

  const handleExportCSV = () => {
    exportToCSV(filteredRecords, "sales_data.csv");
    setSnackbar({
      open: true,
      message: "Data exported to CSV successfully!",
      severity: "success",
    });
  };

  const handleExportPDF = () => {
    if (summaryStats) {
      exportToPDF(filteredRecords, summaryStats);
      setSnackbar({
        open: true,
        message: "Data exported to PDF successfully!",
        severity: "success",
      });
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ open: false, message: "", severity: "info" });
  };

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      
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

        <Container maxWidth="xl" sx={{ mt: 4, mb: 6 }}>
          {/* Header */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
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

          {/* Error Message */}
          {error && (
            <Paper
              elevation={2}
              sx={{
                p: 2,
                mb: 3,
                backgroundColor: alpha(theme.palette.error.main, 0.1),
                borderLeft: `4px solid ${theme.palette.error.main}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderRadius: 2,
              }}
            >
              <Typography color="error">{error}</Typography>
              <Button
                variant="outlined"
                color="error"
                size="small"
                onClick={fetchRecords}
                startIcon={<Refresh />}
              >
                Retry
              </Button>
            </Paper>
          )}

          {/* Grouping controls */}
          <Paper
            elevation={0}
            sx={{
              p: 2,
              mb: 3,
              backgroundColor: alpha(theme.palette.primary.main, 0.05),
              borderRadius: 2,
              border: `1px solid ${theme.palette.divider}`,
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 2,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  flexDirection: { xs: "column", sm: "row" },
                  alignItems: { xs: "stretch", sm: "center" },
                }}
              >
                <FormControl sx={{ minWidth: 120 }} size="small">
                  <InputLabel id="group-by-label">Group By</InputLabel>
                  <Select
                    labelId="group-by-label"
                    value={groupBy}
                    label="Group By"
                    onChange={(e) => setGroupBy(e.target.value)}
                    sx={{ borderRadius: 1 }}
                  >
                    <MenuItem value="date">By Date</MenuItem>
                    <MenuItem value="month">By Month</MenuItem>
                    <MenuItem value="year">By Year</MenuItem>
                  </Select>
                </FormControl>

                <FormControl sx={{ minWidth: 120 }} size="small">
                  <InputLabel id="filter-year-label">Filter Year</InputLabel>
                  <Select
                    labelId="filter-year-label"
                    value={selectedYear}
                    label="Filter Year"
                    onChange={(e) => setSelectedYear(e.target.value)}
                    sx={{ borderRadius: 1 }}
                  >
                    <MenuItem value="all">All Years</MenuItem>
                    {availableYears.map((year) => (
                      <MenuItem key={year} value={year}>
                        {year}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                {lastUpdated && (
                  <Chip
                    icon={<CalendarToday fontSize="small" />}
                    label={`Updated: ${lastUpdated.toLocaleTimeString()}`}
                    size="small"
                    variant="outlined"
                    sx={{
                      borderRadius: 1,
                      backgroundColor: alpha(theme.palette.primary.main, 0.1),
                    }}
                  />
                )}
                <MuiTooltip title="Export to CSV">
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={handleExportCSV}
                    startIcon={<FileDownload fontSize="small" />}
                    sx={{
                      borderRadius: 1,
                      textTransform: "none",
                      "&:hover": {
                        backgroundColor: alpha(theme.palette.primary.main, 0.1),
                      },
                    }}
                  >
                    CSV
                  </Button>
                </MuiTooltip>
                <MuiTooltip title="Refresh data">
                  <IconButton
                    onClick={fetchRecords}
                    color="primary"
                    disabled={loading}
                    aria-label="refresh data"
                    size="small"
                    sx={{
                      borderRadius: 1,
                      backgroundColor: alpha(theme.palette.primary.main, 0.1),
                      "&:hover": {
                        backgroundColor: alpha(theme.palette.primary.main, 0.2),
                      },
                    }}
                  >
                    <Refresh fontSize="small" />
                  </IconButton>
                </MuiTooltip>
              </Box>
            </Box>
          </Paper>

          {/* Summary Statistics */}
          {summaryStats && (
            <Grid container spacing={2} sx={{ mb: 3 }}>
              {[
                {
                  title: "Total Revenue",
                  value: `$${summaryStats.totalSum.toLocaleString()}`,
                  color: "primary",
                },
                {
                  title:
                    groupBy === "month"
                      ? "Monthly Average"
                      : groupBy === "year"
                      ? "Yearly Average"
                      : "Daily Average",
                  value: `$${summaryStats.average.toLocaleString()}`,
                  color: "secondary",
                },
                {
                  title:
                    groupBy === "month"
                      ? "Highest Month"
                      : groupBy === "year"
                      ? "Highest Year"
                      : "Highest Day",
                  value: `$${summaryStats.max.toLocaleString()}`,
                  color: "success",
                },
                {
                  title: "Total Items Sold",
                  value: itemSales
                    .reduce((sum, item) => sum + item.quantity, 0)
                    .toLocaleString(),
                  color: "warning",
                },
              ].map((stat, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2,
                      textAlign: "center",
                      backgroundColor: alpha(theme.palette[stat.color].main, 0.1),
                      borderRadius: 2,
                      transition: "transform 0.3s ease-in-out",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: theme.shadows[4],
                      },
                    }}
                  >
                    <Typography variant="subtitle2" color="text.secondary">
                      {stat.title}
                    </Typography>
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: "bold",
                        color: theme.palette[stat.color].dark,
                      }}
                    >
                      {stat.value}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          )}

          {/* Charts and Tables */}
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  height: "flex",
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor: theme.palette.background.paper,
                  borderRadius: 2,
                  border: `1px solid ${theme.palette.divider}`,
                  transition: "box-shadow 0.3s ease-in-out",
                  "&:hover": {
                    boxShadow: theme.shadows[4],
                  },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 2,
                  }}
                >
                  <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                    <Box component="span" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      {chartType === "bar" ? "Bar Chart" : "Line Chart"} View
                      <MuiTooltip title="Revenue trends over time">
                        <Info fontSize="small" color="action" />
                      </MuiTooltip>
                    </Box>
                  </Typography>
                  <Box sx={{ display: "flex", gap: 1 }}>
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={toggleChartType}
                      sx={{
                        borderRadius: 1,
                        textTransform: "none",
                        "&:hover": {
                          backgroundColor: alpha(theme.palette.primary.main, 0.1),
                        },
                      }}
                    >
                      {chartType === "bar" ? "Switch to Line" : "Switch to Bar"}
                    </Button>
                  </Box>
                </Box>

                <Divider sx={{ mb: 2 }} />

                {loading ? (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      flexGrow: 1,
                      minHeight: 400,
                    }}
                  >
                    <CircularProgress />
                  </Box>
                ) : groupedTotals.length === 0 ? (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      flexGrow: 1,
                      minHeight: 400,
                    }}
                  >
                    <Typography color="text.secondary">No sales data available</Typography>
                  </Box>
                ) : (
                  <Box sx={{ height: 400, flexGrow: 1 }}>
                    {chartType === "bar" ? (
                      <Bar data={chartData} options={chartOptions} />
                    ) : (
                      <Line data={chartData} options={chartOptions} />
                    )}
                  </Box>
                )}
              </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
              <Grid container spacing={3} direction="column" sx={{ height: "100%" }}>
                <Grid item xs={12}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      backgroundColor: theme.palette.background.paper,
                      borderRadius: 2,
                      border: `1px solid ${theme.palette.divider}`,
                      transition: "box-shadow 0.3s ease-in-out",
                      "&:hover": {
                        boxShadow: theme.shadows[4],
                      },
                    }}
                  >
                    <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                      <Box component="span" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <LocalDining /> Most Popular Items
                      </Box>
                    </Typography>

                    <Divider sx={{ mb: 2 }} />

                    {loading ? (
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          flexGrow: 1,
                          minHeight: 200,
                        }}
                      >
                        <CircularProgress />
                      </Box>
                    ) : itemSales.length === 0 ? (
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          flexGrow: 1,
                          minHeight: 200,
                        }}
                      >
                        <Typography color="text.secondary">
                          No item sales data available
                        </Typography>
                      </Box>
                    ) : (
                      <Box sx={{ height: 300, flexGrow: 1 }}>
                        <Doughnut data={donutChartData} options={donutChartOptions} />
                      </Box>
                    )}
                  </Paper>
                </Grid>

                <Grid item xs={12}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      backgroundColor: theme.palette.background.paper,
                      borderRadius: 2,
                      border: `1px solid ${theme.palette.divider}`,
                      transition: "box-shadow 0.3s ease-in-out",
                      "&:hover": {
                        boxShadow: theme.shadows[4],
                      },
                    }}
                  >
                    <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                      Top Selling Items
                    </Typography>

                    <Divider sx={{ mb: 2 }} />

                    {loading ? (
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          flexGrow: 1,
                          minHeight: 200,
                        }}
                      >
                        <CircularProgress />
                      </Box>
                    ) : itemSales.length === 0 ? (
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          flexGrow: 1,
                          minHeight: 200,
                        }}
                      >
                        <Typography color="text.secondary">
                          No item sales data available
                        </Typography>
                      </Box>
                    ) : (
                      <Box sx={{ overflow: "auto", flexGrow: 1, maxHeight: 300 }}>
                        <Table stickyHeader aria-label="top selling items table">
                          <TableHead>
                            <TableRow>
                              <TableCell
                                sx={{
                                  fontWeight: "bold",
                                  backgroundColor: theme.palette.grey[100],
                                }}
                              >
                                Menu Item
                              </TableCell>
                              <TableCell
                                align="right"
                                sx={{
                                  fontWeight: "bold",
                                  backgroundColor: theme.palette.grey[100],
                                }}
                              >
                                Quantity Sold
                              </TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {itemSales.slice(0, 10).map((row, index) => (
                              <TableRow
                                key={index}
                                hover
                                sx={{
                                  "&:nth-of-type(odd)": {
                                    backgroundColor: theme.palette.action.hover,
                                  },
                                  transition: "background-color 0.2s ease-in-out",
                                }}
                              >
                                <TableCell>{row.item}</TableCell>
                                <TableCell align="right">{row.quantity}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </Box>
                    )}
                  </Paper>
                </Grid>
              </Grid>
            </Grid>
          </Grid>

          {/* Snackbar for Notifications */}
          <Snackbar
            open={snackbar.open}
            autoHideDuration={3000}
            onClose={handleCloseSnackbar}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          >
            <Alert
              onClose={handleCloseSnackbar}
              severity={snackbar.severity}
              sx={{ width: "100%" }}
            >
              {snackbar.message}
            </Alert>
          </Snackbar>
        </Container>
      </Main>
    </Box>
  );
};

export default SummaryByDate;