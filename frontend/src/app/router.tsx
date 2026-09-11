import { createBrowserRouter } from 'react-router'
import HomePage from '../pages/home/HomePage'
import BakerySearchPage from '../pages/bakery-search/BakerySearchPage'
import RootLayout from './layouts/RootLayout'

export const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout/>,
        children: [
            {
                index: true,
                element: <HomePage/>
            },
            {
                path: 'bakery-search',
                element: <BakerySearchPage/>
            }
        ]
    },
])