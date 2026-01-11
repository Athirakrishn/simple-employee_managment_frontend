import commonAPI from "./commonAPI"
import serverURL from "./serverURL"

export const addEmployeeAPI = async(reqBody)=>{
return await commonAPI("POST",`${serverURL}/add-employee`,reqBody)
}
export const getAllEmployeeAPI = async()=>{
return await commonAPI("GET",`${serverURL}/add-employee`)
}

export const singleEmployeeAPI = async(id)=>{
return await commonAPI("GET",`${serverURL}/${id}/employee`)
}

export const updateEmployeeAPI = async(id,reqBody)=>{
return await commonAPI("PUT",`${serverURL}/${id}/employee/update`,reqBody)
}

export const removeEmployeeAPI = async()=>{
return await commonAPI("DELETE",`${serverURL}/employee/remove`)
}

