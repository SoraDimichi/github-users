import { Client } from "@/components/Input.client";
import { use } from "react";
import { GitHubUser } from "@/types";

export default function Home() {
  const users = use(
    fetch("https://api.github.com/users").then((res) => {
      if (!res.ok) {
        throw new Error(`Failed to fetch users: ${res.status}`);
      }
      return res.json();
    }) as Promise<GitHubUser[]>,
  );

  return <Client users={users} />;
}
