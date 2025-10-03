// src/pages/admin/ManagePages.tsx
import { useState } from "react";

interface Page {
  id: number;
  title: string;
  slug: string;
  content: string;
}

export default function ManagePages() {
  const [pages, setPages] = useState<Page[]>([
    { id: 1, title: "About Journal", slug: "about-journal", content: "Lorem ipsum..." },
    { id: 2, title: "Mission & Vision", slug: "mission-vision", content: "Lorem ipsum..." },
  ]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Manage Pages</h1>
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-yellow-100">
            <th className="border px-4 py-2">Title</th>
            <th className="border px-4 py-2">Slug</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {pages.map((page) => (
            <tr key={page.id}>
              <td className="border px-4 py-2">{page.title}</td>
              <td className="border px-4 py-2">{page.slug}</td>
              <td className="border px-4 py-2 space-x-2">
                <button className="px-2 py-1 bg-green-500 text-white rounded">Edit</button>
                <button className="px-2 py-1 bg-red-500 text-white rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
