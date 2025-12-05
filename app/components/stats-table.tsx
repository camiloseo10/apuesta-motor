interface StatsTableProps {
  title: string
  columns: string[]
  data: {
    name: string
    values: (string | number)[]
  }[]
  victoryIndex?: number
  caption?: string
}

export default function StatsTable({ title, columns, data, victoryIndex = 1, caption }: StatsTableProps) {
  return (
    <div className="bg-slate-50 p-4 rounded-custom">
      <h4 className="font-semibold text-lg mb-3">{title}</h4>
      <div className="overflow-x-auto">
        <table className="stats-table">
          <thead>
            <tr>
              {columns.map((column, index) => (
                <th
                  key={index}
                  className={`
                    ${index === 0 ? "rounded-tl-lg" : ""}
                    ${index === columns.length - 1 ? "rounded-tr-lg" : ""}
                  `}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.values.map((value, colIndex) => (
                  <td
                    key={colIndex}
                    className={`
                      ${colIndex === victoryIndex ? "victory-count" : ""}
                      ${rowIndex === data.length - 1 && colIndex === 0 ? "rounded-bl-lg" : ""}
                      ${rowIndex === data.length - 1 && colIndex === row.values.length - 1 ? "rounded-br-lg" : ""}
                    `}
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && <p className="stats-table-caption">{caption}</p>}
    </div>
  )
}
