import { Button, Space, Tag } from "antd";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import type { TableColumnsType } from "antd";
import type { EntityType } from "../config-page.const";

interface GetColumnsParams {
  onEdit: (record: EntityType) => void;
  onDelete: (record: EntityType) => void;
}

export function getColumns({
  onEdit,
  onDelete,
}: GetColumnsParams): TableColumnsType<EntityType> {
  return [
    {
      title: "Nome",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Telefone",
      dataIndex: "telephone",
      key: "telephone",
    },
    {
      title: "Papel",
      dataIndex: "role",
      key: "role",
      filters: [
        { text: "Admin", value: "admin" },
        { text: "Usuário", value: "user" },
      ],
      onFilter: (value, record) => record.role === value,
      render: (role: string) => (
        <Tag color={role === "admin" ? "volcano" : "blue"}>
          {role === "admin" ? "Admin" : "Usuário"}
        </Tag>
      ),
    },
    {
      title: "Ações",
      key: "actions",
      align: "center",
      render: (_, record) => (
        <Space>
          <Button
            size="small"
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
          />
          <Button
            size="small"
            danger
            icon={<DeleteOutlined />}
            onClick={() => onDelete(record)}
          />
        </Space>
      ),
    },
  ];
}
