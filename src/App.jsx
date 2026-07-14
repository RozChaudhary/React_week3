import React, { useState,useEffect } from 'react';
import { Card } from 'antd';
import { Button, Drawer, Radio, Space } from 'antd';
import { Descriptions } from 'antd';
import axios from "axios";



const { Meta } = Card;
const items = [
  {
    key: '1',
    label: 'UserName',
    children: 'Zhou Maomao',
  },
  {
    key: '2',
    label: 'Telephone',
    children: '1810000000',
  },
  {
    key: '3',
    label: 'Live',
    children: 'Hangzhou, Zhejiang',
  },
  {
    key: '4',
    label: 'Remark',
    children: 'empty',
  },
  {
    key: '5',
    label: 'Address',
    children: 'No. 18, Wantang Road, Xihu District, Hangzhou, Zhejiang, China',
  },
  ];
const App = () => {
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState('right');
  const [size, setSize] = useState(256);
  const onChange = e => {
    setSize(256);
    setPlacement(e.target.value);
  };
const [users, setUsers] = useState([]);
useEffect(() => {
  axios
    .get("https://fakestoreapi.com/products")
    .then((response) => {
      setUsers(response.data);
    })
    .catch((error) => {
      console.error("Error fetching data:", error);
    });
}, []);


 
  return (
    <>
      <Space style={{ marginBottom: 16 }}>
        <Radio.Group
          value={placement}
          onChange={onChange}
          options={['top', 'right', 'bottom', 'left'].map(pos => ({
            label: pos,
            value: pos,
          }))}
        />
        <Button type="primary" onClick={() => setOpen(true)} >
          Stable Hello
        </Button>
      </Space>
      <div>Current size: {size}px</div>
      <Drawer
        title="Stable Hello"
        placement={placement}
        onClose={() => setOpen(false)}
        open={open}
        key={placement}
        size={size}
        resizable={{
          onResize: newSize => setSize(newSize),
        }}
      >
        <p>Following is the API</p>
            <p>Current size: {size}px</p>
         {users.map((user) => (
          <div
            key={user.id}
            style={{
              marginBottom: "15px",
              borderBottom: "1px solid gray",
              paddingBottom: "10px",
            }}
          >
            
            <p>ID: {user.id}</p>
            <p>Title: {user.title}</p>
            <p>Price: {user.price}</p>
          </div>
        ))}
        
        

      </Drawer>

      <Card
    hoverable
    variant="borderless"
    style={{ width: 240 }}
    cover={
      <img
        draggable={false}
        alt="example"
        src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png"
      />
    }
  >
    <Meta title="Europe Street beat" description="www.instagram.com" />
  </Card>
  <Card
    hoverable
    variant="borderless"
    style={{ width: 240 }}
    cover={
      <img
        draggable={false}
        alt="example"
        src="https://plus.unsplash.com/premium_photo-1664474619075-644dd191935f?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2V8ZW58MHx8MHx8fDA%3D"
      />
    }
  >
    <Meta title="Europe Street beat" description="www.instagram.com" />
  </Card>
   <Descriptions
      title="User Info"
      items={items}
    />
  </>
  );
};
export default App;