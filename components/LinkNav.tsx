export default function LinkNav({link, nameLink}:{link:string, nameLink:string}) {
  return (
    <a href={link} className="h-full flex items-center hover:text-[#5029ca] hover:border-b hover:border-b-[2px] hover:border-b-[#5029ca]">{nameLink}</a>
  )
}

