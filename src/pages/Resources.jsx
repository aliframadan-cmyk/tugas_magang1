import React from 'react';
import { Card, Typography, List } from 'antd';
import { FolderOpenOutlined, FilePdfFilled, FileImageFilled, FileTextFilled } from '@ant-design/icons';

const { Title, Text } = Typography;

const Resources = () => {
    const files = [
        { id: 1, icon: <FilePdfFilled style={{ color: '#ff4d4f', fontSize: '24px' }} />, title: 'Auto-layout.pdf', size: '8.5 MB' },
        { id: 2, icon: <FileImageFilled style={{ color: '#52c41a', fontSize: '24px' }} />, title: 'Design_Tips.png', size: '576 KB', desc: 'Let\'s quickly create some realistic and shiny metal art' },
        { id: 3, icon: <FileTextFilled style={{ color: '#1890ff', fontSize: '24px' }} />, title: 'Basics_Of_UX.fig', size: '2.5 MB', desc: 'An introductory guide to the fundamental principles and structure of User Experience (UX) design.' },
    ];

    return (
        <div style={{ padding: '32px', background: '#ffffff', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
            <div style={{ marginBottom: '32px' }}>
                <Title level={2} style={{ margin: 0, fontWeight: 700 }}><FolderOpenOutlined style={{ marginRight: 12, color: '#ff5c00' }} />Resources</Title>
                <Text type="secondary" style={{ fontSize: '16px' }}>Access your files and design assets.</Text>
            </div>

            <Card bordered style={{ borderRadius: '12px', borderColor: '#e8e8e8', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }} bodyStyle={{ padding: '0 24px 24px 24px' }}>
                <List
                    itemLayout="horizontal"
                    dataSource={files}
                    renderItem={(item) => (
                        <List.Item style={{ borderBottom: item.id !== 3 ? '1px solid #f0f0f0' : 'none', padding: '20px 0' }}>
                            <List.Item.Meta
                                avatar={
                                    <div style={{ width: '52px', height: '52px', background: '#F5F5F5', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        {item.icon}
                                    </div>
                                }
                                title={<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: item.desc ? '0' : '6px' }}>
                                    <Text style={{ fontWeight: 600, fontSize: '15px', color: '#1f1f1f' }}>{item.title}</Text>
                                    <Text style={{ fontWeight: 600, fontSize: '13px', color: '#8c8c8c' }}>{item.size}</Text>
                                </div>}
                                description={item.desc ? <Text style={{ fontSize: '13px', color: '#8c8c8c', display: 'block', marginTop: '6px' }}>{item.desc}</Text> : null}
                            />
                        </List.Item>
                    )}
                />
            </Card>
        </div>
    );
};

export default Resources;