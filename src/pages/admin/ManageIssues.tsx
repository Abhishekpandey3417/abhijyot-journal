// src/pages/admin/ManageIssues.tsx
import { useState } from "react";
import { Plus, Pencil, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Issue {
  id: number;
  title: string;
  volume: string;
  year: number;
  status: "Published" | "Draft";
}

export default function ManageIssues() {
  const [issues, setIssues] = useState<Issue[]>([
    { id: 1, title: "Vol. 1 - Issue 1", volume: "1", year: 2025, status: "Published" },
    { id: 2, title: "Vol. 1 - Issue 2", volume: "1", year: 2025, status: "Draft" },
  ]);

  const addIssue = () => {
    const newIssue: Issue = {
      id: Date.now(),
      title: "New Issue",
      volume: "1",
      year: 2025,
      status: "Draft",
    };
    setIssues([...issues, newIssue]);
  };

  const deleteIssue = (id: number) => {
    setIssues(issues.filter(issue => issue.id !== id));
  };

  const toggleStatus = (id: number) => {
    setIssues(
      issues.map(issue =>
        issue.id === id
          ? { ...issue, status: issue.status === "Published" ? "Draft" : "Published" }
          : issue
      )
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Manage Journal Issues</h2>
        <Button
          onClick={addIssue}
          className="flex items-center gap-2 bg-yellow-600 hover:bg-yellow-500 text-white"
        >
          <Plus className="w-4 h-4" /> Add New Issue
        </Button>
      </div>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">Title</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">Volume</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">Year</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-right text-sm font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {issues.map(issue => (
              <tr key={issue.id}>
                <td className="px-6 py-4 whitespace-nowrap">{issue.title}</td>
                <td className="px-6 py-4 whitespace-nowrap">{issue.volume}</td>
                <td className="px-6 py-4 whitespace-nowrap">{issue.year}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      issue.status === "Published" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                    } cursor-pointer`}
                    onClick={() => toggleStatus(issue.id)}
                  >
                    {issue.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right flex justify-end gap-2">
                  <Button
                    className="bg-blue-500 hover:bg-blue-400 text-white p-1"
                    title="Edit"
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button
                    className="bg-red-500 hover:bg-red-400 text-white p-1"
                    title="Delete"
                    onClick={() => deleteIssue(issue.id)}
                  >
                    <Trash className="w-4 h-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
