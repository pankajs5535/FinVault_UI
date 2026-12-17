 
import React, { useCallback, useEffect, useState } from "react";
import CustomerApi from "./CustomerApi";
import CountryApi from "../Country/CountryApi";
import BranchApi from "../Branch/BranchApi";
import "./Customer.css";

const getToday = () => new Date().toISOString().slice(0, 10);

const initialForm = {
  customerNumber: "",
  customerType: "Individual",
  firstName: "",
  middleName: "",
  lastName: "",
  dateOfBirth: "",
  gender: "",
  fatherOrSpouseName: "",
  mobileNumber: "",
  alternateMobileNumber: "",
  email: "",
  occupation: "",
  annualIncome: "",
  preferredLanguage: "en",
  status: "Active",
  riskCategory: "Low",
  onboardedAt: getToday(),
  closedAt: "",
  userId: "",
  homeBranchId: "",
  relationshipManagerId: "",
  nationalityCountryId: "",
};

const getErrorMessage = (err, fallback) => {
  const data = err?.response?.data;

  const candidates = [
    data?.message,
    data?.title,
    data?.detail,
    typeof data === "string" ? data : null,
    err?.message,
  ];

  for (const candidate of candidates) {
    if (typeof candidate === "string" && candidate.trim()) {
      return candidate.trim();
    }
  }

  return fallback;
};

const dateValue = (value) =>
  value ? new Date(value).toISOString().slice(0, 10) : "";

