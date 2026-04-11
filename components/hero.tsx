import React from "react";
import Button from "./button";

export default function Hero() {
	return (
		<section className="relative overflow-hidden rounded-2xl text-white">
			{/* 🔵 Diagonal Blue Gradient (Parent Background) */}
			<div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-blue-600 to-indigo-500" />

			{/* 🟦 Grid Pattern Layer */}
			<div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:40px_40px]" />

			{/* 🌟 Blur Glow Effects */}
			<div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-cyan-300/30 blur-3xl" />
			<div className="pointer-events-none absolute -bottom-28 right-10 h-72 w-72 rounded-full bg-indigo-900/30 blur-3xl" />

			{/* 🔥 Content */}
			<div className="relative grid items-center gap-10 px-6 py-16 sm:px-10 lg:px-14 lg:py-28 lg:grid-cols-2">
				<div>
					<p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-100">
						SunPeak Solar
					</p>

					<h1 className="animate-title-enter text-4xl font-semibold leading-tight sm:text-5xl">
						Power your home with cleaner energy and lower monthly costs.
					</h1>

					<p className="mt-5 max-w-xl text-base text-blue-50 sm:text-lg">
						End-to-end solar installation, permitting, financing, and monitoring
						by certified local experts.
					</p>

					{/* 🔘 Buttons */}
					<div className="mt-8 flex flex-wrap gap-4">
						<Button variant="yellow">
							Get Free Solar Quote
						</Button>

						<Button
							variant="black"
							className=""
						>
							See Savings Estimate
						</Button>
					</div>

					<p className="mt-4 text-sm text-blue-100">
						Trusted by 5,000+ homeowners with a 4.9/5 customer satisfaction
						score.
					</p>
				</div>

				<div className="animate-image-enter justify-self-center lg:justify-self-end">
					<img
						src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=900&q=80"
						alt="Solar technician standing in front of a modern house"
						className="h-[420px] w-full max-w-md rounded-xl object-cover shadow-2xl shadow-blue-900/40"
					/>
				</div>
			</div>
		</section>
	);
}
