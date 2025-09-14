import { Button } from "@douyinfe/semi-ui";
import { IconSetting } from "@douyinfe/semi-icons";

export function Lark2ForumNoClient() {
  return (
    <>
      <Button
        onClick={async () => {
          await chrome.runtime.openOptionsPage();
        }}
        iconPosition={'right'}
        icon={<IconSetting/>}>
        选项
      </Button>
    </>
  )
}