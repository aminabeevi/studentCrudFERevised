import { baseUrl } from "./baseUrl"
import commonApi from "./commonApi"

export const createData=async(reqBody)=>{
 return await commonApi('post',`${baseUrl}/studentDetails`,reqBody)
}
export const readData=async()=>{
    return await commonApi('get',`${baseUrl}/studentDetails`,"")
}
export const updateData=async(id,reqBody)=>{
    return await commonApi('put',`${baseUrl}/studentDetails/${id}`,reqBody)
}
export const deleteData=async(id)=>{
    return await commonApi('delete',`${baseUrl}/studentDetails/${id}`,{})
}