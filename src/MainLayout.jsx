import { Outlet } from "react-router-dom"
import { Fotter } from "./components/Fotter"
import { Header } from "./components/Header"


export const MainLayout = () => {
    return (
        <div>
            <Header />
            <div className="mt-4 h-[65vh] overflow-y-auto">
                <Outlet />
            </div>
            <Fotter />
        </div>
    )
}
