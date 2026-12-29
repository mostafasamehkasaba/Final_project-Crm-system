"use client"

import { API_BASE_URL } from "@/lib/api";
const BASE_URL =`${API_BASE_URL}/api/company`

export const  getSettings = async (token : string) =>{
   try{
     const res = await fetch(`${BASE_URL}`,{
        method:"GET",
        headers:{
            "Authorization" : `Bearer ${token}`,
            "Content-Type": "application/json"
        }
     });
    const data = await res.json()
    return  data
   }catch(error){
    throw error
   }
}


export const updatedCompantInfo = async (token: string, formData: FormData) => {
  try {
    const res = await fetch(`${API_BASE_URL}/api/company`, {
      method: "PUT",
      headers: {
        "Authorization": `Bearer ${token}` // ✅ Bearer مش Baerer
      },
      body: formData
    })

    if (!res.ok) {
      const error = await res.json().catch(() => ({}))
      console.error("PUT error:", error)
      throw new Error(error.error || error.message || "فشل حفظ الإعدادات")
    }

    const data = await res.json()
    return data
  } catch (error) {
    throw error
  }
}