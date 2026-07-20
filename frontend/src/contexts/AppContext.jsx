// AppContext is now a thin re-export that wraps AuthProvider.
// It keeps the existing import in main.jsx working without any changes.
// All auth logic lives in AuthContext.jsx.

export { useAuth as useApp } from './AuthContext.jsx';
export { AuthProvider as default } from './AuthContext.jsx';  
