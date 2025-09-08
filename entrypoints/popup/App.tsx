import { useState } from 'react';
import reactLogo from '@/assets/react.svg';
import wxtLogo from '/wxt.svg';
import './App.css';
import { Avatar, Button, ButtonGroup, Card, List, Space, Typography } from "@douyinfe/semi-ui";
import { IconArrowRight } from "@douyinfe/semi-icons";

function App() {
  const { Text, Title } = Typography;

  return (
    <>
      <div>
        <a href="https://wxt.dev" target="_blank">
          <img src={wxtLogo} className="logo" alt="WXT logo"/>
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo"/>
        </a>
      </div>
      <Title>WXT + React</Title>
      <div style={{ textAlign: 'start', marginTop: '2rem' }}>
        <Card title='飞书系列'>
          <Space
            vertical={true}
            align={'start'}>
            <Button
              iconPosition={'right'}
              icon={<IconArrowRight/>}>
              飞书文档转 RM 论坛文章
            </Button>
            <Button
              iconPosition={'right'}
              icon={<IconArrowRight/>}>
              飞书知识库转 RM 论坛专栏
            </Button>
          </Space>
        </Card>
      </div>
      <p className="read-the-docs" style={{ marginTop: '2rem' }}>
        华南理工大学机器人未来创新实验室华南虎战队
      </p>
    </>
  );
}

export default App;
