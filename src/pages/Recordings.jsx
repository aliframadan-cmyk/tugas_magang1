import React from 'react';
import { Typography, Row, Col, Select, Button, Card } from 'antd';
import {
    SearchOutlined,
    BellOutlined,
    DownOutlined,
    LeftOutlined,
    RightOutlined,
    ClockCircleOutlined,
    UnorderedListOutlined,
    VideoCameraOutlined,
    DownloadOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;

// --- CSS Mock Thumbs ---
const ColorStyleThumb = () => (
    <div style={{ display: 'flex', alignItems: 'center', height: '100%', gap: '16px' }}>
        <div style={{ 
            width: '64px', height: '64px', background: '#ffe4b5', borderRadius: '8px', 
            padding: '8px', display: 'flex', flexWrap: 'wrap', gap: '6px', alignContent: 'center' 
        }}>
            {[1,2,3,4,5,6,7,8,9].map(i => <div key={i} style={{ width: '12px', height: '12px', background: '#ffaa00', borderRadius: '50%' }}></div>)}
        </div>
        <div style={{ flex: 1 }}>
            <div style={{ color: '#fa8c16', fontWeight: 800, fontSize: '18px', letterSpacing: '-0.5px' }}>Color Styles</div>
            <div style={{ fontSize: '10px', color: '#595959', lineHeight: 1.3, marginTop: '4px', fontWeight: 600 }}>Let's learn about colors, color<br/>contrast and color styles.</div>
        </div>
    </div>
);

const DesignThinkingThumb = () => (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
        <div style={{ color: '#b37feb', fontWeight: 800, fontSize: '10px', marginBottom: '8px', letterSpacing: '0.5px' }}>UXM Project Workbook</div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div style={{ width: '56px', height: '56px', background: '#b37feb', borderRadius: '50% 0 0 50%', display: 'flex', flexWrap: 'wrap', gap: '4px', padding: '8px', alignContent: 'center', justifyContent: 'center' }}>
                 <div style={{ width: '16px', height: '16px', background: '#fff', borderRadius: '50%' }}></div>
                 <div style={{ width: '16px', height: '16px', background: '#fff', borderRadius: '50%' }}></div>
                 <div style={{ width: '16px', height: '16px', background: '#fff', borderRadius: '50%' }}></div>
                 <div style={{ width: '16px', height: '16px', background: '#fff', borderRadius: '50%' }}></div>
            </div>
            <div style={{ flex: 1 }}>
                <div style={{ color: '#722ed1', fontWeight: 800, fontSize: '20px', lineHeight: 1.1, letterSpacing: '-0.5px' }}>Design Thinking<br/>Project</div>
                <div style={{ fontSize: '10px', color: '#595959', lineHeight: 1.3, marginTop: '4px', fontWeight: 600 }}>A project to unlearn and learn the<br/>fundamentals of design</div>
            </div>
        </div>
    </div>
);

const VisualDesignThumb = () => (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
        <div style={{ color: '#d3adf7', fontWeight: 800, fontSize: '22px', lineHeight: 1.2, letterSpacing: '-0.5px' }}>Constructing Visual<br/>Design from Briefs</div>
        <div style={{ fontSize: '10px', color: '#595959', lineHeight: 1.3, marginTop: '10px', fontWeight: 700 }}>Making visually looking good UI screens from<br/>problem statement briefs</div>
    </div>
);

const CuriosityThumb = () => (
    <div style={{ display: 'flex', height: '100%', alignItems: 'center', gap: '16px' }}>
        <div style={{ width: '64px', height: '64px', background: '#d3adf7', borderRadius: '50% 0 0 50%', display: 'flex', flexWrap: 'wrap', gap: '6px', padding: '12px', alignContent: 'flex-end', justifyContent: 'flex-end' }}>
             <div style={{ width: '12px', height: '12px', background: '#fff', borderRadius: '50%' }}></div>
             <div style={{ width: '12px', height: '12px', background: '#fff', borderRadius: '50%' }}></div>
             <div style={{ width: '12px', height: '12px', background: '#fff', borderRadius: '50%' }}></div>
        </div>
        <div style={{ flex: 1 }}>
            <div style={{ color: '#b37feb', fontWeight: 800, fontSize: '18px', lineHeight: 1.2, letterSpacing: '-0.5px' }}>Curiosity for<br/>Terminology</div>
            <div style={{ fontSize: '10px', color: '#595959', lineHeight: 1.3, marginTop: '4px', fontWeight: 600 }}>Understanding various visual design<br/>terms</div>
        </div>
    </div>
);


const recordingsData = [
    {
        id: 1,
        title: 'Color styles - 02',
        duration: '1:30hrs',
        lessons: '02 Lessons',
        thumbBg: '#fffbe6',
        thumbBorder: '#eee3cd', 
        thumbContent: <ColorStyleThumb />
    },
    {
        id: 2,
        title: 'Design Thinking',
        duration: '2:30hrs',
        lessons: '01 Lessons',
        thumbBg: '#f9f0ff',
        thumbBorder: '#e6d8f8',
        thumbContent: <DesignThinkingThumb />
    },
    {
        id: 3,
        title: 'Visual Designs Briefs',
        duration: '3:30hrs',
        lessons: '03 Lessons',
        thumbBg: '#fff0f6',
        thumbBorder: '#ffd6e7',
        thumbContent: <VisualDesignThumb />
    },
    {
        id: 4,
        title: 'Curiosity for terminology',
        duration: '4:00hrs',
        lessons: '02 Lessons',
        thumbBg: '#f9f0ff',
        thumbBorder: '#e6d8f8',
        thumbContent: <CuriosityThumb />
    },
    {
        id: 5,
        title: 'Color styles - 01',
        duration: '2:30hrs',
        lessons: '02 Lessons',
        thumbBg: '#fffbe6',
        thumbBorder: '#eee3cd',
        thumbContent: <ColorStyleThumb />
    }
];

const Recordings = () => {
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

            {/* PAGE TITLE & FILTER BAR */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
                <div>
                    <Title level={2} style={{ margin: 0, fontWeight: 700, color: '#1a1a2e', fontSize: '32px' }}>Class Recordings</Title>
                    <Text type="secondary" style={{ fontSize: '16px' }}>Access and review past class sessions</Text>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <Button icon={<SearchOutlined style={{ fontSize: '18px', fontWeight: 700 }} />} size="large" style={{ borderRadius: '12px', width: '45px', height: '45px', borderColor: '#e8e8e8', display: 'flex', alignItems: 'center', justifyContent: 'center' }} />
                    <Text style={{ fontSize: '15px', color: '#8c8c8c' }}>
                        Filter by <span style={{ color: '#ff5c00', cursor: 'pointer' }}>dates</span> | <span style={{ color: '#ff5c00', cursor: 'pointer' }}>course</span>
                    </Text>
                </div>
            </div>

            {/* VIDEO CARDS GRID */}
            <Row gutter={[24, 24]}>
                {recordingsData.map(item => (
                    <Col span={8} key={item.id}>
                        <Card 
                            bodyStyle={{ padding: '16px' }} 
                            style={{ 
                                borderRadius: '12px', 
                                borderColor: '#e8e8e8', 
                                boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
                                overflow: 'hidden' 
                            }}
                        >
                            {/* Visual Thumbnail */}
                            <div style={{ 
                                height: '130px', 
                                borderRadius: '8px', 
                                border: `1px solid ${item.thumbBorder}`, 
                                padding: '16px', 
                                position: 'relative', 
                                overflow: 'hidden',
                                background: `${item.thumbBg} radial-gradient(${item.thumbBorder} 1px, transparent 1px)`,
                                backgroundSize: '10px 10px'
                            }}>
                                {item.thumbContent}
                            </div>
                            
                            {/* Card Content */}
                            <div style={{ marginTop: '16px' }}>
                                <div style={{ fontWeight: 800, fontSize: '16px', color: '#1a1a2e', marginBottom: '8px' }}>{item.title}</div>
                                
                                {/* Metadata Row */}
                                <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
                                    <span style={{ fontSize: '11px', color: '#8c8c8c', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
                                        <ClockCircleOutlined /> {item.duration}
                                    </span>
                                    <span style={{ fontSize: '11px', color: '#8c8c8c', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
                                        <UnorderedListOutlined /> {item.lessons}
                                    </span>
                                </div>
                                
                                {/* Action Buttons */}
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <Button type="primary" icon={<VideoCameraOutlined />} style={{ 
                                        background: '#ff5c00', borderColor: '#ff5c00', fontWeight: 600, 
                                        height: '32px', padding: '4px 16px', borderRadius: '4px', fontSize: '12px' 
                                    }}>
                                        Watch Now
                                    </Button>
                                    <Button icon={<DownloadOutlined />} style={{ 
                                        background: '#fff0e6', color: '#ff5c00', border: 'none', fontWeight: 600, 
                                        height: '32px', padding: '4px 16px', borderRadius: '4px', fontSize: '12px' 
                                    }}>
                                        Download
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* LOWER PAGINATION */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '48px', paddingBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Text style={{ fontWeight: 600, fontSize: '14px', color: '#1a1a2e' }}>Show</Text>
                    <Select value="2" style={{ width: 70 }} options={[{ value: '2', label: '2' }]} />
                    <Text style={{ fontWeight: 600, fontSize: '14px', color: '#1a1a2e' }}>Row</Text>
                </div>
                
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '4px', background: '#fafafa', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d9d9d9', cursor: 'not-allowed' }}>
                        <LeftOutlined style={{ fontSize: '12px' }} />
                    </div>
                    <div style={{ width: '32px', height: '32px', borderRadius: '4px', background: '#ff5c00', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold' }}>
                        1
                    </div>
                    <div style={{ width: '32px', height: '32px', borderRadius: '4px', background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1a1a2e', cursor: 'pointer' }}>
                        <RightOutlined style={{ fontSize: '12px' }} />
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Recordings;