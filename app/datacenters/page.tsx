import { CSVTable } from "/app/datacenters/_components/csvtable";
import csv from "/data/data_centers.csv";

export default function Page() {
  return (
    <div>
      <h1>Datacenters</h1>
      <CSVTable title="TEST" csv={csv}></CSVTable>
    </div>
  );
}
