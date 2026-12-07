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

const CountryPage = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [showForm, setShowForm] = useState(false);
  const [editingCountryId, setEditingCountryId] = useState(null);
  const [formData, setFormData] = useState(initialForm);

  const loadCountries = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await CountryApi.getAll();
      setCountries(response.data?.data ?? []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to load countries."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCountries();
  }, [loadCountries]);

  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleAdd = () => {
    setEditingCountryId(null);
    setFormData(initialForm);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const handleEdit = async (countryId) => {
    try {
      setError("");
      setSuccess("");

      const response = await CountryApi.getById(countryId);
      const country = response.data?.data;

      if (!country) {
        setError("Country details not found.");
        return;
      }

      setEditingCountryId(country.countryId);
      setFormData({
        isoAlpha2Code: country.isoAlpha2Code ?? "",
        isoAlpha3Code: country.isoAlpha3Code ?? "",
        numericCode: country.numericCode ?? "",
        name: country.name ?? "",
        phoneCode: country.phoneCode ?? "",
        isActive: country.isActive ?? true,
      });

      setShowForm(true);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load country details."
      );
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      if (editingCountryId) {
        await CountryApi.update({
          countryId: editingCountryId,
          ...formData,
        });

        setSuccess("Country updated successfully.");
      } else {
        await CountryApi.create(formData);

        setSuccess("Country created successfully.");
      }

      setShowForm(false);
      setEditingCountryId(null);
      setFormData(initialForm);

      await loadCountries();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to save country."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (countryId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this country?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await CountryApi.delete(countryId);

      setSuccess("Country deleted successfully.");
      await loadCountries();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Country could not be deleted."
      );
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingCountryId(null);
    setFormData(initialForm);
    setError("");
  };

  const filteredCountries = countries.filter((country) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
    String(country.countryId).includes(search) ||
    country.name?.toLowerCase().includes(search) ||
    country.isoAlpha2Code?.toLowerCase().includes(search) ||
    country.isoAlpha3Code?.toLowerCase().includes(search) ||
    country.numericCode?.toLowerCase().includes(search) ||
    country.phoneCode?.toLowerCase().includes(search);

  const matchesStatus =
    statusFilter === "all" ||
    (statusFilter === "active" && country.isActive) ||
    (statusFilter === "inactive" && !country.isActive);


    return matchesSearch && matchesStatus;
  });

  return (
    <div className="country-page">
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

      {showForm && (
        <div className="card mb-4">
          <div className="card-header">
            {editingCountryId ? "Update Country" : "Add Country"}
          </div>

          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Country Name</label>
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
                  <label className="form-label">ISO Alpha-2 Code</label>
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
                  <label className="form-label">ISO Alpha-3 Code</label>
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
                  <label className="form-label">Phone Code</label>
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
                {saving
                  ? "Saving..."
                  : editingCountryId
                  ? "Update Country"
                  : "Save Country"}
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

      <div className="country-toolbar">
        <input
          type="text"
          className="form-control"
          placeholder="Search by Country ID, name, ISO code or phone code..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
          className="form-select"
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="all">All Countries</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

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
            ) : filteredCountries.length === 0 ? (
              <tr>
                <td colSpan="9" className="text-center">
                  No countries found.
                </td>
              </tr>
            ) : (
              filteredCountries.map((country) => (
                <tr key={country.countryId}>
                  <td>{country.countryId}</td>
                  <td>{country.name}</td>
                  <td>{country.isoAlpha2Code}</td>
                  <td>{country.isoAlpha3Code}</td>
                  <td>{country.numericCode}</td>
                  <td>{country.phoneCode || "-"}</td>
                  <td>
                    {country.isActive ? "Active" : "Inactive"}
                  </td>
                  <td>
                    {country.createdAt
                      ? new Date(country.createdAt).toLocaleDateString()
                      : "-"}
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => handleEdit(country.countryId)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(country.countryId)}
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

      <div className="country-page-footer">
        Showing {filteredCountries.length} of {countries.length} countries
      </div>
    </div>
  );
};

export default CountryPage;