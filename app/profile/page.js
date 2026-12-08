"use client";

import { useState } from "react";
import { Edit3, Check, Star, MapPin, Plus, X } from "lucide-react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { useAuth } from "@/context/AuthContext";

export default function ProfilePage() {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || "Maya Lin");
  const [location, setLocation] = useState("Tokyo, Japan");
  const [experience, setExperience] = useState("7+ Years • Editorial & Commercial");
  const [bio, setBio] = useState(
    "Independent photographer, colorist and visual director crafting atmospheric lookbooks, 35mm film campaigns and narrative short films."
  );
  const [skills, setSkills] = useState([
    "Editorial Photography",
    "DaVinci Resolve",
    "35mm Film",
    "Color Grading",
  ]);
  const [newSkill, setNewSkill] = useState("");

  const addSkill = () => {
    const clean = newSkill.trim();
    if (clean && !skills.includes(clean)) {
      setSkills((prev) => [...prev, clean]);
      setNewSkill("");
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            Creator &amp; Client Identity
          </p>
          <h1 className="mt-2 text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
            My{" "}
            <span className="font-serif-editorial font-normal italic text-[var(--primary)]">
              Profile
            </span>
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setEditing((prev) => !prev)}
          className="inline-flex w-fit items-center gap-2 rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--btn-bg)] px-5 py-2.5 text-[13px] font-semibold text-[var(--btn-text)] shadow-[3px_3px_0px_var(--ink-color)]"
        >
          {editing ? (
            <>
              <Check className="h-4 w-4" />
              <span>Save Profile</span>
            </>
          ) : (
            <>
              <Edit3 className="h-4 w-4" />
              <span>Edit Profile</span>
            </>
          )}
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Profile Card */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-3xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[5px_5px_0px_var(--ink-color)]">
            <div className="flex items-center gap-4">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border-[1.5px] border-[var(--ink-color)] bg-[var(--primary)] font-serif-editorial text-[24px] font-semibold italic text-white">
                {user?.avatarInitials || "ML"}
              </span>
              <div>
                {editing ? (
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="rounded-lg border border-[var(--ink-color)] bg-[var(--bg-primary)] px-2.5 py-1 text-[16px] font-bold"
                  />
                ) : (
                  <h2 className="text-[20px] font-bold">{name}</h2>
                )}
                <p className="mt-1 inline-flex items-center gap-1.5 text-[13px] text-[var(--text-muted)]">
                  <MapPin className="h-3.5 w-3.5" />
                  {location}
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-4 border-y border-[var(--border-color)] py-3 text-[13px]">
              <span className="inline-flex items-center gap-1 font-semibold">
                <Star className="h-4 w-4 fill-[var(--primary)] text-[var(--primary)]" />
                4.9 (48 reviews)
              </span>
              <span className="text-[var(--text-muted)]">•</span>
              <span className="text-[var(--text-secondary)]">{experience}</span>
            </div>

            <div className="mt-5">
              <p className="text-[12px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Bio
              </p>
              {editing ? (
                <textarea
                  rows={4}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[var(--ink-color)] bg-[var(--bg-primary)] p-3 text-[13.5px]"
                />
              ) : (
                <p className="mt-2 text-[14px] leading-[1.7] text-[var(--text-secondary)]">
                  {bio}
                </p>
              )}
            </div>

            <div className="mt-5">
              <p className="text-[12px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Skills
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {skills.map((sk) => (
                  <span
                    key={sk}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--ink-color)] bg-[var(--bg-primary)] px-3 py-1 text-[12px] font-medium"
                  >
                    {sk}
                    {editing && (
                      <button
                        type="button"
                        onClick={() =>
                          setSkills((prev) => prev.filter((item) => item !== sk))
                        }
                      >
                        <X className="h-3 w-3" />
                      </button>
                    )}
                  </span>
                ))}
              </div>
              {editing && (
                <div className="mt-3 flex gap-2">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder="Add skill..."
                    className="flex-1 rounded-xl border border-[var(--ink-color)] bg-[var(--bg-primary)] px-3 py-1.5 text-[13px]"
                  />
                  <button
                    type="button"
                    onClick={addSkill}
                    className="rounded-xl bg-[var(--primary)] px-3 py-1.5 text-[12px] font-semibold text-white"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Portfolio & Reviews */}
        <div className="space-y-6 lg:col-span-7">
          <section className="rounded-3xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[4px_4px_0px_var(--ink-color)]">
            <h2 className="text-[18px] font-bold">Portfolio Showcase</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { title: "Autumn Lookbook • Shibuya", tag: "Photography" },
                { title: "Kova Wear 4K Launch", tag: "Video Editing" },
                { title: "Atelier Ceramics Print", tag: "Retouching" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex aspect-[4/3] flex-col justify-between rounded-2xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-primary)] p-4"
                >
                  <span className="w-fit rounded-full bg-[var(--primary-soft)] px-2.5 py-0.5 text-[10.5px] font-semibold text-[var(--primary)]">
                    {item.tag}
                  </span>
                  <p className="text-[13px] font-bold">{item.title}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border-[1.5px] border-[var(--ink-color)] bg-[var(--bg-card)] p-6 shadow-[4px_4px_0px_var(--ink-color)]">
            <h2 className="text-[18px] font-bold">Verified Reviews</h2>
            <div className="mt-4 space-y-4 divide-y divide-[var(--border-color)]">
              <div className="pt-1">
                <div className="flex items-center justify-between">
                  <span className="text-[14px] font-bold">Elena Studio</span>
                  <span className="text-[12px] text-[var(--text-muted)]">
                    2 weeks ago
                  </span>
                </div>
                <p className="mt-1.5 text-[13.5px] text-[var(--text-secondary)]">
                  Effortless direction on set and the color tones were spot on.
                </p>
              </div>
              <div className="pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-[14px] font-bold">Nordic Press</span>
                  <span className="text-[12px] text-[var(--text-muted)]">
                    1 month ago
                  </span>
                </div>
                <p className="mt-1.5 text-[13.5px] text-[var(--text-secondary)]">
                  Delivered ahead of schedule with gallery-quality selects.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
}
