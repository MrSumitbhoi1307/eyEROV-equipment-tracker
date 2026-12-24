
function EquipmentTable({ equipmentList, onEdit, onDelete }) {
    return (
        <div className="equipment-section">
            <div className="section-header">
                <div>
                    <h2>Equipment Inventory</h2>
                    <p>Manage and monitor your equipment</p>
                </div>
                <span className="equipment-count">
                    {equipmentList.length} Items
                </span>
            </div>

            <div className="table-container">
                <table className="equipment-table">
                    <thead>
                        <tr>
                            <th>Equipment Name</th>
                            <th>Equipment Type</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {equipmentList.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="empty-state">
                                    No equipment found. Add your first equipment.
                                </td>
                            </tr>
                        ) : (
                            equipmentList.map((item) => (
                                <tr key={item._id}>
                                    <td className="equipment-name">
                                        {item.name}
                                    </td>
                                    <td>{item.type}</td>
                                    <td>
                                        <span className={`status-badge ${item.status.toLowerCase().replace(" ", "-")}`}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="action-buttons">
                                        <button
                                            className="edit-btn"
                                            onClick={() => onEdit(item)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() => onDelete(item._id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default EquipmentTable;
