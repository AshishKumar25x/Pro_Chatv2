
import { StreamClient } from "@stream-io/node-sdk";

const apiKey = process.env.STREAM_KEY;
const apiSecret = process.env.STREAM_SECRET;

if (!apiKey || !apiSecret) {
  throw new Error("Stream API key or secret is missing");
}

const client = new StreamClient(apiKey, apiSecret);

export const upsertStreamUser = async (userData) => {
  try {
    const response = await client.upsertUsers([
      {
        id: userData.id.toString(),
        name: userData.name,
        image: userData.image,
      },
    ]);

    console.log("Stream user created:", userData.id);

    return response;
  } catch (error) {
    console.error("Stream user creation failed:", error.message);
    throw error;
  }
};

export const generateStreamToken = (userId) => {
  return client.generateUserToken({
    user_id: userId.toString(),
  });
};
