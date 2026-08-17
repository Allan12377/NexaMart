"use client";

import { useState } from "react";

type OrderStatus =
  | "PENDING"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";

type AdminOrderStatusProps = {
  orderId: string;
  currentStatus: OrderStatus;
};

export default function AdminOrderStatus({
  orderId,
  currentStatus,
}: AdminOrderStatusProps) {
  const [status, setStatus] =
    useState<OrderStatus>(currentStatus);

  const [saving, setSaving] = useState(false);

  async function updateStatus(newStatus: OrderStatus) {
    setStatus(newStatus);
    setSaving(true);

    try {
      const response = await fetch("/api/orders/status", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderId,
          status: newStatus,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update order status.");
      }
    } catch (error) {
      console.error(error);

      alert("Failed to update order status.");

      setStatus(currentStatus);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <select
        value={status}
        disabled={saving}
        onChange={(event) =>
          updateStatus(event.target.value as OrderStatus)
        }
        className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-semibold outline-none focus:border-green-600"
      >
        <option value="PENDING">PENDING</option>
        <option value="PROCESSING">PROCESSING</option>
        <option value="SHIPPED">SHIPPED</option>
        <option value="DELIVERED">DELIVERED</option>
        <option value="CANCELLED">CANCELLED</option>
      </select>

      {saving && (
        <span className="text-xs text-gray-500">
          Saving...
        </span>
      )}
    </div>
  );
}