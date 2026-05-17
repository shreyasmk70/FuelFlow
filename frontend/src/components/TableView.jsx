import { useAuth } from '../context/AuthContext';
import './TableView.css';

function TableView({ columns, data, onEdit, onDelete, primaryKey }) {
  const { isAdmin } = useAuth();

  return (
    <div className="table-container" id="data-table-container">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map(col => (
              <th key={col}>{col}</th>
            ))}
            {isAdmin && <th className="actions-col">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={row[primaryKey] || idx}>
              {columns.map(col => (
                <td key={col}>{row[col] ?? '—'}</td>
              ))}
              {isAdmin && (
                <td className="actions-cell">
                  <button
                    className="btn-edit"
                    onClick={() => onEdit(row)}
                    id={`edit-${row[primaryKey] || idx}`}
                  >
                    ✏️ Edit
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => onDelete(row[primaryKey])}
                    id={`delete-${row[primaryKey] || idx}`}
                  >
                    🗑️ Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="row-count">{data.length} record{data.length !== 1 ? 's' : ''}</p>
    </div>
  );
}

export default TableView;
