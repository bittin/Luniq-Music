export function BrandMark({ className, ...rest }: React.ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <img
      src="/logo.png"
      alt=""
      draggable={false}
      className={`rounded-[6px] object-cover ${className ?? ""}`}
      {...rest}
    />
  );
}
