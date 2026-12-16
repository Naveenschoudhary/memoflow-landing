"use client";

import { useSignupModal } from "@/context/SignupModalContext";
import SignupModal from "./SignupModal";

export default function ModalContainer() {
  const { isOpen, os, closeModal, trigger } = useSignupModal();

  async function handleSubmit(email: string, signal: AbortSignal) {
    const response = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, os }),
      signal,
    });
    if (!response.ok) throw new Error("Download request failed");
  }

  return <SignupModal isOpen={isOpen} onClose={closeModal} onSubmit={handleSubmit} trigger={trigger} />;
}
