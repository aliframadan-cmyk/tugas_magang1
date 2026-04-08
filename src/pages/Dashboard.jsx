import React from 'react';
import { Card, Col, Row, Progress, Calendar, Typography, List, Button, Checkbox, Space } from 'antd';
import {
    EditOutlined, CaretDownOutlined,
    FilePdfFilled, FileImageFilled, FileTextFilled,
    ClockCircleOutlined, BookOutlined, CheckCircleOutlined,
    BgColorsOutlined, ReadOutlined, LeftOutlined, RightOutlined,
    SearchOutlined, DribbbleOutlined, BellOutlined, DownOutlined
} from '@ant-design/icons';
import { Column, Gauge } from '@ant-design/plots';

const { Title, Text } = Typography;

// --- DATA DUMMY ---
const toDoData = [
    { id: 1, title: 'Human Interaction Designs', date: 'Tuesday, 30 June 2024', done: false },
    { id: 2, title: 'Design system Basics', date: 'Monday, 24 June 2024', done: false },
    { id: 3, title: 'Introduction to UI', date: 'Friday, 10 June 2024', done: true },
    { id: 4, title: 'Basics of Figma', date: 'Friday, 05 June 2024', done: true },
];

const resourcesData = [
    { id: 1, icon: <FilePdfFilled style={{ color: '#ff4d4f', fontSize: '24px' }} />, title: 'Auto-layout.pdf', size: '8.5 MB' },
    { id: 2, icon: <FileImageFilled style={{ color: '#52c41a', fontSize: '24px' }} />, title: 'Design_Tips.png', size: '576 KB', desc: 'Let\'s quickly create some realistic and shiny metal art' },
    { id: 3, icon: <FileTextFilled style={{ color: '#1890ff', fontSize: '24px' }} />, title: 'Basics_Of_UX.fig', size: '2.5 MB', desc: 'An introductory guide to the fundamental principles and structure of User Experience (UX) design.' },
];

