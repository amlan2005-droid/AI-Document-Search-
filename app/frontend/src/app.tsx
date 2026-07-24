import { BrowserRouter, Routes, Route } from "react-router-dom";

import AppLayout from "./components/AppLayout";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Insights from "./pages/Insights";
import Chat from "./pages/Chat";
import Summary from "./pages/Summary";
import Actions from "./pages/Actions";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<AppLayout />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/upload" element={<Upload />} />
                    <Route path="/insights" element={<Insights />} />
                    <Route path="/chat" element={<Chat />} />
                    <Route path="/summary" element={<Summary />} />
                    <Route path="/actions" element={<Actions />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;