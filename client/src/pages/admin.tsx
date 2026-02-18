import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { AmbassadorApplication, WholesaleInquiry, NewsletterSignup, ContactSubmission } from "@shared/schema";

type Tab = "ambassadors" | "wholesale" | "newsletter" | "contacts";

export default function Admin() {
  const [activeTab, setActiveTab] = useState<Tab>("ambassadors");

  const ambassadors = useQuery<AmbassadorApplication[]>({
    queryKey: ["/api/admin/ambassadors"],
    enabled: activeTab === "ambassadors",
  });

  const wholesale = useQuery<WholesaleInquiry[]>({
    queryKey: ["/api/admin/wholesale"],
    enabled: activeTab === "wholesale",
  });

  const newsletter = useQuery<NewsletterSignup[]>({
    queryKey: ["/api/admin/newsletter"],
    enabled: activeTab === "newsletter",
  });

  const contacts = useQuery<ContactSubmission[]>({
    queryKey: ["/api/admin/contacts"],
    enabled: activeTab === "contacts",
  });

  const tabs: { key: Tab; label: string; count?: number }[] = [
    { key: "ambassadors", label: "Ambassadors", count: ambassadors.data?.length },
    { key: "wholesale", label: "Wholesale", count: wholesale.data?.length },
    { key: "newsletter", label: "Newsletter", count: newsletter.data?.length },
    { key: "contacts", label: "Contacts", count: contacts.data?.length },
  ];

  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-display font-bold" data-testid="text-admin-title">Yerdrink Submissions</h1>
          <a href="/" className="text-zinc-400 hover:text-primary transition-colors text-sm" data-testid="link-admin-home">
            ← Back to site
          </a>
        </div>

        <div className="flex gap-2 mb-8 border-b border-zinc-800 pb-4 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              data-testid={`tab-${tab.key}`}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === tab.key
                  ? "bg-primary text-black"
                  : "bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800"
              }`}
            >
              {tab.label}
              {tab.count !== undefined && (
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                  activeTab === tab.key ? "bg-black/20" : "bg-zinc-800"
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {activeTab === "ambassadors" && (
          <DataTable
            data={ambassadors.data}
            isLoading={ambassadors.isLoading}
            columns={["Full Name", "Email", "Instagram", "TikTok", "City", "Reason", "Date"]}
            renderRow={(row: AmbassadorApplication) => (
              <tr key={row.id} className="border-b border-zinc-800/50 hover:bg-zinc-900/50">
                <td className="px-4 py-3 font-medium">{row.fullName}</td>
                <td className="px-4 py-3 text-zinc-400">{row.email}</td>
                <td className="px-4 py-3 text-zinc-400">{row.instagram}</td>
                <td className="px-4 py-3 text-zinc-400">{row.tiktok || "—"}</td>
                <td className="px-4 py-3 text-zinc-400">{row.city}</td>
                <td className="px-4 py-3 text-zinc-400 max-w-[200px] truncate">{row.reason}</td>
                <td className="px-4 py-3 text-zinc-500 text-sm whitespace-nowrap">{formatDate(row.createdAt)}</td>
              </tr>
            )}
          />
        )}

        {activeTab === "wholesale" && (
          <DataTable
            data={wholesale.data}
            isLoading={wholesale.isLoading}
            columns={["Business", "Contact", "Email", "Phone", "Type", "Location", "Message", "Date"]}
            renderRow={(row: WholesaleInquiry) => (
              <tr key={row.id} className="border-b border-zinc-800/50 hover:bg-zinc-900/50">
                <td className="px-4 py-3 font-medium">{row.businessName}</td>
                <td className="px-4 py-3 text-zinc-400">{row.contactName}</td>
                <td className="px-4 py-3 text-zinc-400">{row.email}</td>
                <td className="px-4 py-3 text-zinc-400">{row.phone || "—"}</td>
                <td className="px-4 py-3 text-zinc-400">{row.businessType || "—"}</td>
                <td className="px-4 py-3 text-zinc-400">{row.location || "—"}</td>
                <td className="px-4 py-3 text-zinc-400 max-w-[200px] truncate">{row.message || "—"}</td>
                <td className="px-4 py-3 text-zinc-500 text-sm whitespace-nowrap">{formatDate(row.createdAt)}</td>
              </tr>
            )}
          />
        )}

        {activeTab === "newsletter" && (
          <DataTable
            data={newsletter.data}
            isLoading={newsletter.isLoading}
            columns={["Email", "Date"]}
            renderRow={(row: NewsletterSignup) => (
              <tr key={row.id} className="border-b border-zinc-800/50 hover:bg-zinc-900/50">
                <td className="px-4 py-3 font-medium">{row.email}</td>
                <td className="px-4 py-3 text-zinc-500 text-sm whitespace-nowrap">{formatDate(row.createdAt)}</td>
              </tr>
            )}
          />
        )}

        {activeTab === "contacts" && (
          <DataTable
            data={contacts.data}
            isLoading={contacts.isLoading}
            columns={["Name", "Email", "Subject", "Message", "Date"]}
            renderRow={(row: ContactSubmission) => (
              <tr key={row.id} className="border-b border-zinc-800/50 hover:bg-zinc-900/50">
                <td className="px-4 py-3 font-medium">{row.name}</td>
                <td className="px-4 py-3 text-zinc-400">{row.email}</td>
                <td className="px-4 py-3 text-zinc-400">{row.subject}</td>
                <td className="px-4 py-3 text-zinc-400 max-w-[200px] truncate">{row.message}</td>
                <td className="px-4 py-3 text-zinc-500 text-sm whitespace-nowrap">{formatDate(row.createdAt)}</td>
              </tr>
            )}
          />
        )}
      </div>
    </div>
  );
}

function DataTable<T>({
  data,
  isLoading,
  columns,
  renderRow,
}: {
  data: T[] | undefined;
  isLoading: boolean;
  columns: string[];
  renderRow: (row: T) => React.ReactNode;
}) {
  if (isLoading) {
    return (
      <div className="text-center py-12 text-zinc-500">
        Loading...
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="text-center py-12 text-zinc-500" data-testid="text-empty-state">
        No submissions yet.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-800">
      <table className="w-full text-sm" data-testid="table-submissions">
        <thead>
          <tr className="bg-zinc-900/80 border-b border-zinc-800">
            {columns.map((col) => (
              <th key={col} className="px-4 py-3 text-left text-zinc-400 font-semibold uppercase tracking-wider text-xs">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{data.map(renderRow)}</tbody>
      </table>
    </div>
  );
}
