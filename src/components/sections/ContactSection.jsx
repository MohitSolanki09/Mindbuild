// import { useRef, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import Container from "../ui/Container";
// import Button from "../ui/Button";
// import PremiumField from '../ui/PremiumField'

// const popupCubes = [
//     {
//         src: "https://framerusercontent.com/images/aHC1AwKUGzUXSQUHp3sCLEGhZs.png",
//         className: "right-[-18px] top-[-18px] w-[72px] rotate-[12deg]",
//     },
//     {
//         src: "https://framerusercontent.com/images/1d9YmYOF0Xu4b84WA6F3S81jKU.png",
//         className: "left-[-14px] bottom-[-12px] w-[58px] -rotate-[18deg]",
//     },
//     {
//         src: "https://framerusercontent.com/images/MR5hm9BdcJU9w1QFgj1UkYSwDZs.png",
//         className: "right-[14%] bottom-[-16px] w-[46px] rotate-[10deg]",
//     },
// ];

// const initialForm = {
//     fullName: "",
//     email: "",
//     service: "",
//     budget: "",
//     brief: "",
// };

// export default function PremiumContact() {
//     const [formData, setFormData] = useState(initialForm);
//     const [alertState, setAlertState] = useState(null);
//     const [isSubmitting, setIsSubmitting] = useState(false);
//     const audioRef = useRef(null);

//     const handleChange = (field, value) => {
//         setFormData((prev) => ({
//             ...prev,
//             [field]: value,
//         }));
//     };

//     const playSuccessSound = async () => {
//         try {
//             if (!audioRef.current) return;
//             audioRef.current.currentTime = 0;
//             audioRef.current.volume = 0.4;
//             await audioRef.current.play();
//         } catch (err) {
//             console.log("Audio play failed:", err);
//         }
//     };

//     const validateForm = () => {
//         const fullName = formData.fullName.trim();
//         const email = formData.email.trim();
//         const service = formData.service.trim();
//         const budget = formData.budget.trim();
//         const brief = formData.brief.trim();

//         if (!fullName || !email || !service || !budget || !brief) {
//             return {
//                 type: "error",
//                 title: "Missing Required Details",
//                 message: "Please fill in every field before submitting your inquiry.",
//             };
//         }

//         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//         if (!emailRegex.test(email)) {
//             return {
//                 type: "error",
//                 title: "Invalid Email Address",
//                 message: "Please enter a valid email so we can get back to you properly.",
//             };
//         }

//         return null;
//     };

//     const handleSubmitInquiry = async (e) => {
//         e?.preventDefault?.();

//         if (isSubmitting) return;

//         const validationError = validateForm();
//         if (validationError) {
//             setAlertState(validationError);
//             return;
//         }

//         try {
//             setIsSubmitting(true);

//             // Later replace this with your real API/email logic.
//             // Example:
//             // await submitInquiry(formData);

//             await new Promise((resolve) => setTimeout(resolve, 500));

//             setAlertState({
//                 type: "success",
//                 title: "Inquiry Sent Successfully",
//                 message:
//                     "Your request has been received. Our team will connect with you shortly.",
//             });

//             setTimeout(() => {
//                 playSuccessSound();
//             }, 120);

//             setFormData(initialForm);
//         } catch (error) {
//             setAlertState({
//                 type: "error",
//                 title: "Something Went Wrong",
//                 message:
//                     "We couldn’t send your inquiry right now. Please check your network and try again.",
//             });
//         } finally {
//             setIsSubmitting(false);
//         }
//     };

//     return (
//         <section className="relative min-h-screen overflow-hidden py-24 text-white antialiased selection:bg-cyan-500/20 md:py-32">
//             {/* audio */}
//             <audio ref={audioRef} preload="auto">
//                 <source src="/assets/sound/success.mp3" type="audio/mpeg" />
//             </audio>

