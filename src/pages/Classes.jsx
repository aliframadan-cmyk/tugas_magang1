import React from 'react';
import { Card, Col, Row, Avatar, Tag, Progress, Typography, Button } from 'antd';
import { UserOutlined, TeamOutlined, RightOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const Classes = () => {
    const classesData = [
        {
            id: 1,
            title: 'UI/UX Design Masterclass',
            instructor: 'Sarah Johnson',
            progress: 75,
            totalStudents: 120,
            status: 'Ongoing',
            color: '#1890ff'
        },
        {
            id: 2,
            title: 'Advanced React Development',
            instructor: 'Alif Ramadan',
            progress: 40,
            totalStudents: 85,
            status: 'New',
            color: '#52c41a'
        }
    ];

    return (
        <div style={{ padding: '32px', background: '#ffffff', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
            <div style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <Title level={2} style={{ margin: 0, fontWeight: 700 }}><TeamOutlined style={{ marginRight: 12, color: '#ff5c00' }} />Your Classes</Title>
                    <Text type="secondary" style={{ fontSize: '16px' }}>Track your ongoing and new classes.</Text>
                </div>
                <Button type="primary" style={{ background: '#ff5c00', border: 'none', borderRadius: '8px', fontWeight: 600 }}>Explore New</Button>
            </div>
            
            <Row gutter={[24, 24]}>
                {classesData.map((item) => (
                    <Col xs={24} sm={12} md={8} key={item.id}>
                        <Card
                            hoverable
                            style={{ borderRadius: '16px', border: '1px solid #e8e8e8', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}
                            bodyStyle={{ padding: '20px' }}
                            cover={
                                <div style={{ height: '120px', background: `linear-gradient(45deg, ${item.color}, #ffffff)`, borderRadius: '16px 16px 0 0', position: 'relative' }}>
                                    <Tag color={item.status === 'New' ? 'green' : 'orange'} style={{ position: 'absolute', top: 16, right: 16, border: 'none', fontWeight: 600, borderRadius: '6px' }}>{item.status}</Tag>
                                </div>
                            }
                        >
                            <div style={{ marginBottom: '16px' }}>
                                <Title level={5} style={{ margin: 0, fontWeight: 700, fontSize: '16px' }}>{item.title}</Title>
                                <div style={{ display: 'flex', alignItems: 'center', marginTop: '8px' }}>
                                    <Avatar icon={<UserOutlined />} size="small" style={{ backgroundColor: '#f0f0f0', color: '#8c8c8c' }} />
                                    <Text type="secondary" style={{ marginLeft: '8px', fontSize: '13px' }}>{item.instructor}</Text>
                                </div>
                            </div>
                            
                            <div style={{ marginTop: 'auto' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                    <Text style={{ fontSize: '12px', fontWeight: 600, color: '#595959' }}>Progress</Text>
                                    <Text style={{ fontSize: '12px', fontWeight: 600, color: '#ff5c00' }}>{item.progress}%</Text>
                                </div>
                                <Progress percent={item.progress} showInfo={false} strokeColor="#ff5c00" trailColor="#ffe8d9" size="small" />
                            </div>
                            
                            <div style={{ marginTop: '20px', textAlign: 'right' }}>
                                <Button type="text" style={{ color: '#ff5c00', fontWeight: 600, padding: 0 }}>Continue <RightOutlined style={{ fontSize: '10px' }} /></Button>
                            </div>
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default Classes;