import { auth } from "@/auth";
import { accounts, db } from "@/db/schema";
import { eq } from "drizzle-orm";

export const UserProfile =async () => {
    const session = await auth();
    const user = session?.user;
    const userId = String(session?.user?.id);
  
    const account = await db.select().from(accounts).where(eq(accounts.userId, userId)).then((res) => res[0]);

    
    return (<>
        {user && (
            <ul>
              <li>
                <strong>Username:</strong> {user?.name}
              </li>
      
              <li>
                <strong>Email:</strong> {user?.email}
              </li>
              
              {account && (
                <li>
                  <strong>Provider </strong> {account?.provider || 'N/A'}
                </li>
              )}
      
              {user?.image && (
              <li>
                <strong>Profile Picture</strong>
                <img src={user?.image} alt="user image" />
              </li>
              )}
      
            </ul>
      
          )}
        </>
    )
}