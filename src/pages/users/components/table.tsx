import { useMemo, useState } from "react";
import { Table } from "antd";
import type { Key } from "react";
import type { IUser } from "@/types/IUser.type";
import { getColumns } from "./columns";
import { TableToolbar } from "./table-toolbar";
import { FormModal } from "./form-modal";
import { DeleteConfirmModal } from "./delete-confirm-modal";
import { entityPage } from "../config-page.const";

interface UsersTableProps {
  data: IUser[];
  isLoading: boolean;
}

export function TableMain({ data, isLoading }: UsersTableProps) {
  const [selectedRowKeys, setSelectedRowKeys] = useState<Key[]>([]);
  const [searchText, setSearchText] = useState("");
  const [editingEntity, setEditingEntity] = useState<IUser | null>(null);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [entitiesToDelete, setEntitiesToDelete] = useState<IUser[]>([]);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const filteredData = useMemo(() => {
    if (!searchText) return data;
    const lower = searchText.toLowerCase();
    return data.filter(
      (u) =>
        u.name.toLowerCase().includes(lower) ||
        u.email.toLowerCase().includes(lower),
    );
  }, [data, searchText]);

  function handleEdit(record: IUser) {
    setEditingEntity(record);
    setIsFormModalOpen(true);
  }

  function handleDelete(record: IUser) {
    setEntitiesToDelete([record]);
    setIsDeleteModalOpen(true);
  }

  function handleBulkDelete() {
    const selected = data.filter((u) => selectedRowKeys.includes(u.id));
    setEntitiesToDelete(selected);
    setIsDeleteModalOpen(true);
  }

  function handleCreate() {
    setEditingEntity(null);
    setIsFormModalOpen(true);
  }

  function handleFormClose() {
    setIsFormModalOpen(false);
    setEditingEntity(null);
  }

  function handleDeleteClose() {
    setIsDeleteModalOpen(false);
    setEntitiesToDelete([]);
    setSelectedRowKeys([]);
  }

  const columns = getColumns({ onEdit: handleEdit, onDelete: handleDelete });

  return (
    <>
      <TableToolbar
        searchText={searchText}
        onSearchChange={setSearchText}
        selectedCount={selectedRowKeys.length}
        onBulkDelete={handleBulkDelete}
        onCreate={handleCreate}
      />

      <Table
        rowKey="id"
        columns={columns}
        dataSource={filteredData}
        loading={isLoading}
        rowSelection={{
          selectedRowKeys,
          onChange: setSelectedRowKeys,
        }}
        pagination={{
          pageSize: 10,
          showTotal: (total) =>
            `Total: ${total} ${entityPage.plural.toLowerCase()}`,
        }}
        scroll={{ x: "max-content" }}
      />

      <FormModal
        open={isFormModalOpen}
        editingEntity={editingEntity}
        onClose={handleFormClose}
      />

      <DeleteConfirmModal
        open={isDeleteModalOpen}
        entitiesToDelete={entitiesToDelete}
        onClose={handleDeleteClose}
      />
    </>
  );
}
