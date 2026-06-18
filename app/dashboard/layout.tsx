import React from 'react'
import { Button } from '@/components/ui/button'

type DashboardLayoutProps = {
    children: React.ReactNode
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
    return (
        <div>
            <h1>Dashboard Layout</h1>
            <Button variant="default">
                Click Me!
            </Button>
            {children}
        </div>
    )
}

export default DashboardLayout