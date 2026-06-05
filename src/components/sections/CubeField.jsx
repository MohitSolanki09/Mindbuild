const cubes = [
    // 1) BIG TOP RIGHT (slightly outside)
    {
        src: "https://framerusercontent.com/images/aHC1AwKUGzUXSQUHp3sCLEGhZs.png",
        className:
            "right-[156px] top-[0px] w-[210px] md:w-[200px] lg:w-[280px]",
    },

    // 2) TOP MID (left-ish in the cube zone)
    {
        src: "https://framerusercontent.com/images/1d9YmYOF0Xu4b84WA6F3S81jKU.png",
        className:
            "left-[8%] top-[18%] w-[150px] md:w-[190px] lg:w-[220px]",
    },

    // 3) MID RIGHT (small-medium)
    {
        src: "https://framerusercontent.com/images/MR5hm9BdcJU9w1QFgj1UkYSwDZs.png",
        className:
            "right-[16%] top-[36%] w-[140px] md:w-[180px] lg:w-[210px]",
    },

    // 4) CENTER BIG (main cube)
    {
        src: "https://framerusercontent.com/images/TvIp6OcYT4KNOEH1KT0TJpCYk.png",
        className:
            "left-[20%] top-[46%] w-[175px] md:w-[230px] lg:w-[270px]",
    },

    // 5) BOTTOM LEFT (inside cube zone)
    {
        src: "https://framerusercontent.com/images/Khs59QbHeEIC7OPTvPLuLPAScwo.png",
        className:
            "left-[10%] top-[65%] w-[140px] md:w-[185px] lg:w-[215px]",
    },

    // 6) BOTTOM RIGHT SMALL (touching bottom edge)
    {
        src: "https://framerusercontent.com/images/TvIp6OcYT4KNOEH1KT0TJpCYk.png",
        className:
            "right-[28%] bottom-[10px] w-[110px] md:w-[145px] lg:w-[165px]",
    },
];

export default function CubeField() {
    return (
        <div className="pointer-events-none absolute inset-0">
            {/* RIGHT STAGE: same feel as the real site */}
            <div className="absolute right-0 top-0 h-full w-[58%] md:w-[55%]">
                {cubes.map((c, i) => (
                    <img
                        key={i}
                        src={c.src}
                        alt=""
                        draggable="false"
                        className={`absolute select-none ${c.className}`}
                        style={{
                            filter: "drop-shadow(0 25px 40px rgba(0,0,0,0.55))",
                            transform: "translateZ(0)",
                        }}
                    />
                ))}
            </div>
        </div>
    );
}
