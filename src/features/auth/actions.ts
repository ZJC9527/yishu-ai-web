"use server";

import { createServerSupabaseClient } from "@/services/supabase/server";
import { redirect } from "next/navigation";

export type AuthResult = {
  success: boolean;
  error?: string;
};

export async function signUp(formData: FormData): Promise<AuthResult> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const nickname = formData.get("nickname") as string | null;

  if (!email || !password) {
    return { success: false, error: "请填写邮箱和密码" };
  }

  if (password.length < 6) {
    return { success: false, error: "密码至少需要 6 位" };
  }

  const supabase = await createServerSupabaseClient();

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        nickname: nickname || "用户",
      },
    },
  });

  if (error) {
    if (error.message.includes("already registered")) {
      return { success: false, error: "该邮箱已注册，请直接登录" };
    }
    return { success: false, error: error.message };
  }

  return { success: true };
}

export async function signIn(formData: FormData): Promise<AuthResult> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { success: false, error: "请填写邮箱和密码" };
  }

  const supabase = await createServerSupabaseClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    if (error.message.includes("Invalid login credentials")) {
      return { success: false, error: "邮箱或密码错误" };
    }
    return { success: false, error: error.message };
  }

  return { success: true };
}

export async function signOut(): Promise<void> {
  const supabase = await createServerSupabaseClient();
  await supabase.auth.signOut();
  redirect("/");
}
