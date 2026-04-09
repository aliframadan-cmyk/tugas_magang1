import React from 'react';
import { Card, Typography, Input, Button, Avatar } from 'antd';
import { MessageOutlined, SendOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const Discussions = () => {
    return (
        <div style={{ padding: '32px', background: '#ffffff', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
            <div style={{ marginBottom: '32px' }}>
                <Title level={2} style={{ margin: 0, fontWeight: 700 }}><MessageOutlined style={{ marginRight: 12, color: '#ff5c00' }} />Discussions</Title>
                <Text type="secondary" style={{ fontSize: '16px' }}>Join the conversation with your peers.</Text>
            </div>

            <Card bordered style={{ borderRadius: '12px', borderColor: '#e8e8e8', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                <div style={{ display: 'flex', gap: '16px', padding: '16px', borderRadius: '12px', background: '#fdfdfd', border: '1px solid #f0f0f0' }}>
                    <Avatar style={{ backgroundColor: '#ff5c00', verticalAlign: 'middle', fontWeight: 'bold' }} size="large">AR</Avatar>
                    <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                            <Text style={{ fontWeight: 600, fontSize: '15px' }}>Alif Ramadan</Text>
                            <Text type="secondary" style={{ fontSize: '12px' }}>12:45 PM</Text>
                        </div>
                        <Text style={{ color: '#595959' }}>Gimana progress dashboard Designo untuk bagian mobile?</Text>
                    </div>
                </div>

                <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
                    <Input 
                        placeholder="Tulis diskusi baru..." 
                        size="large" 
                        style={{ borderRadius: '8px', background: '#FAFAFA', border: '1px solid #f0f0f0' }} 
                    />
                    <Button 
                        type="primary" 
                        size="large" 
                        icon={<SendOutlined />} 
                        style={{ background: '#ff5c00', border: 'none', borderRadius: '8px', fontWeight: 600, padding: '0 24px' }}
                    >
                        Kirim
                    </Button>
                </div>
            </Card>
        </div>
    );
};

export default Discussions;