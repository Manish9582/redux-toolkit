import { Outlet } from "react-router-dom"
import { Fotter } from "./components/Fotter"
import { Header } from "./components/Header"


export const MainLayout = () => {
    return (
        <div>
            <Header />
            <Outlet />
            <Fotter />
        </div>
    )
}
