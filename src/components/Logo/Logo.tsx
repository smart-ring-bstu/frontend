interface LogoProps {
  size: number
}

function Logo({ size }: LogoProps) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}auring-logo.jpg`}
      alt=""
      width={size}
      height={size}
      className="shrink-0 rounded-full"
    />
  )
}

export default Logo
