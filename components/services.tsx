import React from "react";
import Reveal from "./reveal";
const services = [
	{
		title: "Residential Solar Install",
		description:
			"Custom rooftop systems engineered for maximum yearly output and cleaner energy bills.",
		image:
			"https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80",
	},
	{
		title: "Battery Storage Setup",
		description:
			"Store daytime production and keep your home running through peak rates and outages.",
		image:
			"https://images.unsplash.com/photo-1559302995-f1d7d59a2d87?auto=format&fit=crop&w=900&q=80",
	},
	{
		title: "Commercial Solar Systems",
		description:
			"Scalable systems that reduce operating costs while improving long-term energy resilience.",
		image:
			"https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=900&q=80",
	},
	{
		title: "EV Charger Integration",
		description:
			"Pair your solar production with high-efficiency home charging for electric vehicles.",
		image:
			"https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=900&q=80",
	},
	{
		title: "System Monitoring",
		description:
			"Real-time performance tracking with proactive alerts and simple homeowner reporting.",
		image:
			"https://images.unsplash.com/photo-1497436072909-f5e4be5584d0?auto=format&fit=crop&w=900&q=80",
	},
	{
		title: "Panel Maintenance",
		description:
			"Routine inspections and tune-ups to maintain efficiency and protect your investment.",
		image:
			"https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=900&q=80",
	},
];

export default function Services() {
	return (
		<section className="py-14">
			<Reveal>
				<h2 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">
					Solar Solutions For Every Home And Business
				</h2>
				<p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
					Choose from complete solar services engineered for efficiency,
					reliability, and meaningful energy savings.
				</p>
			</Reveal>

			<div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
				{services.map((service, index) => (
					<Reveal key={service.title} delay={index * 70}>
						<article className="group overflow-hidden rounded-2xl bg-white shadow-md shadow-slate-200 transition duration-300 hover:-translate-y-2 hover:shadow-xl">
							<div className="overflow-hidden">
								<img
									src={service.image}
									alt={service.title}
									className="h-44 w-full object-cover transition duration-500 group-hover:scale-105"
								/>
							</div>
							<div className="p-5">
								<h3 className="text-lg font-semibold">{service.title}</h3>
								<p className="mt-2 text-sm leading-relaxed text-slate-600">
									{service.description}
								</p>
							</div>
						</article>
					</Reveal>
				))}
			</div>
		</section>
	);
}
