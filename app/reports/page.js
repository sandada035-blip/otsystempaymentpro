"use client"

import { useEffect, useMemo, useState } from "react"
import { supabase } from "@/lib/supabase"
import AuthGuard from "@/components/AuthGuard"
import AppShell from "@/components/AppShell"

export default function ReportsPage() {
  const [rows, setRows] = useState([])

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from("payments").select("*").order("payment_date", { ascending: false })
      setRows(data || [])
    }
    load()
  }, [])

  const totals = useMemo(() => {
    return rows.reduce((acc, row) => {
      acc.total += Number(row.total_amount || 0)
      acc.teacher += Number(row.teacher_share || 0)
      acc.school += Number(row.school_share || 0)
      return acc
    }, { total: 0, teacher: 0, school: 0 })
  }, [rows])

  return (
    <AuthGuard>
      {(user) => (
        <AppShell user={user}>
          <h1 className="title">Reports</h1>
          <p className="subtitle">Summary of payment records</p>

          <div className="grid4">
            <div className="stat blue"><h3>Total 100%</h3><strong>{totals.total.toLocaleString()}</strong></div>
            <div className="stat purple"><h3>Teacher 80%</h3><strong>{totals.teacher.toLocaleString()}</strong></div>
            <div className="stat green"><h3>School 20%</h3><strong>{totals.school.toLocaleString()}</strong></div>
          </div>
        </AppShell>
      )}
    </AuthGuard>
  )
}
