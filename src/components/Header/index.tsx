import { GiSpikedDragonHead } from "react-icons/gi";

const Header = () => {
  return (
    <header className="bg-obsidian/90 border-b border-white/10 h-16 flex items-center justify-between px-6 shrink-0 z-20 backdrop-blur-md">
      <div className="flex items-center gap-2">
        <GiSpikedDragonHead className="text-2xl" />
        <h1 className="text-2xl font-bold font-title">RPG Toolkit</h1>
      </div>
    </header>
  )
}

export default Header
