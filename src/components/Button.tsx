interface ButtonInterface {
  color: "blue" | "light-blue" | "red" | "light-green"
  size: "full" | "fit"
  onClick?: () => void
  type?: "button" | "submit" | "reset"
  text: string
  ref?: React.RefObject<HTMLButtonElement | null>
  disabled?: boolean
  dataCy?: string
}
const Button = ({ size, color, type, text, ref, disabled, onClick, dataCy }: ButtonInterface) => {
  return (
    <button
      type={type}
      onClick={onClick}
      ref={ref}
      disabled={disabled}
      data-cy={dataCy}
      className={`${size === "full" ? "w-full" : "w-fit"} flex cursor-pointer items-center justify-center rounded px-4 py-2 ${
        color === "blue"
          ? "bg-blue-500 text-white"
          : color === "light-blue"
            ? "border-2 border-blue-400 bg-blue-200"
            : color === "red"
              ? "bg-red-600 text-white"
              : "border-2 border-green-500 bg-green-200"
      } ${disabled && "cursor-not-allowed bg-blue-500/50"} text-xl`}
    >
      {text}
    </button>
  )
}

export default Button