//             {/* Theme background */}
//             <div className="pointer-events-none absolute inset-0 overflow-hidden">
//                 <div
//                     className="absolute left-1/2 top-[-18%] h-[820px] w-[1200px] -translate-x-1/2 rounded-full blur-[120px] opacity-90"
//                     style={{
//                         background:
//                             "radial-gradient(circle at 50% 40%, rgba(168,85,247,0.26), rgba(59,130,246,0.12) 52%, transparent 74%)",
//                     }}
//                 />

//                 <div
//                     className="absolute left-[-8%] top-[28%] h-[340px] w-[340px] rounded-full blur-[100px] opacity-35"
//                     style={{
//                         background:
//                             "radial-gradient(circle, rgba(59,130,246,0.18) 0%, transparent 72%)",
//                     }}
//                 />
//                 <div
//                     className="absolute right-[-8%] bottom-[10%] h-[380px] w-[380px] rounded-full blur-[110px] opacity-35"
//                     style={{
//                         background:
//                             "radial-gradient(circle, rgba(168,85,247,0.18) 0%, transparent 72%)",
//                     }}
//                 />
//             </div>

//             <Container className="relative z-10">
//                 <div className="flex flex-col gap-16 lg:flex-row lg:items-start lg:gap-20">
//                     {/* LEFT SIDE */}
//                     <div className="flex flex-col lg:sticky lg:top-24 lg:w-[44%]">
//                         <motion.div
//                             initial={{ opacity: 0, x: -18 }}
//                             whileInView={{ opacity: 1, x: 0 }}
//                             viewport={{ once: true }}
//                             transition={{ duration: 0.45, ease: "easeOut" }}
//                             className="inline-flex w-fit items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/[0.05] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.35em] text-cyan-300/90 backdrop-blur-md"
//                         >
//                             <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
//                             Direct Inquiry
//                         </motion.div>

//                         <h2 className="mt-8 text-[44px] font-medium leading-[0.96] tracking-[-0.06em] text-white sm:text-[56px] md:text-[74px]">
//                             Let’s build
//                             <br />
//                             <span className="font-light italic text-white/60">
//                                 something magnetic.
//                             </span>
//                         </h2>

//                         <p className="mt-7 max-w-[520px] text-[16px] font-light leading-[1.9] text-white/52 md:text-[17px]">
//                             We help brands, founders, and teams shape sharper digital
//                             experiences — from positioning and visual systems to launch-ready
//                             websites that actually feel premium.
//                         </p>

//                         <div className="mt-14 space-y-10">
//                             <div className="flex items-center gap-6">
//                                 <div className="text-[42px] font-medium tracking-[-0.06em] text-white">
//                                     99.9%
//                                 </div>
//                                 <div className="h-9 w-px bg-white/10" />
//                                 <div className="text-[10px] uppercase tracking-[0.22em] text-white/38">
//                                     Client
//                                     <br />
//                                     Satisfaction
//                                 </div>
//                             </div>

//                             <motion.div
//                                 whileHover={{ y: -4 }}
//                                 transition={{ type: "spring", stiffness: 240, damping: 18 }}
//                                 className="group relative w-full max-w-sm overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] shadow-[0_30px_90px_rgba(0,0,0,0.40)] backdrop-blur-xl"
//                             >
//                                 <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),transparent_34%,rgba(255,255,255,0.015))]" />
//                                 <div className="absolute inset-0 bg-[radial-gradient(420px_200px_at_10%_0%,rgba(168,85,247,0.18),transparent_58%)]" />
//                                 <div className="absolute inset-0 bg-[radial-gradient(420px_220px_at_90%_100%,rgba(59,130,246,0.14),transparent_58%)]" />

//                                 <div className="relative z-10 p-6">
//                                     <p className="text-[14px] leading-[1.9] text-white/72">
//                                         “The strategy was sharp, the execution was clean, and
//                                         the final experience made our brand feel instantly more
//                                         premium.”
//                                     </p>

