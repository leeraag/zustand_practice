import type { FC, ReactNode } from "react";
import {DashboardLayout} from '@toolpad/core';

type TLayoutProps = {
    children: ReactNode;
}
const Layout: FC<TLayoutProps> = ({ children }) => (
    <DashboardLayout>
        {children}
    </DashboardLayout>
);

export { Layout };
