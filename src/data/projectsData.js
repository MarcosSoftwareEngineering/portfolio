import imgGateway from '../assets/GatWayPython.jpeg';
import imgBankApi from '../assets/Api_Bank.jpeg';
import imgPooDio from '../assets/Poo_Dio.jpeg';
import imgGessoBot from '../assets/gesso.jpeg';
import imgWppDash from '../assets/PaynelDisparos.jpeg';
import imgCanva from '../assets/canva.jpeg';

export const projectsData = [
  {
    id: 1,
    title: 'Python Payment Gateway API',
    description: 'Microsservico assíncrono para processamento de transacoes financeiras e checkout automatizado.',
    image: imgGateway,
    tags: ['Python', 'FastAPI', 'Pydantic'],
    link: 'https://github.com/MarcosSoftwareEngineering/python-payment-gateway'
  },
  {
    id: 2,
    title: 'RESTful Banking API',
    description: 'API corporativa para controle de contas correntes, transferencias e conciliacao bancaria.',
    image: imgBankApi,
    tags: ['Python', 'Flask', 'SQLAlchemy'],
    link: 'https://github.com/MarcosSoftwareEngineering/banking-api'
  },
  {
    id: 3,
    title: 'Sistema Bancario POO',
    description: 'Modelagem completa de fluxo bancario aplicando Programacao Orientada a Objetos avancada.',
    image: imgPooDio,
    tags: ['Python', 'POO', 'Clean Code'],
    link: 'https://github.com/MarcosSoftwareEngineering/sistema-bancario-dio-poo'
  },
  {
    id: 4,
    title: 'GessoBot Automation',
    description: 'Chatbot para captacao de leads e automacao de orcamentos pelo WhatsApp.',
    image: imgGessoBot,
    tags: ['Node.js', 'TypeScript', 'WhatsApp API'],
    link: 'https://github.com/MarcosSoftwareEngineering/gessobot'
  },
  {
    id: 5,
    title: 'WhatsApp Bot Dashboard',
    description: 'Painel administrativo para monitoramento de fluxos e metricas do chatbot.',
    image: imgWppDash,
    tags: ['React.js', 'WebSockets', 'Tailwind'],
    link: 'https://github.com/MarcosSoftwareEngineering/wpp-bot-dashboard'
  },
  {
    id: 6,
    title: 'React Canva Admin',
    description: 'Interface administrativa de alta performance para controle operacional interno.',
    image: imgCanva,
    tags: ['React.js', 'Context API', 'CSS Modules'],
    link: 'https://github.com/MarcosSoftwareEngineering/React_Canva_Admin'
  }
];

