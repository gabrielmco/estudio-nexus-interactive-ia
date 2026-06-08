# 🌌 Nexus Interactive | Boutique de Software & IA Premium

![Hero Screenshot](hero-screenshot.png)


Nexus Interactive é uma landing page de altíssimo nível (Awwwards Style) desenvolvida para representar uma **Boutique de Engenharia de Software, Inteligência Artificial Avançada e Experiências Digitais Premium**. 

O projeto combina uma estética minimalista e futurista a interações físicas e de animação altamente fluidas para entregar uma experiência imersiva de nível mundial.

---

## 🛠️ Tecnologias de Elite Utilizadas

O desenvolvimento priorizou o estado da arte do front-end moderno para atingir performance máxima e fluidez orgânica nas interações:

*   **Core:** [Next.js 13](https://nextjs.org/) (App Router) + React para renderização de alta performance.
*   **Animações de Scroll & Timeline:** [GSAP 3](https://greensock.com/gsap/) (GreenSock) + `ScrollTrigger` para sincronia física impecável com o movimento do usuário.
*   **Física Interativa & Transições:** [Framer Motion](https://www.framer.com/motion/) para animações baseadas em estados de alta fluidez.
*   **Scroll Suave Premium:** [@studio-freight/lenis](https://github.com/studio-freight/lenis) acoplado diretamente ao loop de renderização (`ticker`) do GSAP, entregando um peso físico de rolagem extremamente suave ("suave feel").
*   **Estilização:** CSS/Sass moderno estruturado em `CSS Modules` (`.module.scss`) para escopo encapsulado e controle pixel-perfect.

---

## 🌟 Recursos de Interação & UX Premium

*   **Hero Infinito Tipográfico (Gsap Marquee):** Um banner com tipografia gigante em loop contínuo e bidirecional cuja direção e velocidade reagem fisicamente ao movimento de scroll do mouse.
*   **Filtro Dinâmico de Iluminação:** Overlay de gradiente imersivo e sombras projetadas no cabeçalho e tipografias principais para legibilidade impecável sobre qualquer asset.
*   **Efeito Hover Magnético com Cursor Customizado:** Galeria de projetos avançados onde um modal flutuante com a imagem do projeto segue fisicamente a posição do mouse com atrito físico (`gsap.quickTo`).
*   **Carrossel Parallax Duplo:** Fileiras de renders 3D minimalistas e painéis de dados que deslizam em direções opostas em sincronia de parallax de alta velocidade com o scroll.
*   **Botões Magnéticos Interativos:** CTAs que se atraem magneticamente em direção ao cursor do usuário, estimulando taxas de clique mais elevadas.

---

## 🚀 Como Executar Localmente

### 1. Clonar o repositório
```bash
git clone https://github.com/seu-usuario/nexus-interactive.git
cd nexus-interactive
```

### 2. Instalar dependências
```bash
npm install
```

### 3. Rodar o servidor de desenvolvimento
```bash
npm run dev
```
Acesse `http://localhost:3000` no seu navegador.

### 4. Compilar para produção
```bash
npm run build
npm run start
```

---

## 📁 Estrutura de Pastas Chave

```text
├── public/
│   └── images/          # Assets 3D e imagens de projetos otimizadas
├── src/
│   ├── app/             # Rotas e entrypoints do Next.js
│   ├── common/          # Componentes reutilizáveis (Magnetic, RoundedButton)
│   └── components/      # Componentes principais (Header, Landing, Projects, SlidingImages, Contact)
```

---

Desenvolvido com foco extremo em **design de alta conversão, interatividade de elite e rigor estético**. Pronto para publicação! 🚀
