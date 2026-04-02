import React from "react";
import Reveal from "./reveal";

export default function WhyChoseeUs() {
	return (
		<section className="bg-gradient-to-r from-blue-700 to-blue-500 py-16 text-white">
			<Reveal className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
				<div>
					<h2 className="text-3xl font-semibold sm:text-4xl">
						Why homeowners keep choosing SunPeak Solar
					</h2>
					<p className="mt-4 max-w-lg text-blue-50">
						We combine premium materials, precise engineering, and responsive
						support to deliver reliable savings for years to come.
					</p>
					<button className="mt-8 rounded-2xl bg-yellow-400 px-6 py-3 font-semibold text-slate-900 transition hover:-translate-y-1 hover:shadow-lg">
						Talk To A Solar Advisor
					</button>
				</div>

				<div className="space-y-4">
					{[
						"24/7 support during installation and onboarding.",
						"25-year production and equipment warranties.",
						"Permit, utility, and incentive paperwork handled for you.",
					].map((text, idx) => (
						<div
							key={text}
							className="rounded-2xl bg-cyan-400/20 p-5 backdrop-blur transition hover:-translate-y-1 hover:bg-cyan-300/25"
							style={{ transitionDelay: `${idx * 80}ms` }}
						>
							<p className="font-medium text-blue-50">{text}</p>
						</div>
					))}
				</div>
			</Reveal>
		</section>
	);
}
