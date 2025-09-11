import { Button, Layout, Space } from "@douyinfe/semi-ui";
import { useNavigate } from "react-router";
import { useLocation } from "react-router-dom";
import { IconArrowLeft } from "@douyinfe/semi-icons";
import Title from "@douyinfe/semi-ui/lib/es/typography/title";

interface Props {
  title: string;
  showBack?: boolean;
  style?: React.CSSProperties;
}

export function HeaderTitle({ title, showBack = true, style }: Props) {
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
          />
        )}
        <Title heading={1}>{title}</Title>
      </Space>
    </Header>
  );
}
