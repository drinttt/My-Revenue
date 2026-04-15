import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  IconButton,
  Box
} from "@mui/material";

import {
  Dashboard,
  ExpandLess,
  ExpandMore,
  Paid,
  Add,
  ListAlt,
  Menu
} from "@mui/icons-material";

const drawerWidth = 260;
const collapsedWidth = 70;

export default function Sidebar() {
  const [openSalary, setOpenSalary] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: collapsed ? collapsedWidth : drawerWidth,
        flexShrink: 0,
        whiteSpace: "nowrap",
        transition: "width 0.3s",
        "& .MuiDrawer-paper": {
          width: collapsed ? collapsedWidth : drawerWidth,
          overflowX: "hidden",
          transition: "width 0.3s",
          backgroundColor: "#1a2035",
          color: "#fff"
        }
      }}
    >
      {/* ปุ่มยุบ/ขยาย */}
      <Box sx={{ display: "flex", justifyContent: collapsed ? "center" : "flex-end", p: 1 }}>
        <IconButton onClick={() => setCollapsed(!collapsed)} sx={{ color: "#fff" }}>
          <Menu />
        </IconButton>
      </Box>

      <List>

        {/* Dashboard */}
        <ListItemButton>
          <ListItemIcon sx={{ color: "#fff", minWidth: 0, mr: collapsed ? 0 : 2, justifyContent: "center" }}>
            <Dashboard />
          </ListItemIcon>
          {!collapsed && <ListItemText primary="Dashboard" />}
        </ListItemButton>

        {/* ================================================================================== */}
        {/* Salary */}
        <ListItemButton onClick={() => setOpenSalary(!openSalary)}>
          <ListItemIcon sx={{ color: "#fff", minWidth: 0, mr: collapsed ? 0 : 2, justifyContent: "center" }}>
            <Paid />
          </ListItemIcon>
          {!collapsed && <ListItemText primary="Salary" />}
          {!collapsed && (openSalary ? <ExpandLess /> : <ExpandMore />)}
        </ListItemButton>

        {!collapsed && (
          <Collapse in={openSalary} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>

              {/* <ListItemButton sx={{ pl: 4 }}>
                <ListItemIcon sx={{ color: "#fff" }}>
                  <Add />
                </ListItemIcon>
                <ListItemText primary="Add Salary" />
              </ListItemButton> */}

              {/* <ListItemButton sx={{ pl: 4 }}>
                <ListItemIcon sx={{ color: "#fff" }}>
                  <ListAlt />
                </ListItemIcon>
                <ListItemText primary="Salary List" />
              </ListItemButton> */}
              
              <ListItemButton 
                sx={{ pl: 4 }} 
                onClick={() => navigate("/salary-list")}
              >
                <ListItemIcon sx={{ color: "#fff" }}>
                  <ListAlt />
                </ListItemIcon>
                <ListItemText primary="Salary List" />
              </ListItemButton>
            </List>
          </Collapse>
        )}

      </List>
    </Drawer>
  );
}