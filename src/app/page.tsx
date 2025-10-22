'use client'
import { Button } from "@/components/ui/button";
import InputText from "@/components/CustomUI/InputText";
import MusicPlayer from "@/components/CustomUI/MusicPlayer";
import Options from "@/components/CustomUI/Options";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@radix-ui/react-select";
export default function Home() {

  return (
    <>
      <div className="text-[#e4e4e7] flex-col  p-4 gap-2">
        <div className="p-4 sm:flex sm:gap-4 justify-center  sm:flex-row flex-col">

          <InputText onSubmit={() => { }} />
          <MusicPlayer />


        </div>

        <div className="flex justify-center">

          <Options />
        </div>
      </div>


    </>
  );
}
