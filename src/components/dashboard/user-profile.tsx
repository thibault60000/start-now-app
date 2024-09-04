import { eq } from "drizzle-orm";
import Image from "next/image";
import { auth } from "@/auth";
import { accounts, db } from "@/db/schema";

export const UserProfile = async () => {
  const session = await auth();
  const user = session?.user;
  const userId = String(session?.user?.id);

  const account = await db
    .select()
    .from(accounts)
    .where(eq(accounts.userId, userId))
    .then((res) => res[0]);

  return (
    <>
      {user && (
        <ul className="flex list-none flex-col gap-2 rounded-xl border border-gray-200 bg-gray-200 p-6">
          {user.image && (
            <li>
              <Image
                className="m-0 rounded-xl"
                src={user.image}
                alt="user image"
                width={100}
                height={100}
              />
            </li>
          )}
          <li>
            <strong className="text-md block font-orbitron">Username:</strong>{" "}
            {user.name}
          </li>

          <li>
            <strong className="text-md block font-orbitron">Email:</strong>{" "}
            {user.email}
          </li>

          {account.provider && (
            <li>
              <strong className="text-md block font-orbitron">Provider </strong>{" "}
              {account.provider || "N/A"}
            </li>
          )}
        </ul>
      )}
    </>
  );
};
