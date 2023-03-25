import Image from "next/image"

export default function Header(props: any) {
  return (
    <>
      <header
        className="
          flex
          justify-end
          items-center
          gap-4
          h-20
          p-3
          glass-bg
          text-navy
          font-bold"
      >
        {props.user?.name}
        <Image
          className="rounded-full"
          src={props.user?.image} 
          height="50"
          width="50"
          alt="current user">
        </Image>
      </header>
    </>
  )
}
