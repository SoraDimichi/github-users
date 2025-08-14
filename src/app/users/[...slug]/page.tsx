import { ExtendedGitHubUser } from "@/types";
import Link from "next/link";
import { use } from "react";

type UsersPageProps = { params: Promise<{ slug: string }> };
export default function UsersPage({ params }: UsersPageProps) {
  const { slug } = use(params);
  const user = use(
    fetch(`https://api.github.com/users/${slug}`).then((res) => {
      if (!res.ok) {
        throw new Error(`Failed to fetch users: ${res.status}`);
      }
      return res.json();
    }) as Promise<ExtendedGitHubUser>,
  );
  const { name, bio, location, followers, following, avatar_url, html_url } =
    user;

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6 flex flex-col items-center">
      <div className="w-full max-w-xl flex justify-start mb-6">
        <Link
          href="/"
          className="text-indigo-400 hover:text-indigo-300 transition duration-200"
        >
          ← Back
        </Link>
      </div>
      <div className="bg-gray-900 rounded-lg shadow-lg p-6 flex flex-col items-center gap-6 w-full max-w-xl">
        <img
          src={avatar_url}
          alt={name || slug}
          className="w-32 h-32 rounded-full border border-gray-700 shadow-md"
        />
        <h1 className="text-2xl font-semibold">{name || slug}</h1>
        {bio && <p className="text-gray-300 text-center">{bio}</p>}
        <div className="flex flex-col gap-2 text-gray-400 w-full">
          {location && (
            <p>
              <span className="font-medium text-white">Location:</span>{" "}
              {location}
            </p>
          )}
          <p>
            <span className="font-medium text-white">Followers:</span>{" "}
            {followers}
          </p>
          <p>
            <span className="font-medium text-white">Following:</span>{" "}
            {following}
          </p>
        </div>
        <Link
          href={html_url}
          target="_blank"
          className="mt-4 px-5 py-2 bg-indigo-500 hover:bg-indigo-400 rounded-lg shadow transition duration-200"
        >
          View GitHub Profile
        </Link>
      </div>
    </div>
  );
}
