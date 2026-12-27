import toast, { LoaderIcon } from "react-hot-toast";
import { useState } from "react";
import { CameraIcon, MapPinIcon, ShipWheelIcon, ShuffleIcon } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { completeOnboarding } from "../lib/api.js";
import useAuthUser from "../hooks/useAuthUser";
import { LANGUAGES } from "../constants/index.js";

const OnboardingPage = () => {
  const { authUser } = useAuthUser();
  const queryClient = useQueryClient();

  const [formState, setFormState] = useState({
    name: authUser?.name || "",
    bio: authUser?.bio || "",
    profilePicture: authUser?.profilePicture || "",
    nativeLanguage: authUser?.nativeLanguage || "",
    learningLanguage: authUser?.learningLanguage || "",
    location: authUser?.location || ""
  });

  const { mutate: onboardingMutation, isPending } = useMutation({
    mutationFn: completeOnboarding,
    onSuccess: () => {
      toast.success("Profile onboarded successfully!");
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Onboarding failed.");
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onboardingMutation(formState);
  }

  const handleRandomAvatar = () => {
    const idx = Math.floor(Math.random() * 100) + 1;
    const randomImg = `https://api.dicebear.com/9.x/avataaars/svg?seed=${idx}`;
    setFormState({ ...formState, profilePicture: randomImg });
    toast.success("Random avatar generated!");
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4" data-theme="forest">
      {/* Centered Container */}
      <div className="w-full max-w-2xl bg-base-100 border border-primary/20 rounded-2xl shadow-2xl overflow-hidden">
        
        <div className="p-6 sm:p-10">
          {/* Header & Logo */}
          <div className="flex flex-col items-center mb-8 text-center">
            <div className="flex items-center gap-2 mb-2">
              <ShipWheelIcon className="size-8 text-primary" />
              <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
                Streamify
              </span>
            </div>
            <h1 className="text-2xl font-bold">Complete Your Profile</h1>
            <p className="text-sm opacity-60 mt-1">Tell the community a bit more about yourself</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Avatar Section */}
            <div className="flex flex-col items-center justify-center gap-6 p-4 bg-transparent">
              <div className="relative group">
                <div className="size-24 rounded-full bg-base-300 ring-2 ring-primary ring-offset-4 ring-offset-base-100 overflow-hidden shadow-inner">
                  {formState.profilePicture ? (
                    <img src={formState.profilePicture} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex items-center justify-center h-full opacity-30">
                      <CameraIcon className="size-8" />
                    </div>
                  )}
                </div>
              </div>
              <div className="text-center space-y-2">
                <p className="text-sm font-medium">Profile Picture</p>
                <button 
                  type="button" 
                  onClick={handleRandomAvatar} 
                  className="btn btn-sm btn-outline btn-primary gap-2"
                >
                  <ShuffleIcon className="size-3" />
                  Randomize
                </button>
              </div>
            </div>

            {/* Fields Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control col-span-full">
                <label className="label-text mb-1.5 ml-1">Full Name</label>
                <input
                  type="text"
                  className="input input-bordered focus:border-primary transition-all"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="form-control">
                <label className="label-text mb-1.5 ml-1">Native Language</label>
                <select
                  className="select select-bordered w-full"
                  value={formState.nativeLanguage}
                  onChange={(e) => setFormState({ ...formState, nativeLanguage: e.target.value })}
                >
                  <option value="">Select Language</option>
                  {LANGUAGES.map((lang) => <option key={lang} value={lang.toLowerCase()}>{lang}</option>)}
                </select>
              </div>

              <div className="form-control">
                <label className="label-text mb-1.5 ml-1">Learning Language</label>
                <select
                  className="select select-bordered w-full"
                  value={formState.learningLanguage}
                  onChange={(e) => setFormState({ ...formState, learningLanguage: e.target.value })}
                >
                  <option value="">Select Language</option>
                  {LANGUAGES.map((lang) => <option key={lang} value={lang.toLowerCase()}>{lang}</option>)}
                </select>
              </div>

              <div className="form-control col-span-full">
                <label className="label-text mb-1.5 ml-1">Location</label>
                <div className="relative">
                  <MapPinIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-primary" />
                  <input
                    type="text"
                    className="input input-bordered w-full pl-10"
                    value={formState.location}
                    onChange={(e) => setFormState({ ...formState, location: e.target.value })}
                    placeholder="e.g. London, UK"
                  />
                </div>
              </div>

              <div className="form-control col-span-full">
                <label className="label-text mb-1.5 ml-1">Bio</label>
                <textarea
                  className="textarea textarea-bordered h-24 resize-none"
                  value={formState.bio}
                  onChange={(e) => setFormState({ ...formState, bio: e.target.value })}
                  placeholder="Write a few words about yourself..."
                />
              </div>
            </div>

            <button 
              className="btn btn-primary w-full shadow-lg mt-4" 
              disabled={isPending} 
              type="submit"
            >
              {isPending ? (
                <>
                  <LoaderIcon className="animate-spin size-5" />
                  Saving Profile...
                </>
              ) : (
                "Complete Onboarding"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;