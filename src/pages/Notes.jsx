import React from 'react';
import { Typography, Row, Col, Button, Card } from 'antd';
import {
    SearchOutlined,
    BellOutlined,
    DownOutlined,
    MenuOutlined,
    FilterOutlined,
    PlusOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;

const TAG_STYLES = {
    'Weekly': { bg: '#FEF9C3', color: '#CA8A04' },
    'Product': { bg: '#DBEAFE', color: '#2563EB' },
    'Monthly': { bg: '#DCFCE7', color: '#16A34A' },
    'Business': { bg: '#F3E8FF', color: '#9333EA' },
    'Personal': { bg: '#FFEDD5', color: '#EA580C' },
    'Badge': { bg: '#FEF9C3', color: '#CA8A04' },
};

const StandardListContent = (
    <div>
        <div style={{ color: '#8c8c8c', marginBottom: '8px', lineHeight: 1.5 }}>This monthly progress agenda is following this items:</div>
        <ul style={{ color: '#8c8c8c', paddingLeft: '20px', margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <li>Introduction to Newest Product Plan</li>
            <li>Monthly Revenue updates for each</li>
        </ul>
    </div>
);

const StandardSummaryContent = (
    <div style={{ color: '#8c8c8c', lineHeight: 1.5 }}>
        Some Summaries of this weeks meeting with some conclusion we get :
    </div>
);

const StandardSummaryImageContent = (
    <div>
        <div style={{ color: '#8c8c8c', marginBottom: '12px', lineHeight: 1.5 }}>Report Document of Weekly Meetings</div>
        <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=400&h=120" alt="doc" style={{ width: '100%', height: '80px', objectFit: 'cover', borderRadius: '4px' }} />
    </div>
);

const notesData = [
    // Row 1
    {
        id: 1, tags: ['Weekly', 'Product'], title: 'Product Team Meeting',
        content: StandardListContent, author: { name: 'Floyd Miles', seed: 'Floyd' }, date: 'Mar 5 04:25'
    },
    {
        id: 2, tags: ['Monthly', 'Business'], title: 'Product Team Meeting',
        content: StandardListContent, author: { name: 'Dianne Russell', seed: 'Dianne' }, date: 'Apr 11 18:30'
    },
    {
        id: 3, tags: ['Personal', 'Business'], title: 'HR Interview',
        content: StandardListContent, author: { name: 'Annette Black', seed: 'Annette' }, date: 'Jun 23 14:31'
    },
    // Row 2
    {
        id: 4, tags: ['Monthly', 'Product'], title: 'Monthly Team Progress',
        content: StandardListContent, author: { name: 'Robert Fox', seed: 'Robert' }, date: 'Jan 31 09:53'
    },
    {
        id: 5, tags: ['Monthly', 'Business'], title: 'Product Team Meeting',
        content: StandardSummaryContent, author: { name: 'Brooklyn Simmons', seed: 'Brooklyn' }, date: 'Aug 15 10:29'
    },
    {
        id: 6, tags: ['Personal'], title: 'Document Images',
        content: StandardSummaryImageContent, author: { name: 'Cameron Williamson', seed: 'Cameron' }, date: 'Dec 30 21:28'
    },
    // Row 3
    {
        id: 7, tags: ['Monthly', 'Product'], title: 'Monthly Team Progress',
        content: StandardListContent, author: { name: 'Robert Fox', seed: 'Robert2' }, date: 'Jan 31 09:53'
    },
    {
        id: 8, tags: ['Monthly', 'Business'], title: 'Product Team Meeting',
        content: StandardSummaryContent, author: { name: 'Brooklyn Simmons', seed: 'Brooklyn2' }, date: 'Aug 15 10:29'
    },
    {
        id: 9, tags: ['Personal'], title: 'Document Images',
        content: StandardSummaryImageContent, author: { name: 'Cameron Williamson', seed: 'Cameron2' }, date: 'Dec 30 21:28'
    },
    // Row 4
    {
        id: 10, tags: ['Badge', 'Product'], title: 'Weekly Team Progress',
        content: (
            <div>
                <div style={{ color: '#8c8c8c', marginBottom: '8px', lineHeight: 1.5 }}>This weekly progress agenda is following this items:</div>
                <ul style={{ color: '#8c8c8c', paddingLeft: '20px', margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <li>Introduction to Newest Product Plan</li>
                    <li>Monthly Revenue updates for each</li>
                </ul>
            </div>
        ), author: { name: 'Dianne Russell', seed: 'Dianne3' }, date: 'Feb 4 10:08'
    },
    {
        id: 11, tags: ['Business'], title: 'Revenue Progress',
        content: (
            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400&h=150" alt="revenue" style={{ width: '100%', height: '110px', objectFit: 'cover', borderRadius: '4px' }} />
        ),
        author: { name: 'Donald Richards', seed: 'Donald' }, date: 'May 22 04:42'
    },
    {
        id: 12, tags: ['Product'], title: 'Monthly Products',
        content: (
            <div>
                <div style={{ color: '#8c8c8c', marginBottom: '12px', lineHeight: 1.5 }}>Report Document of Weekly Meetings</div>
                <img src="https://images.unsplash.com/photo-1621360841013-c76831f1c5d0?auto=format&fit=crop&q=80&w=400&h=120" alt="doc" style={{ width: '100%', height: '80px', objectFit: 'cover', borderRadius: '4px' }} />
            </div>
        ),
        author: { name: 'Albert Flores', seed: 'Albert' }, date: 'Oct 4 15:40'
    }
];

const Notes = () => {
    return (
        <div style={{ padding: '32px', background: '#ffffff', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
            
            {/* GLOBAL HEADER */}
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

            {/* HEADER TOOLBAR */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', borderBottom: '1px solid #f0f0f0', paddingBottom: '24px' }}>
                <Title level={2} style={{ margin: 0, fontWeight: 700, color: '#ff5c00', fontSize: '32px' }}>Notes</Title>
                <div style={{ display: 'flex', gap: '16px' }}>
                    <Button icon={<MenuOutlined />} size="large" style={{ color: '#ff5c00', borderColor: '#ff5c00', borderRadius: '6px', fontWeight: 600, padding: '0 24px' }}>Sort By</Button>
                    <Button icon={<FilterOutlined />} size="large" style={{ color: '#ff5c00', borderColor: '#ff5c00', borderRadius: '6px', fontWeight: 600, padding: '0 24px' }}>Filter</Button>
                    <Button type="primary" icon={<PlusOutlined />} size="large" style={{ background: '#ff5c00', borderColor: '#ff5c00', borderRadius: '6px', fontWeight: 600, padding: '0 24px' }}>Add Notes</Button>
                </div>
            </div>

            {/* NOTES GRID */}
            <Row gutter={[24, 24]} style={{ display: 'flex', flexWrap: 'wrap' }}>
                {notesData.map(item => (
                    <Col span={8} key={item.id} style={{ display: 'flex' }}>
                        <Card 
                            bodyStyle={{ padding: 0, display: 'flex', flexDirection: 'column', height: '100%', width: '100%' }}
                            style={{ 
                                borderRadius: '8px', 
                                border: '1px solid #f0f0f0', 
                                overflow: 'hidden', 
                                width: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.01)'
                            }}
                        >
                            {/* Card Body */}
                            <div style={{ padding: '20px 24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                {/* Tags */}
                                <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                                    {item.tags.map(t => {
                                        const s = TAG_STYLES[t] || { bg: '#eee', color: '#111' };
                                        return (
                                            <span key={t} style={{ 
                                                background: s.bg, color: s.color, padding: '4px 10px', 
                                                borderRadius: '4px', fontSize: '11px', fontWeight: 600 
                                            }}>
                                                {t}
                                            </span>
                                        );
                                    })}
                                </div>
                                
                                {/* Title */}
                                <div style={{ fontWeight: 700, fontSize: '16px', color: '#1a1a2e', marginBottom: '16px' }}>
                                    {item.title}
                                </div>
                                
                                {/* Content */}
                                <div style={{ fontSize: '13px' }}>
                                    {item.content}
                                </div>
                            </div>
                            
                            {/* Card Footer */}
                            <div style={{ 
                                padding: '16px 24px', 
                                borderTop: '1px solid #f0f0f0', 
                                display: 'flex', 
                                justifyContent: 'space-between', 
                                alignItems: 'center',
                                background: '#fafafa'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <img 
                                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${item.author.seed}`} 
                                        alt={item.author.name}
                                        style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#fff', border: '1px solid #e8e8e8' }} 
                                    />
                                    <span style={{ fontWeight: 700, fontSize: '13px', color: '#1a1a2e' }}>{item.author.name}</span>
                                </div>
                                <div style={{ color: '#8c8c8c', fontSize: '12px', fontWeight: 500 }}>
                                    {item.date}
                                </div>
                            </div>
                        </Card>
                    </Col>
                ))}
            </Row>

        </div>
    );
};

export default Notes;