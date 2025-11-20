// KnowledgeCenter.jsx
import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { TOPICS } from "../data/KnowledgeCenterData";

export default function KnowledgeCenter({ topics = TOPICS }) {
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("");
  const [tagFilter, setTagFilter] = useState("");

  const selected = topics.find((t) => t.id === selectedId);

  const listVariant = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.06 } },
  };

  const itemVariant = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0 },
  };

  const severityColors = {
    mild: "bg-green-200 text-green-800",
    moderate: "bg-yellow-200 text-yellow-800",
    serious: "bg-red-200 text-red-800",
  };

  // ----------------------------
  // FILTERED TOPICS
  // ----------------------------
  const filteredTopics = useMemo(() => {
    return topics.filter((topic) => {
      const matchesSearch =
        topic.title.toLowerCase().includes(search.toLowerCase()) ||
        topic.summary.toLowerCase().includes(search.toLowerCase()) ||
        topic.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()));
      const matchesSeverity = severityFilter
        ? topic.severity === severityFilter
        : true;
      const matchesTag = tagFilter ? topic.tags.includes(tagFilter) : true;
      return matchesSearch && matchesSeverity && matchesTag;
    });
  }, [topics, search, severityFilter, tagFilter]);

  // ----------------------------
  // SINGLE TOPIC VIEW
  // ----------------------------
  if (selected) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <button
          onClick={() => setSelectedId(null)}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg font-medium mb-4 transition"
        >
          ← Back
        </button>

        <div className="border rounded-lg shadow p-6 bg-white">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-semibold">{selected.title}</h2>
            <span
              className={`px-2 py-1 rounded text-sm font-medium ${
                severityColors[selected.severity] || "bg-gray-200 text-gray-800"
              }`}
            >
              {selected.severity}
            </span>
          </div>
          <p className="text-sm text-gray-600 mb-4">{selected.summary}</p>

          {/* Animated sections */}
          {Object.entries(selected.sections).map(([key, text]) => (
            <motion.section
              key={key}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mb-6"
            >
              <h3 className="text-lg font-medium capitalize">
                {key.replace(/_/g, " ")}
              </h3>
              <p className="mt-2 text-gray-700 text-sm">{text}</p>
            </motion.section>
          ))}

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-2">
            {selected.tags.map((tag) => (
              <motion.span
                key={tag}
                whileHover={{ scale: 1.1 }}
                className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs cursor-default"
              >
                {tag}
              </motion.span>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex gap-2 mt-4">
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              onClick={() =>
                navigator.clipboard.writeText(
                  `${selected.title}: ${selected.summary}`
                )
              }
            >
              Copy summary
            </button>

            <button
              className="border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-100 transition"
              onClick={() => alert("Saved (placeholder)")}
            >
              Save
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------
  // LIST VIEW
  // ----------------------------
  const allTags = [...new Set(topics.flatMap((t) => t.tags))];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <header className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-3xl font-bold">Understand My Symptoms</h1>
        <button
          onClick={() => window.scrollTo(0, 0)}
          className="bg-gray-200 px-3 py-1 rounded-lg hover:bg-gray-300 transition"
        >
          Help
        </button>
      </header>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-2 mb-4 items-center">
        <input
          type="text"
          placeholder="Search topics..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value)}
          className="border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Severities</option>
          <option value="mild">Mild</option>
          <option value="moderate">Moderate</option>
          <option value="serious">Serious</option>
        </select>

        <select
          value={tagFilter}
          onChange={(e) => setTagFilter(e.target.value)}
          className="border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Tags</option>
          {allTags.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>

      {/* Topic Cards */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={listVariant}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {filteredTopics.length > 0 ? (
          filteredTopics.map((topic) => (
            <motion.div
              variants={itemVariant}
              key={topic.id}
              whileHover={{ scale: 1.03 }}
            >
              <div
                className="border rounded-lg shadow p-4 hover:shadow-lg transition cursor-pointer bg-white"
                onClick={() => setSelectedId(topic.id)}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">{topic.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{topic.summary}</p>

                    {/* Animated Tags */}
                    <div className="flex flex-wrap gap-1 mt-2">
                      {topic.tags.map((tag) => (
                        <motion.span
                          key={tag}
                          whileHover={{ scale: 1.1 }}
                          className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs cursor-default"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  <span
                    className={`inline-block px-2 py-1 rounded text-sm font-medium mt-1 ${
                      severityColors[topic.severity] ||
                      "bg-gray-200 text-gray-800"
                    }`}
                  >
                    {topic.severity}
                  </span>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <p className="text-gray-500 col-span-full mt-4">
            No topics match your filters or search.
          </p>
        )}
      </motion.div>

      <footer className="mt-8 text-sm text-gray-500">
        <p>
          All content is informational and not a substitute for professional
          care. If you are in crisis, use the crisis support options in the app.
        </p>
      </footer>
    </div>
  );
}