//                                     <div className="mt-5 flex items-center gap-3">
//                                         <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-violet-500/40 to-cyan-400/30 ring-1 ring-white/10" />
//                                         <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/34">
//                                             Founder, Mindbuild
//                                         </span>
//                                     </div>
//                                 </div>
//                             </motion.div>
//                         </div>
//                     </div>

//                     {/* RIGHT SIDE */}
//                     <motion.div
//                         initial={{ opacity: 0, y: 32 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         transition={{ duration: 0.55, ease: "easeOut" }}
//                         className="relative lg:w-[56%]"
//                     >
//                         <div className="relative overflow-hidden rounded-[34px] border border-white/[0.08] bg-white/[0.05] p-8 shadow-[0_40px_120px_rgba(0,0,0,0.50)] backdrop-blur-3xl md:p-14">
//                             <div className="absolute inset-0 bg-[radial-gradient(520px_260px_at_20%_0%,rgba(168,85,247,0.16),transparent_58%)]" />
//                             <div className="absolute inset-0 bg-[radial-gradient(460px_240px_at_100%_100%,rgba(59,130,246,0.14),transparent_58%)]" />
//                             <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),transparent_24%,rgba(255,255,255,0.02))]" />

//                             <form className="relative z-10 space-y-10">
//                                 <div>
//                                     <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/38">
//                                         Start a project
//                                     </div>
//                                     <h3 className="mt-4 text-[30px] leading-[1.08] tracking-[-0.04em] text-white md:text-[40px]">
//                                         Tell us the vision,
//                                         <br />
//                                         <span className="font-light italic text-white/58">
//                                             we’ll shape the system.
//                                         </span>
//                                     </h3>
//                                 </div>

//                                 <div className="grid gap-8 md:grid-cols-2">
//                                     {/* <PremiumField
//                                         label="Full Name"
//                                         placeholder="Alexander Knight"
//                                         value={formData.fullName}
//                                         onChange={(value) => handleChange("fullName", value)}
//                                     /> */}
//                                     <PremiumField
//                                         label="Full Name"
//                                         placeholder="Alexander Knight"
//                                         value={formData.fullName}
//                                         onChange={(value) => {
//                                             const cleaned = value.replace(/[^a-zA-Z\s]/g, "");
//                                             handleChange("fullName", cleaned);
//                                         }}
//                                     />
//                                     <PremiumField
//                                         label="Email Address"
//                                         placeholder="alex@prestige.com"
//                                         type="email"
//                                         value={formData.email}
//                                         onChange={(value) => handleChange("email", value)}
//                                     />
//                                 </div>

//                                 <div className="grid gap-8 md:grid-cols-2">
//                                     <PremiumField
//                                         label="Service"
//                                         type="select"
//                                         value={formData.service}
//                                         onChange={(value) => handleChange("service", value)}
//                                         options={[
//                                             "Website Design",
//                                             "Web Development",
//                                             "Logo Design",
//                                             "CRM System",
//                                             "Brand Strategy",
//                                             "UI/UX Design",
//                                             "Custom Project",
//                                         ]}
//                                     />

//                                     <PremiumField
//                                         label="Budget Range"
//                                         type="select"
//                                         value={formData.budget}
//                                         onChange={(value) => handleChange("budget", value)}
//                                         options={[
//                                             "₹ 15k - ₹ 25k",
//                                             "₹ 25k - ₹ 35k",
//                                             "₹ 35k - ₹ 45k",
//                                             "₹ 45k - ₹ 50k",
//                                             "₹ 50k+"
//                                         ]}
//                                     />
//                                 </div>

//                                 <div className="relative group">
//                                     <label className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/30 transition-colors group-focus-within:text-cyan-300">
//                                         Project Brief
//                                     </label>
//                                     <textarea
//                                         rows={5}
//                                         value={formData.brief}
//                                         onChange={(e) => handleChange("brief", e.target.value)}
//                                         className="mt-4 w-full resize-none border-b border-white/10 bg-transparent py-4 text-[17px] font-light text-white outline-none transition-colors placeholder:text-white/16 focus:border-cyan-300/45"
//                                         placeholder="Describe the vision, goals, scope, and what kind of impact you want this project to create."
//                                     />
//                                     <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-cyan-300 transition-all duration-500 group-focus-within:w-full" />
//                                 </div>

