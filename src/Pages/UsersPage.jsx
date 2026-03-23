import React, { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { users } from "@/components/Shared/Mockdata";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Badge from "@/components/Shared/Badge";
import AddUserModal from "@/components/Shared/AddUserForm/UserForm";

const roleColor = { Admin: "red", Manager: "yellow", Cashier: "blue" };

const UsersPage = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="space-y-5">

      {/* ── Toolbar ── */}
      <div className="flex justify-end">
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-colors"
        >
          <Plus size={15} /> Add User
        </button>
      </div>

      {/* ── Table ── */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {["User", "Role", "Email", "Phone", "Last Login", "Status", "Actions"].map((h) => (
                  <th
                    key={h}
                    className="text-left text-xs font-semibold text-muted-foreground px-4 py-3 whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-muted/30 transition-colors">

                  {/* User */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="bg-blue-500/15">
                        <AvatarFallback className="bg-blue-500/15 text-blue-600 dark:text-blue-400 font-bold text-xs">
                          {u.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="text-sm font-semibold text-foreground">{u.name}</div>
                        <div className="text-[11px] text-muted-foreground font-mono">{u.id}</div>
                      </div>
                    </div>
                  </td>

                  {/* Role */}
                  <td className="px-4 py-3">
                    <Badge label={u.role} color={roleColor[u.role] ?? "gray"} />
                  </td>

                  {/* Email */}
                  <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">
                    {u.email}
                  </td>

                  {/* Phone */}
                  <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">
                    {u.phone}
                  </td>

                  {/* Last Login */}
                  <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">
                    {u.lastLogin}
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3">
                    <Badge
                      label={u.status}
                      color={u.status === "Active" ? "green" : "gray"}
                    />
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 transition-colors">
                        <Pencil size={13} className="text-blue-600 dark:text-blue-400" />
                      </button>
                      <button className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 transition-colors">
                        <Trash2 size={13} className="text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Add User Modal ── */}
      <AddUserModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={(newUser) => {
          console.log("New user created:", newUser);
          setModalOpen(false);
        }}
      />
    </div>
  );
};

export default UsersPage;
