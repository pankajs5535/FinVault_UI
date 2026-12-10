
import React, { useCallback, useEffect, useState } from "react";
import BranchApi from "./BranchApi";
import CountryApi from "../Country/CountryApi";
import "./Branch.css";

// Initial Branch form values
const initialForm = {
    branchCode: "",
    branchName: "",
    ifscCode: "",
    micrCode: "",
    branchType: "Regular",
    addressLine1: "",
    addressLine2: "",
    city: "",
    district: "",
    state: "",
    pinCode: "",
    phoneNumber: "",
    email: "",
    isActive: true,
    openedOn: new Date().toISOString().split("T")[0],
    closedOn: "",
    countryId: "",
    parentBranchId: "",
    managerEmployeeId: "",
};

// Extract a clean, user-friendly error message
const getErrorMessage = (err, fallback) => {
    const responseData = err?.response?.data;

    const candidates = [
        responseData?.message,
        responseData?.title,
        responseData?.detail,
        typeof responseData === "string" ? responseData : null,
        err?.message,
    ];

    for (const candidate of candidates) {
        if (typeof candidate !== "string" || !candidate.trim()) {
            continue;
        }

        let message = candidate.trim();

        const exceptionMatch = message.match(
            /^(?:System\.)?[\w.]*Exception:\s*([\s\S]*?)(?=\s+at\s+|\s+in\s+[A-Za-z]:\\|$)/i
        );

        if (exceptionMatch) {
            message = exceptionMatch[1].trim();
        }

        if (
            /System\.InvalidOperationException|System\.Exception|Microsoft\.AspNetCore|at\s+[\w.]+\s*\(|[A-Za-z]:\\.*FinVault/i.test(
                message
            )
        ) {
            continue;
        }

        if (message) {
            return message;
        }
    }

    return fallback;
};

// Prepare Branch DTO values for the backend
const prepareBranchData = (data) => ({
    ...data,
    branchCode: data.branchCode.trim(),
    branchName: data.branchName.trim(),
    ifscCode: data.ifscCode.trim().toUpperCase(),
    micrCode: data.micrCode.trim() || null,
    branchType: data.branchType,
    addressLine1: data.addressLine1.trim(),
    addressLine2: data.addressLine2.trim() || null,
    city: data.city.trim(),
    district: data.district.trim(),
    state: data.state.trim(),
    pinCode: data.pinCode.trim(),
    phoneNumber: data.phoneNumber.trim() || null,
    email: data.email.trim() || null,
    openedOn: data.openedOn,
    closedOn: data.closedOn || null,
    countryId: Number(data.countryId),
    parentBranchId: data.parentBranchId
        ? Number(data.parentBranchId)
        : null,
    managerEmployeeId: data.managerEmployeeId
        ? Number(data.managerEmployeeId)
        : null,
});

const BranchPage = () => {
    const [branches, setBranches] = useState([]);
    const [countries, setCountries] = useState([]);

    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [inlineSaving, setInlineSaving] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Search and filters
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [countryFilter, setCountryFilter] = useState("all");
    const [branchTypeFilter, setBranchTypeFilter] = useState("all");

    // Pagination
    const [pageNumber, setPageNumber] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [hasPreviousPage, setHasPreviousPage] = useState(false);
    const [hasNextPage, setHasNextPage] = useState(false);

    // Add Branch form
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState(initialForm);

    // Inline editing
    const [editingBranchId, setEditingBranchId] = useState(null);
    const [inlineFormData, setInlineFormData] = useState(initialForm);

    // Load countries for the Country dropdown
    const loadCountries = useCallback(async () => {
        try {
            const response = await CountryApi.getAll();
            setCountries(response.data?.data ?? []);
        } catch (err) {
            setError(
                getErrorMessage(err, "Unable to load countries.")
            );
        }
    }, []);

    useEffect(() => {
        loadCountries();
    }, [loadCountries]);

    // Load branches with search, filters and pagination
    const loadBranches = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await BranchApi.search({
                searchTerm: searchTerm.trim() || null,
                countryId:
                    countryFilter === "all"
                        ? null
                        : Number(countryFilter),
                branchType:
                    branchTypeFilter === "all"
                        ? null
                        : branchTypeFilter,
                isActive:
                    statusFilter === "all"
                        ? null
                        : statusFilter === "active",
                pageNumber,
                pageSize,
            });

            const data = response.data?.data;

            if (!Array.isArray(data)) {
                throw new Error("Invalid branch response.");
            }

            setBranches(data);
            setHasPreviousPage(pageNumber > 1);
            setHasNextPage(data.length === pageSize);

        } catch (err) {
            setError(
                getErrorMessage(err, "Unable to load branches.")
            );
        } finally {
            setLoading(false);
        }
    }, [
        searchTerm,
        countryFilter,
        branchTypeFilter,
        statusFilter,
        pageNumber,
        pageSize,
    ]);

    useEffect(() => {
        loadBranches();
    }, [loadBranches]);

    // Add form input handling
    const handleInputChange = (event) => {
        const { name, value, type, checked } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    // Inline editing input handling
    const handleInlineInputChange = (event) => {
        const { name, value, type, checked } = event.target;

        setInlineFormData((previous) => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    // Open Add Branch form
    const handleAdd = () => {
        setEditingBranchId(null);
        setInlineFormData(initialForm);
        setFormData(initialForm);
        setError("");
        setSuccess("");
        setShowForm(true);
    };

    // Start inline editing
    const handleEdit = (branch) => {
        setError("");
        setSuccess("");
        setShowForm(false);

        setEditingBranchId(branch.branchId);

        setInlineFormData({
            ...initialForm,
            ...branch,
            openedOn: branch.openedOn
                ? branch.openedOn.split("T")[0]
                : "",
            closedOn: branch.closedOn
                ? branch.closedOn.split("T")[0]
                : "",
            countryId: branch.countryId ?? "",
            parentBranchId: branch.parentBranchId ?? "",
            managerEmployeeId: branch.managerEmployeeId ?? "",
        });
    };

    // Save inline edited Branch
    const handleInlineSave = async (branchId) => {
        try {
            setInlineSaving(true);
            setError("");
            setSuccess("");

            await BranchApi.update({
                branchId,
                ...prepareBranchData(inlineFormData),
            });

            setSuccess("Branch updated successfully.");

            setEditingBranchId(null);
            setInlineFormData(initialForm);

            await loadBranches();

        } catch (err) {
            setError(
                getErrorMessage(err, "Unable to update branch.")
            );
        } finally {
            setInlineSaving(false);
        }
    };

    // Cancel inline editing
    const handleInlineCancel = () => {
        setEditingBranchId(null);
        setInlineFormData(initialForm);
        setError("");
    };

    // Create Branch
    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            setSaving(true);
            setError("");
            setSuccess("");

            await BranchApi.create(prepareBranchData(formData));

            setSuccess("Branch created successfully.");

            setShowForm(false);
            setFormData(initialForm);

            if (pageNumber !== 1) {
                setPageNumber(1);
            } else {
                await loadBranches();
            }

        } catch (err) {
            setError(
                getErrorMessage(err, "Unable to create branch.")
            );
        } finally {
            setSaving(false);
        }
    };

    // Delete Branch
    const handleDelete = async (branchId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this branch?"
        );

        if (!confirmed) return;

        try {
            setError("");
            setSuccess("");

            await BranchApi.delete(branchId);

            if (editingBranchId === branchId) {
                handleInlineCancel();
            }

            setSuccess("Branch deleted successfully.");

            await loadBranches();

        } catch (err) {
            setError(
                getErrorMessage(err, "Branch could not be deleted.")
            );
        }
    };

    // Cancel Add Branch form
    const handleCancel = () => {
        setShowForm(false);
        setFormData(initialForm);
        setError("");
    };

    // Search handling
    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
        setPageNumber(1);
        setEditingBranchId(null);
    };

    // Status filter handling
    const handleStatusChange = (event) => {
        setStatusFilter(event.target.value);
        setPageNumber(1);
        setEditingBranchId(null);
    };

    // Country filter handling
    const handleCountryChange = (event) => {
        setCountryFilter(event.target.value);
        setPageNumber(1);
        setEditingBranchId(null);
    };

    // Branch type filter handling
    const handleBranchTypeChange = (event) => {
        setBranchTypeFilter(event.target.value);
        setPageNumber(1);
        setEditingBranchId(null);
    };

    // Page size handling
    const handlePageSizeChange = (event) => {
        setPageSize(Number(event.target.value));
        setPageNumber(1);
    };

    // Previous page
    const handlePreviousPage = () => {
        if (hasPreviousPage && !loading) {
            setEditingBranchId(null);
            setPageNumber((previous) => previous - 1);
        }
    };

    // Next page
    const handleNextPage = () => {
        if (hasNextPage && !loading) {
            setEditingBranchId(null);
            setPageNumber((previous) => previous + 1);
        }
    };

    // Get country name using Country ID
    const getCountryName = (countryId) => {
        const country = countries.find(
            (item) => item.countryId === countryId
        );

        return country?.name ?? countryId;
    };

    return (
        <div className="branch-page">

            {/* Page Header */}
            <div className="branch-page-header">
                <div>
                    <h2>Branch Management</h2>
                    <p>Manage bank branches, locations and branch information.</p>
                </div>

                <div>
                    <button
                        type="button"
                        className="btn btn-success me-2"
                        onClick={handleAdd}
                    >
                        Add Branch
                    </button>

                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={loadBranches}
                        disabled={loading}
                    >
                        {loading ? "Loading..." : "Refresh"}
                    </button>
                </div>
            </div>

            {/* Success Message */}
            {success && (
                <div className="alert alert-success" role="alert">
                    {success}
                </div>
            )}

            {/* Error Message */}
            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}

            {/* Add Branch Form */}
            {showForm && (
                <div className="card mb-4">
                    <div className="card-header">
                        Add Branch
                    </div>

                    <div className="card-body">
                        <form onSubmit={handleSubmit}>
                            <div className="row">

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Branch Code</label>
                                    <input
                                        type="text"
                                        name="branchCode"
                                        className="form-control"
                                        maxLength="10"
                                        value={formData.branchCode}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Branch Name</label>
                                    <input
                                        type="text"
                                        name="branchName"
                                        className="form-control"
                                        maxLength="150"
                                        value={formData.branchName}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">IFSC Code</label>
                                    <input
                                        type="text"
                                        name="ifscCode"
                                        className="form-control text-uppercase"
                                        maxLength="11"
                                        value={formData.ifscCode}
                                        onChange={handleInputChange}
                                        pattern="[A-Za-z]{4}0[A-Za-z0-9]{6}"
                                        title="Enter a valid 11-character IFSC code."
                                        required
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">MICR Code</label>
                                    <input
                                        type="text"
                                        name="micrCode"
                                        className="form-control"
                                        maxLength="9"
                                        value={formData.micrCode}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Branch Type</label>
                                    <select
                                        name="branchType"
                                        className="form-select"
                                        value={formData.branchType}
                                        onChange={handleInputChange}
                                        required
                                    >
                                        <option value="Regular">Regular</option>
                                        <option value="Main">Main</option>
                                        <option value="Digital">Digital</option>
                                        <option value="Service">Service</option>
                                    </select>
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Country</label>
                                    <select
                                        name="countryId"
                                        className="form-select"
                                        value={formData.countryId}
                                        onChange={handleInputChange}
                                        required
                                    >
                                        <option value="">Select Country</option>
                                        {countries.map((country) => (
                                            <option
                                                key={country.countryId}
                                                value={country.countryId}
                                            >
                                                {country.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Address Line 1</label>
                                    <input
                                        type="text"
                                        name="addressLine1"
                                        className="form-control"
                                        maxLength="200"
                                        value={formData.addressLine1}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Address Line 2</label>
                                    <input
                                        type="text"
                                        name="addressLine2"
                                        className="form-control"
                                        maxLength="200"
                                        value={formData.addressLine2}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">City</label>
                                    <input
                                        type="text"
                                        name="city"
                                        className="form-control"
                                        maxLength="100"
                                        value={formData.city}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">District</label>
                                    <input
                                        type="text"
                                        name="district"
                                        className="form-control"
                                        maxLength="100"
                                        value={formData.district}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">State</label>
                                    <input
                                        type="text"
                                        name="state"
                                        className="form-control"
                                        maxLength="100"
                                        value={formData.state}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">PIN Code</label>
                                    <input
                                        type="text"
                                        name="pinCode"
                                        className="form-control"
                                        maxLength="6"
                                        pattern="[0-9]{6}"
                                        value={formData.pinCode}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phoneNumber"
                                        className="form-control"
                                        maxLength="15"
                                        value={formData.phoneNumber}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        className="form-control"
                                        maxLength="256"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Opened On</label>
                                    <input
                                        type="date"
                                        name="openedOn"
                                        className="form-control"
                                        value={formData.openedOn}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Closed On</label>
                                    <input
                                        type="date"
                                        name="closedOn"
                                        className="form-control"
                                        value={formData.closedOn}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Parent Branch ID</label>
                                    <input
                                        type="number"
                                        name="parentBranchId"
                                        className="form-control"
                                        min="1"
                                        value={formData.parentBranchId}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Manager Employee ID</label>
                                    <input
                                        type="number"
                                        name="managerEmployeeId"
                                        className="form-control"
                                        min="1"
                                        value={formData.managerEmployeeId}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <div className="form-check mt-4">
                                        <input
                                            type="checkbox"
                                            name="isActive"
                                            id="branchIsActive"
                                            className="form-check-input"
                                            checked={formData.isActive}
                                            onChange={handleInputChange}
                                        />

                                        <label
                                            className="form-check-label"
                                            htmlFor="branchIsActive"
                                        >
                                            Active
                                        </label>
                                    </div>
                                </div>

                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary me-2"
                                disabled={saving}
                            >
                                {saving ? "Saving..." : "Save Branch"}
                            </button>

                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={handleCancel}
                                disabled={saving}
                            >
                                Cancel
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Search and Filters */}
            <div className="branch-toolbar">

                <input
                    type="text"
                    className="form-control"
                    placeholder="Search by Branch ID, code, name, IFSC, MICR, city or PIN code..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                />

                <select
                    className="form-select"
                    value={countryFilter}
                    onChange={handleCountryChange}
                >
                    <option value="all">All Countries</option>
                    {countries.map((country) => (
                        <option
                            key={country.countryId}
                            value={country.countryId}
                        >
                            {country.name}
                        </option>
                    ))}
                </select>

                <select
                    className="form-select"
                    value={branchTypeFilter}
                    onChange={handleBranchTypeChange}
                >
                    <option value="all">All Branch Types</option>
                    <option value="Regular">Regular</option>
                    <option value="Main">Main</option>
                    <option value="Digital">Digital</option>
                    <option value="Service">Service</option>
                </select>

                <select
                    className="form-select"
                    value={statusFilter}
                    onChange={handleStatusChange}
                >
                    <option value="all">All Statuses</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>

            </div>

            {/* Branch Table */}
            <div className="branch-table-container">
                <table className="table table-hover align-middle">

                    <thead>
                        <tr>
                            <th>Branch ID</th>
                            <th>Branch Code</th>
                            <th>Branch Name</th>
                            <th>IFSC Code</th>
                            <th>Branch Type</th>
                            <th>City</th>
                            <th>State</th>
                            <th>Country</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="10" className="text-center">
                                    Loading branches...
                                </td>
                            </tr>
                        ) : branches.length === 0 ? (
                            <tr>
                                <td colSpan="10" className="text-center">
                                    No branches found.
                                </td>
                            </tr>
                        ) : (
                            branches.map((branch) => {
                                const isEditing =
                                    editingBranchId === branch.branchId;

                                return (
                                    <tr
                                        key={branch.branchId}
                                        className={
                                            isEditing
                                                ? "branch-editing-row"
                                                : ""
                                        }
                                    >
                                        <td>{branch.branchId}</td>

                                        <td>
                                            {isEditing ? (
                                                <input
                                                    type="text"
                                                    name="branchCode"
                                                    className="form-control form-control-sm"
                                                    maxLength="10"
                                                    value={inlineFormData.branchCode}
                                                    onChange={handleInlineInputChange}
                                                    required
                                                />
                                            ) : branch.branchCode}
                                        </td>

                                        <td>
                                            {isEditing ? (
                                                <input
                                                    type="text"
                                                    name="branchName"
                                                    className="form-control form-control-sm"
                                                    maxLength="150"
                                                    value={inlineFormData.branchName}
                                                    onChange={handleInlineInputChange}
                                                    required
                                                />
                                            ) : branch.branchName}
                                        </td>

                                        <td>
                                            {isEditing ? (
                                                <input
                                                    type="text"
                                                    name="ifscCode"
                                                    className="form-control form-control-sm text-uppercase"
                                                    maxLength="11"
                                                    value={inlineFormData.ifscCode}
                                                    onChange={handleInlineInputChange}
                                                    required
                                                />
                                            ) : branch.ifscCode}
                                        </td>

                                        <td>
                                            {isEditing ? (
                                                <select
                                                    name="branchType"
                                                    className="form-select form-select-sm"
                                                    value={inlineFormData.branchType}
                                                    onChange={handleInlineInputChange}
                                                >
                                                    <option value="Regular">Regular</option>
                                                    <option value="Main">Main</option>
                                                    <option value="Digital">Digital</option>
                                                    <option value="Service">Service</option>
                                                </select>
                                            ) : branch.branchType}
                                        </td>

                                        <td>
                                            {isEditing ? (
                                                <input
                                                    type="text"
                                                    name="city"
                                                    className="form-control form-control-sm"
                                                    value={inlineFormData.city}
                                                    onChange={handleInlineInputChange}
                                                    required
                                                />
                                            ) : branch.city}
                                        </td>

                                        <td>
                                            {isEditing ? (
                                                <input
                                                    type="text"
                                                    name="state"
                                                    className="form-control form-control-sm"
                                                    value={inlineFormData.state}
                                                    onChange={handleInlineInputChange}
                                                    required
                                                />
                                            ) : branch.state}
                                        </td>

                                        <td>
                                            {isEditing ? (
                                                <select
                                                    name="countryId"
                                                    className="form-select form-select-sm"
                                                    value={inlineFormData.countryId}
                                                    onChange={handleInlineInputChange}
                                                    required
                                                >
                                                    <option value="">Select</option>
                                                    {countries.map((country) => (
                                                        <option
                                                            key={country.countryId}
                                                            value={country.countryId}
                                                        >
                                                            {country.name}
                                                        </option>
                                                    ))}
                                                </select>
                                            ) : getCountryName(branch.countryId)}
                                        </td>

                                        <td>
                                            {isEditing ? (
                                                <div className="form-check">
                                                    <input
                                                        type="checkbox"
                                                        name="isActive"
                                                        className="form-check-input"
                                                        checked={inlineFormData.isActive}
                                                        onChange={handleInlineInputChange}
                                                    />
                                                    <label className="form-check-label">
                                                        Active
                                                    </label>
                                                </div>
                                            ) : (
                                                <span
                                                    className={`badge ${
                                                        branch.isActive
                                                            ? "bg-success"
                                                            : "bg-secondary"
                                                    }`}
                                                >
                                                    {branch.isActive
                                                        ? "Active"
                                                        : "Inactive"}
                                                </span>
                                            )}
                                        </td>

                                        <td>
                                            {isEditing ? (
                                                <>
                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-success me-1"
                                                        onClick={() =>
                                                            handleInlineSave(branch.branchId)
                                                        }
                                                        disabled={inlineSaving}
                                                    >
                                                        {inlineSaving
                                                            ? "Saving..."
                                                            : "Save"}
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-secondary"
                                                        onClick={handleInlineCancel}
                                                        disabled={inlineSaving}
                                                    >
                                                        Cancel
                                                    </button>
                                                </>
                                            ) : (
                                                <>
                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-primary me-1"
                                                        onClick={() =>
                                                            handleEdit(branch)
                                                        }
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-danger"
                                                        onClick={() =>
                                                            handleDelete(branch.branchId)
                                                        }
                                                    >
                                                        Delete
                                                    </button>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="branch-pagination">

                <div className="branch-pagination-info">
                    <span>
                        Page {pageNumber}
                    </span>

                    <span>
                        Showing {branches.length} branch(es)
                    </span>
                </div>

                <div className="branch-pagination-controls">
                    <select
                        className="form-select form-select-sm"
                        value={pageSize}
                        onChange={handlePageSizeChange}
                    >
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                        <option value={50}>50</option>
                    </select>

                    <button
                        type="button"
                        className="btn btn-outline-primary btn-sm"
                        onClick={handlePreviousPage}
                        disabled={!hasPreviousPage || loading}
                    >
                        Previous
                    </button>

                    <button
                        type="button"
                        className="btn btn-outline-primary btn-sm"
                        onClick={handleNextPage}
                        disabled={!hasNextPage || loading}
                    >
                        Next
                    </button>
                </div>

            </div>

        </div>
    );
};

export default BranchPage;
