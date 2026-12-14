
import AxiosInstance from "../../Services/API/AxiosInstance";

const BASE_URL = "/api/Customer";

const CustomerService = {
    // ==================== CUSTOMER CRUD AND IDENTIFICATION ====================

    // 1. Get all customers
    getAll: () =>
        AxiosInstance.get(BASE_URL),

    // 2. Get customer by ID
    getById: (customerId) =>
        AxiosInstance.get(`${BASE_URL}/${customerId}`),

    // 3. Get customer by customer number
    getByCustomerNumber: (customerNumber) =>
        AxiosInstance.get(`${BASE_URL}/number/${encodeURIComponent(customerNumber)}`),

    // 4. Get customer by mobile number
    getByMobileNumber: (mobileNumber) =>
        AxiosInstance.get(`${BASE_URL}/mobile/${encodeURIComponent(mobileNumber)}`),

    // 5. Get customer by email
    getByEmail: (email) =>
        AxiosInstance.get(`${BASE_URL}/email`, {
            params: { email },
        }),

    // 6. Get customer details
    getDetails: (customerId) =>
        AxiosInstance.get(`${BASE_URL}/${customerId}/details`),

    // 7. Create customer
    create: (customerData) =>
        AxiosInstance.post(BASE_URL, customerData),

    // 8. Update customer
    update: (customerData) =>
        AxiosInstance.put(BASE_URL, customerData),

    // 9. Delete customer - DeleteCustomerDto in request body
    delete: (customerId) =>
        AxiosInstance.delete(BASE_URL, {
            data: { customerId },
        }),

    // ==================== CUSTOMER CLASSIFICATION ====================

    // 10. Get customers by customer type
    getByType: (customerType) =>
        AxiosInstance.get(`${BASE_URL}/type/${encodeURIComponent(customerType)}`),

    // 11. Get customers by gender
    getByGender: (gender) =>
        AxiosInstance.get(`${BASE_URL}/gender/${encodeURIComponent(gender)}`),

    // 12. Get customers by risk category
    getByRiskCategory: (riskCategory) =>
        AxiosInstance.get(`${BASE_URL}/risk-category/${encodeURIComponent(riskCategory)}`),

    // 13. Get customers by status
    getByStatus: (status) =>
        AxiosInstance.get(`${BASE_URL}/status/${encodeURIComponent(status)}`),

    // ==================== BRANCH AND RELATIONSHIP MANAGEMENT ====================

    // 14. Get customers by home branch ID
    getByHomeBranchId: (homeBranchId) =>
        AxiosInstance.get(`${BASE_URL}/home-branch/${homeBranchId}`),

    // 15. Get customers by relationship manager ID
    getByRelationshipManagerId: (employeeId) =>
        AxiosInstance.get(`${BASE_URL}/relationship-manager/${employeeId}`),

    // 16. Get customers by nationality country ID
    getByNationalityCountryId: (countryId) =>
        AxiosInstance.get(`${BASE_URL}/nationality-country/${countryId}`),

    // 17. Get customer with branch and manager
    getWithBranchAndManager: (customerId) =>
        AxiosInstance.get(`${BASE_URL}/${customerId}/branch-and-manager`),

    // ==================== ACCOUNT, KYC AND ADDRESS RELATIONSHIPS ====================

    // 18. Get customer with accounts
    getWithAccounts: (customerId) =>
        AxiosInstance.get(`${BASE_URL}/${customerId}/accounts`),

    // 19. Get customer with KYC history
    getWithKycHistory: (customerId) =>
        AxiosInstance.get(`${BASE_URL}/${customerId}/kyc-history`),

    // 20. Get customer with addresses
    getWithAddresses: (customerId) =>
        AxiosInstance.get(`${BASE_URL}/${customerId}/addresses`),

    // 21. Get customers with online banking
    getWithOnlineBanking: () =>
        AxiosInstance.get(`${BASE_URL}/online-banking`),

    // ==================== ONBOARDING AND AUDIT HISTORY ====================

    // 22. Get customers onboarded within date range
    getOnboardedWithinRange: (startDate, endDate) =>
        AxiosInstance.get(`${BASE_URL}/onboarded-within-range`, {
            params: { startDate, endDate },
        }),

    // 23. Get recently onboarded customers
    getRecentlyOnboarded: (count = 10) =>
        AxiosInstance.get(`${BASE_URL}/recently-onboarded`, {
            params: { count },
        }),

    // 24. Get customers updated within date range
    getUpdatedWithinRange: (startDate, endDate) =>
        AxiosInstance.get(`${BASE_URL}/updated-within-range`, {
            params: { startDate, endDate },
        }),

    // ==================== SEARCH AND VALIDATION ====================

    // 25. Search customers with filters and pagination
    search: ({
        searchTerm = null,
        status = null,
        riskCategory = null,
        homeBranchId = null,
        pageNumber = 1,
        pageSize = 10,
    } = {}) =>
        AxiosInstance.get(`${BASE_URL}/search`, {
            params: {
                searchTerm,
                status,
                riskCategory,
                homeBranchId,
                pageNumber,
                pageSize,
            },
        }),

    // 26. Check customer number existence
    isCustomerNumberExists: (customerNumber) =>
        AxiosInstance.get(
            `${BASE_URL}/exists/customer-number/${encodeURIComponent(customerNumber)}`
        ),

    // 27. Check mobile number existence
    isMobileNumberExists: (mobileNumber) =>
        AxiosInstance.get(
            `${BASE_URL}/exists/mobile/${encodeURIComponent(mobileNumber)}`
        ),

    // 28. Check email existence
    isEmailExists: (email) =>
        AxiosInstance.get(`${BASE_URL}/exists/email`, {
            params: { email },
        }),

    // 29. Get customer account count
    getAccountCount: (customerId) =>
        AxiosInstance.get(`${BASE_URL}/${customerId}/account-count`),
};

export default CustomerService;
