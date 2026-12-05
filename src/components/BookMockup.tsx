interface BookMockupProps {
    /** Tailwind classes that set the --w custom property, e.g. "[--w:256px] md:[--w:320px]" */
    sizeClass?: string;
    className?: string;
    cover?: string;
    spine?: string;
    alt?: string;
    /** Height as a multiple of width. Default 1.5 (6x9 trim). */
    ratio?: number;
    shadow?: boolean;
}

/**
 * CSS 3D book built from the final printer sleeve: the front cover and spine are
 * the unaltered artwork. Thickness is 0.5in on a 6in-wide cover (about 8.33% of width).
 */
export const BookMockup = ({
    sizeClass = "[--w:256px] md:[--w:320px]",
    className = "",
    cover = "/assets/images/hidden-os-cover.jpg",
    spine = "/assets/images/hidden-os-spine.jpg",
    alt = "The Hidden Operating System by Matthew and Daniel Cox",
    ratio = 1.5,
    shadow = true,
}: BookMockupProps) => (
    <div
        className={`relative w-[var(--w)] group ${sizeClass} ${className}`}
        style={{ perspective: "1800px", height: `calc(var(--w) * ${ratio})` }}
    >
        <div
            className="absolute inset-0 transition-transform duration-700 ease-out motion-reduce:transition-none [transform:rotateY(28deg)_rotateX(3deg)] group-hover:[transform:rotateY(12deg)_rotateX(1deg)]"
            style={{ transformStyle: "preserve-3d" }}
        >
            {/* Front cover, unaltered artwork */}
            <img
                src={cover}
                alt={alt}
                className="absolute inset-0 w-full h-full rounded-r-sm shadow-2xl"
                style={{ transform: "translateZ(calc(var(--w) * 0.0417))", backfaceVisibility: "hidden" }}
            />
            {/* Spine, cut from the printer sleeve */}
            <div
                aria-hidden="true"
                className="absolute top-0 left-0 h-full"
                style={{
                    width: "calc(var(--w) * 0.0833)",
                    backgroundImage: `url(${spine})`,
                    backgroundSize: "100% 100%",
                    transform: "translateX(calc(var(--w) * -0.0417)) rotateY(-90deg)",
                    backfaceVisibility: "hidden",
                }}
            />
            {/* Page block */}
            <div
                aria-hidden="true"
                className="absolute top-0 h-full"
                style={{
                    left: "calc(var(--w) * 0.9167)",
                    width: "calc(var(--w) * 0.0833)",
                    background: "repeating-linear-gradient(to right, #f6f1e7 0 2px, #e4dccb 2px 3px)",
                    transform: "translateX(calc(var(--w) * 0.0417)) rotateY(90deg)",
                    backfaceVisibility: "hidden",
                }}
            />
            {/* Back cover */}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#0b1f3a]"
                style={{ transform: "translateZ(calc(var(--w) * -0.0417)) rotateY(180deg)", backfaceVisibility: "hidden" }}
            />
            {/* Floor shadow */}
            {shadow && <div
                aria-hidden="true"
                className="absolute left-[6%] right-[-4%] -bottom-6 h-6 rounded-[50%] bg-black/30 blur-xl"
                style={{ transform: "translateZ(-40px)" }}
            />}
        </div>
    </div>
);
