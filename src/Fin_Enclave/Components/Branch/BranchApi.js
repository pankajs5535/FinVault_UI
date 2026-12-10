
import API_BASE_URL from "../../Services/API/APIConfig";
import BranchService from "./BranchService";

const BranchApi = {

    getAll: () => BranchService.getAll(),

    create:(branchData)=>BranchService.create(API_BASE_URL, branchData),

    update:(branchData)=>BranchService.update(API_BASE_URL,branchData),

    delete:(branchId)=>BranchService.delete(API_BASE_URL,branchId)



} 
