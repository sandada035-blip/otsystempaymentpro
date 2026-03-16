"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import AuthGuard from "@/components/AuthGuard"
import AppShell from "@/components/AppShell"

export default function DashboardPage() {
  const [students, setStudents] = useState(0)
  const [teachers, setTeachers] = useState(0)
  const [payments, setPayments] = useState([])
  const total = payments.reduce((sum, p) => sum + Number(p.total_amount || 0), 0)

  useEffect(() => {
    async function load() {
      const [{ count: s }, { count: t }, { data: p }] = await Promise.all([
        supabase.from("students").select("*", { count: "exact", head: true }),
        supabase.from("teachers").select("*", { count: "exact", head: true }),
        supabase.from("payments").select("*")
      ])
      setStudents(s || 0)
      setTeachers(t || 0)
      setPayments(p || [])
    }
    load()
  }, [])

  return (
    <AuthGuard>
      {(user) => (
        <AppShell user={user}>
          <div className="topbar">
            <div>
              <h1 className="title">Dashboard</h1>
              <p className="subtitle">School Management Overview</p>
            </div>
          </div>

          <div className="grid4">
            <div className="stat blue"><h3>Students</h3><strong>{students}</strong></div>
            <div className="stat purple"><h3>Teachers</h3><strong>{teachers}</strong></div>
            <div className="stat green"><h3>Payments</h3><strong>{payments.length}</strong></div>
            <div className="stat orange"><h3>Total Amount</h3><strong>{total.toLocaleString()}</strong></div>
          </div>
        </AppShell>
      )}
    </AuthGuard>
  )
}
