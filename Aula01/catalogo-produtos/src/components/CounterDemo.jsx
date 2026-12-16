import { useState } from 'react';

function CounterDemo() {
  const [counter, setCounter] = useState(0);

  return (
    <section className="counter-demo" aria-labelledby="counter-title">
      <div>
        <p className="eyebrow">Demonstração de estado</p>
        <h2 id="counter-title">Contador interativo</h2>
        <p>
          O valor está no estado do componente. Cada evento solicita uma nova
          renderização da interface.
        </p>
      </div>

      <div className="counter-controls">
        <output aria-live="polite">{counter}</output>
        <div>
          <button type="button" onClick={() => setCounter(counter - 1)}>
            Diminuir
          </button>
          <button type="button" onClick={() => setCounter(0)}>
            Reiniciar
          </button>
          <button type="button" onClick={() => setCounter(counter + 1)}>
            Incrementar
          </button>
        </div>
      </div>
    </section>
  );
}

export default CounterDemo;
