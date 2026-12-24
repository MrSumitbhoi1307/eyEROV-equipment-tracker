
import { useState, useEffect } from "react";

function EquipmentForm({ onEquipmentAdded, editingEquipment }) {
    const [name, setName] = useState("");
    const [type, setType] = useState("");
    const [status, setStatus] = useState("Available");

    useEffect(() => {
        if (editingEquipment) {
            setName(editingEquipment.name);
            setType(editingEquipment.type);
            setStatus(editingEquipment.status);
        } else {
            setName("");
            setType("");
            setStatus("Available");
        }
    }, [editingEquipment]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const equipment = {
            name,
            type,
            status
        };

        await onEquipmentAdded(equipment);

        setName("");
        setType("");
        setStatus("Available");
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>{editingEquipment ? "Edit Equipment" : "Add Equipment"}</h2>

            <input
                type="text"
                placeholder="Equipment Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />

            <input
                type="text"
                placeholder="Equipment Type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                required
            />

            <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
            >
                <option value="Available">Available</option>
                <option value="In Use">In Use</option>
                <option value="Maintenance">Maintenance</option>
            </select>

            <button type="submit">
    {editingEquipment ? "Update Equipment" : "Add Equipment"}
</button>
        </form>
    );
}

export default EquipmentForm;