//                                 <div className="btn text-center">
//                                     <div
//                                         onClick={handleSubmitInquiry}
//                                         className={`inline-block ${isSubmitting ? "pointer-events-none opacity-80" : "cursor-pointer"}`}
//                                     >
//                                         <Button>
//                                             {isSubmitting ? "Sending..." : "Submit Inquiry"}
//                                         </Button>
//                                     </div>
//                                 </div>

//                                 <p className="text-center text-[10px] uppercase tracking-[0.24em] text-white/20">
//                                     Response time: ~ 24 Hours
//                                 </p>
//                             </form>
//                         </div>
//                     </motion.div>
//                 </div>
//             </Container>

//             <AnimatePresence>
//                 {alertState && (
//                     <PremiumAlert
//                         type={alertState.type}
//                         title={alertState.title}
//                         message={alertState.message}
//                         onClose={() => setAlertState(null)}
//                     />
//                 )}
//             </AnimatePresence>
//         </section>
//     );
// }

// function PopupCubeField() {
//     return (
//         <div className="pointer-events-none absolute inset-0 overflow-hidden">
//             {popupCubes.map((cube, i) => (
//                 <img
//                     key={i}
//                     src={cube.src}
//                     alt=""
//                     draggable="false"
//                     className={`absolute select-none opacity-80 ${cube.className}`}
//                     style={{
//                         filter: "drop-shadow(0 16px 22px rgba(0,0,0,0.28))",
//                     }}
//                 />
//             ))}
//         </div>
//     );
// }

// function PremiumAlert({ type = "success", title, message, onClose }) {
//     const isSuccess = type === "success";

//     return (
//         <motion.div
//             className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 px-4 backdrop-blur-md"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={onClose}
//         >
//             <motion.div
//                 initial={{ opacity: 0, scale: 0.92, y: 24 }}
//                 animate={{ opacity: 1, scale: 1, y: 0 }}
//                 exit={{ opacity: 0, scale: 0.96, y: 12 }}
//                 transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
//                 onClick={(e) => e.stopPropagation()}
//                 className="relative w-full max-w-[500px] overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.03))] p-7 text-white shadow-[0_40px_120px_rgba(0,0,0,0.6)] backdrop-blur-2xl md:p-8"
//             >
//                 <PopupCubeField />

//                 <div className="pointer-events-none absolute inset-0">
//                     <div
//                         className="absolute left-1/2 top-[-70px] h-[170px] w-[320px] -translate-x-1/2 rounded-full blur-[60px]"
//                         style={{
//                             background: isSuccess
//                                 ? "radial-gradient(circle, rgba(168,85,247,0.28), transparent 70%)"
//                                 : "radial-gradient(circle, rgba(239,68,68,0.24), transparent 70%)",
//                         }}
//                     />
//                     <div
//                         className="absolute bottom-[-50px] right-[-20px] h-[130px] w-[130px] rounded-full blur-[48px]"
//                         style={{
//                             background: isSuccess
//                                 ? "radial-gradient(circle, rgba(59,130,246,0.18), transparent 70%)"
//                                 : "radial-gradient(circle, rgba(251,146,60,0.18), transparent 70%)",
//                         }}
//                     />
//                 </div>

//                 <div className="relative z-10 text-center">
//                     <div
//                         className={`mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full border text-[26px] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] ${isSuccess
//                             ? "border-cyan-300/20 bg-cyan-300/[0.08] text-cyan-200"
//                             : "border-red-300/20 bg-red-300/[0.08] text-red-200"
//                             }`}
//                     >
//                         {isSuccess ? "✓" : "!"}
//                     </div>

//                     <div className="mt-5 text-[11px] uppercase tracking-[0.22em] text-white/40">
//                         {isSuccess ? "Inquiry Status" : "Submission Error"}
//                     </div>

