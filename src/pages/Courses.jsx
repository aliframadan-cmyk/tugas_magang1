import React from 'react';
import { Card, Typography, List, Button, Tag, Space } from 'antd';
import { ReadOutlined, RightOutlined, ClockCircleOutlined, BookOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const data = [
    { title: 'Graphic Design Fundamentals', duration: '12 Hours', lessons: '24 Lessons', tag: 'Beginner', color: 'blue' },
    { title: 'Motion Graphics with After Effects', duration: '18 Hours', lessons: '30 Lessons', tag: 'Advanced', color: 'purple' },
    { title: 'Brand Identity Design', duration: '10 Hours', lessons: '15 Lessons', tag: 'Intermediate', color: 'cyan' },
];

const Courses = () => (
    <div style={{ padding: '32px', background: '#ffffff', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
        <div style={{ marginBottom: '32px' }}>
            <Title level={2} style={{ margin: 0, fontWeight: 700 }}><ReadOutlined style={{ marginRight: 12, color: '#ff5c00' }} />Available Courses</Title>
            <Text type="secondary" style={{ fontSize: '16px' }}>Discover new skills and elevate your design career.</Text>
        </div>

        <List
            grid={{ gutter: 24, column: 1 }}
            dataSource={data}
            renderItem={(item) => (
                <List.Item>
                    <Card style={{ borderRadius: '12px', borderColor: '#e8e8e8', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }} bodyStyle={{ padding: '24px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                                    <div style={{ width: '48px', height: '48px', background: '#FAFAFA', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #f0f0f0' }}>
                                        <ReadOutlined style={{ fontSize: '24px', color: '#1f1f1f' }} />
                                    </div>
                                    <Title level={4} style={{ margin: 0, fontWeight: 700 }}>{item.title}</Title>
                                    <Tag color={item.color} style={{ border: 'none', borderRadius: '4px', fontWeight: 600 }}>{item.tag}</Tag>
                                </div>
                                <Space size={24}>
                                    <Space size={6}><ClockCircleOutlined style={{ color: '#8c8c8c' }} /><Text type="secondary">{item.duration}</Text></Space>
                                    <Space size={6}><BookOutlined style={{ color: '#8c8c8c' }} /><Text type="secondary">{item.lessons}</Text></Space>
                                </Space>
                            </div>
                            <Button type="primary" style={{ background: '#ff5c00', border: 'none', borderRadius: '8px', fontWeight: 600, padding: '0 24px', height: '40px' }}>
                                Start Course <RightOutlined style={{ fontSize: '12px' }} />
                            </Button>
                        </div>
                    </Card>
                </List.Item>
            )}
        />
    </div>
);

export default Courses;