// Currency module page

import React, { useCallback, useEffect, useState } from "react";
import CurrencyApi from "./CurrencyApi";
import CountryApi from "../Country/CountryApi";
import "./Currency.css";

const initialForm = {
    currencyCode: "",
    numericCode: "",
    name: "",
    symbol: "",
    decimalPlaces: 2,
    isBaseCurrency: false,
    isActive: true,
    countryId: "",
};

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
        if (typeof candidate !== "string" || !candidate.trim()) continue;

        let message = candidate.trim();

        const exceptionMatch = message.match(
            /^(?:System\.)?[\w.]*Exception:\s*([\s\S]*?)(?=\s+at\s+|\s+in\s+[A-Za-z]:\\|$)/i
        );

        if (exceptionMatch) message = exceptionMatch[1].trim();

        if (
            /System\.InvalidOperationException|System\.Exception|Microsoft\.AspNetCore|at\s+[\w.]+\s*\(|[A-Za-z]:\\.*FinVault/i.test(
                message
            )
        ) {
            continue;
        }

        if (message) return message;
    }

    return fallback;
};

const CurrencyPage = () => {
    const [currencies, setCurrencies] = useState([]);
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
    const [symbolFilter, setSymbolFilter] = useState("all");
    // Pagination
    const [pageNumber, setPageNumber] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [totalCount, setTotalCount] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [hasPreviousPage, setHasPreviousPage] = useState(false);
    const [hasNextPage, setHasNextPage] = useState(false);

    // Add Currency form
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState(initialForm);

    // Inline editing
    const [editingCurrencyId, setEditingCurrencyId] = useState(null);
    const [inlineFormData, setInlineFormData] = useState(initialForm);

    // Load countries for dropdowns
    const loadCountries = useCallback(async () => {
        try {
            const response = await CountryApi.getAll();
            setCountries(response.data?.data ?? []);
        } catch (err) {
            setError(getErrorMessage(err, "Unable to load countries."));
        }
    }, []);

    useEffect(() => {
        loadCountries();
    }, [loadCountries]);

    // Load currencies with server-side pagination and filters
    const loadCurrencies = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const trimmedSearchTerm = searchTerm.trim();

            const detectedSymbol = ["$", "€", "£", "د", "₹"].includes(trimmedSearchTerm)
                ? trimmedSearchTerm
                : null;

            const response = await CurrencyApi.search({
                searchTerm: detectedSymbol ? null : trimmedSearchTerm || null,
                isActive: statusFilter === "all"
                    ? null
                    : statusFilter === "active",
                countryId: countryFilter === "all"
                    ? null
                    : Number(countryFilter),
                symbol: symbolFilter === "all" ? detectedSymbol : symbolFilter,
                pageNumber,
                pageSize,
            });

            const data = response.data?.data;

            if (!data) {
                throw new Error("Invalid currency pagination response.");
            }

            // Handle deletion of the last record on a page
            if (pageNumber > Math.max(data.totalPages, 1)) {
                setPageNumber(Math.max(data.totalPages, 1));
                return;
            }

            setCurrencies(data.items ?? []);
            setTotalCount(data.totalCount ?? 0);
            setTotalPages(data.totalPages ?? 0);
            setPageNumber(data.pageNumber ?? pageNumber);
            setPageSize(data.pageSize ?? pageSize);
            setHasPreviousPage(data.hasPreviousPage ?? false);
            setHasNextPage(data.hasNextPage ?? false);
        } catch (err) {
            setError(getErrorMessage(err, "Unable to load currencies."));
        } finally {
            setLoading(false);
        }
        // }, [searchTerm, statusFilter, countryFilter, pageNumber, pageSize]);
    }, [searchTerm, statusFilter, countryFilter, symbolFilter, pageNumber, pageSize]);

    useEffect(() => {
        loadCurrencies();
    }, [loadCurrencies]);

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

    // Prepare DTO values for backend
    const prepareCurrencyData = (data) => ({
        ...data,
        decimalPlaces: Number(data.decimalPlaces),
        countryId: data.countryId === "" ? null : Number(data.countryId),
    });

    // Open Add Currency form
    const handleAdd = () => {
        setEditingCurrencyId(null);
        setInlineFormData(initialForm);
        setFormData(initialForm);
        setError("");
        setSuccess("");
        setShowForm(true);
    };

    // Start inline editing
    const handleEdit = (currency) => {
        setError("");
        setSuccess("");
        setShowForm(false);

        setEditingCurrencyId(currency.currencyId);

        setInlineFormData({
            currencyCode: currency.currencyCode ?? "",
            numericCode: currency.numericCode ?? "",
            name: currency.name ?? "",
            symbol: currency.symbol ?? "",
            decimalPlaces: currency.decimalPlaces ?? 2,
            isBaseCurrency: currency.isBaseCurrency ?? false,
            isActive: currency.isActive ?? true,
            countryId: currency.countryId ?? "",
        });
    };

    // Save inline edited currency
    const handleInlineSave = async (currencyId) => {
        try {
            setInlineSaving(true);
            setError("");
            setSuccess("");

            await CurrencyApi.update({
                currencyId,
                ...prepareCurrencyData(inlineFormData),
            });

            setSuccess("Currency updated successfully.");
            setEditingCurrencyId(null);
            setInlineFormData(initialForm);

            await loadCurrencies();
        } catch (err) {
            setError(getErrorMessage(err, "Unable to update currency."));
        } finally {
            setInlineSaving(false);
        }
    };

    // Cancel inline editing
    const handleInlineCancel = () => {
        setEditingCurrencyId(null);
        setInlineFormData(initialForm);
        setError("");
    };

    // Create currency
    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            setSaving(true);
            setError("");
            setSuccess("");

            await CurrencyApi.create(prepareCurrencyData(formData));

            setSuccess("Currency created successfully.");
            setShowForm(false);
            setFormData(initialForm);

            if (pageNumber !== 1) {
                setPageNumber(1);
            } else {
                await loadCurrencies();
            }
        } catch (err) {
            setError(getErrorMessage(err, "Unable to create currency."));
        } finally {
            setSaving(false);
        }
    };

    // Delete currency
    const handleDelete = async (currencyId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this currency?"
        );

        if (!confirmed) return;

        try {
            setError("");
            setSuccess("");

            await CurrencyApi.delete(currencyId);

            if (editingCurrencyId === currencyId) {
                handleInlineCancel();
            }

            setSuccess("Currency deleted successfully.");
            await loadCurrencies();
        } catch (err) {
            setError(getErrorMessage(err, "Currency could not be deleted."));
        }
    };

    // Cancel Add Currency form
    const handleCancel = () => {
        setShowForm(false);
        setFormData(initialForm);
        setError("");
    };

    // Search handling
    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
        setPageNumber(1);
        setEditingCurrencyId(null);
    };

    // Status filter handling
    const handleStatusChange = (event) => {
        setStatusFilter(event.target.value);
        setPageNumber(1);
        setEditingCurrencyId(null);
    };

    // Country filter handling
    const handleCountryChange = (event) => {
        setCountryFilter(event.target.value);
        setPageNumber(1);
        setEditingCurrencyId(null);
    };


    // Symbol filter handling
    const handleSymbolChange = (event) => {
        setSymbolFilter(event.target.value);
        setPageNumber(1);
        setEditingCurrencyId(null);
    };



    // Page size handling
    const handlePageSizeChange = (event) => {
        setPageSize(Number(event.target.value));
        setPageNumber(1);
    };

    // Previous page
    const handlePreviousPage = () => {
        if (hasPreviousPage && !loading) {
            setEditingCurrencyId(null);
            setPageNumber((previous) => previous - 1);
        }
    };

    // Next page
    const handleNextPage = () => {
        if (hasNextPage && !loading) {
            setEditingCurrencyId(null);
            setPageNumber((previous) => previous + 1);
        }
    };

    return (
        <div className="currency-page">

            {/* Page Header */}
            <div className="currency-page-header">
                <div>
                    <h2>Currency Management</h2>
                    <p>Manage currencies, symbols, country relationships and status.</p>
                </div>

                <div>
                    <button
                        type="button"
                        className="btn btn-success me-2"
                        onClick={handleAdd}
                    >
                        Add Currency
                    </button>

                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={loadCurrencies}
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

            {/* Add Currency Form */}
            {showForm && (
                <div className="card mb-4">
                    <div className="card-header">Add Currency</div>

                    <div className="card-body">
                        <form onSubmit={handleSubmit}>
                            <div className="row">

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Currency Code</label>
                                    <input
                                        type="text"
                                        name="currencyCode"
                                        className="form-control"
                                        maxLength="3"
                                        value={formData.currencyCode}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Numeric Code</label>
                                    <input
                                        type="text"
                                        name="numericCode"
                                        className="form-control"
                                        maxLength="3"
                                        value={formData.numericCode}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Currency Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        className="form-control"
                                        maxLength="100"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Symbol</label>
                                    <input
                                        type="text"
                                        name="symbol"
                                        className="form-control"
                                        maxLength="5"
                                        value={formData.symbol}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Decimal Places</label>
                                    <input
                                        type="number"
                                        name="decimalPlaces"
                                        className="form-control"
                                        min="0"
                                        value={formData.decimalPlaces}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Country</label>
                                    <select
                                        name="countryId"
                                        className="form-select"
                                        value={formData.countryId}
                                        onChange={handleInputChange}
                                    >
                                        <option value="">No Country</option>
                                        {countries.map((country) => (
                                            <option key={country.countryId} value={country.countryId}>
                                                {country.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="col-md-6 mb-3">
                                    <div className="form-check mt-4">
                                        <input
                                            type="checkbox"
                                            name="isBaseCurrency"
                                            id="addIsBaseCurrency"
                                            className="form-check-input"
                                            checked={formData.isBaseCurrency}
                                            onChange={handleInputChange}
                                        />
                                        <label className="form-check-label" htmlFor="addIsBaseCurrency">
                                            Base Currency
                                        </label>
                                    </div>
                                </div>

                                <div className="col-md-6 mb-3">
                                    <div className="form-check mt-4">
                                        <input
                                            type="checkbox"
                                            name="isActive"
                                            id="addIsActive"
                                            className="form-check-input"
                                            checked={formData.isActive}
                                            onChange={handleInputChange}
                                        />
                                        <label className="form-check-label" htmlFor="addIsActive">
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
                                {saving ? "Saving..." : "Save Currency"}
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
            <div className="currency-toolbar">

                <input
                    type="text"
                    className="form-control"
                    placeholder="Search by currency code, numeric code, name or symbol..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                />

                <select
                    className="form-select"
                    value={statusFilter}
                    onChange={handleStatusChange}
                >
                    <option value="all">All Statuses</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>

                <select
                    className="form-select"
                    value={countryFilter}
                    onChange={handleCountryChange}
                >
                    <option value="all">All Countries</option>
                    {countries.map((country) => (
                        <option key={country.countryId} value={country.countryId}>
                            {country.name}
                        </option>
                    ))}
                </select>
                <select
                    className="form-select"
                    value={symbolFilter}
                    onChange={handleSymbolChange}
                >
                    <option value="all">All Symbols</option>
                    <option value="$">$</option>
                    <option value="€">€</option>
                    <option value="£">£</option>
                    <option value="د">د</option>
                    <option value="₹">₹</option>
                </select>

            </div>

            {/* Currency Table */}
            <div className="currency-table-container">
                <table className="table table-hover align-middle">

                    <thead>
                        <tr>
                            <th>Currency ID</th>
                            <th>Currency Code</th>
                            <th>Numeric Code</th>
                            <th>Currency Name</th>
                            <th>Symbol</th>
                            <th>Decimal Places</th>
                            <th>Base Currency</th>
                            <th>Country</th>
                            <th>Status</th>
                            <th>Created At</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="11" className="text-center">
                                    Loading currencies...
                                </td>
                            </tr>
                        ) : currencies.length === 0 ? (
                            <tr>
                                <td colSpan="11" className="text-center">
                                    No currencies found.
                                </td>
                            </tr>
                        ) : (
                            currencies.map((currency) => {
                                const isEditing =
                                    editingCurrencyId === currency.currencyId;

                                const countryName =
                                    countries.find(
                                        (country) => country.countryId === currency.countryId
                                    )?.name ?? "-";

                                return (
                                    <tr
                                        key={currency.currencyId}
                                        className={isEditing ? "currency-editing-row" : ""}
                                    >
                                        <td>{currency.currencyId}</td>

                                        <td>
                                            {isEditing ? (
                                                <input
                                                    type="text"
                                                    name="currencyCode"
                                                    className="form-control form-control-sm"
                                                    maxLength="3"
                                                    value={inlineFormData.currencyCode}
                                                    onChange={handleInlineInputChange}
                                                    required
                                                />
                                            ) : currency.currencyCode}
                                        </td>

                                        <td>
                                            {isEditing ? (
                                                <input
                                                    type="text"
                                                    name="numericCode"
                                                    className="form-control form-control-sm"
                                                    maxLength="3"
                                                    value={inlineFormData.numericCode}
                                                    onChange={handleInlineInputChange}
                                                    required
                                                />
                                            ) : currency.numericCode}
                                        </td>

                                        <td>
                                            {isEditing ? (
                                                <input
                                                    type="text"
                                                    name="name"
                                                    className="form-control form-control-sm"
                                                    maxLength="100"
                                                    value={inlineFormData.name}
                                                    onChange={handleInlineInputChange}
                                                    required
                                                />
                                            ) : currency.name}
                                        </td>

                                        <td>
                                            {isEditing ? (
                                                <input
                                                    type="text"
                                                    name="symbol"
                                                    className="form-control form-control-sm"
                                                    maxLength="5"
                                                    value={inlineFormData.symbol}
                                                    onChange={handleInlineInputChange}
                                                    required
                                                />
                                            ) : currency.symbol}
                                        </td>

                                        <td>
                                            {isEditing ? (
                                                <input
                                                    type="number"
                                                    name="decimalPlaces"
                                                    className="form-control form-control-sm"
                                                    min="0"
                                                    value={inlineFormData.decimalPlaces}
                                                    onChange={handleInlineInputChange}
                                                    required
                                                />
                                            ) : currency.decimalPlaces}
                                        </td>

                                        <td>
                                            {isEditing ? (
                                                <select
                                                    name="isBaseCurrency"
                                                    className="form-select form-select-sm"
                                                    value={String(inlineFormData.isBaseCurrency)}
                                                    onChange={(event) =>
                                                        setInlineFormData((previous) => ({
                                                            ...previous,
                                                            isBaseCurrency: event.target.value === "true",
                                                        }))
                                                    }
                                                >
                                                    <option value="true">Yes</option>
                                                    <option value="false">No</option>
                                                </select>
                                            ) : currency.isBaseCurrency ? "Yes" : "No"}
                                        </td>

                                        <td>
                                            {isEditing ? (
                                                <select
                                                    name="countryId"
                                                    className="form-select form-select-sm"
                                                    value={inlineFormData.countryId}
                                                    onChange={handleInlineInputChange}
                                                >
                                                    <option value="">No Country</option>
                                                    {countries.map((country) => (
                                                        <option
                                                            key={country.countryId}
                                                            value={country.countryId}
                                                        >
                                                            {country.name}
                                                        </option>
                                                    ))}
                                                </select>
                                            ) : countryName}
                                        </td>

                                        <td>
                                            {isEditing ? (
                                                <select
                                                    name="isActive"
                                                    className="form-select form-select-sm"
                                                    value={String(inlineFormData.isActive)}
                                                    onChange={(event) =>
                                                        setInlineFormData((previous) => ({
                                                            ...previous,
                                                            isActive: event.target.value === "true",
                                                        }))
                                                    }
                                                >
                                                    <option value="true">Active</option>
                                                    <option value="false">Inactive</option>
                                                </select>
                                            ) : currency.isActive ? "Active" : "Inactive"}
                                        </td>

                                        <td>
                                            {currency.createdAt
                                                ? new Date(currency.createdAt).toLocaleDateString()
                                                : "-"}
                                        </td>

                                        <td>
                                            {isEditing ? (
                                                <div className="currency-row-actions">
                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-success"
                                                        onClick={() =>
                                                            handleInlineSave(currency.currencyId)
                                                        }
                                                        disabled={inlineSaving}
                                                    >
                                                        {inlineSaving ? "Saving..." : "Save"}
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-secondary"
                                                        onClick={handleInlineCancel}
                                                        disabled={inlineSaving}
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            ) : (
                                                <>
                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-warning me-2"
                                                        onClick={() => handleEdit(currency)}
                                                        disabled={editingCurrencyId !== null}
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-danger"
                                                        onClick={() =>
                                                            handleDelete(currency.currencyId)
                                                        }
                                                        disabled={editingCurrencyId !== null}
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

            {/* Pagination Footer */}
            <div className="currency-page-footer">
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">

                    <div>
                        Showing{" "}
                        {totalCount === 0
                            ? 0
                            : (pageNumber - 1) * pageSize + 1}
                        {" "}to{" "}
                        {Math.min(pageNumber * pageSize, totalCount)}
                        {" "}of {totalCount} currencies
                    </div>

                    <div className="d-flex align-items-center gap-2">
                        <label htmlFor="currencyPageSize" className="mb-0">
                            Records per page:
                        </label>

                        <select
                            id="currencyPageSize"
                            className="form-select"
                            style={{ width: "auto" }}
                            value={pageSize}
                            onChange={handlePageSizeChange}
                        >
                            <option value={5}>5</option>
                            <option value={10}>10</option>
                            <option value={20}>20</option>
                            <option value={50}>50</option>
                            <option value={100}>100</option>
                        </select>
                    </div>

                    <div className="d-flex align-items-center gap-2">
                        <button
                            type="button"
                            className="btn btn-outline-primary"
                            onClick={handlePreviousPage}
                            disabled={!hasPreviousPage || loading}
                        >
                            Previous
                        </button>

                        <span>
                            Page {totalPages === 0 ? 0 : pageNumber} of {totalPages}
                        </span>

                        <button
                            type="button"
                            className="btn btn-outline-primary"
                            onClick={handleNextPage}
                            disabled={!hasNextPage || loading}
                        >
                            Next
                        </button>
                    </div>

                </div>
            </div>

        </div>
    );
};

export default CurrencyPage;
