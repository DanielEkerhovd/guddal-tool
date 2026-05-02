import { createBrowserRouter } from 'react-router-dom'
import { ProtectedRoute } from '../components/auth/ProtectedRoute'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { LoginPage } from '../pages/LoginPage'
import { DashboardPage } from '../pages/DashboardPage'
import { KommisjonPage } from '../pages/KommisjonPage'
import { ImportSalesPage } from '../pages/ImportSalesPage'
import { SalesDataPage } from '../pages/SalesDataPage'
import { WorkHoursPage } from '../pages/WorkHoursPage'
import { EmployeeSettingsPage } from '../pages/EmployeeSettingsPage'

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { index: true, element: <DashboardPage /> },
          { path: 'kommisjon', element: <KommisjonPage /> },
          { path: 'import-sales', element: <ImportSalesPage /> },
          { path: 'sales-data', element: <SalesDataPage /> },
          { path: 'work-hours', element: <WorkHoursPage /> },
          { path: 'employee-settings', element: <EmployeeSettingsPage /> },
        ],
      },
    ],
  },
])
