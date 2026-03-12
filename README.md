# Hotel Landing

Este é um projeto de site de landing page para um hotel, construído como um pequeno teste e demonstração de workflow com React, Vite e Tailwind CSS. O projeto também serviu como experimentação usando prompts no ChatGPT para gerar descrições, componentes e ajustar a configuração do ambiente.

> ⚠️ **Observação**: o desenvolvimento deste projeto envolveu a interação com o modelo ChatGPT para obtenção de instruções e exemplos — o que o torna um projeto "gerado com prompts" de forma intencional.

---

## Tecnologias Utilizadas

- **React 19** (via Vite)
- **Vite** como bundler/servidor de desenvolvimento
- **Tailwind CSS** para estilo utilitário
- **PostCSS** com autoprefixer
- **Lucide-react** para ícones (instalado como dependência)

## Estrutura do Projeto

```
hotel-landing/
├─ public/                # arquivos estáticos
├─ src/
│  ├─ assets/             # imagens, fontes, etc.
│  ├─ components/         # componentes React reutilizáveis
│  │   └─ Hero.jsx        # exemplo de componente
│  ├─ App.jsx             # componente raiz
│  ├─ main.jsx            # ponto de entrada do React
│  ├─ index.css           # estilos base do Tailwind (compilados)
│  └─ output.css          # CSS processado (gerado durante desenvolvimento)
├─ package.json           # dependências e scripts
├─ tailwind.config.js     # configuração do Tailwind
├─ postcss.config.js      # configurações do PostCSS
├─ vite.config.js         # configurações do Vite
└─ README.md              # este arquivo
```

## Como Executar

1. **Instale as dependências**:

   ```bash
   npm install
   ```

2. **Desenvolvimento**:

   ```bash
   npm run dev
   ```

   Isso iniciará o servidor de desenvolvimento do Vite em `http://localhost:5173`.

3. **Build para produção**:

   ```bash
   npm run build
   ```

4. **Preview local do build**:
   ```bash
   npm run preview
   ```

> 💡 O Tailwind CSS é compilado automaticamente pelo PostCSS durante o build do Vite. Caso necessário, é possível manualmente gerar `src/output.css` com:
>
> ```bash
> npx tailwindcss -i ./src/index.css -o ./src/output.css --watch
> ```

## Considerações Finais

Esta landing page é simples e serve como base para projetos maiores. A ideia era montar algo funcional rapidamente enquanto se aprende a integrar Tailwind com Vite/React e também testar o uso de prompts no ChatGPT como parte do fluxo de desenvolvimento.

Fique à vontade para clonar, modificar e usar como referência.

---

_Projeto finalizado em março de 2026._
