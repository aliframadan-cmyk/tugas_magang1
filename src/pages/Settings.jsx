import React from 'react';
import { Card, Form, Input, Button, Avatar, Divider, Typography } from 'antd';
import { UserOutlined, SettingOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const Settings = () => (
    <div style={{ padding: '32px', background: '#ffffff', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
        <div style={{ marginBottom: '32px' }}>
            <Title level={2} style={{ margin: 0, fontWeight: 700 }}><SettingOutlined style={{ marginRight: 12, color: '#ff5c00' }} />Account Settings</Title>
            <Text type="secondary" style={{ fontSize: '16px' }}>Manage your profile and preferences.</Text>
        </div>

        <Card bordered style={{ borderRadius: '12px', borderColor: '#e8e8e8', boxShadow: '0 2px 8px rgba(0,0,0,0.02)', maxWidth: '800px' }} bodyStyle={{ padding: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '40px' }}>
                <Avatar size={72} src="https://api.dicebear.com/7.x/bottts/svg?seed=Harsh&backgroundColor=f0f0f0" style={{ backgroundColor: '#f5f5f5' }} />
                <div style={{ marginLeft: '24px' }}>
                    <Title level={4} style={{ margin: 0, fontWeight: 700 }}>Alif Ramadan</Title>
                    <Text type="secondary" style={{ fontSize: '15px' }}>aliframadan-cmyk</Text>
                </div>
                <Button type="default" style={{ marginLeft: 'auto', borderRadius: '8px', fontWeight: 600 }}>Change Avatar</Button>
            </div>

            <Form layout="vertical" size="large">
                <Form.Item label={<Text style={{ fontWeight: 600 }}>Full Name</Text>}>
                    <Input placeholder="Alif Ramadan" defaultValue="Alif Ramadan" style={{ borderRadius: '8px' }} />
                </Form.Item>
                <Form.Item label={<Text style={{ fontWeight: 600 }}>Email Address</Text>}>
                    <Input placeholder="alif@example.com" defaultValue="alif@example.com" style={{ borderRadius: '8px' }} />
                </Form.Item>
                <Form.Item label={<Text style={{ fontWeight: 600 }}>New Password</Text>}>
                    <Input.Password placeholder="Enter new password" style={{ borderRadius: '8px' }} />
                </Form.Item>
                
                <Divider style={{ margin: '32px 0' }} />
                
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px' }}>
                    <Button type="default" style={{ borderRadius: '8px', fontWeight: 600, padding: '0 24px' }}>
                        Cancel
                    </Button>
                    <Button type="primary" style={{ background: '#ff5c00', border: 'none', borderRadius: '8px', fontWeight: 600, padding: '0 24px' }}>
                        Save Changes
                    </Button>
                </div>
            </Form>
        </Card>
    </div>
);

export default Settings;