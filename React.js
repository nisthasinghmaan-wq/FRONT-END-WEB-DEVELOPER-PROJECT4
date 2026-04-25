import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

const API_URL = "http://localhost:5000";

export default function App() {
  const [startups, setStartups] = useState([]);
  const [form, setForm] = useState({ name: "", idea: "", fundingNeeded: "" });
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchStartups();
  }, []);

  const fetchStartups = async () => {
    const res = await fetch(`${API_URL}/startups`);
    const data = await res.json();
    setStartups(data);
  };

  const handleSubmit = async () => {
    await fetch(`${API_URL}/addStartup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    setForm({ name: "", idea: "", fundingNeeded: "" });
    fetchStartups();
  };

  const filtered = startups.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      <motion.div initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
        <Card className="rounded-2xl shadow-lg p-4">
          <CardContent>
            <h2 className="text-xl font-bold mb-4">Add Startup</h2>

            <Input
              placeholder="Startup Name"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              className="mb-3"
            />

            <Input
              placeholder="Idea"
              value={form.idea}
              onChange={e => setForm({ ...form, idea: e.target.value })}
              className="mb-3"
            />

            <Input
              placeholder="Funding Needed"
              type="number"
              value={form.fundingNeeded}
              onChange={e => setForm({ ...form, fundingNeeded: e.target.value })}
              className="mb-3"
            />

            <Button onClick={handleSubmit} className="w-full">Submit</Button>
          </CardContent>
        </Card>
      </motion.div>

      <div className="md:col-span-2">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Startups</h2>
          <Input
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-1/3"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((s, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }}>
              <Card className="rounded-2xl shadow-md p-4">
                <CardContent>
                  <h3 className="text-lg font-semibold">{s.name}</h3>
                  <p className="text-sm text-gray-600">{s.idea}</p>
                  <p className="mt-2 font-medium">₹{s.fundingNeeded}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
