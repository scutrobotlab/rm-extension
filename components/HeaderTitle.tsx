import { Button, Layout, Space } from "@douyinfe/semi-ui";
import { useNavigate } from "react-router-dom";
import { IconArrowLeft } from "@douyinfe/semi-icons";
import Title from "@douyinfe/semi-ui/lib/es/typography/title";
import React from "react";

interface Props {
  title: string;
  showBack?: boolean;
  style?: React.CSSProperties;
  heading?: 1 | 2 | 3 | 4 | 5 | 6;
  disabled?: boolean;
}

export function HeaderTitle({ title, showBack = true, style, heading = 1, disabled = false }: Props) {
  const { Header } = Layout;
  const navigate = useNavigate();

  return (
    <Header style={{ textAlign: 'center', ...style }}>
      <Space spacing={12}>
        {showBack && (
          <Button
            icon={<IconArrowLeft/>}
            onClick={() => {
              navigate('/popup.html');
            }}
            disabled={disabled}
          />
        )}
        <Title heading={heading}>{title}</Title>
      </Space>
    </Header>
  );
}
