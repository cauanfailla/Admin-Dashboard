import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useUser } from './context'
import LandingPage from './pages/landingpage/LandingPage'
import LoginPage from './pages/auth/Login'
import RegisterPage from './pages/auth/Register'
import Dashboard from './pages/dashboard/Dashboard'
import ListPage from './pages/dashboard/employee/List'
import EmployeeViewPage from './pages/dashboard/employee/View'
import ManagePage from './pages/dashboard/employee/Manage'
import CalendarPage from './pages/dashboard/Calendar'
import RolePage from "./pages/dashboard/Role"
import CompanyViewPage from './pages/dashboard/company/View'
import EditPage from './pages/dashboard/company/Edit'
import HelpPage from './pages/dashboard/Help'
import SettingsPage from './pages/dashboard/Settings'
import NotFound from './pages/NotFound'
import ErrorPage from './pages/Error'
import Playground from './pages/Playground'
import DashboardLayout from './layouts/DashboardLayout'
import AuthLayout from './layouts/AuthLayout'

function PrivateRoute({children}) {
    const {user, loading} = useUser()
    if (loading) return
    return user ? children : <NotFound/>
}

export default function RoutesM() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<LandingPage/>}/>

                <Route element={<AuthLayout/>}>
                    <Route path="/login" element={<LoginPage/>}/> 
                    <Route path="/register" element={<RegisterPage/>}/>
                </Route>
                
                <Route element={<DashboardLayout/>}>
                    <Route path="/dashboard" element={<PrivateRoute><Dashboard/></PrivateRoute> }/>
                    <Route path="/employee" element={<PrivateRoute><ListPage/></PrivateRoute>}/>
                    <Route path="employee/manage/:id?/:mode?" element={<PrivateRoute><ManagePage/></PrivateRoute>}/>
                    <Route path="/employee/view/:id/:mode?" element={<PrivateRoute><EmployeeViewPage/></PrivateRoute>}/>
                    <Route path="/calendar" element={<PrivateRoute><CalendarPage/></PrivateRoute>}/>
                    <Route path="/role/:mode?" element={<PrivateRoute><RolePage/></PrivateRoute>}/>
                    <Route path="/company/:mode?" element={<PrivateRoute><CompanyViewPage/></PrivateRoute>}/>
                    <Route path="/company/edit" element={<PrivateRoute><EditPage/></PrivateRoute>}/>
                    <Route path="/help" element={<PrivateRoute><HelpPage/></PrivateRoute>}/>
                    <Route path="/settings" element={<PrivateRoute><SettingsPage/></PrivateRoute>}/>
                </Route>
                {import.meta.env.DEV && (
                    <Route path="/playground" element={<Playground />} />
                )}
                <Route path="/error" element={<ErrorPage/>}/>
                <Route path="*" element={<NotFound />}/>
            </Routes>

             
        </BrowserRouter>
    )
}