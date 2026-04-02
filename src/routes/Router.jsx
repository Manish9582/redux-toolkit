import { Route, Routes } from 'react-router-dom'
import { MainLayout } from '../MainLayout'
import { TodoHome } from '../todo/TodoHome'
import { CounterHome } from '../counter/CounterHome'
import { ThemeHome } from '../theme/ThemeHome'
import { ApiHome } from '../api-fetch/ApiHome'


export const RouterFile = () => {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<TodoHome />} />
                <Route path="/counter" element={<CounterHome />} />
                <Route path="/theme" element={<ThemeHome />} />
                <Route path="/api-fetch" element={<ApiHome />} />
            </Route>
        </Routes>
    )
}
