import { UsersService } from "@/services/users.service";

export const dictionaryQueryClient = {
    users: {
        name: 'Usuário',
        plural: 'Usuários',
        key: 'users',
        service: UsersService,
    },
}