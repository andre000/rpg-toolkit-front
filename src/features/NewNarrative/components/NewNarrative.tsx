import Input from "../../../components/Input"
import Button from "../../../components/Button"
import Select from "../../../components/Select"
import { RiQuillPenAiFill } from "react-icons/ri";
import { useGenerateNarrativeItemMutation } from '../api'
import { useState } from "react";
import type { NarrativeItemType } from "../../NarrativeItem/types/NarrativeItem";

const options = [
  { value: "NPC", label: "NPC" },
  { value: "LOCATION", label: "Local" },
  { value: "ITEM", label: "Item" },
  { value: "PLOT_HOOK", label: "Evento" },
]

const NewNarrative = () => {
  const [type, setType] = useState('NPC')
  const [userInstruction, setUserInstruction] = useState('')
  const { mutate, isPending, error } = useGenerateNarrativeItemMutation()

  function handleGenerate() {
    mutate({
      type: type as NarrativeItemType,
      userInstruction,
    })
  }

  return (
    <>
      <div className="flex gap-2">
        <Input
          type="text"
          placeholder="O que deseja adicionar?"
          startIcon={<RiQuillPenAiFill />}
          containerClassName="w-full"
          value={userInstruction}
          onChange={(e) => setUserInstruction(e.target.value)}
        />
        <Select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        <Button onClick={handleGenerate} disabled={isPending}>Gerar</Button>
      </div>
      {error && <p className="text-red-500">{error.message}</p>}
    </>
  )
}

export default NewNarrative
