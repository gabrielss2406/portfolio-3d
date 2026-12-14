import {profile} from '../../content/profile';
const order = ['trembao', 'ferias', 'connectfarm', 'moneyball', 'dezem', 'horta', 'tcc', 'elodrinks', 'notachef'];
export const projects = [...profile.projects].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
export const projectLinkLabel = (url: string) => url.includes('github.com/') ? 'Ver c?digo' : 'Acessar site';
