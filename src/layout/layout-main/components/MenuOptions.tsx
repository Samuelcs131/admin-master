import { useNavigate } from "@tanstack/react-router";
import { Button, Dropdown } from "antd";
import { type JSX } from "react";
import { appSetting } from "../../../constants/app-setting/config.const";
import { useAuth } from "@/context/auth-provider";

export function MenuOptions(): JSX.Element {
  const navigate = useNavigate();
  const { user } = useAuth();

  function navigeteTo(to?: string) {
    if (to) navigate({ to });
  }

  return (
    <div className="flex gap-2">
      {appSetting.optionsMenu.map((item, index) => {
        if (item.role && item.role !== user?.role) return null;

        const subItems = item.items?.map((subItem, idx) => ({
          key: `${index}-${idx}`,
          label: <a onClick={() => navigeteTo(subItem.to)}>{subItem.label}</a>,
        }));

        if (subItems)
          return (
            <Dropdown
              key={index}
              menu={{ items: subItems }}
              placement="bottomLeft"
              arrow={{ pointAtCenter: true }}
            >
              <Button>{item.label}</Button>
            </Dropdown>
          );

        return (
          <Button key={index} onClick={() => navigeteTo(item.to)}>
            {item.label}
          </Button>
        );
      })}
    </div>
  );
}
