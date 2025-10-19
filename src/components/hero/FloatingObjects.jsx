function FloatingObject({ id, src, position, size, delay, rotation = 0 }) {
  return (
    <div
      id={`object-${id}`}
      className={`absolute ${position} ${size} will-change-transform drop-shadow-[0_16px_16px_rgba(255,150,0,0.3)]`}
      style={{
        transform: `rotate(${rotation}deg)`
      }}
    >
      <img
        src={src}
        alt="Illustration"
        className="w-full h-full object-contain "
      />
    </div>
  );
}

export default FloatingObject;