
import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const client = new MongoClient(process.env.DB_URI as string);
const db = client.db("SalonBook");

export const auth = betterAuth({
   baseURL: process.env.BETTER_AUTH_URL ,
   secret: process.env.BETTER_AUTH_SECRET,
  database: mongodbAdapter(db, {
    client,
  }),

  emailAndPassword: {
    enabled: true,
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },

 user: {
  additionalFields: {
    role: {
      type: ["customer", "admin"],
      required: false,
      defaultValue: "customer",
      input: false,
    },
    isBlocked: {
      type: "boolean",
      required: false,
      defaultValue: false,
      input: false,
    },
    phone: {
      type: "string",
      required: false,
      input: true,
    },
  },
},
plugins: [
  jwt(),
],
 session: {
  cookieCache: {
    enabled: true,
    strategy: 'jwt',
    maxAge: 60 * 60 * 24 * 7,
  },
},
});
