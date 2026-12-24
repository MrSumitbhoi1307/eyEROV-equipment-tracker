
import { useEffect, useState } from "react";

import EquipmentForm from "./components/EquipmentForm";
import EquipmentTable from "./components/EquipmentTable";
import Login from "./pages/Login";
import socket from "./socket";

import {
    getEquipment,
    addEquipment,
    updateEquipment,
    deleteEquipment
} from "./services/api";

import "./App.css";

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(
        !!sessionStorage.getItem("token")
    );

    const [equipmentList, setEquipmentList] = useState([]);
    const [editingEquipment, setEditingEquipment] = useState(null);

    const user = JSON.parse(sessionStorage.getItem("user") || "{}");

    const loadEquipment = async () => {
        try {
            const response = await getEquipment();
            setEquipmentList(response.data);
        } catch (error) {
            console.error("Error loading equipment:", error);
        }
    };

    useEffect(() => {
        if (!isLoggedIn) return;

        loadEquipment();

        const handleEquipmentUpdate = () => {
            loadEquipment();
        };

        socket.on("equipmentUpdated", handleEquipmentUpdate);

        return () => {
            socket.off("equipmentUpdated", handleEquipmentUpdate);
        };
    }, [isLoggedIn]);

    const handleAddEquipment = async (equipment) => {
        try {
            if (editingEquipment) {
                await updateEquipment(editingEquipment._id, equipment);
                setEditingEquipment(null);
            } else {
                await addEquipment(equipment);
            }

            await loadEquipment();
        } catch (error) {
            console.error("Error saving equipment:", error);
            alert("Unable to save equipment");
        }
    };

    const handleEdit = (item) => {
        setEditingEquipment(item);
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this equipment?"
        );

        if (!confirmDelete) return;

        try {
            await deleteEquipment(id);
            await loadEquipment();
        } catch (error) {
            console.error("Error deleting equipment:", error);
            alert("Unable to delete equipment");
        }
    };

    const handleLogout = () => {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");

        setIsLoggedIn(false);
        setEquipmentList([]);
        setEditingEquipment(null);
    };

    if (!isLoggedIn) {
        return <Login onLoginSuccess={() => setIsLoggedIn(true)} />;
    }

    const totalEquipment = equipmentList.length;

    const availableEquipment = equipmentList.filter(
        (item) => item.status === "Available"
    ).length;

    const inUseEquipment = equipmentList.filter(
        (item) => item.status === "In Use"
    ).length;

    const maintenanceEquipment = equipmentList.filter(
        (item) => item.status === "Maintenance"
    ).length;

    return (
        <div className="dashboard">

            <header className="topbar">
                <div className="company-brand">
                    <div className="brand-mark">E</div>
                    <div>
                        <h2>EyeROV</h2>
                        <p>Equipment Management</p>
                    </div>
                </div>

                <div className="topbar-right">
                    <div className="user-details">
                        <strong>{user.name || "Equipment Operator"}</strong>
                        <span>{user.email || "Signed in"}</span>
                    </div>

                    <button className="logout-btn" onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </header>

            <main className="dashboard-content">

                <section className="page-heading">
                    <div>
                        <span className="eyebrow">INVENTORY MANAGEMENT</span>
                        <h1>Equipment Overview</h1>
                        <p>
                            Monitor equipment availability and manage inventory records.
                        </p>
                    </div>

                    <div className="connection-status">
                        <span className="status-dot"></span>
                        Live Updates Enabled
                    </div>
                </section>

                <section className="stats-grid">

                    <div className="stat-card">
                        <p>Total Equipment</p>
                        <h2>{totalEquipment}</h2>
                        <span>All registered equipment</span>
                    </div>

                    <div className="stat-card">
                        <p>Available</p>
                        <h2>{availableEquipment}</h2>
                        <span>Ready for operation</span>
                    </div>

                    <div className="stat-card">
                        <p>In Use</p>
                        <h2>{inUseEquipment}</h2>
                        <span>Currently in operation</span>
                    </div>

                    <div className="stat-card">
                        <p>Maintenance</p>
                        <h2>{maintenanceEquipment}</h2>
                        <span>Under maintenance</span>
                    </div>

                </section>

                <section className="management-section">

                    <div className="form-panel">
                        <EquipmentForm
                            onEquipmentAdded={handleAddEquipment}
                            editingEquipment={editingEquipment}
                        />
                    </div>

                    <div className="table-panel">
                        <EquipmentTable
                            equipmentList={equipmentList}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    </div>

                </section>

                <footer className="dashboard-footer">
                    <span>EyeROV Equipment Tracker</span>
                    <span>Inventory Management System</span>
                </footer>

            </main>
        </div>
    );
}

export default App;
