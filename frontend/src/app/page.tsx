"use client";

import { gql } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";
import { useState, type FormEvent } from "react";
import { createApolloClient } from "@/lib/apollo/client";

type Order = {
  id: string;
  customerName: string;
  service: string;
  itemCount: number;
  createdAtUtc: string;
};

const recent = gql`
  query RecentOrders {
    recentOrders { id customerName service itemCount createdAtUtc }
  }
`;
const create = gql`
  mutation CreateOrder($input: CreateOrderInput!) {
    createOrder(input: $input) { id }
  }
`;

export default function Home() {
  const [client] = useState(createApolloClient);
  const [message, setMessage] = useState("");
  const { data, error, loading, refetch } = useQuery<{ recentOrders: Order[] }>(
    recent, { client, ssr: false, notifyOnNetworkStatusChange: true }
  );
  const [save, { loading: saving }] = useMutation<{ createOrder: { id: string } }>(
    create, { client }
  );

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const input = {
      customerName: String(fields.get("customerName")).trim(),
      service: String(fields.get("service")).trim(),
      itemCount: Number(fields.get("itemCount")),
    };
    if (!input.customerName || !input.service) {
      setMessage("Enter a customer name and service.");
      return;
    }
    setMessage("");
    try {
      const result = await save({ variables: { input } });
      form.reset();
      setMessage("Created order " + result.data?.createOrder.id);
    } catch {
      setMessage("Could not confirm creation. Refresh the list before retrying.");
      return;
    }
    await refetch().catch(() => undefined);
  }

  const field = "mt-2 w-full rounded-lg border border-slate-300 p-3 font-normal focus:outline-cyan-600";
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-slate-950 text-white">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-6 py-5 text-xl font-bold">
          <span aria-hidden className="rounded-lg bg-cyan-300 px-2 text-slate-950">W</span> WashFlow
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="mb-7 text-3xl font-bold tracking-tight">Laundry orders</h1>
        <div className="grid items-start gap-6 md:grid-cols-[20rem_1fr]">
          <form onSubmit={submit} className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 text-sm font-semibold shadow-sm">
            <h2 className="text-xl">New order</h2>
            <label>Customer name<input className={field} name="customerName" required maxLength={150} /></label>
            <label>Service<input className={field} name="service" placeholder="e.g. Wash and fold" required maxLength={100} /></label>
            <label>Item count<input className={field} name="itemCount" type="number" required min={1} max={2147483647} defaultValue={1} /></label>
            <button disabled={saving} className="rounded-lg bg-cyan-800 p-3 text-white hover:bg-cyan-900 disabled:opacity-60">
              {saving ? "Saving..." : "Create order"}
            </button>
            <p role="status" className="break-words font-normal empty:hidden">{message}</p>
          </form>
          <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Latest 50 orders</h2>
              <button disabled={loading} onClick={() => refetch().catch(() => undefined)} className="font-semibold text-cyan-800 hover:underline">
                {loading ? "Loading..." : "Refresh"}
              </button>
            </div>
            {error && <p role="alert">Could not load orders. Check the API and database connection.</p>}
            {data?.recentOrders.length === 0 && <p>No orders yet.</p>}
            <ul className="divide-y divide-slate-200">
              {data?.recentOrders.map(order => (
                <li key={order.id} className="break-words py-4">
                  <div className="flex flex-wrap justify-between gap-2">
                    <strong className="min-w-0">{order.customerName}</strong>
                    <time className="text-sm text-slate-500" dateTime={order.createdAtUtc}>
                      {new Date(order.createdAtUtc).toLocaleString()}
                    </time>
                  </div>
                  <p className="my-1">{order.service} &middot; {order.itemCount} {order.itemCount === 1 ? "item" : "items"}</p>
                  <code className="text-xs text-slate-500">{order.id}</code>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
