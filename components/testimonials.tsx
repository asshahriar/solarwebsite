import React from "react";
import Reveal from "./reveal";

export default function Testimonials() {
	return (
		<section>
			<Reveal>
				<h2 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">
					Feedback From Real Solar Customers
				</h2>
				<p className="mx-auto mt-3 max-w-xl text-center text-slate-600">
					Real homeowners sharing real utility bill savings and installation
					experiences.
				</p>
			</Reveal>

			<div className="mt-10 grid gap-5 lg:grid-cols-3">
				<Reveal
					className="rounded-2xl bg-white p-6 shadow-lg shadow-slate-200 lg:col-span-2"
					delay={60}
				>
					<p className="text-yellow-500">★★★★★</p>
					<p className="mt-4 text-lg leading-relaxed text-slate-700">
						SunPeak handled every step clearly. Our system went live faster than
						expected, and our electric bill dropped by 68% in the first full
						month.
					</p>
					<div className="mt-5 flex items-center gap-3">
						<img
							src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
							alt="Customer portrait"
							className="h-12 w-12 rounded-full object-cover"
						/>
						<div>
							<p className="font-semibold">Carlos M.</p>
							<p className="text-sm text-slate-500">Homeowner, Austin TX</p>
						</div>
					</div>
				</Reveal>

				{[
					[
						"The team was punctual, organized, and explained every milestone.",
						"Priya D.",
					],
					[
						"Our financing options were clear and fit our budget perfectly.",
						"Nathan R.",
					],
					["Monitoring app is easy, and support responds quickly.", "Lena W."],
				].map(([quote, name], idx) => (
					<Reveal
						key={name}
						className="rounded-2xl bg-white p-5 shadow-md shadow-slate-200"
						delay={120 + idx * 70}
					>
						<p className="text-yellow-500">★★★★★</p>
						<p className="mt-3 text-sm text-slate-700">{quote}</p>
						<p className="mt-4 text-sm font-semibold">{name}</p>
					</Reveal>
				))}
			</div>
		</section>
	);
}
