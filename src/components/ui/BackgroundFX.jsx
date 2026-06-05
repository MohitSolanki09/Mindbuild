// export default function BackgroundFX() {
//     return (
//         <>
//             {/* base vignette */}
//             <div className="pointer-events-none fixed inset-0 -z-50 bg-black" />

//             {/* purple glow */}
//             <div
//                 className="pointer-events-none fixed inset-0 -z-40 opacity-90"
//                 style={{
//                     background:
//                         "radial-gradient(900px 650px at 65% 12%, rgba(170,90,255,0.55), transparent 62%), radial-gradient(950px 700px at 20% 30%, rgba(140,60,240,0.35), transparent 60%), radial-gradient(800px 700px at 60% 55%, rgba(90,30,160,0.25), transparent 70%)",
//                 }}
//             />

//             {/* dark vignette edges */}
//             <div
//                 className="pointer-events-none fixed inset-0 -z-30"
//                 style={{
//                     background:
//                         "radial-gradient(1200px 900px at 50% 20%, rgba(0,0,0,0.20), rgba(0,0,0,0.92))",
//                 }}
//             />

//             {/* grid lines */}
//             <div
//                 className="pointer-events-none fixed inset-0 -z-20 opacity-[0.10]"
//                 style={{
//                     backgroundImage:
//                         "linear-gradient(to right, rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.25) 1px, transparent 1px)",
//                     backgroundSize: "48px 48px",
//                     maskImage:
//                         "radial-gradient(900px 600px at 50% 35%, black 40%, transparent 78%)",
//                     WebkitMaskImage:
//                         "radial-gradient(900px 600px at 50% 35%, black 40%, transparent 78%)",
//                 }}
//             />
//         </>
//     );
// }










// export default function Background() {
//     return (
//         <div className="fixed inset-0 -z-10">
//             {/* Base dark */}
//             <div className="absolute inset-0 bg-black" />

//             {/* Purple glow */}
//             <div
//                 className="absolute inset-0"
//                 style={{
//                     background:
//                         "radial-gradient(900px 650px at 65% 8%, rgba(160,70,255,0.62), transparent 60%), radial-gradient(900px 650px at 30% 38%, rgba(130,50,220,0.35), transparent 60%)",
//                 }}
//             />

//             {/* Vignette */}
//             <div
//                 className="absolute inset-0"
//                 style={{
//                     background:
//                         "radial-gradient(1200px 900px at 50% 18%, rgba(0,0,0,0.08), rgba(0,0,0,0.92))",
//                 }}
//             />

//             {/* Grid (subtle) */}
//             <div
//                 className="absolute inset-0 opacity-[0.14]"
//                 style={{
//                     backgroundImage:
//                         "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
//                     backgroundSize: "48px 48px",
//                     maskImage:
//                         "radial-gradient(1100px 700px at 55% 25%, black 45%, transparent 85%)",
//                     WebkitMaskImage:
//                         "radial-gradient(1100px 700px at 55% 25%, black 45%, transparent 85%)",
//                 }}
//             />
//         </div>
//     );
// }










// export default function Background() {
//     return (
//         <div className="fixed inset-0 -z-30 overflow-hidden pointer-events-none">
//             {/* Base dark */}
//             <div className="absolute inset-0 bg-black" />

//             {/* Purple glow */}
//             <div
//                 className="absolute inset-0"
//                 style={{
//                     background:
//                         "radial-gradient(900px 650px at 65% 8%, rgba(160,70,255,0.62), transparent 60%), radial-gradient(900px 650px at 30% 38%, rgba(130,50,220,0.35), transparent 60%)",
//                 }}
//             />

//             {/* Soft blur fog blobs (missing piece in your current bg) */}
//             <div
//                 className="absolute rounded-full blur-[60px] opacity-30"
//                 style={{
//                     width: 520,
//                     height: 520,
//                     left: -140,
//                     top: 260,
//                     background: "rgba(255,255,255,0.18)",
//                 }}
//             />
//             <div
//                 className="absolute rounded-full blur-[70px] opacity-35"
//                 style={{
//                     width: 520,
//                     height: 520,
//                     right: -180,
//                     top: -160,
//                     background: "rgba(180,110,255,0.25)",
//                 }}
//             />
//             <div
//                 className="absolute rounded-full blur-[80px] opacity-22"
//                 style={{
//                     width: 620,
//                     height: 620,
//                     right: 120,
//                     bottom: -320,
//                     background: "rgba(90,40,170,0.25)",
//                 }}
//             />

