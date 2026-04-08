import React from 'react';
import { Layout, Menu, Button } from 'antd';
import {
  DashboardOutlined,
  BookOutlined,
  CalendarOutlined,
  VideoCameraOutlined,
  FileTextOutlined,
  LogoutOutlined
} from '@ant-design/icons';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';

// Import halaman
import Dashboard from './pages/Dashboard';
import Assignments from './pages/Assignments';
import Schedule from './pages/Schedule';
import Recordings from './pages/Recordings';
import Notes from './pages/Notes';
import Login from './pages/Login'; // <-- Import halaman Login

const { Sider, Content } = Layout;

// AppLayout membungkus halaman-halaman yang membutuhkan Sidebar
const AppLayout = ({ children }) => {
  const location = useLocation();

  return (
    <Layout style={{ minHeight: '100vh', background: '#f8f9fa' }}>
      <Sider theme="light" width={240} style={{ position: 'fixed', height: '100vh', left: 0, zIndex: 100, borderRight: '1px solid #f0f0f0' }}>
        <div style={{ padding: '24px', fontSize: '22px', fontWeight: 'bold', color: '#ff5c00', letterSpacing: '1px' }}>
          DESIGNO
        </div>
        <Menu mode="inline" selectedKeys={[location.pathname]} style={{ borderRight: 0 }}>
          <Menu.Item key="/" icon={<DashboardOutlined />}>
            <Link to="/">Dashboard</Link>
          </Menu.Item>
          <Menu.Item key="/assignments" icon={<BookOutlined />}>
            <Link to="/assignments">Assignments</Link>
          </Menu.Item>
          <Menu.Item key="/schedule" icon={<CalendarOutlined />}>
            <Link to="/schedule">Schedule</Link>
          </Menu.Item>
          <Menu.Item key="/recordings" icon={<VideoCameraOutlined />}>
            <Link to="/recordings">Recordings</Link>
          </Menu.Item>
          <Menu.Item key="/notes" icon={<FileTextOutlined />}>
            <Link to="/notes">Notes</Link>
          </Menu.Item>
        </Menu>

        <div style={{ position: 'absolute', bottom: '24px', width: '100%', padding: '0 24px' }}>
          <Link to="/login">
            <Button type="text" danger block icon={<LogoutOutlined />} style={{ textAlign: 'left', fontWeight: 600, paddingLeft: '8px' }}>
              Logout
            </Button>
          </Link>
        </div>
      </Sider>

      <Layout style={{ marginLeft: 240 }}>
        <Content style={{ minHeight: '280px', background: '#ffffff' }}>
          {children}
        </Content>
      </Layout>
    </Layout>
  );
};

const App = () => (
  <Router>
    <Routes>
      {/* Route Publik: Halaman Login (Tanpa Sidebar) */}
      <Route path="/login" element={<Login />} />

      {/* Route Privat: Dibungkus dengan AppLayout (Tampil Sidebar) */}
      <Route path="/" element={<AppLayout><Dashboard /></AppLayout>} />
      <Route path="/assignments" element={<AppLayout><Assignments /></AppLayout>} />
      <Route path="/schedule" element={<AppLayout><Schedule /></AppLayout>} />
      <Route path="/recordings" element={<AppLayout><Recordings /></AppLayout>} />
      <Route path="/notes" element={<AppLayout><Notes /></AppLayout>} />
    </Routes>
  </Router>
);

export default App;