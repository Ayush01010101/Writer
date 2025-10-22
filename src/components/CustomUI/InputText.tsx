'use client'
import type { FC, ReactNode } from "react"

const InputText: FC<{ onSubmit: () => void }> = ({ onSubmit }): ReactNode => {
  return (
    <div>
      <textarea className="bg-[#232326] text-4xl resize-none outline-none p-4 rounded-sm h-[80vh] w-[70vw] border-white text-[#e4e4e7]" placeholder="Put your text here" />


    </div >
  )
}


export default InputText
