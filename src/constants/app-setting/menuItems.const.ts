import type { UserRole } from "../../types/IUser.type";

interface MenuItem {
    label: string;
    to?: string;
    items?: MenuItem[];
    role?: UserRole
}

export const menuOptionsCommon: MenuItem[] = [
    {
        label: "Usuários",
        to: "/app/users",
        role: 'admin'
    },
]

export const menuOptionsTim: MenuItem[] = [
    ...menuOptionsCommon,
    {
        label: "Dashboard",
        to: "/app",
    },
    {
        label: "Opção 1 TIM",
        items: [
            {
                label: "opção 1.1",
                to: "/app/tim/example",
            },
            {
                label: "opção 1.2",
                to: "/app/tim/example",
            },
        ],
    },
];

export const menuOptionsVivo: MenuItem[] = [
    ...menuOptionsCommon,
    {
        label: "Dashboard",
        to: "/app",
    },
    {
        label: "Opção 1 VIVO",
        items: [
            {
                label: "opção 1.1",
                to: "/app/vivo/example",
            },
            {
                label: "opção 1.2",
                to: "/app/vivo/example",
            },
        ],
    },
];

export const menuOptionsClaro: MenuItem[] = [
    ...menuOptionsCommon,
    {
        label: "Dashboard",
        to: "/app",
    },
    {
        label: "Opção 1 CLARO",
        items: [
            {
                label: "opção 1.1",
                to: "/app/claro/example",
            },
            {
                label: "opção 1.2",
                to: "/app/claro/example",
            },
        ],
    },
];