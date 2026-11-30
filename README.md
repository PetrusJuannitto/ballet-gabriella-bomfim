# Ballet Gabriella Bomfim — Site institucional

Site da academia **Ballet Gabriella Bomfim**, de Brumado (BA): *"onde a magia ganha vida através da dança"*.

🌐 **Site no ar:** https://petrusjuannitto.github.io/ballet-gabriella-bomfim/

## Tecnologias
- HTML5 semântico
- CSS3 com variáveis, Grid, Flexbox, animações e layout responsivo (mobile first nos breakpoints de 960px e 560px)
- JavaScript puro (sem frameworks): menu mobile, animação de entrada com `IntersectionObserver`, pétalas animadas e galeria com foto ampliada (`<dialog>`)

## Estrutura

```
ballet-gabriella-bomfim/
├── index.html            # Página principal
├── css/
│   └── style.css         # Estilos, organizados por seção
├── js/
│   └── main.js           # Interações
├── assets/
│   └── img/
│       ├── Gaby_fada.jpeg  # Foto da professora (seção Sobre)
│       ├── logo/           # Versões do logo (redondo, horizontal, nome, bailarina)
│       ├── eventos/        # Fotos dos eventos (festivais, conquistas)
│       └── galeria/        # Fotos dos figurinos
└── README.md
```

## Como rodar
Abra o `index.html` no navegador. Não precisa instalar nada.

## Como adicionar fotos
1. A foto da professora fica em `assets/img/Gaby_fada.jpeg`.
2. Fotos de eventos vão em `assets/img/eventos/`; figurinos em `assets/img/galeria/` (JPG, ~800–1000px de largura).
3. No `index.html`, troque os espaços "📷 Foto em breve" pelas tags `<img>`. Os comentários no próprio HTML mostram como.

## Como publicar uma atualização
```powershell
git add -A
git commit -m "Descrição da mudança"
git push
```
O GitHub Pages atualiza o site em cerca de 1 minuto.

## Seções
Início, Sobre, Turmas, Espetáculos e conquistas, Galeria, Frase de destaque, Contato (WhatsApp e mapa).

---
Desenvolvido por [Petrus Juannitto](https://github.com/PetrusJuannitto).
