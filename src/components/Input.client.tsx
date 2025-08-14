"use client";

import { GitHubUser } from "@/types";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";

const useDebounceCallback = (
  callback: (...args: any[]) => void,
  delay = 500,
) => {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  return useCallback(
    (...args: any[]) => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => callback(...args), delay);
    },
    [callback, delay],
  );
};

type InputP = { onChange: (value: string) => void; placeholder: string };
const Input = ({ onChange, placeholder }: InputP) => {
  const [value, setValue] = useState("");
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;
    setValue(newValue);
    onChange(newValue);
  };

  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={handleChange}
      className="px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200 w-full placeholder-gray-400"
    />
  );
};

type SearchInputProps = {
  setList: (value: GitHubUser[]) => void;
  list: GitHubUser[];
};
const SearchInput = ({ setList, list }: SearchInputProps) => {
  const filterUsers = (value: string) =>
    setList(
      list.filter((user) =>
        user.login.toLowerCase().includes(value.toLowerCase()),
      ),
    );

  const debouncedOnChange = useDebounceCallback(filterUsers);

  return (
    <div className="bg-gray-900 rounded-lg shadow-md p-4">
      <Input onChange={debouncedOnChange} placeholder="Search user" />
    </div>
  );
};

const UserList = ({ list }: { list: GitHubUser[] }) => {
  if (!list.length)
    return <p className="text-gray-400 text-center">No users found</p>;

  return (
    <ul className="flex flex-col gap-3">
      {list.map(({ avatar_url, login, id }) => (
        <li
          key={id}
          className="flex items-center gap-4 p-4 bg-gray-900 rounded-lg shadow hover:shadow-lg hover:bg-gray-800 transition duration-200"
        >
          <img
            className="h-12 w-12 rounded-full border border-gray-700"
            src={avatar_url}
            alt={login}
          />
          <div className="flex flex-col flex-1">
            <p className="text-lg font-medium text-white">{login}</p>
            <Link
              href={`/users/${login}`}
              className="text-indigo-400 hover:text-indigo-300 text-sm"
            >
              GitHub profile
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
};

export const Client = ({ users: initial }: { users: GitHubUser[] }) => {
  const [list, setList] = useState<GitHubUser[]>(initial);

  return (
    <div className="flex flex-col gap-6 max-w-[1024px] w-full p-6 max-h-screen">
      <SearchInput setList={setList} list={initial} />
      <UserList list={list} />
    </div>
  );
};
