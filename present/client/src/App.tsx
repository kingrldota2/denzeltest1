// Файл: A:\present\client\src\App.tsx

import Home from "@/pages/Home";
import NotFound from "@/pages/NotFound";
import Presentation from "@/pages/Presentation"; // 1. Импортируем новую страницу
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/presentation" component={Presentation} /> {/* 2. Добавляем новый маршрут */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <Router />
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
