import { AppRouter } from './routes/AppRouter.jsx'
import { useEffect } from "react";
import { registerForegroundMessaging } from "./services/messaging.js";

function App() {
  useEffect(() => {
    registerForegroundMessaging(() => {
      // Hook for in-app notifications.
    }).catch(() => null);
  }, []);

  return <AppRouter />
}

export default App
