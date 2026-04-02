import React from "react";
import Reveal from "./reveal";

export default function TrustSection() {
	return (
		<section className="bg-yellow-400 py-16">
			<Reveal className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
				<div className="grid grid-cols-2 gap-4">
					<img
						src="https://images.unsplash.com/photo-1611365892117-00fb38f75553?auto=format&fit=crop&w=800&q=80"
						alt="Solar technician at work"
						className="h-72 w-full rounded-2xl object-cover"
					/>
					<div className="space-y-4">
						<img
							src="https://images.unsplash.com/photo-1584277261846-c6a1672ed979?auto=format&fit=crop&w=800&q=80"
							alt="Solar panel close up"
							className="h-36 w-full rounded-2xl object-cover sm:h-40"
						/>
						<img
							src="https://images.unsplash.com/photo-1624397640148-949b1732bb0a?auto=format&fit=crop&w=800&q=80"
							alt="Technician inspecting equipment"
							className="h-36 w-full rounded-2xl object-cover sm:h-40"
						/>
					</div>
				</div>

				<div>
					<h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
						Trusted solar service, engineered with care.
					</h2>
					<p className="mt-4 max-w-xl text-slate-800">
						Every design is tailored to your roof, usage, and savings goals. We
						optimize panel placement and system output to maximize your return.
					</p>
				</div>
			</Reveal>
		</section>
	);
}
