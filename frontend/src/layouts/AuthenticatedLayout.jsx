import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useApp } from '../contexts/AppContext';

function AuthenticatedLayout() {
  const { user } = useApp();

  return (
    <div className="app-workspace">
      <Sidebar user={user} />
      <div className="workspace-main">
        <header className="workspace-topbar">
          <div>
            <p className="eyebrow">VoyageSync workspace</p>
            <h1>Plan with calm confidence</h1>
          </div>
          <div className="workspace-badge">Premium travel OS</div>
        </header>
        <main className="workspace-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AuthenticatedLayout;
