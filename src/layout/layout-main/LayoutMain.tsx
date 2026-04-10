import { Outlet, useNavigate } from "@tanstack/react-router";
import { Avatar, Button, Divider, Layout, Popover, theme } from "antd";
import { Content, Footer } from "antd/es/layout/layout";
import { appSetting } from "../../constants/app-setting/config.const";
import { MenuOptions } from "./components/MenuOptions";
import { useAuth } from "../../context/auth-provider";
import { summarizeName } from "../../utils/text.util";
import { useTheme } from "../../context/theme-provider";
import { MoonOutlined, SunOutlined } from "@ant-design/icons";

export function LayoutMain() {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { toggleDarkMode, isDarkMode } = useTheme();

  const handleSignOut = async () => {
    await logout();

    navigate({
      to: "/login",
      search: { redirect: location.href },
      replace: true,
    });
  };

  return (
    <Layout>
      <header className="px-12 py-2 dark:bg-gray-800 bg-gray-400  flex items-center justify-between w-full">
        <div className="flex items-center gap-1">
          <img className="h-5" src={appSetting.logo} alt="Logo" />

          {user?.partner_url_logo && (
            <>
              <Divider
                orientation="vertical"
                style={{ borderWidth: "1px", height: "20px" }}
              />

              <img
                className="h-5"
                src={user.partner_url_logo}
                alt="Partner Logo"
              />
            </>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Button
            type="text"
            onClick={toggleDarkMode}
            icon={isDarkMode ? <SunOutlined /> : <MoonOutlined />}
          />

          <Popover
            placement="bottomRight"
            content={
              <div>
                <div className="flex flex-col">
                  <span>{user?.name}</span>
                  <span>{user?.email}</span>
                </div>

                <Divider className="my-3!" />

                <Button
                  type="default"
                  className="w-full"
                  onClick={handleSignOut}
                >
                  Sair
                </Button>
              </div>
            }
          >
            <Avatar className="cursor-pointer">
              {user ? summarizeName(user?.name) : ""}
            </Avatar>
          </Popover>
        </div>
      </header>

      <div className="bg-gray-300 dark:bg-gray-600 px-12 py-2">
        <MenuOptions />
      </div>

      <Content className="px-12 mt-8">
        <div
          style={{
            background: colorBgContainer,
            minHeight: 280,
            padding: 24,
            borderRadius: borderRadiusLG,
          }}
        >
          <Outlet />
        </div>
      </Content>
      <Footer style={{ textAlign: "center" }}>
        {appSetting.name} admin ©{new Date().getFullYear()} criado por Leadmedia
      </Footer>
    </Layout>
  );
}
