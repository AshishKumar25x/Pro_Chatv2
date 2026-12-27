import { useEffect, useState } from "react";
import { useParams } from "react-router";
import useAuthUser from "../hooks/useAuthUser";
import { useQuery } from "@tanstack/react-query";
import { getStreamToken } from "../lib/api";

import {
  Channel,
  ChannelHeader,
  Chat,
  MessageComposer,
  MessageList,
  // Thread,
} from "stream-chat-react";
import { StreamChat } from "stream-chat";
import toast from "react-hot-toast";

import ChatLoader from "../components/ChatLoader";
import CallButton from "../components/CallButton";

const STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY;

const ChatPage = () => {
  const { id: targetUserId } = useParams();

  const [chatClient, setChatClient] = useState(null);
  const [channel, setChannel] = useState(null);
  const [loading, setLoading] = useState(true);

  const { authUser } = useAuthUser();

  const { data: tokenData } = useQuery({
    queryKey: ["streamToken"],
    queryFn: getStreamToken,
    enabled: !!authUser, // this will run only when authUser is available
  });

  useEffect(() => {
    const initChat = async () => {
      if (!tokenData?.token || !authUser) return;

      try {
        console.log("Initializing stream chat client...");

        const client = StreamChat.getInstance(STREAM_API_KEY);

        await client.connectUser(
          {
            id: authUser._id,
            name: authUser.name,
            image: authUser.profilePicture,
          },
          tokenData.token
        );

        const channelId = [authUser._id, targetUserId].sort().join("-");

        const currChannel = client.channel("messaging", channelId, {
          members: [authUser._id, targetUserId],
        });

        await currChannel.watch();

        setChatClient(client);
        setChannel(currChannel);
      } catch (error) {
        console.error("Error initializing chat:", error);
        toast.error("Could not connect to chat. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    initChat();
  }, [tokenData, authUser, targetUserId]);

  const handleVideoCall = async () => {
    if (!channel) {
      toast.error("Chat channel is not ready");
      return;
    }

    try {
      const callUrl = `${window.location.origin}/call/${channel.id}`;

      await channel.sendMessage({
        message: {
          text: `I've started a video call. Join me here: ${callUrl}`,
        },
      });

      toast.success("Video call link sent successfully!");

    } catch (error) {
      console.error("Error sending video call link:", error);
      toast.error("Failed to send video call link");
    }
  };

  if (loading || !chatClient || !channel) return <ChatLoader />;

  return (
    <div className="h-[calc(100vh-80px)] w-full bg-base-200 p-6">
      <div className="mx-auto h-full w-full max-w-5xl overflow-hidden rounded-2xl border border-base-300 shadow-xl">
        <Chat client={chatClient}>
          <Channel channel={channel}>

            <div className="flex h-full flex-col">
              <div className="flex items-center w-full border-b border-base-300">
                <div className="flex-1 min-w-0">
                  <ChannelHeader />
                </div>

                <div className="shrink-0">
                  <CallButton handleVideoCall={handleVideoCall} />
                </div>
              </div>

              <MessageList />
              <MessageComposer focus />
            </div>

          </Channel>
        </Chat>
      </div>
    </div>
  );
};
export default ChatPage;