//                     <h3 className="mt-3 text-[28px] leading-[1.02] tracking-[-0.04em] text-white">
//                         {title}
//                     </h3>

//                     <p className="mx-auto mt-4 max-w-[360px] text-[15px] leading-7 text-white/64">
//                         {message}
//                     </p>

//                     <div className="mt-8 flex justify-center">
//                         <button
//                             onClick={onClose}
//                             className={`rounded-full px-6 py-2.5 text-sm font-medium transition hover:scale-[1.02] ${isSuccess
//                                 ? "border border-white/10 bg-white text-black"
//                                 : "border border-white/10 bg-white/[0.08] text-white hover:bg-white/[0.12]"
//                                 }`}
//                         >
//                             Got it
//                         </button>
//                     </div>
//                 </div>
//             </motion.div>
//         </motion.div>
//     );
// }













































import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Container from "../ui/Container";
import Button from "../ui/Button";
import PremiumField from '../ui/PremiumField'

const popupCubes = [
    {
        src: "https://framerusercontent.com/images/aHC1AwKUGzUXSQUHp3sCLEGhZs.png",
        className: "right-[-18px] top-[-18px] w-[72px] rotate-[12deg]",
    },
    {
        src: "https://framerusercontent.com/images/1d9YmYOF0Xu4b84WA6F3S81jKU.png",
        className: "left-[-14px] bottom-[-12px] w-[58px] -rotate-[18deg]",
    },
    {
        src: "https://framerusercontent.com/images/MR5hm9BdcJU9w1QFgj1UkYSwDZs.png",
        className: "right-[14%] bottom-[-16px] w-[46px] rotate-[10deg]",
    },
];

const initialForm = {
    fullName: "",
    email: "",
    service: "",
    budget: "",
    brief: "",
};

