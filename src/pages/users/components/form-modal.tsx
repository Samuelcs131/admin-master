import { useEffect } from "react";
import { Form, Input, Modal, Select, Row, Col } from "antd";
import {
  useCreateEntity,
  entityPage,
  useUpdateEntity,
  type EntityType,
  type FormValues,
} from "../config-page.const";

interface FormModalProps {
  open: boolean;
  editingEntity: EntityType | null;
  onClose: () => void;
}

export function FormModal({ open, editingEntity, onClose }: FormModalProps) {
  const [form] = Form.useForm<FormValues>();
  const createMutation = useCreateEntity();
  const updateMutation = useUpdateEntity();

  const isEditing = !!editingEntity;
  const isPending = createMutation.isPending || updateMutation.isPending;

  useEffect(() => {
    if (open && editingEntity) {
      form.setFieldsValue({
        ...editingEntity,
        business_id: editingEntity.business_id ?? undefined,
        partner_id: editingEntity.partner_id ?? undefined,
        password: undefined,
      });
    } else if (open) {
      form.resetFields();
    }
  }, [open, editingEntity, form]);

  async function handleSubmit() {
    const values = await form.validateFields();

    if (isEditing && editingEntity)
      updateMutation.mutate(
        {
          ...editingEntity,
          ...values,
          business_id: values.business_id ?? null,
          partner_id: values.partner_id ?? null,
          ...(values.password ? { password: values.password } : {}),
        },
        { onSuccess: onClose },
      );
    else
      createMutation.mutate(
        {
          ...values,
          business_id: values.business_id ?? null,
          partner_id: values.partner_id ?? null,
          password: values.password!,
        },
        { onSuccess: onClose },
      );
  }

  return (
    <Modal
      open={open}
      title={
        isEditing ? `Editar ${entityPage.name}` : `Novo(a) ${entityPage.name}`
      }
      okText={isEditing ? "Salvar" : "Criar"}
      cancelText="Cancelar"
      onOk={handleSubmit}
      onCancel={onClose}
      confirmLoading={isPending}
      destroyOnHidden
      width={600}
    >
      <Form
        form={form}
        layout="vertical"
        style={{ marginTop: 16 }}
        requiredMark="optional"
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="name"
              label="Nome"
              rules={[{ required: true, message: "Informe o nome" }]}
            >
              <Input placeholder="Nome completo" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="email"
              label="Email"
              rules={[
                { required: true, message: "Informe o email" },
                { type: "email", message: "Email inválido" },
              ]}
            >
              <Input placeholder="exemplo@email.com" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="telephone"
              label="Telefone"
              rules={[{ required: true, message: "Informe o telefone" }]}
            >
              <Input placeholder="(00) 00000-0000" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="role"
              label="Papel"
              rules={[{ required: true, message: "Selecione o papel" }]}
            >
              <Select
                placeholder="Selecione..."
                options={[
                  { label: "Admin", value: "admin" },
                  { label: "Usuário", value: "user" },
                ]}
              />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="password"
          label="Senha"
          rules={[{ required: !isEditing, message: "Informe a senha" }]}
        >
          <Input.Password
            placeholder={
              isEditing
                ? "Deixe em branco para manter a senha atual"
                : "Digite a senha"
            }
          />
        </Form.Item>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item name="business_id" label="Business ID">
              <Input placeholder="Opcional" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="partner_id" label="Partner ID">
              <Input placeholder="Opcional" />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
}
