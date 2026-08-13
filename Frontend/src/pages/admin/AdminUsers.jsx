
import { useEffect, useState } from "react";
import API from "../../api/axios";

function AdminUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(null);

    // ==========================================
    // FETCH USERS
    // ==========================================

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);

            const res = await API.get("/admin/users");

            console.log("ADMIN USERS:", res.data);

            setUsers(res.data.users || []);
        } catch (error) {
            console.log(
                "ADMIN USERS ERROR:",
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                "Users load nahi hue"
            );
        } finally {
            setLoading(false);
        }
    };

    // ==========================================
    // UPDATE USER STATUS
    // ==========================================

    const updateStatus = async (userId, currentStatus) => {
        try {
            setUpdating(userId);

            const newStatus =
                currentStatus === "active"
                    ? "inactive"
                    : "active";

            const res = await API.put(
                `/admin/users/status/${userId}`,
                {
                    status: newStatus
                }
            );

            console.log(
                "USER STATUS UPDATE:",
                res.data
            );

            alert(
                res.data.message ||
                "User status updated successfully"
            );

            // Refresh users
            await fetchUsers();
        } catch (error) {
            console.log(
                "USER STATUS ERROR:",
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                "User status update nahi hua"
            );
        } finally {
            setUpdating(null);
        }
    };

    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {
        return (
            <section className="py-16 bg-gray-50 min-h-screen">
                <div className="max-w-7xl mx-auto px-6">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Loading Users...
                    </h1>
                </div>
            </section>
        );
    }

    // ==========================================
    // UI
    // ==========================================

    return (
        <section className="py-12 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-6">

                {/* HEADER */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-800">
                        User Management
                    </h1>

                    <p className="text-gray-600 mt-2">
                        Manage registered customers and user accounts.
                    </p>
                </div>

                {/* USER COUNT */}
                <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                    <div className="flex items-center justify-between">

                        <div>
                            <p className="text-gray-500">
                                Total Users
                            </p>

                            <h2 className="text-3xl font-bold text-gray-800 mt-1">
                                {users.length}
                            </h2>
                        </div>

                        <div className="text-5xl">
                            👥
                        </div>
                    </div>
                </div>

                {/* USERS TABLE */}
                <div className="bg-white rounded-xl shadow-md overflow-hidden">

                    {users.length === 0 ? (
                        <div className="p-10 text-center">

                            <div className="text-5xl mb-4">
                                👥
                            </div>

                            <h2 className="text-xl font-semibold text-gray-700">
                                No Users Found
                            </h2>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">

                            <table className="w-full">

                                <thead className="bg-gray-100">
                                    <tr>

                                        <th className="text-left px-6 py-4">
                                            ID
                                        </th>

                                        <th className="text-left px-6 py-4">
                                            Name
                                        </th>

                                        <th className="text-left px-6 py-4">
                                            Email
                                        </th>

                                        <th className="text-left px-6 py-4">
                                            Phone
                                        </th>

                                        <th className="text-left px-6 py-4">
                                            Role
                                        </th>

                                        <th className="text-left px-6 py-4">
                                            Status
                                        </th>

                                        <th className="text-left px-6 py-4">
                                            Joined
                                        </th>

                                        <th className="text-left px-6 py-4">
                                            Action
                                        </th>

                                    </tr>
                                </thead>

                                <tbody>

                                    {users.map((user) => (
                                        <tr
                                            key={user.id}
                                            className="border-t hover:bg-gray-50"
                                        >

                                            {/* ID */}
                                            <td className="px-6 py-4 font-semibold">
                                                #{user.id}
                                            </td>

                                            {/* NAME */}
                                            <td className="px-6 py-4">
                                                {user.full_name || "N/A"}
                                            </td>

                                            {/* EMAIL */}
                                            <td className="px-6 py-4">
                                                {user.email || "N/A"}
                                            </td>

                                            {/* PHONE */}
                                            <td className="px-6 py-4">
                                                {user.phone || "N/A"}
                                            </td>

                                            {/* ROLE */}
                                            <td className="px-6 py-4">

                                                {user.role === "admin" ? (
                                                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-semibold">
                                                        Admin
                                                    </span>
                                                ) : (
                                                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                                                        User
                                                    </span>
                                                )}

                                            </td>

                                            {/* STATUS */}
                                            <td className="px-6 py-4">

                                                {user.status === "active" ? (
                                                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                                                        Active
                                                    </span>
                                                ) : (
                                                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
                                                        Inactive
                                                    </span>
                                                )}

                                            </td>

                                            {/* JOINED */}
                                            <td className="px-6 py-4 text-gray-600">
                                                {user.createdAt
                                                    ? new Date(
                                                        user.createdAt
                                                    ).toLocaleDateString("en-IN")
                                                    : "N/A"}
                                            </td>

                                            {/* ACTION */}
                                            <td className="px-6 py-4">

                                                {/* Current logged-in admin */}
                                                {Number(user.id) === 1 &&
                                                user.role === "admin" ? (
                                                    <span className="text-gray-400 text-sm">
                                                        Current Admin
                                                    </span>
                                                ) : (
                                                    <button
                                                        disabled={
                                                            updating === user.id
                                                        }
                                                        onClick={() =>
                                                            updateStatus(
                                                                user.id,
                                                                user.status
                                                            )
                                                        }
                                                        className={`px-4 py-2 rounded-lg text-white font-medium ${
                                                            user.status ===
                                                            "active"
                                                                ? "bg-red-600 hover:bg-red-700"
                                                                : "bg-green-600 hover:bg-green-700"
                                                        } ${
                                                            updating === user.id
                                                                ? "opacity-50 cursor-not-allowed"
                                                                : ""
                                                        }`}
                                                    >
                                                        {updating === user.id
                                                            ? "Updating..."
                                                            : user.status ===
                                                              "active"
                                                            ? "Deactivate"
                                                            : "Activate"}
                                                    </button>
                                                )}

                                            </td>

                                        </tr>
                                    ))}

                                </tbody>

                            </table>
                        </div>
                    )}

                </div>

            </div>
        </section>
    );
}

export default AdminUsers;
