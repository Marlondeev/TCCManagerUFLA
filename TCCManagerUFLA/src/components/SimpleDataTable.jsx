import { Table } from 'react-bootstrap';
import EmptyState from './EmptyState';

function SimpleDataTable({ columns, rows, emptyTitle }) {
  if (!rows.length) {
    return <EmptyState title={emptyTitle} message="Nenhum dado foi retornado pela API." />;
  }

  return (
    <div className="table-card">
      <Table responsive hover className="align-middle mb-0">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>{column.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td key={column.key}>{column.render ? column.render(row) : row[column.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default SimpleDataTable;
