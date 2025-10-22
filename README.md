# ⚛️ Exercícios com useState (React + Vite)

Este projeto foi criado com **Vite + React** para praticar o hook **useState** em diferentes situações.  
Os exercícios simulam interações simples com botões e inputs para entender o funcionamento de estados no React.

---

## 🚀 Tecnologias utilizadas
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- JavaScript (ES6+)
- HTML5 e CSS3

---

## 🧩 Exercícios propostos

### 1️⃣ Decrementar valor
Crie um estado chamado `myState` e altere o valor **(-1)** toda vez que o botão for clicado.

**Exemplo:**
```jsx
const [myState, setMyState] = useState(0);
<button onClick={() => setMyState(myState - 1)}>Diminuir (-1)</button>