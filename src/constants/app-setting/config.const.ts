import timLogo from "@/assets/logos/tim-logo.png";
import claroLogo from "@/assets/logos/claro-logo.svg";
import vivoLogo from "@/assets/logos/vivo-logo.png";
import { menuOptionsClaro, menuOptionsTim, menuOptionsVivo } from "./menuItems.const";

/* 
brisanet.megalead.digital
tim.megalead.digital
vivo.megalead.digital
algar.megalead.digital
claro.megalead.digital
nio.megalead.digital
vero.megalead.digital
c6.megalead.digital
vr.megalead.digital
*/

// const [subdomain] = window.location.hostname.split('.'); // - PRODUÇÃO
const subdomain = window.location.port // - DEV
const url = window.location.origin;


const options = {
    '9001': {
        name: 'Tim',
        logo: timLogo,
        primaryColor: '#002198',
        baseUrl: 'https://tim.megalead.digital',
        favicon: `${url}/favicon/tim.ico`,
        optionsMenu: menuOptionsTim
    },
    '9002': {
        name: 'Claro',
        logo: claroLogo,
        primaryColor: '#E60000',
        baseUrl: 'https://claro.megalead.digital',
        favicon: `${url}/favicon/claro.ico`,
        optionsMenu: menuOptionsClaro
    },
    '9003': {
        name: 'Vivo',
        logo: vivoLogo,
        primaryColor: '#4B0082',
        baseUrl: 'https://vivo.megalead.digital',
        favicon: `${url}/favicon/vivo.ico`,
        optionsMenu: menuOptionsVivo
    },
}

export const appSetting = options[subdomain as keyof typeof options] || options['9001'];