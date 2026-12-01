export type Props = {
    title: string;
    columnNames: array;
    rows: array;
};

export function Table({ title, columnNames=[], rows=[] }: Props) {
    return (<table>
        <thead>
            <tr>
                {columnNames.map((name, i) => <th key={i}>{name}</th>)}
            </tr>
        </thead>
        <tbody>
            {rows.map((row, i) => <tr key={i}>
                {row.map((cell, j) => <td key={j}>{cell}</td>)}
            </tr>)}
        </tbody>
    </table>);
};