import { v } from "convex/values";
import { mutation } from "./_generated/server";

export const CreateNewUser = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    imageUrl: v.string(), // match schema exactly
  },
  handler: async (ctx, args) => {
    // Check if user already exists
    const user = await ctx.db.query("UserTable").filter(
      q => q.eq(q.field("email"), args.email)
    ).collect();

    // If not, create a new user
    if (user.length === 0) {
      const data = {
        email: args.email,
        imageUrl: args.imageUrl,
        name: args.name,
      };
      const result = await ctx.db.insert("UserTable", {
        ...data,

      });

      return {
        ...data,
        result
        //_id: result
      };
    }

    return user[0];
  },
});
