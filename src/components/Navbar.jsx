import React from "react";
import { AppBar, Avatar, Box, IconButton, Toolbar, Typography } from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

const formatDate = (date) => {
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const getInitials = (name) => {
  if (!name) return "";
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const Navbar = ({ userName = "Dr. Sarah Mitchell" }) => {
  return (
    <AppBar position="static" color="default" elevation={0} sx={{ borderBottom: 1, borderColor: "divider" }}>
      <Toolbar sx={{ justifyContent: "space-between", gap: 2, flexWrap: "wrap" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "primary.main",
              color: "primary.contrastText",
            }}
          >
            <SchoolIcon fontSize="small" />
          </Box>

          <Box>
            <Typography variant="h6" fontWeight={700} lineHeight={1}>
              EduAdmin
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Student Management System
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2}}>
          <Typography variant="body2" color="text.secondary" sx={{ borderRadius: 2, borderColor: "divider", bgcolor: "background.paper", px: 2, py: 0.5,  color: "text.secondary" }}>
            {formatDate(new Date())}
          </Typography>

          <IconButton
            size="small"
            sx={{
              px: 1,
              py: 0.5,
              borderRadius: 2,
              border: 1,
              borderColor: "divider",
              bgcolor: "background.paper",
            }}
          >
            <Avatar sx={{ width: 32, height: 32, bgcolor: "primary.main", fontSize: 13 }}>
              {getInitials(userName)}
            </Avatar>
            <Box sx={{ ml: 1, mr: 0.5, textAlign: "left" }}>
              <Typography variant="body2" fontWeight={600}>
                {userName}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Admin
              </Typography>
            </Box>
            <ArrowDropDownIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
