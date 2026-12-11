 import React, { useCallback, useEffect, useState } from "react";
import CountryApi from "./CountryApi";
import "./Country.css";

const initialForm = {
  isoAlpha2Code: "",
  isoAlpha3Code: "",
  numericCode: "",
  name: "",
  phoneCode: "",
  isActive: true,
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

    // Extract the exception message without its stack trace
    const exceptionMatch = message.match(
      /^(?:System\.)?[\w.]*Exception:\s*([\s\S]*?)(?=\s+at\s+|\s+in\s+[A-Za-z]:\\|$)/i
    );

    if (exceptionMatch) {
      message = exceptionMatch[1].trim();
    }

    // Never display internal stack traces or file paths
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

const CountryPage = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [inlineSaving, setInlineSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Search and filters
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Pagination
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [hasPreviousPage, setHasPreviousPage] = useState(false);
  const [hasNextPage, setHasNextPage] = useState(false);

  // Add Country form
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(initialForm);

  // Inline editing
  const [editingCountryId, setEditingCountryId] = useState(null);
  const [inlineFormData, setInlineFormData] = useState(initialForm);

  // Load countries
  const loadCountries = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await CountryApi.search({
        searchTerm,
        isActive:
          statusFilter === "all"
            ? undefined
            : statusFilter === "active",
        pageNumber,
        pageSize,
      });

      const data = response.data?.data;

      if (!data) {
        throw new Error("Invalid country pagination response.");
      }

      // Handle deletion of the last record on a page
      if (pageNumber > Math.max(data.totalPages, 1)) {
        setPageNumber(Math.max(data.totalPages, 1));
        return;
      }

      setCountries(data.items ?? []);
      setTotalCount(data.totalCount ?? 0);
      setTotalPages(data.totalPages ?? 0);
      setPageNumber(data.pageNumber ?? pageNumber);
      setPageSize(data.pageSize ?? pageSize);
      setHasPreviousPage(data.hasPreviousPage ?? false);
      setHasNextPage(data.hasNextPage ?? false);

    } catch (err) {
      setError(
        getErrorMessage(err, "Unable to load countries.")
      );
    } finally {
      setLoading(false);
    }
  }, [searchTerm, statusFilter, pageNumber, pageSize]);

  useEffect(() => {
    loadCountries();
  }, [loadCountries]);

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

  // Open Add Country form
  const handleAdd = () => {
    setEditingCountryId(null);
    setInlineFormData(initialForm);
    setFormData(initialForm);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  // Start inline editing
  const handleEdit = (country) => {
    setError("");
    setSuccess("");
    setShowForm(false);

    setEditingCountryId(country.countryId);

    setInlineFormData({
      isoAlpha2Code: country.isoAlpha2Code ?? "",
      isoAlpha3Code: country.isoAlpha3Code ?? "",
      numericCode: country.numericCode ?? "",
      name: country.name ?? "",
      phoneCode: country.phoneCode ?? "",
      isActive: country.isActive ?? true,
    });
  };

  // Save inline edited country
  const handleInlineSave = async (countryId) => {
    try {
      setInlineSaving(true);
      setError("");
      setSuccess("");

      await CountryApi.update({
        countryId,
        ...inlineFormData,
      });

      setSuccess("Country updated successfully.");

      setEditingCountryId(null);
      setInlineFormData(initialForm);

      await loadCountries();

    } catch (err) {
      setError(
        getErrorMessage(err, "Unable to update country.")
      );
      // Keep the row in editing mode and preserve entered values.
    } finally {
      setInlineSaving(false);
    }
  };

  // Cancel inline editing
  const handleInlineCancel = () => {
    setEditingCountryId(null);
    setInlineFormData(initialForm);
    setError("");
  };

  // Create country
  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      await CountryApi.create(formData);

      setSuccess("Country created successfully.");

      setShowForm(false);
      setFormData(initialForm);

      if (pageNumber !== 1) {
        setPageNumber(1);
      } else {
        await loadCountries();
      }

    } catch (err) {
      setError(
        getErrorMessage(err, "Unable to create country.")
      );
      // Keep form open and preserve entered values.
    } finally {
      setSaving(false);
    }
  };

  // Delete country
  const handleDelete = async (countryId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this country?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await CountryApi.delete(countryId);

      if (editingCountryId === countryId) {
        handleInlineCancel();
      }

      setSuccess("Country deleted successfully.");

      await loadCountries();

    } catch (err) {
      setError(
        getErrorMessage(err, "Country could not be deleted.")
      );
    }
  };

  // Cancel Add Country form
  const handleCancel = () => {
    setShowForm(false);
    setFormData(initialForm);
    setError("");
  };

  // Search handling
  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    setPageNumber(1);
    setEditingCountryId(null);
  };

  // Status filter handling
  const handleStatusChange = (event) => {
    setStatusFilter(event.target.value);
    setPageNumber(1);
    setEditingCountryId(null);
  };

  // Page size handling
  const handlePageSizeChange = (event) => {
    setPageSize(Number(event.target.value));
    setPageNumber(1);
  };

  // Previous page
  const handlePreviousPage = () => {
    if (hasPreviousPage && !loading) {
      setEditingCountryId(null);
      setPageNumber((previous) => previous - 1);
    }
  };

  // Next page
  const handleNextPage = () => {
    if (hasNextPage && !loading) {
      setEditingCountryId(null);
      setPageNumber((previous) => previous + 1);
    }
  };

  return (
    <div className="country-page">

      {/* Page Header */}
      <div className="country-page-header">
        <div>
          <h2>Country Management</h2>
          <p>Manage country information and status.</p>
        </div>

        <div>
          <button
            type="button"
            className="btn btn-success me-2"
            onClick={handleAdd}
          >
            Add Country
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={loadCountries}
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

      {/* Add Country Form */}
      {showForm && (
        <div className="card mb-4">
          <div className="card-header">
            Add Country
          </div>

          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="row">

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Country Name
                  </label>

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
                  <label className="form-label">
                    ISO Alpha-2 Code
                  </label>

                  <input
                    type="text"
                    name="isoAlpha2Code"
                    className="form-control"
                    maxLength="2"
                    value={formData.isoAlpha2Code}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    ISO Alpha-3 Code
                  </label>

                  <input
                    type="text"
                    name="isoAlpha3Code"
                    className="form-control"
                    maxLength="3"
                    value={formData.isoAlpha3Code}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Numeric Code
                  </label>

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
                  <label className="form-label">
                    Phone Code
                  </label>

                  <input
                    type="text"
                    name="phoneCode"
                    className="form-control"
                    maxLength="6"
                    value={formData.phoneCode}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <div className="form-check mt-4">
                    <input
                      type="checkbox"
                      name="isActive"
                      id="isActive"
                      className="form-check-input"
                      checked={formData.isActive}
                      onChange={handleInputChange}
                    />

                    <label
                      className="form-check-label"
                      htmlFor="isActive"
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
                {saving ? "Saving..." : "Save Country"}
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

      {/* Search and Status Filters */}
      <div className="country-toolbar">

        <input
          type="text"
          className="form-control"
          placeholder="Search by Country ID, name, ISO code or phone code..."
          value={searchTerm}
          onChange={handleSearchChange}
        />

        <select
          className="form-select"
          value={statusFilter}
          onChange={handleStatusChange}
        >
          <option value="all">All Countries</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

      </div>

      {/* Country Table */}
      <div className="country-table-container">
        <table className="table table-hover align-middle">

          <thead>
            <tr>
              <th>Country ID</th>
              <th>Country Name</th>
              <th>ISO Alpha-2</th>
              <th>ISO Alpha-3</th>
              <th>Numeric Code</th>
              <th>Phone Code</th>
              <th>Status</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {loading ? (
              <tr>
                <td colSpan="9" className="text-center">
                  Loading countries...
                </td>
              </tr>

            ) : countries.length === 0 ? (
              <tr>
                <td colSpan="9" className="text-center">
                  No countries found.
                </td>
              </tr>

            ) : (
              countries.map((country) => {
                const isEditing =
                  editingCountryId === country.countryId;

                return (
                  <tr
                    key={country.countryId}
                    className={isEditing ? "country-editing-row" : ""}
                  >
                    <td>{country.countryId}</td>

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
                      ) : country.name}
                    </td>

                    <td>
                      {isEditing ? (
                        <input
                          type="text"
                          name="isoAlpha2Code"
                          className="form-control form-control-sm"
                          maxLength="2"
                          value={inlineFormData.isoAlpha2Code}
                          onChange={handleInlineInputChange}
                          required
                        />
                      ) : country.isoAlpha2Code}
                    </td>

                    <td>
                      {isEditing ? (
                        <input
                          type="text"
                          name="isoAlpha3Code"
                          className="form-control form-control-sm"
                          maxLength="3"
                          value={inlineFormData.isoAlpha3Code}
                          onChange={handleInlineInputChange}
                          required
                        />
                      ) : country.isoAlpha3Code}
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
                      ) : country.numericCode}
                    </td>

                    <td>
                      {isEditing ? (
                        <input
                          type="text"
                          name="phoneCode"
                          className="form-control form-control-sm"
                          maxLength="6"
                          value={inlineFormData.phoneCode}
                          onChange={handleInlineInputChange}
                        />
                      ) : country.phoneCode || "-"}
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
                      ) : (
                        <span
                          className={`badge ${country.isActive ? "bg-success" : "bg-secondary"}`}
                        >
                          {country.isActive ? "Active" : "Inactive"}
                        </span>
                      )}
                    </td>

                    <td>
                      {country.createdAt
                        ? new Date(
                            country.createdAt
                          ).toLocaleDateString()
                        : "-"}
                    </td>

                    <td>
                      {isEditing ? (
                        <div className="country-row-actions">
                          <button
                            type="button"
                            className="btn btn-sm btn-success"
                            onClick={() =>
                              handleInlineSave(country.countryId)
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
                            onClick={() => handleEdit(country)}
                            disabled={editingCountryId !== null}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            className="btn btn-sm btn-danger"
                            onClick={() =>
                              handleDelete(country.countryId)
                            }
                            disabled={editingCountryId !== null}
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
      <div className="country-pagination">
        <div className="country-pagination-info">
          <span>
            Showing {totalCount === 0 ? 0 : (pageNumber - 1) * pageSize + 1}
            {" "}to {Math.min(pageNumber * pageSize, totalCount)} of {totalCount} countries
          </span>

          <div className="d-flex align-items-center gap-2">
            <label htmlFor="pageSize" className="mb-0">
              Records per page:
            </label>

            <select
              id="pageSize"
              className="form-select"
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
        </div>

        <div className="country-pagination-controls">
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
  );
};

export default CountryPage;