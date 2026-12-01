import { Table } from "/app/datacenters/_components/table";

export type Props = {
    title: string
    csv: string
};

export function CSVTable({ title="", csv="" }: Props) {
  var lines = csv.split("\n");
  var rows = lines.slice(1).map(line => line.split(","));
  return (
    <Table title={title} columnNames={lines[0].split(",")} rows={rows}></Table>
  );
}
