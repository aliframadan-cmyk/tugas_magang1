import React from 'react';
import { Typography, Row, Col, Select, Button, Space } from 'antd';
import {
    SearchOutlined,
    BellOutlined,
    DownOutlined,
    LeftOutlined,
    RightOutlined,
    FilterOutlined,
    PlusOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;

const EVENT_STYLES = {
    'Design Review': { bg: '#FFF1F0', color: '#FF4D4F' },
    'Meeting': { bg: '#F4F7E3', color: '#88992D' },
    'Discussion': { bg: '#F3E8FF', color: '#9254DE' },
    'Market Research': { bg: '#E6FFFB', color: '#13C2C2' },
    'New Deals': { bg: '#FFF2E8', color: '#FA8C16' }
};

const DUMMY_CALENDAR_DATA = [
    // Row 1
    { date: '28', isCurrent: false }, { date: '29', isCurrent: false }, { date: '30', isCurrent: false }, { date: '31', isCurrent: false }, 
    { date: '1', isCurrent: true }, { date: '2', isCurrent: true, events: [{ title: 'Design Review' }] }, { date: '3', isCurrent: true },
    // Row 2
    { date: '4', isCurrent: true }, { date: '5', isCurrent: true, events: [{ title: 'Meeting', time: '11:30 - 13.00' }] }, { date: '6', isCurrent: true }, 
    { date: '7', isCurrent: true }, { date: '8', isCurrent: true }, 
    { date: '9', isCurrent: true, events: [{ title: 'Design Review', time: '10:00 - 11.00' }, { title: 'Discussion', time: '10:00 - 11.00' }] }, 
    { date: '10', isCurrent: true },
    // Row 3
    { date: '11', isCurrent: true }, { date: '12', isCurrent: true }, { date: '13', isCurrent: true }, 
    { date: '14', isCurrent: true, events: [{ title: 'Market Research' }, { title: 'Discussion' }] }, 
    { date: '15', isCurrent: true }, { date: '16', isCurrent: true }, { date: '17', isCurrent: true },
    // Row 4
    { date: '18', isCurrent: true }, 
    { date: '19', isCurrent: true, events: [{ title: 'Design Review' }, { title: 'New Deals' }] }, 
    { date: '20', isCurrent: true }, { date: '21', isCurrent: true }, 
    { date: '22', isCurrent: true, events: [{ title: 'Meeting' }, { title: 'Design Review' }] }, 
    { date: '23', isCurrent: true }, { date: '24', isCurrent: true },
    // Row 5
    { date: '25', isCurrent: true }, { date: '26', isCurrent: true }, { date: '27', isCurrent: true }, 
    { date: '28', isCurrent: true, events: [{ title: 'Meeting' }, { title: 'Design Review' }, { title: 'New Deals' }, { title: 'Discussion' }] }, 
    { date: '29', isCurrent: true }, 
    { date: '30', isCurrent: true, events: [{ title: 'Meeting' }, { title: 'Design Review' }, { title: 'New Deals' }, { title: 'Discussion' }] }, 
    { date: '31', isCurrent: true }
];

const Schedule = () => {
    return (
        <div style={{ padding: '32px', background: '#ffffff', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
            
            {/* HEADER SECTION (Global Layout Clone) */}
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

            {/* PAGE TITLE & TOP BAR */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f0f0f0', paddingBottom: '16px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '48px' }}>
                    <Title level={2} style={{ margin: 0, fontWeight: 700, color: '#ff5c00' }}>Calendar</Title>
                    <div style={{ display: 'flex', gap: '32px', fontSize: '14px', fontWeight: 600, color: '#8c8c8c', marginTop: '10px' }}>
                        <span style={{ color: '#ff5c00', borderBottom: '2px solid #ff5c00', paddingBottom: '6px', cursor: 'pointer' }}>Monthly</span>
                        <span style={{ cursor: 'pointer', paddingBottom: '6px' }}>Weekly</span>
                        <span style={{ cursor: 'pointer', paddingBottom: '6px' }}>Daily</span>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '16px' }}>
                    <Button icon={<FilterOutlined />} size="large" style={{ color: '#ff5c00', borderColor: '#ff5c00', borderRadius: '8px', fontWeight: 600, padding: '0 20px' }}>Filter</Button>
                    <Button type="primary" icon={<PlusOutlined />} size="large" style={{ background: '#ff5c00', borderColor: '#ff5c00', borderRadius: '8px', fontWeight: 600, padding: '0 20px' }}>Add Event</Button>
                </div>
            </div>

            {/* MONTH NAVIGATOR */}
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
                <Text style={{ fontSize: '20px', fontWeight: 700, color: '#ff5c00', marginRight: '12px' }}>September 2023</Text>
                <DownOutlined style={{ color: '#ff5c00', fontSize: '14px', marginRight: '32px', cursor: 'pointer', fontWeight: 'bold' }} />
                
                <div style={{ display: 'flex', gap: '8px' }}>
                    <Button style={{ background: '#fff0e6', border: 'none', color: '#ff5c00', width: '36px', height: '36px', padding: 0, borderRadius: '6px' }}>
                        <LeftOutlined />
                    </Button>
                    <Button style={{ background: '#ff5c00', border: 'none', color: '#fff', fontWeight: 700, height: '36px', borderRadius: '6px', padding: '0 16px' }}>
                        Today
                    </Button>
                    <Button style={{ background: '#fff0e6', border: 'none', color: '#ff5c00', width: '36px', height: '36px', padding: 0, borderRadius: '6px' }}>
                        <RightOutlined />
                    </Button>
                </div>
            </div>

            {/* CALENDAR GRID */}
            <div style={{ border: '1px solid #f0f0f0', borderRadius: '8px', overflow: 'hidden' }}>
                {/* Days Header */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', background: '#fafafa', borderBottom: '1px solid #f0f0f0' }}>
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <div key={day} style={{ padding: '16px', textAlign: 'center', fontWeight: 700, color: '#8c8c8c', fontSize: '14px' }}>{day}</div>
                    ))}
                </div>

                {/* Grid Cells */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gridAutoRows: '140px' }}>
                    {DUMMY_CALENDAR_DATA.map((item, index) => (
                        <div key={index} style={{ 
                            borderRight: (index % 7 !== 6) ? '1px solid #f0f0f0' : 'none',
                            borderBottom: (index < 28) ? '1px solid #f0f0f0' : 'none',
                            padding: '12px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px',
                            background: '#fff'
                        }}>
                            <div style={{ 
                                fontWeight: 500, 
                                fontSize: '14px', 
                                color: item.isCurrent ? '#1f1f1f' : '#bfbfbf',
                                marginBottom: '4px'
                            }}>
                                {item.date}
                            </div>
                            
                            {/* Render Events */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', overflowY: 'auto' }}>
                                {item.events && item.events.map((event, eIdx) => {
                                    const style = EVENT_STYLES[event.title] || { bg: '#f0f0f0', color: '#595959' };
                                    return (
                                        <div key={eIdx} style={{ 
                                            background: style.bg, 
                                            padding: '4px 8px', 
                                            borderRadius: '4px',
                                            lineHeight: '1.2'
                                        }}>
                                            <div style={{ color: style.color, fontWeight: 600, fontSize: '11px' }}>{event.title}</div>
                                            {event.time && <div style={{ color: style.color, fontSize: '10px', marginTop: '2px' }}>{event.time}</div>}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default Schedule;