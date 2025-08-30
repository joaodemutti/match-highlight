"use client"
import Image from "next/image";
import { ReactNode, useState } from "react";

export default function Home() {

  const list = ["João()/", "Permissões+.[]", "Usuário*?{}\\\n"]

  const normalize = (str: string) => {
    return str
      .normalize("NFD")                  // split letters + accents
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  const filter = (str: string) => normalize(str).includes(normalize(search))

  const [search, setSearch] = useState("")
  const highlight = (value: string) => {
    if(search.trim().length<=0)
      return value

    const cleanSearch = normalize(search)
    const cleanValue = normalize(value)

    const regex = new RegExp(cleanSearch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g");
    const matches = cleanValue.matchAll(regex).toArray()
    const start = value.slice(0,matches?.[0].index)
    const result:ReactNode[] = [start]
    for (let i = 0;i<matches.length;i++) {
      const match = matches[i]
      const next = matches.length - i > 1 ? matches[i+1] : undefined
      const matchEnd = match.index+match[0].length 
      result.push(<strong key={`${match[0]}-${i}`} className="font-bold">{value.slice(match.index,matchEnd)}</strong>,value.slice(matchEnd,next?.index))
    }

    return result
  }

  return (
    <div className="flex flex-col justify-center items-center w-full h-full">
      <input value={search} onChange={e => setSearch(e.target.value)} className="border"/>
      <ul>
        {list.filter(filter).map(i => (
          <li key={i}>
            {highlight(i)}
          </li>
        ))}
      </ul>
    </div>
  );
}
