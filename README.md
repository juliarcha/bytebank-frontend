# Tech Challenge: Bytebank

Este projeto implementa o front-end para o **ByteBank**, uma aplicação simulada de internet banking, como parte do Tech Challenge para a pós-graduação em Front-End Engineering da FIAP. Nesta primeira versão, a aplicação permite visualizar saldo, extrato, e gerenciar transações financeiras, com as funcionalidades de adicionar, editar, visualizar detalhes e excluir.

---

## Funcionalidades principais

| **Funcionalidade**         | **Descrição**                                                                                                                                                                                                           |
|----------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Homepage**               | Página de visão geral que exibe **saldo** da conta corrente, **extrato** das últimas transações e **formulário** rápido para adicionar nova transação.                                                                  |
| **Listagem de transações** | Página dedicada que exibe todas as transações, com opções de **visualização** (layout de tabela na versão *Desktop* e de cards nas versões *Tablet/Mobile*) e **ações** (adicionar, editar, excluir e visualizar detalhes). |
| **Adicionar transação**    | Modal com formulário para adicionar novas transações. Os campos **Tipo de transação**, **Valor** e **Data** são obrigatórios.                                                                                           |
| **Editar transação**       | Modal com formulário pré-preenchido para editar transações existentes. O campo **Descrição** é opcional.                                                                                                                |
| **Detalhes da transação**  | Modal exibindo **informações detalhadas** de uma transação (valor, descrição, data, tipo, status e ID), com opção para adicionar uma descrição caso ainda não exista.                                                   |
| **Excluir transação**      | Funcionalidade de exclusão com *toast* de confirmação para segurança.                                                                                                                                                   |
| **Profile *dropdown***       | Menu *dropdown* no cabeçalho com informações do usuário e links de navegação.                                                                                                                                             |
| **Design responsivo**      | Layout adaptado para *Desktop*, *Tablet* e *Mobile*.                                                                                                                                                                          |

---

## Tecnologias utilizadas

* **Framework:** Next.js (v14 com App Router)
* **Linguagem:** TypeScript
* **Estilização:** Tailwind CSS
* **Gerenciamento de estado:** React Context API
* **Componentes:** React (com *Hooks*)
* **Notificações (*Toasts*):** Sonner
* **Formulário (Input de moeda):** `react-currency-input-field`
* **Ícones:** Componentes SVG próprios
* **Fonte:** League Spartan (via `next/font`)
* **Documentação de componentes:** Storybook e `README.md`

---

## Como executar o projeto localmente

### **Pré-requisitos**

* **Node.js** (v18 ou superior recomendado)
* **npm** (geralmente vem com o Node.js)

### **Passos**

1.  Clone o repositório:

    ```bash
    git clone https://github.com/juliarcha/bytebank-frontend.git
    ```

2.  Entre na pasta do projeto:

    ```bash
    cd bytebank-frontend
    ```

3.  Instale as dependências:

    ```bash
    npm install
    ```

4.  Execute o servidor de desenvolvimento:

    ```bash
    npm run dev
    ```

5.  Acesse a aplicação:

    No navegador de sua preferência, acesse `http://localhost:3000`.

---

## Design system e componentes

A aplicação segue um design system para garantir consistência visual, utilizando *tokens* definidos no arquivo `tailwind.config.js` e componentes React reutilizáveis.

### 1. Design tokens

#### Cores principais

```js
colors: {
  brand: {
    background: '#E4EDE3',
    'primary-dark': '#004D61',
    'primary-light': '#C7CFC6',
    text: {
      primary: '#000000',
      secondary: '#FFFFFF',
      'green-highlight': '#47A138',
      'red-highlight': '#FF5031',
    },
  },
}
```

#### Tipografia

Fonte principal: **League Spartan**

```js
fontFamily: {
  sans: ['"League Spartan"', 'var(--font-league-spartan)', ...defaultTheme.fontFamily.sans],
},
fontSize: {
  'heading': ['28px', { fontWeight: '700' }],
  'body': ['20px', { fontWeight: '400' }],
  'small': ['16px', { fontWeight: '400' }],
}
```

#### Bordas

```js
borderRadius: {
  'brand': '24px',
}
```

### 2. Componentes reutilizáveis

