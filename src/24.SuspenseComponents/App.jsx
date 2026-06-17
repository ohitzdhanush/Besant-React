import React, { lazy, Suspense } from "react"; // Added Suspense to the imports
import { BrowserRouter, Routes, Route } from "react-router-dom";
// Note: Ensure Skeleton is imported if it's a separate component
// import Skeleton from "./Skeleton"; 

const App = () => {
    const Home = lazy(() => import('./Home'));
    const About = lazy(() => import('./About'));

    return (
        <div>
            <BrowserRouter>
                <Routes>
                    <Route path='/' element={
                        <Suspense fallback={<div>Loading...</div>}>
                            <Home />
                        </Suspense>
                    } />
                    <Route path='/about' element={
                        <Suspense fallback={<h1>Loading...</h1>}>
                            <About />
                        </Suspense>
                    } />
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;