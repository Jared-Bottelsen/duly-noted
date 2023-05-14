import Image from "next/image"

export default function Header(props: any) {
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
          src={props.user?.image} 
          height={props.imgDimensions.height}
          width={props.imgDimensions.width}
          alt="current user">
        </Image>
        {props.user?.name}
      </header>
    </>
  )
}