export default function PremiumContact() {
    const [formData, setFormData] = useState(initialForm);
    const [alertState, setAlertState] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const audioRef = useRef(null);

    const handleChange = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const playSuccessSound = async () => {
        try {
            if (!audioRef.current) return;
            audioRef.current.currentTime = 0;
            audioRef.current.volume = 0.4;
            await audioRef.current.play();
        } catch (err) {
            console.log("Audio play failed:", err);
        }
    };

    const validateForm = () => {
        const fullName = formData.fullName.trim();
        const email = formData.email.trim();
        const service = formData.service.trim();
        const budget = formData.budget.trim();
        const brief = formData.brief.trim();

        if (!fullName || !email || !service || !budget || !brief) {
            return {
                type: "error",
                title: "Missing Required Details",
                message: "Please fill in every field before submitting your inquiry.",
            };
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return {
                type: "error",
                title: "Invalid Email Address",
                message: "Please enter a valid email so we can get back to you properly.",
            };
        }

        return null;
    };

    const handleSubmitInquiry = async (e) => {
        e?.preventDefault?.();

        if (isSubmitting) return;

        const validationError = validateForm();
        if (validationError) {
            setAlertState(validationError);
            return;
        }

        try {
            setIsSubmitting(true);

            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                // body: JSON.stringify({
                //     // access_key: "YOUR_WEB3FORMS_ACCESS_KEY",
                //     access_key: "a1f3be54-2656-48eb-97ed-9b0727a9c0d1",
                //     subject: "New Inquiry from MindBuild Website",
                //     from_name: "MindBuild Website",
                //     fullName: formData.fullName,
                //     email: formData.email,
                //     service: formData.service,
                //     budget: formData.budget,
                //     brief: formData.brief,
                //     botcheck: false,
                // }),
                body: JSON.stringify({
                    access_key: "a1f3be54-2656-48eb-97ed-9b0727a9c0d1",
                    subject: "🚀 New Inquiry - MindBuild",
                    from_name: "MindBuild Website",
                    replyto: formData.email,

                    message: `
New Inquiry Received 🚀

👤 Full Name: ${formData.fullName}
📧 Email: ${formData.email}
💼 Service: ${formData.service}
💰 Budget: ${formData.budget}

📝 Project Brief:
${formData.brief}
  `
                })
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "We couldn’t send your inquiry right now.");
            }

            setAlertState({
                type: "success",
                title: "Inquiry Sent Successfully",
                message:
                    "Your request has been received. Our team will connect with you shortly.",
            });

            setTimeout(() => {
                playSuccessSound();
            }, 120);

            setFormData(initialForm);
        } catch (error) {
            setAlertState({
                type: "error",
                title: "Something Went Wrong",
                message:
                    error.message ||
                    "We couldn’t send your inquiry right now. Please check your network and try again.",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="relative min-h-screen overflow-hidden py-24 text-white antialiased selection:bg-cyan-500/20 md:py-32">
            {/* audio */}
            <audio ref={audioRef} preload="auto">
                <source src="/assets/sound/success.mp3" type="audio/mpeg" />
            </audio>

            {/* Theme background */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div
                    className="absolute left-1/2 top-[-18%] h-[820px] w-[1200px] -translate-x-1/2 rounded-full blur-[120px] opacity-90"
                    style={{
                        background:
                            "radial-gradient(circle at 50% 40%, rgba(168,85,247,0.26), rgba(59,130,246,0.12) 52%, transparent 74%)",
                    }}
                />

                <div
                    className="absolute left-[-8%] top-[28%] h-[340px] w-[340px] rounded-full blur-[100px] opacity-35"
                    style={{
                        background:
                            "radial-gradient(circle, rgba(59,130,246,0.18) 0%, transparent 72%)",
                    }}
                />
                <div
                    className="absolute right-[-8%] bottom-[10%] h-[380px] w-[380px] rounded-full blur-[110px] opacity-35"
                    style={{
                        background:
                            "radial-gradient(circle, rgba(168,85,247,0.18) 0%, transparent 72%)",
                    }}
                />
            </div>

            <Container className="relative z-10">
                <div className="flex flex-col gap-16 lg:flex-row lg:items-start lg:gap-20">
                    {/* LEFT SIDE */}
                    <div className="flex flex-col lg:sticky lg:top-24 lg:w-[44%]">
                        <motion.div
                            initial={{ opacity: 0, x: -18 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.45, ease: "easeOut" }}
                            className="inline-flex w-fit items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/[0.05] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.35em] text-cyan-300/90 backdrop-blur-md"
                        >
                            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                            Direct Inquiry
                        </motion.div>

                        <h2 className="mt-8 text-[44px] font-medium leading-[0.96] tracking-[-0.06em] text-white sm:text-[56px] md:text-[74px]">
                            Let’s build
                            <br />
                            <span className="font-light italic text-white/60">
                                something magnetic.
                            </span>
                        </h2>

                        <p className="mt-7 max-w-[520px] text-[16px] font-light leading-[1.9] text-white/52 md:text-[17px]">
                            We help brands, founders, and teams shape sharper digital
                            experiences — from positioning and visual systems to launch-ready
                            websites that actually feel premium.
                        </p>

                        <div className="mt-14 space-y-10">
                            <div className="flex items-center gap-6">
                                <div className="text-[42px] font-medium tracking-[-0.06em] text-white">
                                    99.9%
                                </div>
                                <div className="h-9 w-px bg-white/10" />
                                <div className="text-[10px] uppercase tracking-[0.22em] text-white/38">
                                    Client
                                    <br />
                                    Satisfaction
                                </div>
                            </div>

                            <motion.div
                                whileHover={{ y: -4 }}
                                transition={{ type: "spring", stiffness: 240, damping: 18 }}
                                className="group relative w-full max-w-sm overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] shadow-[0_30px_90px_rgba(0,0,0,0.40)] backdrop-blur-xl"
                            >
                                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),transparent_34%,rgba(255,255,255,0.015))]" />
                                <div className="absolute inset-0 bg-[radial-gradient(420px_200px_at_10%_0%,rgba(168,85,247,0.18),transparent_58%)]" />
                                <div className="absolute inset-0 bg-[radial-gradient(420px_220px_at_90%_100%,rgba(59,130,246,0.14),transparent_58%)]" />

                                <div className="relative z-10 p-6">
                                    <p className="text-[14px] leading-[1.9] text-white/72">
                                        “The strategy was sharp, the execution was clean, and
                                        the final experience made our brand feel instantly more
                                        premium.”
                                    </p>

                                    <div className="mt-5 flex items-center gap-3">
                                        <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-violet-500/40 to-cyan-400/30 ring-1 ring-white/10" />
                                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/34">
                                            Founder, Mindbuild
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* RIGHT SIDE */}
                    <motion.div
                        initial={{ opacity: 0, y: 32 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.55, ease: "easeOut" }}
                        className="relative lg:w-[56%]"
                    >
                        <div className="relative overflow-hidden rounded-[34px] border border-white/[0.08] bg-white/[0.05] p-8 shadow-[0_40px_120px_rgba(0,0,0,0.50)] backdrop-blur-3xl md:p-14">
                            <div className="absolute inset-0 bg-[radial-gradient(520px_260px_at_20%_0%,rgba(168,85,247,0.16),transparent_58%)]" />
                            <div className="absolute inset-0 bg-[radial-gradient(460px_240px_at_100%_100%,rgba(59,130,246,0.14),transparent_58%)]" />
                            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),transparent_24%,rgba(255,255,255,0.02))]" />

                            <form className="relative z-10 space-y-10">
                                <div>
                                    <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/38">
                                        Start a project
                                    </div>
                                    <h3 className="mt-4 text-[30px] leading-[1.08] tracking-[-0.04em] text-white md:text-[40px]">
                                        Tell us the vision,
                                        <br />
                                        <span className="font-light italic text-white/58">
                                            we’ll shape the system.
                                        </span>
                                    </h3>
                                </div>

                                <div className="grid gap-8 md:grid-cols-2">
                                    <PremiumField
                                        label="Full Name"
                                        placeholder="Alexander Knight"
                                        value={formData.fullName}
                                        onChange={(value) => {
                                            const cleaned = value.replace(/[^a-zA-Z\s]/g, "");
                                            handleChange("fullName", cleaned);
                                        }}
                                    />
                                    <PremiumField
                                        label="Email Address"
                                        placeholder="alex@prestige.com"
                                        type="email"
                                        value={formData.email}
                                        onChange={(value) => handleChange("email", value)}
                                    />
                                </div>

                                <div className="grid gap-8 md:grid-cols-2">
                                    <PremiumField
                                        label="Service"
                                        type="select"
                                        value={formData.service}
                                        onChange={(value) => handleChange("service", value)}
                                        options={[
                                            "Website Design",
                                            "Web Development",
                                            "Logo Design",
                                            "CRM System",
                                            "Brand Strategy",
                                            "UI/UX Design",
                                            "Post Design",
                                            "Custom Project",
                                        ]}
                                    />

                                    <PremiumField
                                        label="Budget Range"
                                        type="select"
                                        value={formData.budget}
                                        onChange={(value) => handleChange("budget", value)}
                                        options={[
                                            "₹ 15k - ₹ 25k",
                                            "₹ 25k - ₹ 35k",
                                            "₹ 35k - ₹ 45k",
                                            "₹ 45k - ₹ 50k",
                                            "₹ 50k+"
                                        ]}
                                    />
                                </div>

                                <div className="relative group">
                                    <label className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/30 transition-colors group-focus-within:text-cyan-300">
                                        Project Brief
                                    </label>
                                    <textarea
                                        rows={5}
                                        value={formData.brief}
                                        onChange={(e) => handleChange("brief", e.target.value)}
                                        className="mt-4 w-full resize-none border-b border-white/10 bg-transparent py-4 text-[17px] font-light text-white outline-none transition-colors placeholder:text-white/16 focus:border-cyan-300/45"
                                        placeholder="Describe the vision, goals, scope, and what kind of impact you want this project to create."
                                    />
                                    <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-cyan-300 transition-all duration-500 group-focus-within:w-full" />
                                </div>

                                <div className="btn text-center">
                                    <div
                                        onClick={handleSubmitInquiry}
                                        className={`inline-block ${isSubmitting ? "pointer-events-none opacity-80" : "cursor-pointer"}`}
                                    >
                                        <Button>
                                            {isSubmitting ? "Sending..." : "Submit Inquiry"}
                                        </Button>
                                    </div>
                                </div>

                                <p className="text-center text-[10px] uppercase tracking-[0.24em] text-white/20">
                                    Response time: ~ 24 Hours
                                </p>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </Container>

            <AnimatePresence>
                {alertState && (
                    <PremiumAlert
                        type={alertState.type}
                        title={alertState.title}
                        message={alertState.message}
                        onClose={() => setAlertState(null)}
                    />
                )}
            </AnimatePresence>
        </section>
    );
}

