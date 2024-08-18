"use server";

import { signIn, signOut } from "../../auth";

/**
 * This action will log out the current user.
 */
export async function logout() {
  await signOut();
}

/**
 * All next action will login user on a specific provider
 */
export async function loginGithub() {
  await signIn("github");
}

export async function loginGoogle() {
  await signIn("google");
}

export async function loginFacebook() {
  await signIn("facebook");
}
