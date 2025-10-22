'use client'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function Options() {
  return (
    <div className="flex flex-wrap gap-5  w-fit ">

      {/* select voices */}
      <Select onValueChange={(e) => console.log('value is', e)}>
        <SelectTrigger className="w-[180px] ">
          <SelectValue placeholder="Select a voice" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Voices</SelectLabel>
            <SelectItem value="Xb7hH8MSUJpSbSDYk0k2">Alice</SelectItem>
            <SelectItem value="pqHfZKP75CvOlQylNhV4">Bili</SelectItem>
            <SelectItem value="nPczCjzI2devNBz1zQrb">Brain</SelectItem>
            <SelectItem value="N2lVS1w4EtoT3dr4eOWO">Callum</SelectItem>
            <SelectItem value="IKne3meq5aSn9XLyUdCD">Charlie</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>




      {/* select for speed */}

      <Select onValueChange={(e) => console.log('value is', e)}>
        <SelectTrigger className="w-[180px] ">
          <SelectValue placeholder="Set a speed" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Speed</SelectLabel>
            <SelectItem value="1">1</SelectItem>
            <SelectItem value="1.2">1.2</SelectItem>
            <SelectItem value="1.5">1.5</SelectItem>
            <SelectItem value="1.7">1.7</SelectItem>
            <SelectItem value="2">2</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>



      {/* select a key for skip */}

      <Select onValueChange={(e) => console.log('value is', e)}>
        <SelectTrigger className="w-fit  ">
          <SelectValue placeholder="Set a key next for word" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Key</SelectLabel>
            <SelectItem value="1">Left Arrow</SelectItem>
            <SelectItem value="1.2">Right Arrow</SelectItem>
            <SelectItem value="2">Custom</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>




    </div >

  )
}

