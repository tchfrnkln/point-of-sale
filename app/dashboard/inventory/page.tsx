"use client"

import { useEffect } from "react"
import { TableDrawer } from "@/components/features/dashboard/inventory/Drawer"
import { InventoryTable } from "@/components/features/dashboard/inventory/Table"
import { useInventoryStore } from "@/store/inventory.store"
import { UserInfo } from "@/components/features/dashboard/UserInfo"
import { useUserStore } from "@/store/user.store"

export default function Page() {
  const fetchInventory = useInventoryStore(s => s.fetchInventory)
  const { session } = useUserStore()
  

  useEffect(() => {
    fetchInventory(session?.store_id)
  }, [fetchInventory, session?.store_id])

  return (
    <div className="p-6"> 
        <div className="w-full flex flex-col justify-center items-between py-5">
            <UserInfo name="Inventory"/> 

            <TableDrawer itemId="createNew" name="Add New Item"/> 
        </div> 
        <InventoryTable/> 
    </div>
  )
}
