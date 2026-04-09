import React from 'react';
import { Button, Input, Form, Typography, Checkbox, message } from 'antd';
import { MailOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Title, Text } = Typography;

const Login = () => {
  const navigate = useNavigate();

  const onFinish = (values) => {
    if (values.email === 'ramadhanalif406@gmail.com' && values.password === '23312025') {
      message.success('Login Berhasil!');
      localStorage.setItem('isLoggedIn', 'true');
      navigate('/');
    } else {
      message.error('Email atau Password salah! Harap periksa kembali.');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f8f9fa',
      fontFamily: "'Inter', sans-serif"
    }}>
      <div style={{
        width: '420px',
        background: '#fff',
        padding: '48px',
        borderRadius: '24px',
        boxShadow: '0 12px 32px rgba(0,0,0,0.05)',
        textAlign: 'center'
      }}>
        {/* LOGO & HEADING */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ 
            fontSize: '32px', 
            fontWeight: 'bold', 
            color: '#ff5c00',
            marginBottom: '16px',
            letterSpacing: '1px'
          }}>
            DESIGNO
          </div>
          <Title level={3} style={{ margin: 0, color: '#1a1a2e', fontWeight: 700 }}>Welcome Back!</Title>
          <Text style={{ color: '#8c8c8c', fontSize: '14px', marginTop: '4px', display: 'block' }}>
            Please enter your details to sign in.
          </Text>
        </div>

        <Form
          name="login"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          layout="vertical"
          size="large"
        >
          {/* EMAIL INPUT */}
          <Form.Item
            name="email"
            rules={[{ required: true, message: 'Please input your Email!' }]}
          >
            <Input 
              prefix={<MailOutlined style={{ color: '#bfbfbf', marginRight: '8px' }} />} 
              placeholder="Email address" 
              style={{ borderRadius: '12px', padding: '12px 16px', fontSize: '15px' }}
            />
          </Form.Item>

          {/* PASSWORD INPUT */}
          <Form.Item
            name="password"
            rules={[{ required: true, message: 'Please input your Password!' }]}
          >
            <Input.Password 
              prefix={<LockOutlined style={{ color: '#bfbfbf', marginRight: '8px' }} />} 
              placeholder="Password" 
              style={{ borderRadius: '12px', padding: '12px 16px', fontSize: '15px' }}
            />
          </Form.Item>

          {/* REMEMBER ME & FORGOT PASSWORD */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', marginTop: '-8px' }}>
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox style={{ color: '#595959', fontWeight: 500 }}>Remember me</Checkbox>
            </Form.Item>
            <a href="#" style={{ color: '#ff5c00', fontWeight: 600 }}>Forgot Password?</a>
          </div>

          {/* SUBMIT BUTTON */}
          <Form.Item style={{ margin: 0 }}>
            <Button 
              type="primary" 
              htmlType="submit" 
              block 
              style={{ 
                background: '#ff5c00', 
                borderColor: '#ff5c00', 
                height: '52px', 
                borderRadius: '12px',
                fontWeight: 700,
                fontSize: '16px',
                boxShadow: '0 4px 12px rgba(255, 92, 0, 0.2)'
              }}
            >
              Sign In
            </Button>
          </Form.Item>
        </Form>

        {/* FOOTER */}
        <div style={{ marginTop: '32px' }}>
          <Text style={{ color: '#8c8c8c' }}>
            Don't have an account? <a href="#" style={{ color: '#ff5c00', fontWeight: 600 }}>Sign up</a>
          </Text>
        </div>
      </div>
    </div>
  );
};

export default Login;
