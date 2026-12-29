# Portfólio de Rhuann Mayta Apaza

Meu site pessoal, com projetos, certificados, experiência e currículo: https://rhuanncarvalho.pages.dev

O visitante escolhe uma área (CRM, planos de saúde, IA ou web) e o site reorganiza o crachá, os projetos, os certificados e o currículo para baixar.

## Destaques técnicos

- HTML, CSS e JavaScript puro, com uma única biblioteca (Matter.js)
- Crachá 3D com cordão simulado por física (integração de Verlet), que pode ser puxado e virado
- Malha 3D em WebGL na abertura, tambor 3D com a linha do tempo e habilidades com física (Matter.js)
- Anel 3D de certificados com arraste, inércia e teclado
- Notebook e celular 3D controlados pela rolagem
- Demonstração de cada projeto em um notebook 3D, com passos automáticos e README para ler na página
- Versão sem movimento para quem usa "reduzir movimento" no sistema
- Cabeçalhos de segurança (CSP e outros) em `_headers`

## Como atualizar

| O que mudar | Onde |
|---|---|
| Certificados, projetos e textos de cada área | `dados.js` |
| README que abre dentro do site | `readmes/<repositório>.html` |
| Experiência, estudos e contato | `index.html` |
| Currículos em PDF | `curriculos/` |

Hospedagem na Cloudflare Pages.
