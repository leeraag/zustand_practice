import { type Navigation } from '@toolpad/core';
import AddBoxOutlinedIcon from '@mui/icons-material/AddBoxOutlined';
import ChecklistOutlinedIcon from '@mui/icons-material/ChecklistOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';

export const NAVIGATION: Navigation = [
  {
    segment: "counter",
    title: "Counter",
    icon: <AddBoxOutlinedIcon />,
  },
  {
    segment: "todos",
    title: "Todos",
    icon: <ChecklistOutlinedIcon />,
  },
  {
    segment: "pomodoro",
    title: "Pomodoro",
    icon: <AccessTimeOutlinedIcon />,
  },
];