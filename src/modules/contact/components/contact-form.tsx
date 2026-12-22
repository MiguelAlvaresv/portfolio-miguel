"use client";

import { type FormEvent, useId, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  contactContent,
  MESSAGE_MAX_LENGTH,
} from "@/modules/contact/data/contact-content";

const fieldClassName =
  "border-input bg-background text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 block w-full rounded-md border px-3.5 py-2 text-base outline-none focus-visible:ring-3";

export function ContactForm() {
  const formId = useId();
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(contactContent.submitUnavailable);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-surface rounded-xl p-6 ring-1 ring-foreground/10 sm:p-8"
      noValidate
    >
      <div className="grid grid-cols-1 gap-y-6">
        <div>
          <label
            htmlFor={`${formId}-name`}
            className="text-foreground block text-sm/6 font-semibold"
          >
            Nome
          </label>
          <div className="mt-2.5">
            <input
              id={`${formId}-name`}
              name="name"
              type="text"
              autoComplete="name"
              maxLength={100}
              className={fieldClassName}
            />
          </div>
        </div>
        <div>
          <label
            htmlFor={`${formId}-email`}
            className="text-foreground block text-sm/6 font-semibold"
          >
            E-mail
          </label>
          <div className="mt-2.5">
            <input
              id={`${formId}-email`}
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              className={fieldClassName}
            />
          </div>
        </div>
        <div>
          <label
            htmlFor={`${formId}-subject`}
            className="text-foreground block text-sm/6 font-semibold"
          >
            Assunto
          </label>
          <div className="mt-2.5">
            <select
              id={`${formId}-subject`}
              name="subject"
              defaultValue=""
              className={fieldClassName}
            >
              <option value="" disabled>
                Selecione um assunto
              </option>
              {contactContent.subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <div className="flex items-end justify-between gap-4">
            <label
              htmlFor={`${formId}-message`}
              className="text-foreground block text-sm/6 font-semibold"
            >
              Mensagem
            </label>
            <p className="text-muted-foreground text-sm" aria-live="polite">
              {message.length}/{MESSAGE_MAX_LENGTH}
            </p>
          </div>
          <div className="mt-2.5">
            <textarea
              id={`${formId}-message`}
              name="message"
              rows={4}
              maxLength={MESSAGE_MAX_LENGTH}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className={fieldClassName}
            />
          </div>
        </div>
      </div>
      <p className="text-muted-foreground mt-6 text-sm leading-relaxed">
        {contactContent.privacy}
      </p>
      <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-end">
        {notice ? (
          <output className="text-muted-foreground text-sm sm:mr-auto">
            {notice}
          </output>
        ) : null}
        <Button type="submit" size="lg" className="rounded-md px-3.5">
          {contactContent.submitLabel}
        </Button>
      </div>
    </form>
  );
}
