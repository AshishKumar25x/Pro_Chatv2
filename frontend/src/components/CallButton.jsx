import { VideoIcon } from "lucide-react";

function CallButton({ handleVideoCall }) {
  return (
    <div className="flex items-center justify-end px-4 py-2">
      <button
        onClick={handleVideoCall}
        className="btn btn-success btn-sm text-white"
        title="Start video call"
      >
        <VideoIcon className="size-5" />
      </button>
    </div>
  );
}

export default CallButton;