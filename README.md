# Avaliação Formadora 2 — Desenvolvimento Mobile
**Aluno:** Enzo Fernandes de Oliveira  
**Turma:** ADS0301M | **Unidade:** BS | **Turno:** Manhã  
**Professor:** Charles Bastos  
**Palavra-chave:** android

---

## 📁 Estrutura do Projeto

```
ionic-app/
├── src/
│   ├── app/
│   │   ├── home/                    ← Tela 1
│   │   │   ├── home.page.html
│   │   │   ├── home.page.ts
│   │   │   ├── home.page.scss
│   │   │   ├── home.module.ts
│   │   │   └── home-routing.module.ts
│   │   ├── color-change/            ← Tela 2
│   │   │   ├── color-change.page.html
│   │   │   ├── color-change.page.ts
│   │   │   ├── color-change.page.scss
│   │   │   ├── color-change.module.ts
│   │   │   └── color-change-routing.module.ts
│   │   ├── app.component.html
│   │   ├── app.component.ts
│   │   ├── app.component.scss
│   │   ├── app.module.ts
│   │   └── app-routing.module.ts
│   ├── assets/
│   │   └── foto.jpg                 ← ⚠️ COLOQUE SUA FOTO AQUI
│   ├── theme/
│   │   └── variables.scss
│   ├── global.scss
│   ├── index.html
│   └── main.ts
├── capacitor.config.ts
├── angular.json
├── package.json
└── tsconfig.json
```

---

## 🚀 Como criar o projeto do zero (recomendado)

> Use estes arquivos como referência e siga os passos abaixo no terminal.

### 1. Instalar o Ionic CLI (se ainda não tiver)
```bash
npm install -g @ionic/cli
```

### 2. Criar o projeto com template blank
```bash
ionic start avaliacao-formadora-2 blank --type=angular
cd avaliacao-formadora-2
```

### 3. Gerar as páginas
```bash
ionic generate page home        # já existe, pode pular
ionic generate page color-change
```

### 4. Copiar os arquivos
Substitua o conteúdo de cada arquivo conforme os arquivos fornecidos neste projeto.

### 5. Adicionar sua foto
Coloque sua foto em `src/assets/foto.jpg`

### 6. Rodar no browser
```bash
ionic serve
```

---

## 📱 Build para Android (APK)

### 1. Adicionar plataforma Android
```bash
ionic build
npx cap add android
npx cap sync
```

### 2. Abrir no Android Studio
```bash
npx cap open android
```

### 3. Gerar o APK no Android Studio
- Menu → **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
- O APK estará em: `android/app/build/outputs/apk/debug/app-debug.apk`

### 4. Instalar no smartphone
```bash
adb install android/app/build/outputs/apk/debug/app-debug.apk
```
ou transfira o arquivo via USB e instale manualmente.

---

## 📋 Checklist da Avaliação

- [x] Projeto Ionic 8 com template blank
- [x] Tela 1 (Home) com card de identificação
- [x] Nome completo, turma, unidade, turno
- [x] Palavra-chave: android
- [x] Foto do aluno em assets/
- [x] Botão de navegação para Tela 2
- [x] Tela 2 (Color Change) com ion-range (R, G, B)
- [x] Botão 1 muda cor do próprio botão
- [x] Botão 2 muda cor de fundo da tela
- [x] Botão 3 com back-button retorna para Home
- [x] CSS Custom Properties usadas
- [ ] Build APK gerado
- [ ] APK instalado no smartphone
- [ ] Código hospedado no GitHub
