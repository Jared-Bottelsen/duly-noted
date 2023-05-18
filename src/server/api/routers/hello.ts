import { t } from "~/server/api/trpc";
import prisma from "~/server/db";

export const hello = t.procedure.query(async (currentUser: any) => {
  const user = await prisma.user.findFirst({
    where: {
      email: currentUser.email 
    } 
  });
  return user;
});
