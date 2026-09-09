import { Outlet } from "react-router";

function RootLayout() {
    return(
        <>
            <header>Crumbly</header>

            <main>
                <Outlet/>
            </main>

            <footer>footer</footer>
        </>
    )
}

export default RootLayout