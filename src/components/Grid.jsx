import Light from './Light.jsx';

export default function Grid({ size, lights, onLightClick }) {
  const rows = [];
  for (let row = 0; row < size; row++) {
    const cells = [];
    for (let col = 0; col < size; col++) {
      const index = row * size + col;
      const isLit = lights[index];
      cells.push(
        <Light
          key={index}
          isLit={isLit}
          onClick={() => onLightClick(index)}
        />
      );
    }
    rows.push(
      <div className="row" key={row}>
        {cells}
      </div>
    );
  }

  return <div className="grid">{rows}</div>;
}
