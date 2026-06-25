import { useEffect, useMemo, useState } from 'react';
import { Table } from 'react-bootstrap';
import { paginateItems } from '../utils/pagination';
import EmptyState from './EmptyState';
import TablePagination from './TablePagination';

const PAGE_SIZE = 10;

function SimpleDataTable({ columns, rows, emptyTitle }) {
  const [page, setPage] = useState(1);
  const pagination = useMemo(() => paginateItems(rows, page, PAGE_SIZE), [page, rows]);

  useEffect(() => {
    if (page !== pagination.currentPage) {
      setPage(pagination.currentPage);
    }
  }, [page, pagination.currentPage]);

  if (!rows.length) {
    return <EmptyState title={emptyTitle} message="Nenhum dado foi retornado pela API." />;
  }

  return (
    <>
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
            {pagination.items.map((row) => (
              <tr key={row.id}>
                {columns.map((column) => (
                  <td key={column.key}>{column.render ? column.render(row) : row[column.key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
      <TablePagination
        currentPage={pagination.currentPage}
        totalPages={pagination.totalPages}
        totalItems={rows.length}
        pageSize={PAGE_SIZE}
        onPageChange={setPage}
      />
    </>
  );
}

export default SimpleDataTable;
