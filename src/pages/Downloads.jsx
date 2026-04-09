import React from 'react';
import { Card, Typography, Table, Button, Space } from 'antd';
import { DownloadOutlined, FilePdfFilled, FileZipFilled } from '@ant-design/icons';

const { Title, Text } = Typography;

const Downloads = () => {
    const data = [
        {
            key: '1',
            name: 'Curriculum_2026_Full.pdf',
            size: '15.2 MB',
            date: '2026-04-01',
            type: 'PDF',
            icon: <FilePdfFilled style={{ color: '#ff4d4f', fontSize: '20px' }} />
        },
        {
            key: '2',
            name: 'Design_Assets_V2.zip',
            size: '124.8 MB',
            date: '2026-03-28',
            type: 'ZIP',
            icon: <FileZipFilled style={{ color: '#1890ff', fontSize: '20px' }} />
        },
    ];

    const columns = [
        {
            title: 'File Name',
            dataIndex: 'name',
            key: 'name',
            render: (text, record) => (
                <Space size="middle">
                    <div style={{ width: '40px', height: '40px', background: '#f5f5f5', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {record.icon}
                    </div>
                    <Text style={{ fontWeight: 600, fontSize: '15px' }}>{text}</Text>
                </Space>
            ),
        },
        { 
            title: 'Size', 
            dataIndex: 'size', 
            key: 'size',
            render: (text) => <Text type="secondary">{text}</Text> 
        },
        { 
            title: 'Date', 
            dataIndex: 'date', 
            key: 'date',
            render: (text) => <Text type="secondary">{text}</Text>  
        },
        {
            title: '',
            key: 'action',
            render: () => (
                <div style={{ textAlign: 'right' }}>
                    <Button type="text" icon={<DownloadOutlined />} style={{ color: '#ff5c00', fontWeight: 600, background: '#fff0e6', borderRadius: '8px' }}>
                        Download
                    </Button>
                </div>
            ),
        },
    ];

    return (
        <div style={{ padding: '32px', background: '#ffffff', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
            <div style={{ marginBottom: '32px' }}>
                <Title level={2} style={{ margin: 0, fontWeight: 700 }}><DownloadOutlined style={{ marginRight: 12, color: '#ff5c00' }} />Downloads</Title>
                <Text type="secondary" style={{ fontSize: '16px' }}>View and manage your downloaded content.</Text>
            </div>

            <Card bordered style={{ borderRadius: '12px', borderColor: '#e8e8e8', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }} bodyStyle={{ padding: 0 }}>
                <Table 
                    columns={columns} 
                    dataSource={data} 
                    pagination={false} 
                    rowClassName={() => 'custom-table-row'}
                />
            </Card>

            <style>{`
                .ant-table-wrapper .ant-table-thead > tr > th {
                    background: '#fdfdfd';
                    color: '#595959';
                    font-weight: 600;
                    border-bottom: 1px solid #f0f0f0;
                }
                .custom-table-row > td {
                    border-bottom: 1px solid #f0f0f0;
                }
                .custom-table-row:last-child > td {
                    border-bottom: none;
                }
            `}</style>
        </div>
    );
};

export default Downloads;