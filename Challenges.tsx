import React, { useState } from "react";
import {
  Camera,
  Mic,
  MapPin,
  Users,
  Flag,
  MessageCircle,
  ShieldCheck,
  Check,
  X,
} from "lucide-react";
import { apps, chats, permissions } from "./data";
export default function Challenge({
  chat,
  id,
  l,
  result,
  submit,
  tap,
}: {
  chat: boolean;
  id: number;
  l: number;
  result: boolean;
  submit: (ok: boolean) => void;
  tap: () => void;
}) {
  const [picked, set] = useState<number[]>(chat ? [] : [0, 1, 2, 3]);
  const t = (ms: string, en: string) => (l ? en : ms);
  const story = chats[id],
    app = apps[id],
    target = chat ? story.flags : app.allow;
  const correct =
    target.length === picked.length && target.every((i) => picked.includes(i));
  const Heading = chat ? MessageCircle : ShieldCheck;
  return (
    <div className={"task " + (chat ? "chat" : "access")}>
      <div className="taskTitle">
        <Heading />
        {chat ? story.sender : app.title}
      </div>
      <div className="goal">
        {chat
          ? t("Tandakan 2 mesej mencurigakan.", "Flag 2 suspicious messages.")
          : app.task[l]}
      </div>
      {[Camera, Mic, MapPin, Users].map((Pic, i) => {
        const on = picked.includes(i),
          wanted = target.includes(i),
          marked = result ? wanted : on;
        return (
          <button
            key={i}
            disabled={result}
            className={"tool " + (marked ? "marked" : "")}
            aria-pressed={marked}
            onClick={() => {
              tap();
              set(on ? picked.filter((v) => v !== i) : [...picked, i]);
            }}
          >
            {chat ? <Flag fill={marked ? "currentColor" : "none"} /> : <Pic />}
            <span>{chat ? story.lines[i][l] : permissions[i][l]}</span>
            {!chat && <i className="switch" />}
            {result &&
              (wanted === on ? (
                <Check aria-label={t("Betul", "Correct")} />
              ) : (
                <X aria-label={t("Salah", "Incorrect")} />
              ))}
          </button>
        );
      })}
      {result ? (
        <div className="lesson">
          {chat
            ? story.lines[4][l]
            : t(
                "Hidupkan hanya akses yang diperlukan.",
                "Enable only what the task needs.",
              ) +
              " " +
              target.map((i) => permissions[i][l]).join(" + ")}
        </div>
      ) : (
        <button
          className="big"
          disabled={chat && picked.length !== 2}
          onClick={() => submit(correct)}
        >
          {chat
            ? t("Semak", "Check") + " · " + picked.length + "/2"
            : t("Simpan tetapan", "Save settings")}
        </button>
      )}
    </div>
  );
}