function PopupCubeField() {
    return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {popupCubes.map((cube, i) => (
                <img
                    key={i}
                    src={cube.src}
                    alt=""
                    draggable="false"
                    className={`absolute select-none opacity-80 ${cube.className}`}
                    style={{
                        filter: "drop-shadow(0 16px 22px rgba(0,0,0,0.28))",
                    }}
                />
            ))}
        </div>
    );
}

function PremiumAlert({ type = "success", title, message, onClose }) {
    const isSuccess = type === "success";

    return (
        <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 px-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-[500px] overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.03))] p-7 text-white shadow-[0_40px_120px_rgba(0,0,0,0.6)] backdrop-blur-2xl md:p-8"
            >
                <PopupCubeField />

                <div className="pointer-events-none absolute inset-0">
                    <div
                        className="absolute left-1/2 top-[-70px] h-[170px] w-[320px] -translate-x-1/2 rounded-full blur-[60px]"
                        style={{
                            background: isSuccess
                                ? "radial-gradient(circle, rgba(168,85,247,0.28), transparent 70%)"
                                : "radial-gradient(circle, rgba(239,68,68,0.24), transparent 70%)",
                        }}
                    />
                    <div
                        className="absolute bottom-[-50px] right-[-20px] h-[130px] w-[130px] rounded-full blur-[48px]"
                        style={{
                            background: isSuccess
                                ? "radial-gradient(circle, rgba(59,130,246,0.18), transparent 70%)"
                                : "radial-gradient(circle, rgba(251,146,60,0.18), transparent 70%)",
                        }}
                    />
                </div>

                <div className="relative z-10 text-center">
                    <div
                        className={`mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full border text-[26px] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] ${isSuccess
                            ? "border-cyan-300/20 bg-cyan-300/[0.08] text-cyan-200"
                            : "border-red-300/20 bg-red-300/[0.08] text-red-200"
                            }`}
                    >
                        {isSuccess ? "✓" : "!"}
                    </div>

                    <div className="mt-5 text-[11px] uppercase tracking-[0.22em] text-white/40">
                        {isSuccess ? "Inquiry Status" : "Submission Error"}
                    </div>

                    <h3 className="mt-3 text-[28px] leading-[1.02] tracking-[-0.04em] text-white">
                        {title}
                    </h3>

                    <p className="mx-auto mt-4 max-w-[360px] text-[15px] leading-7 text-white/64">
                        {message}
                    </p>

                    <div className="mt-8 flex justify-center">
                        <button
                            onClick={onClose}
                            className={`rounded-full px-6 py-2.5 text-sm font-medium transition hover:scale-[1.02] ${isSuccess
                                ? "border border-white/10 bg-white text-black"
                                : "border border-white/10 bg-white/[0.08] text-white hover:bg-white/[0.12]"
                                }`}
                        >
                            Got it
                        </button>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}