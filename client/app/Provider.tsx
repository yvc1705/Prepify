import { api } from "@/convex/_generated/api";
import { useMutation } from "convex/react";
import React, { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs"; // or the correct package for your project
import { UserDetailContext } from "@/context/UserDetailContext";
import { createContext } from "vm";

const Provider = ({ children }: any) => {
  const { user } = useUser();
  const CreateUser = useMutation(api.users.CreateNewUser);
  const [userDetail, setUserDetail] = useState<any>();

  const CreateNewUser = async () => {
    if (user) {
      const result = await CreateUser({
        email: user?.primaryEmailAddress?.emailAddress ?? "",
        imageUrl: user?.imageUrl,
        name: user?.fullName ?? "",
      });

      console.log(result);
      setUserDetail(result);
    }
  };

  useEffect(() => {
    if (user) {
      CreateNewUser();
    }
  }, [user]);

  return (
    <UserDetailContext.Provider value={{userDetail, setUserDetail}}>
      <div>{children}</div>
    </UserDetailContext.Provider>
  );
};

export default Provider;


export const useUserDetailContext = () => {
  return createContext(UserDetailContext);
}