import React from 'react';
import { Layout, Menu, Button, ConfigProvider, Typography, Dropdown } from 'antd';
import {
  DashboardOutlined,
  BookOutlined,
  CalendarOutlined,
  VideoCameraOutlined,
  FileTextOutlined,
  MessageOutlined,
  FolderOpenOutlined,
  DownloadOutlined,
  TeamOutlined,
  ReadOutlined,
  SettingOutlined,
  LogoutOutlined,
  SearchOutlined,
  BellOutlined,
  DownOutlined,
  UserSwitchOutlined
} from '@ant-design/icons';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';

// Import halaman
import Dashboard from './pages/Dashboard';
import Assignments from './pages/Assignments';
import Schedule from './pages/Schedule';
import Recordings from './pages/Recordings';
import Notes from './pages/Notes';
import Login from './pages/Login';
import Discussions from './pages/Discussions';
import Resources from './pages/Resources';
import Downloads from './pages/Downloads';
import Classes from './pages/Classes';
import Courses from './pages/Courses';   // <-- Import Halaman Baru
import Settings from './pages/Settings'; // <-- Import Halaman Baru

const { Sider, Content } = Layout;
const { Text } = Typography;

const AppLayout = ({ children }) => {
  const location = useLocation();

  if (!localStorage.getItem('isLoggedIn')) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
  };

  const profileMenuItems = [
    {
      key: 'switch',
      icon: <UserSwitchOutlined />,
      label: <Link to="/login" onClick={handleLogout} style={{ color: 'inherit' }}>Switch Account</Link>,
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      danger: true,
      label: <Link to="/login" onClick={handleLogout} style={{ color: 'inherit' }}>Logout</Link>,
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh', background: '#f8f9fa' }}>
      <Sider
        theme="light"
        width={240}
        style={{
          position: 'fixed', height: '100vh', left: 0, zIndex: 100,
          borderRight: '1px solid #f0f0f0', overflowY: 'auto'
        }}
      >
        <div style={{ padding: '24px', fontSize: '22px', fontWeight: 'bold', color: '#ff5c00', letterSpacing: '1px' }}>
          DESIGNO
        </div>
        
        <ConfigProvider
          theme={{
            components: {
              Menu: {
                itemSelectedBg: '#FFF0E6',
                itemSelectedColor: '#FF5C00',
                itemHoverBg: '#FAFAFA',
                itemColor: '#595959',
                itemHoverColor: '#1f1f1f',
                itemBorderRadius: 12,
                activeBarBorderWidth: 0,
                itemMarginInline: 12,
                itemMarginBottom: 8,
              },
            },
          }}
        >
          <Menu mode="inline" selectedKeys={[location.pathname]} style={{ borderRight: 0, fontWeight: 500 }}>
            <Menu.Item key="/" icon={<DashboardOutlined style={{ fontSize: '18px' }}/>}><Link to="/">Dashboard</Link></Menu.Item>
            <Menu.Item key="/assignments" icon={<BookOutlined style={{ fontSize: '18px' }}/>}><Link to="/assignments">Assignments</Link></Menu.Item>
            <Menu.Item key="/schedule" icon={<CalendarOutlined style={{ fontSize: '18px' }}/>}><Link to="/schedule">Schedule</Link></Menu.Item>
            <Menu.Item key="/recordings" icon={<VideoCameraOutlined style={{ fontSize: '18px' }}/>}><Link to="/recordings">Recordings</Link></Menu.Item>
            <Menu.Item key="/discussions" icon={<MessageOutlined style={{ fontSize: '18px' }}/>}><Link to="/discussions">Discussions</Link></Menu.Item>
            <Menu.Item key="/resources" icon={<FolderOpenOutlined style={{ fontSize: '18px' }}/>}><Link to="/resources">Resources</Link></Menu.Item>
            <Menu.Item key="/downloads" icon={<DownloadOutlined style={{ fontSize: '18px' }}/>}><Link to="/downloads">Downloads</Link></Menu.Item>
            <Menu.Item key="/classes" icon={<TeamOutlined style={{ fontSize: '18px' }}/>}><Link to="/classes">Classes</Link></Menu.Item>

            <Menu.Item key="/courses" icon={<ReadOutlined style={{ fontSize: '18px' }}/>}><Link to="/courses">Courses</Link></Menu.Item>
            <Menu.Item key="/settings" icon={<SettingOutlined style={{ fontSize: '18px' }}/>}><Link to="/settings">Settings</Link></Menu.Item>

            <Menu.Item key="/notes" icon={<FileTextOutlined style={{ fontSize: '18px' }}/>}><Link to="/notes">Notes</Link></Menu.Item>
          </Menu>
        </ConfigProvider>


      </Sider>

      <Layout style={{ marginLeft: 240, background: '#ffffff' }}>
        {/* GLOBAL HEADER SECTION */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '32px 32px 12px 32px' }}>
            {/* Search Bar */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                width: '380px',
                border: '1px solid #FF987A',
                borderRadius: '6px',
                padding: '8px 16px',
                background: '#fff'
            }}>
                <SearchOutlined style={{ color: '#FF5C00', fontSize: '18px', marginRight: '12px' }} />
                <input
                    placeholder="Search"
                    style={{
                        border: 'none',
                        outline: 'none',
                        flex: 1,
                        fontSize: '15px',
                        color: '#1f1f1f',
                        background: 'transparent'
                    }}
                />
                <div style={{ display: 'flex', gap: '6px' }}>
                    <div style={{ background: '#FFF0E6', color: '#FF5C00', padding: '2px 6px', borderRadius: '4px', fontSize: '13px', fontWeight: 600 }}>⌘</div>
                    <div style={{ background: '#FFF0E6', color: '#FF5C00', padding: '2px 6px', borderRadius: '4px', fontSize: '13px', fontWeight: 600 }}>F</div>
                </div>
            </div>

            {/* Profile Utilities */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                {/* Notification */}
                <div style={{
                    width: '42px',
                    height: '42px',
                    border: '1px solid #f0f0f0',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    cursor: 'pointer'
                }}>
                    <BellOutlined style={{ fontSize: '20px', color: '#595959' }} />
                    <div style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        width: '6px',
                        height: '6px',
                        background: '#ff4d4f',
                        borderRadius: '50%',
                        border: '1px solid #fff'
                    }}></div>
                </div>

                {/* Profile Dropdown */}
                <Dropdown menu={{ items: profileMenuItems }} trigger={['click']} placement="bottomRight">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                        <img
                            src="https://api.dicebear.com/7.x/bottts/svg?seed=Harsh&backgroundColor=f0f0f0"
                            alt="avatar"
                            style={{ width: '42px', height: '42px', borderRadius: '50%', background: '#f5f5f5', objectFit: 'cover' }}
                        />
                        <Text style={{ fontWeight: 600, fontSize: '15px' }}>Alif Ramadan</Text>
                        <DownOutlined style={{ fontSize: '12px', color: '#1f1f1f', fontWeight: 'bold' }} />
                    </div>
                </Dropdown>
            </div>
        </div>

        <Content style={{ minHeight: 'calc(100vh - 86px)', background: '#ffffff', padding: '0px' }}>
          {children}
        </Content>
      </Layout>
    </Layout>
  );
};

const App = () => (
  <Router>
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<AppLayout><Dashboard /></AppLayout>} />
      <Route path="/assignments" element={<AppLayout><Assignments /></AppLayout>} />
      <Route path="/schedule" element={<AppLayout><Schedule /></AppLayout>} />
      <Route path="/recordings" element={<AppLayout><Recordings /></AppLayout>} />
      <Route path="/discussions" element={<AppLayout><Discussions /></AppLayout>} />
      <Route path="/resources" element={<AppLayout><Resources /></AppLayout>} />
      <Route path="/downloads" element={<AppLayout><Downloads /></AppLayout>} />
      <Route path="/classes" element={<AppLayout><Classes /></AppLayout>} />
      <Route path="/courses" element={<AppLayout><Courses /></AppLayout>} />     {/* <-- Route Baru */}
      <Route path="/settings" element={<AppLayout><Settings /></AppLayout>} />   {/* <-- Route Baru */}
      <Route path="/notes" element={<AppLayout><Notes /></AppLayout>} />
    </Routes>
  </Router>
);

export default App;