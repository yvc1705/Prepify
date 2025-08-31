import React, { ReactNode } from 'react'
import AppHeader from './_components/AppHeader'

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <div>
        <AppHeader/>
        {children}
        </div>
  )
}

export default DashboardLayout