Os principais componentes documentados podem ser testados com **Storybook**, executando o comando `npm run storybook` no terminal, ou visualizados através dos exemplos abaixo:

#### `Modal`

Componente usado para exibir conteúdo em *overlay*. Possui as seguintes variantes:

* `AddTransaction`

![Demonstração do modal de adicionar transações.](./docs/gifs/ModalAddTransaction.gif)

* `EditTransaction`

![Demonstração do modal de editar transações.](./docs/gifs/ModalEditTransaction.gif)

* `DetailsTransactionDefault`

![Demonstração da variante padrão do modal de detalhes, sem descrição e com status "Concluído".](./docs/gifs/ModalDetailsTransactionDefault.gif)

* `DetailsTransactionVariant`

![Demonstração da variante padrão do modal de detalhes, com descrição e status "Pendente".](./docs/gifs/ModalDetailsTransactionVariant.gif)

> **Como usar?**
> 
>   ```tsx
>   <Modal isOpen={estado} onClose={fechar} title="Título"> ... </Modal>
>   ```

#### `TransactionForm`

Formulário para adicionar ou editar transações.

* `AddForm`

![Demonstração do formulário de adicionar transações.](./docs/gifs/TransactionFormAddForm.gif)

* `EditForm`

![Demonstração do formulário de editar transações.](./docs/gifs/TransactionFormEditForm.gif)

> **Como usar?**
> 
>   ```tsx
>   // Adicionar
>   <TransactionForm onSubmit={handleAdicionar} />
> 
>   // Editar
>   <TransactionForm onSubmit={handleEditar} initialData={transacaoParaEditar} />
>   ```

#### `CustomSelect`

*Select* customizado usado nos formulários para representar o *input* de tipo de transação.

* `Default`

![Demonstração do select customizado.](./docs/gifs/CustomSelectDefault.gif)

> **Como usar?**
> 
>   ```tsx
>   <CustomSelect label="Tipo" options={listaOpcoes} value={valor} onChange={setValor} />
>   ```

#### `ProfileDropdown`

Menu *dropdown* com informações de perfil, exibido a partir do ícone `UserAvatar` no cabeçalho.

* `Default`

![Demonstração do menu dropdown de perfil.](./docs/gifs/ProfileDropdownDefault.gif)

> **Como usar?**
> 
>   Usado internamente pelo componente `Header`.
> 
>   ```tsx
>   <ProfileDropdown onClose={() => setProfileOpen(false)} />
>   ```

#### `Sidebar`

Menu lateral de navegação nas versões *Desktop/Tablet* e *overlay* na versão *Mobile*.

* `Desktop`

![Demonstração da Sidebar na versão Desktop.](./docs/gifs/SidebarDesktop.gif)

* `Mobile`

> [!IMPORTANT]
> Para visualização correta do componente no Storybook, ajuste a *viewport* para ***Large mobile*** ou ***Small mobile***.

![Demonstração da Sidebar na versão Mobile.](./docs/gifs/SidebarMobile.gif)

> **Como usar?**
> 
>   Usado internamente pelo componente `LayoutClient`:
> 
>   ```tsx
>   <Sidebar isOpen={isSidebarOpen} onClose={handleCloseSidebar} />
>   ```

#### `Header`

Cabeçalho fixo da aplicação.

* `Desktop`

![Demonstração do cabeçalho na versão Desktop.](./docs/gifs/HeaderDesktop.gif)

* `Mobile`

> [!IMPORTANT]
> Para visualização correta do componente no Storybook, ajuste a *viewport* para ***Large mobile*** ou ***Small mobile***.

![Demonstração do cabeçalho na versão Mobile.](./docs/gifs/HeaderMobile.gif)

> **Como usar?** 
> 
>   Usado internamente pelo componente `LayoutClient`.
> 
>   ```tsx
>   <Header onMenuClick={() => setSidebarOpen(true)} />
>   ```

---

## Vídeo demonstrativo

Para visualizar a navegação na aplicação e o uso das funcionalidades desenvolvidas até o momento, acesse o [vídeo demonstrativo no YouTube](https://youtu.be/vWCoRYzIj6E).

---

## Autora

* Júlia Rocha
* **Contato**: [LinkedIn](https://www.linkedin.com/in/juliarcha/)

---