//             {/* Grid (subtle) */}
//             <div
//                 className="absolute inset-0 opacity-[0.14]"
//                 style={{
//                     backgroundImage:
//                         "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
//                     backgroundSize: "48px 48px",
//                     maskImage:
//                         "radial-gradient(1100px 700px at 55% 25%, black 45%, transparent 85%)",
//                     WebkitMaskImage:
//                         "radial-gradient(1100px 700px at 55% 25%, black 45%, transparent 85%)",
//                 }}
//             />

//             {/* Vignette (always on top) */}
//             <div
//                 className="absolute inset-0"
//                 style={{
//                     background:
//                         "radial-gradient(1200px 900px at 50% 18%, rgba(0,0,0,0.08), rgba(0,0,0,0.92))",
//                 }}
//             />
//         </div>
//     );
// }






// export default function BackgroundFX() {
//     return (
//         <div className="pointer-events-none fixed inset-0 -z-10">
//             {/* base */}
//             <div className="absolute inset-0 bg-black" />

//             {/* top purple band / fog */}
//             <div
//                 className="absolute inset-0"
//                 style={{
//                     background:
//                         "radial-gradient(1100px 620px at 72% 10%, rgba(170, 80, 255, 0.72), transparent 62%)," +
//                         "radial-gradient(900px 520px at 55% 12%, rgba(140, 60, 240, 0.45), transparent 60%)," +
//                         "linear-gradient(to bottom, rgba(170,80,255,0.20), rgba(0,0,0,0) 40%)",
//                 }}
//             />

//             {/* dark vignette */}
//             <div
//                 className="absolute inset-0"
//                 style={{
//                     background:
//                         "radial-gradient(1300px 900px at 50% 20%, rgba(0,0,0,0.00), rgba(0,0,0,0.92))",
//                 }}
//             />

//             {/* GRID (masked so it fades out like real site) */}
//             <div className="juno-grid absolute inset-0" />
//         </div>
//     );
// }











// export default function BackgroundFX() {
//     return (
//         <div className="fixed inset-0 z-0 pointer-events-none">
//             <div className="absolute inset-0 bg-black" />

//             <div
//                 className="absolute inset-0"
//                 style={{
//                     background:
//                         "radial-gradient(900px 650px at 65% 8%, rgba(160,70,255,0.62), transparent 60%), radial-gradient(900px 650px at 30% 38%, rgba(130,50,220,0.35), transparent 60%)",
//                 }}
//             />

//             <div
//                 className="absolute inset-0"
//                 style={{
//                     background:
//                         "radial-gradient(1200px 900px at 50% 18%, rgba(0,0,0,0.08), rgba(0,0,0,0.92))",
//                 }}
//             />

//             {/* GRID */}
//             <div
//                 className="absolute inset-0 opacity-[0.14]"
//                 style={{
//                     backgroundImage:
//                         "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
//                     backgroundSize: "48px 48px",
//                     maskImage:
//                         "radial-gradient(1100px 700px at 55% 25%, black 45%, transparent 85%)",
//                     WebkitMaskImage:
//                         "radial-gradient(1100px 700px at 55% 25%, black 45%, transparent 85%)",
//                 }}
//             />
//         </div>
//     );
// }













export default function BackgroundFX() {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none">
            {/* base */}
            <div className="absolute inset-0 bg-black" />

            {/* purple glow */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(900px 650px at 65% 8%, rgba(160,70,255,0.62), transparent 60%), radial-gradient(900px 650px at 30% 38%, rgba(130,50,220,0.35), transparent 60%)",
                }}
            />

            {/* vignette */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(1200px 900px at 50% 18%, rgba(0,0,0,0.08), rgba(0,0,0,0.92))",
                }}
            />

            {/* grid */}
            <div
                className="absolute inset-0 opacity-[0.14]"
                style={{
                    backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                    maskImage:
                        "radial-gradient(1100px 700px at 55% 25%, black 45%, transparent 85%)",
                    WebkitMaskImage:
                        "radial-gradient(1100px 700px at 55% 25%, black 45%, transparent 85%)",
                }}
            />
        </div>
    );
}
