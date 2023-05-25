import Image from "next/image"

export default function Header({imgDimensions, user}) {
  return (
    <>
      <header
        className="
          flex
          items-center
          gap-4
         text-light-teal
          font-bold"
      >
        <Image
          className="rounded-full"
          src={user?.image} 
          height={imgDimensions.height}
          width={imgDimensions.width}
          alt="current user">
        </Image>
        {user?.name}
      </header>
    </>
  )
}
