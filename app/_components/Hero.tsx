"use client"
import { Button } from "@/components/ui/button";
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog";
import { Textarea } from "@/components/ui/textarea";
import { useUser } from "@clerk/nextjs";
import {
  ArrowDown,
  Globe2,
  Landmark,
  Mountain,
  Plane,
  Send,
} from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";

const suggestion = [
  {
    title: "Create New Trip",
    icons: <Globe2 className="w-5 h-5 text-blue-400" />,
  },
  {
    title: "Help me choose my next destination",
    icons: <Plane className="w-5 h-5 text-purple-400" />,
  },
  {
    title: "Discover Hidden Gems",
    icons: <Landmark className="w-5 h-5 text-orange-400" />,
  },
  {
    title: "Adventure Destinations",
    icons: <Globe2 className="w-5 h-5 text-yellow-400" />,
  },
  {
    title: "Peaceful Mountain Escape",
    icons: <Mountain className="w-5 h-5 text-red-400" />,
  },
];

const Hero = () => {
  const { user } = useUser();
  const router=useRouter();
  const onSend=()=>{
    if(!user)
    {
        router.push('/sign-in')
        return;
    }
  }

  return (
    <div className="mt-24 w-full flex justify-center">
      {/* COntent */}
      <div className="max-w-4xl w-full text-center space-y-6">
        <h1 className="text-xl md:text-5xl font-bold">
          Hey, I'm your personalized{" "}
          <span className="text-primary">Trip Planner</span>!
        </h1>
        <p className="text-lg">
          Dreaming of a trip? Tell me what you want, and I’ll handle the rest —
          Hotels, Flights, and Plans, all in seconds!
        </p>

        {/* Input Box */}
        <div>
          <div className="border rounded-2xl p-4 shadow relative">
            <Textarea
              placeholder="Hey traveler! Tell me your plan — I’ll build your perfect itinerary."
              className="w-full h-28 bg-transparent border-none focus-visible:ring-0 shadow-none resize-none"
            />
            <Button size={"icon"} className="absolute bottom-6 right-6" onClick={()=>onSend()}>
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Suggestion List */}
        <div className="flex gap-5">
          {suggestion.map((suggestion, index) => (
            <div
              key={index}
              className="flex items-center gap-2 border rounded-full p-2 cursor-pointer hover:bg-primary hover:text-white"
            >
              {suggestion.icons}
              <h2 className="text-xs">{suggestion.title}</h2>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center flex-col">
          <h2 className="my-7 mt-14 flex gap-2 text-center">
            Not Sure Where to Start?<strong>See how it works</strong>
            <ArrowDown />
          </h2>

          {/* Video */}
          <HeroVideoDialog
            className="block dark:hidden"
            animationStyle="from-center"
            videoSrc="https://www.example.com/dummy-video"
            thumbnailSrc="https://mma.prnewswire.com/media/2401528/1_MindtripProduct.jpg?p=faoebook"
            thumbnailAlt="Dummy Video Thumbnail"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
