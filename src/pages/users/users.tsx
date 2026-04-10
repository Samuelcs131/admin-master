import { Typography } from "antd";
import { TableMain } from "./components/table";
import { entityPage, useListEntity } from "./config-page.const";

export function UsersPage() {
  const { data = [], isLoading } = useListEntity();

  return (
    <div style={{ padding: 24 }}>
      <Typography.Title level={3} style={{ marginBottom: 24 }}>
        {entityPage.plural}
      </Typography.Title>
      <TableMain data={data} isLoading={isLoading} />
    </div>
  );
}
