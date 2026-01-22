import { type Navigation } from '@toolpad/core';
import AddBoxOutlinedIcon from '@mui/icons-material/AddBoxOutlined';
import ChecklistOutlinedIcon from '@mui/icons-material/ChecklistOutlined';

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
];