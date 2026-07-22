"use client";

import { motion } from "framer-motion";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { LanguageShare } from "@/lib/types";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function LanguageDonut({ languages }: { languages: LanguageShare[] }) {
  const data = languages.slice(0, 6);
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Primary Language</CardTitle>
        <CardDescription>Animated language DNA breakdown</CardDescription>
      </CardHeader>
      <div className="grid gap-4 sm:grid-cols-[1fr_1fr] sm:items-center">
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="percent"
                nameKey="name"
                innerRadius={58}
                outerRadius={86}
                paddingAngle={3}
                animationDuration={1200}
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "#0b1720",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 12,
                }}
                formatter={(value) => [`${value}%`, "Share"]}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ul className="space-y-2">
          {data.map((lang, i) => (
            <motion.li
              key={lang.name}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * i }}
              className="flex items-center justify-between gap-3 text-sm"
            >
              <span className="flex items-center gap-2 text-slate-200">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: lang.color }}
                />
                {lang.name}
              </span>
              <span className="font-mono text-cyan-300">{lang.percent}%</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
