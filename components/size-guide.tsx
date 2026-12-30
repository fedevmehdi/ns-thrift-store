import { ChevronDown, Ruler } from "lucide-react";

// Adult reference sizes from the linked Nike chart. Listing sizes are entered separately.
const reference = [
  [36, 3.5, 4, 5.5],
  [37.5, 4.5, 5, 6.5],
  [38, 5, 5.5, 7],
  [38.5, 5.5, 6, 7.5],
  [39, 6, 6.5, 8],
  [40, 6, 7, 8.5],
  [40.5, 6.5, 7.5, 9],
  [41, 7, 8, 9.5],
  [42, 7.5, 8.5, 10],
  [42.5, 8, 9, 10.5],
  [43, 8.5, 9.5, 11],
  [44, 9, 10, 11.5],
  [44.5, 9.5, 10.5, 12],
  [45, 10, 11, 12.5],
  [46, 11, 12, 13.5],
];

export default function SizeGuide({ sizeEU }: { sizeEU?: string }) {
  return (
    <details className="size-guide">
      <summary>
        <Ruler size={17} /> Size guide <ChevronDown size={16} />
      </summary>
      <div className="guide-body">
        <p>
          Start with the sizes listed for the pair. For fit, measure a removable
          insole from shoes you wear comfortably, heel to toe, and compare it
          with the listed insole length.
        </p>
        <table>
          <caption>Adult sneaker reference · selected Nike sizes</caption>
          <thead>
            <tr>
              <th scope="col">EU</th>
              <th scope="col">UK</th>
              <th scope="col">PK*</th>
              <th scope="col">US men</th>
              <th scope="col">US women</th>
            </tr>
          </thead>
          <tbody>
            {reference.map(([eu, uk, men, women]) => (
              <tr
                key={eu}
                className={Number(sizeEU) === eu ? "current-size" : undefined}
              >
                <th scope="row">{eu}</th>
                <td>{uk}</td>
                <td>{uk}</td>
                <td>{men}</td>
                <td>{women}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          *This reference uses UK-style Pakistani numbering. Local brands also
          use EU-style numbers. Conversions vary by brand and model.
        </p>
        <div className="guide-sources">
          <a
            href="https://www.nike.com/gb/size-fit/mens-footwear"
            target="_blank"
            rel="noreferrer"
          >
            Nike size chart ↗
          </a>
          <a
            href="https://wahjee.com/pages/size-guide"
            target="_blank"
            rel="noreferrer"
          >
            PK/UK sizing example ↗
          </a>
        </div>
      </div>
    </details>
  );
}
