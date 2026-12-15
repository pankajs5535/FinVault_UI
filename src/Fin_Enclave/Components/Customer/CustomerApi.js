
import CustomerService from "./CustomerService";

const CustomerApi = {
    // ==================== CUSTOMER CRUD AND IDENTIFICATION ====================

    getAll: () => CustomerService.getAll(),
    getById: (customerId) => CustomerService.getById(customerId),
    getByCustomerNumber: (customerNumber) =>
        CustomerService.getByCustomerNumber(customerNumber),
    getByMobileNumber: (mobileNumber) =>
        CustomerService.getByMobileNumber(mobileNumber),
    getByEmail: (email) => CustomerService.getByEmail(email),
    getDetails: (customerId) => CustomerService.getDetails(customerId),

    create: (customerData) => CustomerService.create(customerData),
    update: (customerData) => CustomerService.update(customerData),
    delete: (customerId) => CustomerService.delete(customerId),

    // ==================== CUSTOMER CLASSIFICATION ====================

    getByType: (customerType) =>
        CustomerService.getByType(customerType),
    getByGender: (gender) =>
        CustomerService.getByGender(gender),
    getByRiskCategory: (riskCategory) =>
        CustomerService.getByRiskCategory(riskCategory),
    getByStatus: (status) =>
        CustomerService.getByStatus(status),

    // ==================== BRANCH AND RELATIONSHIP MANAGEMENT ====================

    getByHomeBranchId: (homeBranchId) =>
        CustomerService.getByHomeBranchId(homeBranchId),
    getByRelationshipManagerId: (employeeId) =>
        CustomerService.getByRelationshipManagerId(employeeId),
    getByNationalityCountryId: (countryId) =>
        CustomerService.getByNationalityCountryId(countryId),
    getWithBranchAndManager: (customerId) =>
        CustomerService.getWithBranchAndManager(customerId),

    // ==================== ACCOUNT, KYC AND ADDRESS RELATIONSHIPS ====================

    getWithAccounts: (customerId) =>
        CustomerService.getWithAccounts(customerId),
    getWithKycHistory: (customerId) =>
        CustomerService.getWithKycHistory(customerId),
    getWithAddresses: (customerId) =>
        CustomerService.getWithAddresses(customerId),
    getWithOnlineBanking: () =>
        CustomerService.getWithOnlineBanking(),

    // ==================== ONBOARDING AND AUDIT HISTORY ====================

    getOnboardedWithinRange: (startDate, endDate) =>
        CustomerService.getOnboardedWithinRange(startDate, endDate),
    getRecentlyOnboarded: (count) =>
        CustomerService.getRecentlyOnboarded(count),
    getUpdatedWithinRange: (startDate, endDate) =>
        CustomerService.getUpdatedWithinRange(startDate, endDate),

    // ==================== SEARCH AND VALIDATION ====================

    search: (params) => CustomerService.search(params),

    isCustomerNumberExists: (customerNumber) =>
        CustomerService.isCustomerNumberExists(customerNumber),
    isMobileNumberExists: (mobileNumber) =>
        CustomerService.isMobileNumberExists(mobileNumber),
    isEmailExists: (email) =>
        CustomerService.isEmailExists(email),

    getAccountCount: (customerId) =>
        CustomerService.getAccountCount(customerId),
};

export default CustomerApi;
    