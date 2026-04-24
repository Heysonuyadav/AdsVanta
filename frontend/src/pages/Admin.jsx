import React, { useEffect, useMemo, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const statusColors = {
    Sales: "bg-blue-100 text-blue-800",
    Leads: "bg-green-100 text-green-800",
};

const Admin = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [leads, setLeads] = useState([]);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [goalFilter, setGoalFilter] = useState("All");

    // Admin key form state
    const [adminKey, setAdminKey] = useState("");
    const [keyError, setKeyError] = useState("");

    useEffect(() => {
        if (isAuthenticated) {
            fetchLeads();
            fetchApplications();
        }
    }, [isAuthenticated]);

    const fetchLeads = async () => {
        try {
            setLoading(true);
            setError("");
            const response = await fetch(`${API_URL}/api/leads`);
            if (!response.ok) {
                throw new Error("Failed to fetch leads");
            }
            const data = await response.json();
            const sorted = Array.isArray(data)
                ? data.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                : [];
            setLeads(sorted);
        } catch (err) {
            console.error(err);
            setError(err.message || "Unexpected error while fetching leads");
        } finally {
            setLoading(false);
        }
    };

    const fetchApplications = async () => {
        try {
            const response = await fetch(`${API_URL}/api/application`);
            if (!response.ok) {
                throw new Error("Failed to fetch applications");
            }
            const data = await response.json();
            setApplications(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleKeySubmit = (e) => {
        e.preventDefault();
        setKeyError("");
        if (adminKey === import.meta.env.VITE_ADMIN_KEY) {
            setIsAuthenticated(true);
        } else {
            setKeyError("Invalid admin key");
        }
    };

    const filteredLeads = useMemo(() => {
        const searchTerm = search.trim().toLowerCase();
        return leads.filter((lead) => {
            const matchesSearch =
                !searchTerm ||
                lead.name?.toLowerCase().includes(searchTerm) ||
                lead.business?.toLowerCase().includes(searchTerm);
            const matchesGoal = goalFilter === "All" || lead.goal === goalFilter;
            return matchesSearch && matchesGoal;
        });
    }, [leads, search, goalFilter]);

    const handleCopy = async (value) => {
        try {
            await navigator.clipboard.writeText(value);
            alert("Phone number copied to clipboard");
        } catch (err) {
            console.error(err);
            alert("Could not copy number");
        }
    };

    const handleDelete = async (leadId) => {
        if (!confirm("Are you sure you want to delete this lead? This action cannot be undone.")) {
            return;
        }

        try {
            const response = await fetch(`${API_URL}/api/leads/${leadId}`, {
                method: "DELETE",
            });

            if (!response.ok) {
                throw new Error("Failed to delete lead");
            }

            // Remove the lead from the local state
            setLeads(prevLeads => prevLeads.filter(lead => (lead._id || `${lead.whatsapp}-${lead.createdAt}`) !== leadId));
            alert("Lead deleted successfully");
        } catch (error) {
            console.error("Delete error:", error);
            alert("Failed to delete lead: " + error.message);
        }
    };

    const formatBudget = (budget) => {
        if (!budget) return "-";
        return typeof budget === "number" ? `₹${budget.toLocaleString()}` : budget;
    };

    const formatDate = (value) => {
        if (!value) return "-";
        const date = new Date(value);
        return isNaN(date.getTime()) ? value : date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
    };

    // Show admin key form if not authenticated
    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4 py-16 md:px-10">
                <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/90 p-8 shadow-xl shadow-slate-950/30">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-semibold text-white mb-2">
                            Admin Access
                        </h1>
                        <p className="text-slate-400">
                            Enter admin key to access the dashboard.
                        </p>
                    </div>

                    <form onSubmit={handleKeySubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Admin Key
                            </label>
                            <input
                                type="password"
                                value={adminKey}
                                onChange={(e) => setAdminKey(e.target.value)}
                                placeholder="Enter admin key"
                                className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 transition"
                                required
                            />
                        </div>

                        {keyError && (
                            <div className="rounded-xl bg-red-500/15 px-4 py-3 text-sm text-red-200 border border-red-500/20">
                                {keyError}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="w-full rounded-2xl bg-cyan-600 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                        >
                            Access Dashboard
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    // Show admin dashboard if authenticated
    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 px-4 py-26 md:px-10">
            <div className="mx-auto max-w-7xl">
                <div className="mb-8 rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-xl shadow-slate-950/30">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <div>
                            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Admin Dashboard</p>
                            <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                                Meta Ads Lead Manager
                            </h1>
                            <p className="mt-3 max-w-2xl text-slate-400">
                                View incoming leads, search by name or business, and contact prospects instantly.
                            </p>
                        </div>
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-3 shadow-inner shadow-slate-950/20">
                                <p className="text-sm text-slate-400">Total Leads</p>
                                <p className="mt-1 text-2xl font-semibold text-white">{leads.length}</p>
                            </div>
                            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-3 shadow-inner shadow-slate-950/20">
                                <p className="text-sm text-slate-400">Latest Update</p>
                                <p className="mt-1 text-lg font-medium text-white">{loading ? "Loading..." : `${filteredLeads.length} visible`}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
                    <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl shadow-slate-950/20">
                        <label className="block text-sm font-medium text-slate-300">Search leads</label>
                        <input
                            type="search"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search by name or business"
                            className="mt-3 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                        />
                    </div>

                    <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl shadow-slate-950/20">
                        <label className="block text-sm font-medium text-slate-300">Filter by goal</label>
                        <select
                            value={goalFilter}
                            onChange={(e) => setGoalFilter(e.target.value)}
                            className="mt-3 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                        >
                            <option value="All">All goals</option>
                            <option value="Sales">Sales</option>
                            <option value="Leads">Leads</option>
                        </select>
                    </div>
                </div>

                <div className="mt-8">
                    {loading ? (
                        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-10 text-center text-slate-400 shadow-xl shadow-slate-950/20">
                            Loading leads...
                        </div>
                    ) : error ? (
                        <div className="rounded-3xl border border-red-600/40 bg-red-500/10 p-8 text-center text-red-200">
                            {error}
                        </div>
                    ) : (
                        <>
                            <div className="mb-4 rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl shadow-slate-950/20">
                                <p className="text-sm text-slate-400">Showing {filteredLeads.length} lead{filteredLeads.length === 1 ? "" : "s"} sorted by newest first.</p>
                            </div>

                            <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/90 shadow-xl shadow-slate-950/20">
                                <div className="hidden md:block overflow-x-auto">
                                    <table className="min-w-full border-collapse text-left text-sm">
                                        <thead className="bg-slate-950 text-slate-400">
                                            <tr>
                                                <th className="px-6 py-4">Name</th>
                                                <th className="px-6 py-4">Business Name</th>
                                                <th className="px-6 py-4">Budget</th>
                                                <th className="px-6 py-4">WhatsApp</th>
                                                <th className="px-6 py-4">Goal</th>
                                                <th className="px-6 py-4">Date</th>
                                                <th className="px-6 py-4">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredLeads.length === 0 ? (
                                                <tr>
                                                    <td colSpan="7" className="px-6 py-4 text-center text-slate-400">
                                                        No leads found. Try changing your search or filter settings.
                                                    </td>
                                                </tr>
                                            ) : (
                                                filteredLeads.map((lead) => (
                                                    <tr key={lead._id || `${lead.whatsapp}-${lead.createdAt}`} className="border-t border-slate-800 transition hover:bg-slate-950/70">
                                                        <td className="px-6 py-4">{lead.name || "—"}</td>
                                                        <td className="px-6 py-4">{lead.business || "—"}</td>
                                                        <td className="px-6 py-4 text-slate-200">{formatBudget(lead.budget)}</td>
                                                        <td className="px-6 py-4">
                                                            <a
                                                                href={`https://wa.me/${lead.whatsapp?.replace(/[^0-9]/g, "")}`}
                                                                target="_blank"
                                                                rel="noreferrer"
                                                                className="text-cyan-400 hover:text-cyan-200"
                                                            >
                                                                {lead.whatsapp || "—"}
                                                            </a>
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${statusColors[lead.goal] || "bg-gray-100 text-gray-800"}`}>
                                                                {lead.goal || "—"}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4 text-slate-200">{formatDate(lead.createdAt)}</td>
                                                        <td className="px-6 py-4">
                                                            <div className="flex gap-2">
                                                                <button
                                                                    onClick={() => handleCopy(lead.whatsapp)}
                                                                    className="rounded-lg bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
                                                                >
                                                                    Copy
                                                                </button>
                                                                <button
                                                                    onClick={() => handleDelete(lead._id || `${lead.whatsapp}-${lead.createdAt}`)}
                                                                    className="rounded-lg bg-red-600 px-3 py-1 text-xs font-medium text-white transition hover:bg-red-500"
                                                                >
                                                                    Delete
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))
                                            )}
                                        </tbody>
                                    </table>
                                </div>

                                <div className="md:hidden">
                                    {filteredLeads.length === 0 ? (
                                        <div className="p-4 text-center text-slate-400">
                                            No leads found. Try changing your search or filter settings.
                                        </div>
                                    ) : (
                                        filteredLeads.map((lead) => (
                                            <div key={lead._id || `${lead.whatsapp}-${lead.createdAt}`} className="border-t border-slate-800 p-4">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex-1">
                                                        <h3 className="font-medium text-white">{lead.name || "—"}</h3>
                                                        <p className="text-sm text-slate-400">{lead.business || "—"}</p>
                                                        <p className="text-sm text-slate-200">{formatBudget(lead.budget)}</p>
                                                        <p className="text-sm text-slate-200">{formatDate(lead.createdAt)}</p>
                                                        <div className="mt-2 flex items-center gap-2">
                                                            <a
                                                                href={`https://wa.me/${lead.whatsapp?.replace(/[^0-9]/g, "")}`}
                                                                target="_blank"
                                                                rel="noreferrer"
                                                                className="text-cyan-400 hover:text-cyan-200 text-sm"
                                                            >
                                                                {lead.whatsapp || "—"}
                                                            </a>
                                                            <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${statusColors[lead.goal] || "bg-gray-100 text-gray-800"}`}>
                                                                {lead.goal || "—"}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => handleCopy(lead.whatsapp)}
                                                            className="rounded-lg bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
                                                        >
                                                            Copy
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(lead._id || `${lead.whatsapp}-${lead.createdAt}`)}
                                                            className="rounded-lg bg-red-600 px-3 py-1 text-xs font-medium text-white transition hover:bg-red-500"
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {/* Applications Section */}
                <div className="mt-12">
                    <h2 className="mb-6 text-2xl font-semibold text-white">Job Applications</h2>
                    {applications.length === 0 ? (
                        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-10 text-center text-slate-400 shadow-xl shadow-slate-950/20">
                            No applications found.
                        </div>
                    ) : (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {applications.map((app) => (
                                <div key={app._id} className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-xl shadow-slate-950/20">
                                    <h3 className="text-lg font-semibold text-white">{app.name}</h3>
                                    <p className="text-sm text-slate-400">{app.email}</p>
                                    <p className="text-sm text-slate-400">{app.phone}</p>
                                    <p className="mt-2 text-sm text-slate-200">{app.coverLetter}</p>
                                    {app.resume && (
                                        <a
                                            href={`${API_URL}/uploads/${app.resume}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="mt-3 inline-block rounded-lg bg-cyan-600 px-3 py-1 text-xs font-medium text-slate-950 transition hover:bg-cyan-500"
                                        >
                                            View Resume
                                        </a>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Admin;