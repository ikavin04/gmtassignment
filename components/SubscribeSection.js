export default function SubscribeSection() {
    return (
        <section className="bg-[#8b8c5c] py-20 pb-24">
            <div className="max-w-[1500px] mx-auto px-[6vw] md:px-[4vw]">
                <div className="max-w-[900px] mx-auto border-2 border-white/30 py-16 md:py-20 px-8 md:px-16 text-center text-white">
                    <h2 className="text-[32px] md:text-[40px] font-heading font-normal mb-4">
                        Subscribe
                    </h2>
                    <p className="font-body text-[15px] md:text-[16px] mb-10 opacity-90">
                        Sign up with your email address to receive news and updates.
                    </p>

                    <form className="max-w-md mx-auto flex flex-col md:flex-row gap-4">
                        <input
                            type="email"
                            placeholder="Email Address"
                            className="flex-1 px-4 py-3 bg-white text-[#2d3319] placeholder:text-[#2d3319]/50 focus:outline-none focus:ring-2 focus:ring-white/50"
                            required
                        />
                        <button
                            type="submit"
                            className="px-8 py-3 border border-white/30 text-[12px] tracking-[1.5px] uppercase hover:bg-white hover:text-[#8b8c5c] transition-colors duration-300"
                        >
                            Sign Up
                        </button>
                    </form>

                    <p className="font-body text-[12px] mt-8 opacity-70">
                        We respect your privacy.
                    </p>
                </div>
            </div>
        </section>
    )
}
