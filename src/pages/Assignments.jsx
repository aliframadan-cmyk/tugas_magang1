import React from 'react';
import { Typography, Row, Col, Select, Button } from 'antd';
import {
    SearchOutlined,
    BellOutlined,
    DownOutlined,
    LeftOutlined,
    RightOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;

const assignmentsData = [
    { id: 1, title: 'Conducting User Resea...', course: 'User Research and Per...', dueDate: 'July 1, 2024', status: 'Done', submit: 'Submitted' },
    { id: 2, title: 'Competitive Analysis R...', course: 'Competitive Analysis in...', dueDate: 'July 25, 2024', status: 'Progress', submit: 'Upload' },
    { id: 3, title: 'Creating Wireframes', course: 'Wireframing and Protot...', dueDate: 'August 1, 2024', status: 'Progress', submit: 'Upload' },
    { id: 4, title: 'Usability Testing and F...', course: 'Usability Testing and It...', dueDate: 'August 22, 2024', status: 'Pending', submit: 'Upload' },
    { id: 5, title: 'Developing Visual Desi...', course: 'Visual Design and Bran...', dueDate: 'August 29, 2024', status: 'Pending', submit: 'Upload' },
    { id: 6, title: 'Creating a Design Syst...', course: 'Design Systems and C...', dueDate: 'September 5, 2024', status: 'Pending', submit: 'Upload' },
];

const getStatusStyle = (status) => {
    switch (status) {
        case 'Done':
            return { color: '#52c41a', bg: '#f6ffed', dot: '#52c41a' };
        case 'Progress':
            return { color: '#1890ff', bg: '#e6f7ff', dot: '#1890ff' };
        case 'Pending':
            return { color: '#ff4d4f', bg: '#fff2f0', dot: '#ff4d4f' };
        default:
            return { color: '#595959', bg: '#f5f5f5', dot: '#595959' };
    }
};

const Assignments = () => {
    return (
        <div style={{ padding: '32px', background: '#ffffff', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
            
            {/* HEADER SECTION (Global Layout) */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <div style={{ 
                    display: 'flex', alignItems: 'center', width: '380px', border: '1px solid #FF987A', 
                    borderRadius: '6px', padding: '8px 16px', background: '#fff' 
                }}>
                    <SearchOutlined style={{ color: '#FF5C00', fontSize: '18px', marginRight: '12px' }} />
                    <input placeholder="Search" style={{ border: 'none', outline: 'none', flex: 1, fontSize: '15px', color: '#1f1f1f', background: 'transparent' }} />
                    <div style={{ display: 'flex', gap: '6px' }}>
                        <div style={{ background: '#FFF0E6', color: '#FF5C00', padding: '2px 6px', borderRadius: '4px', fontSize: '13px', fontWeight: 600 }}>⌘</div>
                        <div style={{ background: '#FFF0E6', color: '#FF5C00', padding: '2px 6px', borderRadius: '4px', fontSize: '13px', fontWeight: 600 }}>F</div>
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                    <div style={{ 
                        width: '42px', height: '42px', border: '1px solid #f0f0f0', borderRadius: '10px', 
                        display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', cursor: 'pointer'
                    }}>
                        <BellOutlined style={{ fontSize: '20px', color: '#595959' }} />
                        <div style={{ position: 'absolute', top: '10px', right: '10px', width: '6px', height: '6px', background: '#ff4d4f', borderRadius: '50%', border: '1px solid #fff' }}></div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                        <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Harsh&backgroundColor=f0f0f0" alt="avatar" style={{ width: '42px', height: '42px', borderRadius: '50%', background: '#f5f5f5', objectFit: 'cover' }} />
                        <Text style={{ fontWeight: 600, fontSize: '15px' }}>Harsh</Text>
                        <DownOutlined style={{ fontSize: '12px', color: '#1f1f1f', fontWeight: 'bold' }} />
                    </div>
                </div>
            </div>

            {/* PAGE TITLE & FILTER BAR */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
                <div>
                    <Title level={2} style={{ margin: 0, fontWeight: 700, color: '#1a1a2e', fontSize: '32px' }}>Assignments</Title>
                    <Text type="secondary" style={{ fontSize: '16px' }}>View and manage your course assignments</Text>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <Button icon={<SearchOutlined style={{ fontSize: '18px', fontWeight: 700 }} />} size="large" style={{ borderRadius: '12px', width: '45px', height: '45px', borderColor: '#e8e8e8', display: 'flex', alignItems: 'center', justifyContent: 'center' }} />
                    <Text style={{ fontSize: '15px', color: '#8c8c8c' }}>
                        Filter by <span style={{ color: '#ff5c00', cursor: 'pointer' }}>dates</span> | <span style={{ color: '#ff5c00', cursor: 'pointer' }}>Status</span>
                    </Text>
                </div>
            </div>

            {/* CUSTOM LIST TABLE */}
            <div>
                {/* Table Header Row */}
                <div style={{ display: 'flex', padding: '16px 24px', background: '#fafafa', borderRadius: '8px', border: '1px solid #e8e8e8', marginBottom: '16px' }}>
                    <div style={{ flex: 2.2, fontWeight: 700, color: '#8c8c8c', fontSize: '13px' }}>Assignment Title</div>
                    <div style={{ flex: 2, fontWeight: 700, color: '#8c8c8c', fontSize: '13px' }}>Course/lessons</div>
                    <div style={{ flex: 1.5, fontWeight: 700, color: '#8c8c8c', fontSize: '13px' }}>Due Date</div>
                    <div style={{ flex: 1, fontWeight: 700, color: '#8c8c8c', fontSize: '13px' }}>Status</div>
                    <div style={{ flex: 1, fontWeight: 700, color: '#8c8c8c', fontSize: '13px', textAlign: 'center' }}>Submit</div>
                </div>

                {/* Table Data Rows */}
                {assignmentsData.map(item => {
                    const statusStyle = getStatusStyle(item.status);
                    return (
                        <div key={item.id} style={{ display: 'flex', alignItems: 'center', padding: '18px 24px', background: '#fff', borderRadius: '8px', border: '1px solid #e8e8e8', marginBottom: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.01)' }}>
                            <div style={{ flex: 2.2, fontWeight: 600, color: '#1a1a2e', fontSize: '14px' }}>{item.title}</div>
                            <div style={{ flex: 2, color: '#8c8c8c', fontSize: '14px' }}>{item.course}</div>
                            <div style={{ flex: 1.5, color: '#595959', fontSize: '14px' }}>{item.dueDate}</div>
                            <div style={{ flex: 1 }}>
                                <span style={{ 
                                    background: statusStyle.bg, 
                                    color: statusStyle.color, 
                                    padding: '4px 12px', 
                                    borderRadius: '20px', 
                                    fontSize: '12px', 
                                    fontWeight: 600,
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '6px'
                                }}>
                                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: statusStyle.dot }}></div>    
                                    {item.status}
                                </span>
                            </div>
                            <div style={{ flex: 1, textAlign: 'center' }}>
                                <span style={{ 
                                    fontWeight: item.submit === 'Submitted' ? 700 : 500, 
                                    color: item.submit === 'Submitted' ? '#d9d9d9' : '#8c8c8c',
                                    cursor: item.submit === 'Upload' ? 'pointer' : 'default',
                                    fontSize: '14px'
                                }}>
                                    {item.submit}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* LOWER PAGINATION */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Text style={{ fontWeight: 600, fontSize: '14px', color: '#1a1a2e' }}>Show</Text>
                    <Select defaultValue="10" style={{ width: 70 }} options={[{ value: '10', label: '10' }]} />
                    <Text style={{ fontWeight: 600, fontSize: '14px', color: '#1a1a2e' }}>Row</Text>
                </div>
                
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '4px', background: '#fafafa', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d9d9d9', cursor: 'not-allowed' }}>
                        <LeftOutlined style={{ fontSize: '12px' }} />
                    </div>
                    <div style={{ width: '32px', height: '32px', borderRadius: '4px', background: '#ff5c00', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold' }}>
                        1
                    </div>
                    {[2, 3, 4, 5, '...', 10].map((page, idx) => (
                        <div key={idx} style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1a1a2e', fontWeight: 600, cursor: 'pointer' }}>
                            {page}
                        </div>
                    ))}
                    <div style={{ width: '32px', height: '32px', borderRadius: '4px', background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1a1a2e', cursor: 'pointer' }}>
                        <RightOutlined style={{ fontSize: '12px' }} />
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Assignments;