const CustomerPage = () => {
  const [customers, setCustomers] = useState([]);
  const [countries, setCountries] = useState([]);
  const [branches, setBranches] = useState([]);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [riskFilter, setRiskFilter] = useState("all");

  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [hasNextPage, setHasNextPage] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(initialForm);

  const [editingCustomerId, setEditingCustomerId] = useState(null);
  const [editingRowVersion, setEditingRowVersion] = useState(null);

  // Load countries and branches for form dropdowns
  const loadReferenceData = useCallback(async () => {
    try {
      const [countryResponse, branchResponse] = await Promise.all([
        CountryApi.getAll(),
        BranchApi.getAll(),
      ]);

      setCountries(countryResponse.data?.data ?? []);
      setBranches(branchResponse.data?.data ?? []);
    } catch (err) {
      setError(
        getErrorMessage(err, "Unable to load country and branch data.")
      );
    }
  }, []);

  // Load customers
  const loadCustomers = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await CustomerApi.search({
        searchTerm: searchTerm.trim() || null,
        status: statusFilter === "all" ? null : statusFilter,
        riskCategory: riskFilter === "all" ? null : riskFilter,
        pageNumber,
        pageSize,
      });

      const data = response.data?.data;

      if (!Array.isArray(data)) {
        throw new Error("Invalid customer response.");
      }

      setCustomers(data);
      setHasNextPage(data.length === pageSize);
    } catch (err) {
      setError(
        getErrorMessage(err, "Unable to load customers.")
      );
      setCustomers([]);
      setHasNextPage(false);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, statusFilter, riskFilter, pageNumber, pageSize]);

  useEffect(() => {
    loadReferenceData();
  }, [loadReferenceData]);

  useEffect(() => {
    loadCustomers();
  }, [loadCustomers]);

  // Form input handling
  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Open create form
  const handleAdd = () => {
    setEditingCustomerId(null);
    setEditingRowVersion(null);
    setFormData(initialForm);
    setShowForm(true);
    setError("");
    setSuccess("");
  };

  // Open edit form
  const handleEdit = (customer) => {
    setShowForm(false);
    setError("");
    setSuccess("");

    setEditingCustomerId(customer.customerId);
    setEditingRowVersion(customer.rowVersion);

    setFormData({
      customerNumber: customer.customerNumber ?? "",
      customerType: customer.customerType ?? "Individual",
      firstName: customer.firstName ?? "",
      middleName: customer.middleName ?? "",
      lastName: customer.lastName ?? "",
      dateOfBirth: dateValue(customer.dateOfBirth),
      gender: customer.gender ?? "",
      fatherOrSpouseName: customer.fatherOrSpouseName ?? "",
      mobileNumber: customer.mobileNumber ?? "",
      alternateMobileNumber: customer.alternateMobileNumber ?? "",
      email: customer.email ?? "",
      occupation: customer.occupation ?? "",
      annualIncome: customer.annualIncome ?? "",
      preferredLanguage: customer.preferredLanguage ?? "en",
      status: customer.status ?? "Active",
      riskCategory: customer.riskCategory ?? "Low",
      onboardedAt: dateValue(customer.onboardedAt),
      closedAt: dateValue(customer.closedAt),
      userId: customer.userId ?? "",
      homeBranchId: customer.homeBranchId ?? "",
      relationshipManagerId: customer.relationshipManagerId ?? "",
      nationalityCountryId: customer.nationalityCountryId ?? "",
    });
  };

  // Build API payload
  const buildPayload = () => ({
    ...formData,
    dateOfBirth: formData.dateOfBirth,
    onboardedAt: formData.onboardedAt,
    closedAt: formData.closedAt || null,
    middleName: formData.middleName || null,
    gender: formData.gender || null,
    fatherOrSpouseName: formData.fatherOrSpouseName || null,
    alternateMobileNumber: formData.alternateMobileNumber || null,
    email: formData.email || null,
    occupation: formData.occupation || null,
    annualIncome:
      formData.annualIncome === ""
        ? null
        : Number(formData.annualIncome),
    userId: formData.userId ? Number(formData.userId) : null,
    homeBranchId: Number(formData.homeBranchId),
    relationshipManagerId: formData.relationshipManagerId
      ? Number(formData.relationshipManagerId)
      : null,
    nationalityCountryId: Number(formData.nationalityCountryId),
  });

  // Create or update customer
  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const payload = buildPayload();

      if (editingCustomerId) {
        await CustomerApi.update({
          customerId: editingCustomerId,
          ...payload,
          rowVersion: editingRowVersion,
        });

        setSuccess("Customer updated successfully.");
      } else {
        await CustomerApi.create(payload);
        setSuccess("Customer created successfully.");
      }

      setShowForm(false);
      setEditingCustomerId(null);
      setEditingRowVersion(null);
      setFormData(initialForm);
      setPageNumber(1);

      if (pageNumber === 1) {
        await loadCustomers();
      }
    } catch (err) {
      setError(
        getErrorMessage(err, "Unable to save customer.")
      );
    } finally {
      setSaving(false);
    }
  };

  // Cancel form
  const handleCancel = () => {
    setShowForm(false);
    setEditingCustomerId(null);
    setEditingRowVersion(null);
    setFormData(initialForm);
    setError("");
  };

  // Delete customer
  const handleDelete = async (customerId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this customer?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await CustomerApi.delete(customerId);

      if (editingCustomerId === customerId) {
        handleCancel();
      }

      setSuccess("Customer deleted successfully.");
      await loadCustomers();
    } catch (err) {
      setError(
        getErrorMessage(err, "Customer could not be deleted.")
      );
    }
  };

  // Search and filter handlers
  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    setPageNumber(1);
    setEditingCustomerId(null);
  };

  const handleStatusChange = (event) => {
    setStatusFilter(event.target.value);
    setPageNumber(1);
    setEditingCustomerId(null);
  };

  const handleRiskChange = (event) => {
    setRiskFilter(event.target.value);
    setPageNumber(1);
    setEditingCustomerId(null);
  };

  const handlePageSizeChange = (event) => {
    setPageSize(Number(event.target.value));
    setPageNumber(1);
  };

  const handlePreviousPage = () => {
    if (pageNumber > 1 && !loading) {
      setEditingCustomerId(null);
      setPageNumber((previous) => previous - 1);
    }
  };

  const handleNextPage = () => {
    if (hasNextPage && !loading) {
      setEditingCustomerId(null);
      setPageNumber((previous) => previous + 1);
    }
  };

  return (
    <div className="customer-page">
      <div className="customer-page-header">
        <div>
          <h2>Customer Management</h2>
          <p>Manage customer information and relationships.</p>
        </div>

        <div>
          <button
            type="button"
            className="btn btn-success me-2"
            onClick={handleAdd}
          >
            Add Customer
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={loadCustomers}
            disabled={loading}
          >
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>
      </div>

      {success && (
        <div className="alert alert-success" role="alert">
          {success}
        </div>
      )}

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {(showForm || editingCustomerId) && (
        <div className="card mb-4">
          <div className="card-header">
            {editingCustomerId ? "Edit Customer" : "Add Customer"}
          </div>

          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-4 mb-3">
                  <label className="form-label">Customer Number *</label>
                  <input
                    className="form-control"
                    name="customerNumber"
                    maxLength="20"
                    value={formData.customerNumber}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Customer Type *</label>
                  <select
                    className="form-select"
                    name="customerType"
                    value={formData.customerType}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="Individual">Individual</option>
                    <option value="Minor">Minor</option>
                    <option value="Business">Business</option>
                  </select>
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Date of Birth *</label>
                  <input
                    type="date"
                    className="form-control"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                {[
                  ["firstName", "First Name", true, 100],
                  ["middleName", "Middle Name", false, 100],
                  ["lastName", "Last Name", true, 100],
                  ["fatherOrSpouseName", "Father / Spouse Name", false, 200],
                  ["mobileNumber", "Mobile Number", true, 15],
                  ["alternateMobileNumber", "Alternate Mobile", false, 15],
                  ["email", "Email", false, 256],
                  ["occupation", "Occupation", false, 100],
                  ["preferredLanguage", "Preferred Language", true, 10],
                ].map(([name, label, required, maxLength]) => (
                  <div className="col-md-4 mb-3" key={name}>
                    <label className="form-label">{label}</label>
                    <input
                      type={name === "email" ? "email" : "text"}
                      className="form-control"
                      name={name}
                      maxLength={maxLength}
                      value={formData[name]}
                      onChange={handleInputChange}
                      required={required}
                    />
                  </div>
                ))}

                <div className="col-md-4 mb-3">
                  <label className="form-label">Gender</label>
                  <select
                    className="form-select"
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Annual Income</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    className="form-control"
                    name="annualIncome"
                    value={formData.annualIncome}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Status *</label>
                  <select
                    className="form-select"
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    required
                  >
                    {["Active", "Inactive", "Dormant", "Blocked", "Closed"].map(
                      (value) => (
                        <option key={value} value={value}>{value}</option>
                      )
                    )}
                  </select>
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Risk Category *</label>
                  <select
                    className="form-select"
                    name="riskCategory"
                    value={formData.riskCategory}
                    onChange={handleInputChange}
                    required
                  >
                    {["Low", "Medium", "High"].map((value) => (
                      <option key={value} value={value}>{value}</option>
                    ))}
                  </select>
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Onboarded At *</label>
                  <input
                    type="date"
                    className="form-control"
                    name="onboardedAt"
                    value={formData.onboardedAt}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Closed At</label>
                  <input
                    type="date"
                    className="form-control"
                    name="closedAt"
                    value={formData.closedAt}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Home Branch *</label>
                  <select
                    className="form-select"
                    name="homeBranchId"
                    value={formData.homeBranchId}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Branch</option>
                    {branches.map((branch) => (
                      <option key={branch.branchId} value={branch.branchId}>
                        {branch.branchName ?? branch.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Nationality Country *</label>
                  <select
                    className="form-select"
                    name="nationalityCountryId"
                    value={formData.nationalityCountryId}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Country</option>
                    {countries.map((country) => (
                      <option key={country.countryId} value={country.countryId}>
                        {country.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Relationship Manager ID</label>
                  <input
                    type="number"
                    min="1"
                    className="form-control"
                    name="relationshipManagerId"
                    value={formData.relationshipManagerId}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">User ID</label>
                  <input
                    type="number"
                    min="1"
                    className="form-control"
                    name="userId"
                    value={formData.userId}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary me-2"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Customer"}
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

      <div className="customer-toolbar">
        <input
          type="text"
          className="form-control"
          placeholder="Search customers..."
          value={searchTerm}
          onChange={handleSearchChange}
        />

        <select
          className="form-select"
          value={statusFilter}
          onChange={handleStatusChange}
        >
          <option value="all">All Statuses</option>
          {["Active", "Inactive", "Dormant", "Blocked", "Closed"].map(
            (value) => <option key={value} value={value}>{value}</option>
          )}
        </select>

        <select
          className="form-select"
          value={riskFilter}
          onChange={handleRiskChange}
        >
          <option value="all">All Risk Categories</option>
          {["Low", "Medium", "High"].map(
            (value) => <option key={value} value={value}>{value}</option>
          )}
        </select>
      </div>

      <div className="customer-table-container">
        <table className="table table-hover">
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer Number</th>
              <th>Name</th>
              <th>Mobile</th>
              <th>Email</th>
              <th>Type</th>
              <th>Status</th>
              <th>Risk</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="9" className="text-center">Loading customers...</td>
              </tr>
            ) : customers.length === 0 ? (
              <tr>
                <td colSpan="9" className="text-center">No customers found.</td>
              </tr>
            ) : (
              customers.map((customer) => (
                <tr key={customer.customerId}>
                  <td>{customer.customerId}</td>
                  <td>{customer.customerNumber}</td>
                  <td>
                    {[customer.firstName, customer.middleName, customer.lastName]
                      .filter(Boolean).join(" ")}
                  </td>
                  <td>{customer.mobileNumber}</td>
                  <td>{customer.email || "-"}</td>
                  <td>{customer.customerType}</td>
                  <td><span className="badge bg-secondary">{customer.status}</span></td>
                  <td><span className="badge bg-info">{customer.riskCategory}</span></td>
                  <td>
                    <div className="customer-row-actions">
                      <button
                        type="button"
                        className="btn btn-sm btn-primary"
                        onClick={() => handleEdit(customer)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(customer.customerId)}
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

      <div className="customer-pagination">
        <div className="customer-pagination-info">
          <span>Page {pageNumber}</span>
          <select
            className="form-select"
            value={pageSize}
            onChange={handlePageSizeChange}
          >
            {[10, 20, 50].map((size) => (
              <option key={size} value={size}>{size} per page</option>
            ))}
          </select>
        </div>

        <div className="customer-pagination-controls">
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={handlePreviousPage}
            disabled={pageNumber === 1 || loading}
          >
            Previous
          </button>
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

export default CustomerPage;
