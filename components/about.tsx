import React from "react";
import Reveal from "./reveal";

export default function About() {
	return (
		<Reveal className="py-12" delay={100}>
			<section className="grid items-center gap-10 lg:grid-cols-2">
				<img
					src="https://images.unsplash.com/photo-1592833167665-1847fe4f89cb?auto=format&fit=crop&w=1000&q=80"
					alt="Solar expert inspecting rooftop solar panel"
					className="h-[380px] w-full rounded-2xl object-cover"
				/>
				<div>
					<h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
						Built on trust, designed for real long-term savings.
					</h2>
					<p className="mt-4 text-slate-600">
						From consultation to activation, our in-house team delivers
						transparent timelines, premium hardware, and measurable results.
					</p>
					<ul className="mt-6 space-y-3 text-slate-700">
						<li>
							Certified installers and licensed electricians in every project
							phase.
						</li>
						<li>
							Performance-backed production guarantees with clear documentation.
						</li>
						<li>
							Flexible financing options tailored to your monthly budget goals.
						</li>
					</ul>
				</div>
			</section>
		</Reveal>
	);
}
