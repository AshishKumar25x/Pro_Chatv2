
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import useAuthUser from "../hooks/useAuthUser";
import { useQuery } from "@tanstack/react-query";
import { getStreamToken } from "../lib/api";

import {
  StreamVideo,
  StreamVideoClient,
  StreamCall,
  CallControls,
  SpeakerLayout,
  StreamTheme,
  CallingState,
  useCallStateHooks,
} from "@stream-io/video-react-sdk";

import "@stream-io/video-react-sdk/dist/css/styles.css";
import toast from "react-hot-toast";
import PageLoader from "../components/PageLoader";

const STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY;

const CallPage = () => {
  const { id: callId } = useParams();

  const [client, setClient] = useState(null);
  const [call, setCall] = useState(null);
  const [isConnecting, setIsConnecting] = useState(true);

  const { authUser, isLoading } = useAuthUser();

  const { data: tokenData } = useQuery({
    queryKey: ["streamToken"],
    queryFn: getStreamToken,
    enabled: !!authUser,
  });

  useEffect(() => {
    if (isLoading || !authUser || !tokenData?.token || !callId) {
      return;
    }

    let videoClient;
    let callInstance;
    let cancelled = false;

    const initCall = async () => {
      try {
        console.log("Initializing Stream video client...");

        const user = {
          id: authUser._id,
          name: authUser.name,
          image: authUser.profilePicture,
        };

        videoClient = new StreamVideoClient({
          apiKey: STREAM_API_KEY,
          user,
          token: tokenData.token,
        });

        callInstance = videoClient.call("default", callId);

        await callInstance.join({ create: true });

        if (cancelled) {
          await callInstance.leave();
          await videoClient.disconnectUser();
          return;
        }

        console.log("Joined call successfully!");

        setClient(videoClient);
        setCall(callInstance);

      } catch (error) {
        console.error("Error joining call:", error);
        toast.error("Could not join the video call.");

        if (videoClient) {
          await videoClient.disconnectUser().catch(console.error);
        }
      } finally {
        if (!cancelled) {
          setIsConnecting(false);
        }
      }
    };

    initCall();

    return () => {
      cancelled = true;

      if (callInstance) {
        callInstance.leave().catch(console.error);
      }

      if (videoClient) {
        videoClient.disconnectUser().catch(console.error);
      }
    };
  }, [isLoading, authUser, tokenData, callId]);

  if (isLoading || isConnecting) {
    return <PageLoader />;
  }

  if (!client || !call) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Could not initialize call. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-base-200 p-4">
      <div className="w-full max-w-5xl overflow-hidden rounded-2xl shadow-xl">
        <StreamVideo client={client}>
          <StreamCall call={call}>
            <CallContent />
          </StreamCall>
        </StreamVideo>
      </div>
    </div>
  );
};

const CallContent = () => {
  const { useCallCallingState } = useCallStateHooks();

  const callingState = useCallCallingState();
  const navigate = useNavigate();

  useEffect(() => {
    if (callingState === CallingState.LEFT) {
      navigate("/");
    }
  }, [callingState, navigate]);

  return (
    <StreamTheme>
      <div className="min-h-[500px]">
        <SpeakerLayout />
        <CallControls />
      </div>
    </StreamTheme>
  );
};

export default CallPage;