const Dashboard = () => {

    const hoursSpentConfig = {
        data: [
            { type: 'Study', month: 'Jan', value: 40 },
            { type: 'Online Test', month: 'Jan', value: 25 },
            { type: 'Study', month: 'Feb', value: 20 },
            { type: 'Online Test', month: 'Feb', value: 20 },
            { type: 'Study', month: 'Mar', value: 60 },
            { type: 'Online Test', month: 'Mar', value: 10 },
            { type: 'Study', month: 'Apr', value: 35 },
            { type: 'Online Test', month: 'Apr', value: 17 },
            { type: 'Study', month: 'May', value: 15 },
            { type: 'Online Test', month: 'May', value: 10 },
        ],
        xField: 'month',
        yField: 'value',
        colorField: 'type',
        stack: true, // Important for V2
        // Secara eksplisit paksakan warna oranye dan krem melalui properti scale agar tidak jadi biru:
        color: ['#FF5C00', '#F5EBE1'],
        scale: {
            color: {
                domain: ['Study', 'Online Test'],
                range: ['#FF5C00', '#F5EBE1'], // Memastikan V2 memakai Orange & Cream
            },
        },
        axis: {
            y: {
                labelFormatter: (v) => `${v} Hr`,
                style: {
                    gridLineDash: [4, 4],
                },
            },
            x: {
                title: false,
            },
        },
        style: {
            // Apply capsule shape on top safely
            radiusTopLeft: 16,
            radiusTopRight: 16,
            maxWidth: 32,
        },
        tooltip: {
            formatter: (datum) => {
                return { name: datum.type, value: `${datum.value} Hr` };
            },
        },
        legend: {
            color: {
                position: 'top-left',
                itemMarker: 'square',
            },
            dx: 30, // Menggeser legend ke kanan agar tidak bertabrakan dengan Y-Axis (70Hr)
            dy: -10,
        },
        paddingTop: 45, // Meningkatkan spasi ruang atas agar legenda dan YAxis tidak menumpuk
        height: 250,
    };

    const performanceGaugeConfig = {
        data: {
            target: 89.6,
            total: 100,
            name: 'Score',
        },
        scale: {
            color: { range: ['#FF5C00', '#f0f0f0'] },
        },
        style: {
            textContent: () => '', // We render text outside safely to avoid crash
            arcLineWidth: 12, // Thickness of the arc
        },
        height: 160,
        legend: false,
    };

    // Global card styling to remove title bottom borders seamlessly
    const cardProps = {
        bordered: true,
        style: { borderRadius: '12px', borderColor: '#e8e8e8', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' },
        headStyle: { borderBottom: 'none', paddingBottom: 0 },
        bodyStyle: { paddingTop: '16px' } // Restore padding that header spacing might need
    };

    return (
        <div style={{ padding: '32px', background: '#ffffff', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>

            {/* HEADER SECTION */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                {/* Search Bar */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    width: '380px',
                    border: '1px solid #FF987A',
                    borderRadius: '6px',
                    padding: '8px 16px',
                    background: '#fff'
                }}>
                    <SearchOutlined style={{ color: '#FF5C00', fontSize: '18px', marginRight: '12px' }} />
                    <input
                        placeholder="Search"
                        style={{
                            border: 'none',
                            outline: 'none',
                            flex: 1,
                            fontSize: '15px',
                            color: '#1f1f1f',
                            background: 'transparent'
                        }}
                    />
                    <div style={{ display: 'flex', gap: '6px' }}>
                        <div style={{ background: '#FFF0E6', color: '#FF5C00', padding: '2px 6px', borderRadius: '4px', fontSize: '13px', fontWeight: 600 }}>⌘</div>
                        <div style={{ background: '#FFF0E6', color: '#FF5C00', padding: '2px 6px', borderRadius: '4px', fontSize: '13px', fontWeight: 600 }}>F</div>
                    </div>
                </div>

                {/* Profile Utilities */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                    {/* Notification */}
                    <div style={{
                        width: '42px',
                        height: '42px',
                        border: '1px solid #f0f0f0',
                        borderRadius: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative',
                        cursor: 'pointer'
                    }}>
                        <BellOutlined style={{ fontSize: '20px', color: '#595959' }} />
                        <div style={{
                            position: 'absolute',
                            top: '10px',
                            right: '10px',
                            width: '6px',
                            height: '6px',
                            background: '#ff4d4f',
                            borderRadius: '50%',
                            border: '1px solid #fff'
                        }}></div>
                    </div>

                    {/* Profile Dropdown */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                        <img
                            src="https://api.dicebear.com/7.x/bottts/svg?seed=Harsh&backgroundColor=f0f0f0"
                            alt="avatar"
                            style={{ width: '42px', height: '42px', borderRadius: '50%', background: '#f5f5f5', objectFit: 'cover' }}
                        />
                        <Text style={{ fontWeight: 600, fontSize: '15px' }}>Alif Ramadan</Text>
                        <DownOutlined style={{ fontSize: '12px', color: '#1f1f1f', fontWeight: 'bold' }} />
                    </div>
                </div>
            </div>

            {/* SECTION 1: WELCOME */}
            <div style={{ marginBottom: '32px' }}>
                <Title level={2} style={{ margin: 0, fontWeight: 700 }}>Hello Alif Ramadan 👋🏼</Title>
                <Text type="secondary" style={{ fontSize: '16px' }}>Let's learn something new today!</Text>
            </div>

            {/* SECTION 2: TOP ROW */}
            <Row gutter={[24, 24]} style={{ marginBottom: '24px' }}>
                <Col span={7}>
                    <Card title={<Text style={{ fontWeight: 600 }}>Recent enrolled course</Text>} {...cardProps} style={{ ...cardProps.style, height: '100%' }}>
                        <div style={{ padding: '24px', background: '#FAFAFA', borderRadius: '16px', position: 'relative' }}>
                            <div style={{ background: '#fff', width: '40px', height: '40px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', marginBottom: '40px' }}>
                                <EditOutlined style={{ fontSize: '20px', color: '#000' }} />
                            </div>
                            <Title level={5} style={{ margin: 0, fontWeight: 700 }}>Product Design Course</Title>
                            <Progress percent={46} showInfo={false} strokeColor="#ff5c00" trailColor="#ffe8d9" strokeWidth={8} style={{ margin: '15px 0' }} />
                            <div style={{ textAlign: 'right' }}>
                                <Text style={{ fontSize: '12px', fontWeight: 600, color: '#ff5c00' }}>14/30 <Text type="secondary" style={{ fontSize: '12px' }}>class</Text></Text>
                            </div>
                        </div>
                    </Card>
                </Col>

                <Col span={10}>
                    <Card title={<Text style={{ fontWeight: 600 }}>Your Resources</Text>} {...cardProps} style={{ ...cardProps.style, height: '100%' }} bodyStyle={{ padding: '0 24px 24px 24px' }}>
                        <List
                            itemLayout="horizontal"
                            dataSource={resourcesData}
                            renderItem={(item) => (
                                <List.Item extra={<Button type="link" size="small" style={{ color: '#ff5c00', fontWeight: 600 }}>Download</Button>} style={{ borderBottom: item.id !== 3 ? '1px solid #f0f0f0' : 'none', padding: '16px 0' }}>
                                    <List.Item.Meta
                                        avatar={
                                            <div style={{ width: '48px', height: '48px', background: '#f5f5f5', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                {item.icon}
                                            </div>
                                        }
                                        title={<div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <Text style={{ fontWeight: 600, fontSize: '14px' }}>{item.title}</Text>
                                            <Text type="secondary" style={{ fontSize: '12px', marginLeft: '20px' }}>{item.size}</Text>
                                        </div>}
                                        description={item.desc ? <Text type="secondary" style={{ fontSize: '12px', display: 'block', maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.desc}</Text> : null}
                                    />
                                </List.Item>
                            )}
                        />
                        <div style={{ textAlign: 'center', marginTop: '4px' }}>
                            <Button type="text" style={{ color: '#ff5c00', background: '#fff0e6', width: '100%', borderRadius: '8px', fontWeight: 600 }}>see more</Button>
                        </div>
                    </Card>
                </Col>

                <Col span={7}>
                    <Card {...cardProps} style={{ ...cardProps.style, height: '100%' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 0 10px 0', marginBottom: '10px' }}>
                            <Button type="text" icon={<LeftOutlined style={{ color: '#8c8c8c' }} />} size="small" />
                            <Text style={{ fontWeight: 'bold', color: '#ff5c00' }}>June 2024</Text>
                            <Button type="text" icon={<RightOutlined style={{ color: '#8c8c8c' }} />} size="small" />
                        </div>
                        <Calendar fullscreen={false} headerRender={() => null} />
                    </Card>
                </Col>
            </Row>

            {/* SECTION 3: MIDDLE ROW (CHARTS) */}
            <Row gutter={[24, 24]} style={{ marginBottom: '24px' }}>
                <Col span={8}>
                    <Card title={<Text style={{ fontWeight: 600, fontSize: '16px' }}>Hours Spent</Text>} {...cardProps}>
                        <div style={{ border: '1px solid #f0f0f0', borderRadius: '12px', padding: '16px 20px', background: '#fdfdfd' }}>
                            <Column {...hoursSpentConfig} />
                        </div>
                    </Card>
                </Col>

                <Col span={8}>
                    <Card title={<Text style={{ fontWeight: 600, fontSize: '16px' }}>Performance</Text>} {...cardProps} extra={<Button size='small' style={{ borderRadius: '16px', background: '#f5f5f5', border: 'none', color: '#595959', fontWeight: 600, fontSize: '12px' }}>Monthly <CaretDownOutlined /></Button>}>
                        <div style={{ border: '1px solid #f0f0f0', borderRadius: '12px', padding: '16px 20px', background: '#fdfdfd' }}>
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '8px' }}>
                                <div style={{ width: '8px', height: '8px', background: '#FF5C00', borderRadius: '2px', marginTop: '6px' }}></div>
                                <Text style={{ fontSize: '13px', color: '#595959', maxWidth: '100px', lineHeight: '1.2' }}>Assignment Submission Performance</Text>
                            </div>
                            <div style={{ position: 'relative', marginTop: '10px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <Gauge {...performanceGaugeConfig} />
                                <div style={{ marginTop: '-40px', textAlign: 'center' }}>
                                    <Text type="secondary" style={{ fontSize: '12px' }}>Your Grade: </Text>
                                    <Text style={{ fontSize: '16px', fontWeight: 'bold', color: '#1f1f1f' }}>8.966</Text>
                                </div>
                            </div>
                        </div>
                    </Card>
                </Col>

                <Col span={8}>
                    <Card title={<Text style={{ fontWeight: 600, fontSize: '16px' }}>To do List</Text>} {...cardProps} style={{ ...cardProps.style, height: '100%' }}>
                        <List
                            dataSource={toDoData}
                            renderItem={(item, index) => (
                                <List.Item style={{ borderBottom: index === toDoData.length - 1 ? 'none' : '1px solid #f0f0f0', padding: '12px 0' }}>
                                    <Space align="start" size={16}>
                                        <Checkbox checked={item.done} style={{ marginTop: '4px' }} className="custom-checkbox" />
                                        <div>
                                            <Text style={{ fontWeight: 600, color: item.done ? '#8c8c8c' : '#1f1f1f', textDecoration: item.done ? 'line-through' : 'none' }}>{item.title}</Text>
                                            <br />
                                            <Text type="secondary" style={{ fontSize: '12px' }}>{item.date}</Text>
                                        </div>
                                    </Space>
                                </List.Item>
                            )}
                        />
                    </Card>
                </Col>
            </Row>

            {/* SECTION 4: BOTTOM ROW */}
            <Row gutter={[24, 24]}>
                <Col span={15}>
                    <Card title={<Text style={{ fontWeight: 600, fontSize: '16px' }}>Recent enrolled classes</Text>} {...cardProps} extra={<div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}><Text style={{ fontWeight: 600, color: '#595959' }}>All</Text><Button type="text" shape="circle" icon={<SearchOutlined />} style={{ background: '#f5f5f5', border: 'none', color: '#1f1f1f' }} /></div>}>
                        <Row gutter={[16, 16]}>
                            <Col span={24}>
                                <div style={{ border: '1.5px solid #ff5c00', borderRadius: '12px', padding: '20px', cursor: 'pointer', background: '#fff' }}>
                                    <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                        <div style={{ width: '56px', height: '56px', background: '#FAFAFA', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <DribbbleOutlined style={{ fontSize: '28px', color: '#1f1f1f' }} />
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <Text style={{ color: '#ff5c00', fontWeight: 700, fontSize: '16px', display: 'block', marginBottom: '8px' }}>User Experience (UX) Design</Text>
                                            <Space style={{ flexWrap: 'wrap' }} size={24}>
                                                <Space size={6}><ClockCircleOutlined style={{ color: '#8c8c8c', fontSize: '14px' }} /><Text type="secondary" style={{ fontSize: '13px', color: '#595959' }}>5:30hrs</Text></Space>
                                                <Space size={6}><BookOutlined style={{ color: '#8c8c8c', fontSize: '14px' }} /><Text type="secondary" style={{ fontSize: '13px', color: '#595959' }}>05 Lessons</Text></Space>
                                                <Space size={6}><CheckCircleOutlined style={{ color: '#8c8c8c', fontSize: '14px' }} /><Text type="secondary" style={{ fontSize: '13px', color: '#595959' }}>Assignments</Text></Space>
                                            </Space>
                                        </div>
                                    </div>
                                </div>
                            </Col>
                            <Col span={24}>
                                <div style={{ background: '#FAFAFA', borderRadius: '12px', padding: '20px', cursor: 'pointer' }}>
                                    <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                        <div style={{ width: '56px', height: '56px', background: '#fff', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                                            <BgColorsOutlined style={{ fontSize: '28px', color: '#1f1f1f' }} />
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <Text style={{ fontWeight: 700, fontSize: '16px', color: '#1f1f1f', display: 'block', marginBottom: '8px' }}>Visual Design and Branding</Text>
                                            <Space style={{ flexWrap: 'wrap' }} size={24}>
                                                <Space size={6}><ClockCircleOutlined style={{ color: '#8c8c8c', fontSize: '14px' }} /><Text type="secondary" style={{ fontSize: '13px', color: '#595959' }}>4:00hrs</Text></Space>
                                                <Space size={6}><BookOutlined style={{ color: '#8c8c8c', fontSize: '14px' }} /><Text type="secondary" style={{ fontSize: '13px', color: '#595959' }}>03 Lessons</Text></Space>
                                                <Space size={6}><CheckCircleOutlined style={{ color: '#8c8c8c', fontSize: '14px' }} /><Text type="secondary" style={{ fontSize: '13px', color: '#595959' }}>Assignments</Text></Space>
                                            </Space>
                                        </div>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </Card>
                </Col>

                <Col span={9}>
                    <Card title={<Text style={{ fontWeight: 600, fontSize: '16px' }}>Upcoming Lesson</Text>} {...cardProps}>
                        <List
                            itemLayout="horizontal"
                            dataSource={[
                                { title: 'UX Design Fundamentals', time: '5:30pm', icon: <ReadOutlined /> },
                                { title: 'Interaction Design', time: '9:00pm', icon: <CheckCircleOutlined /> },
                            ]}
                            renderItem={(item, index) => (
                                <List.Item extra={<Button type={index === 0 ? "primary" : "text"} style={{ background: index === 0 ? '#ff5c00' : '#fff0e6', color: index === 0 ? '#fff' : '#ff5c00', borderRadius: '8px', border: 'none', fontWeight: 600, padding: '4px 24px', boxShadow: 'none' }}>Join</Button>} style={{ borderBottom: 'none', padding: '16px 0', background: '#FAFAFA', borderRadius: '12px', marginBottom: '16px', paddingRight: '20px' }}>
                                    <List.Item.Meta
                                        avatar={<div style={{ paddingLeft: '20px' }}><div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.04)' }}>{React.cloneElement(item.icon, { style: { fontSize: '20px', color: '#1f1f1f' } })}</div></div>}
                                        title={<Text style={{ fontWeight: 700, color: '#1f1f1f', fontSize: '15px' }}>{item.title}</Text>}
                                        description={<Text type="secondary" style={{ fontSize: '13px' }}>{item.time}</Text>}
                                    />
                                </List.Item>
                            )}
                        />
                    </Card>
                </Col>
            </Row>

            <style>{`
                .custom-checkbox .ant-checkbox-inner {
                    border: 1.5px solid #ff5c00;
                    border-radius: 4px;
                    width: 18px;
                    height: 18px;
                }
                .custom-checkbox:hover .ant-checkbox-inner {
                    border-color: #ff5c00 !important;
                }
                .custom-checkbox .ant-checkbox-checked .ant-checkbox-inner {
                    background-color: #ff5c00;
                    border-color: #ff5c00;
                }
                .custom-checkbox .ant-checkbox-checked .ant-checkbox-inner::after {
                    border-color: #fff;
                }
                .ant-progress-bg {
                    border-radius: 100px;
                }
            `}</style>
        </div>
    );
};

export default Dashboard;