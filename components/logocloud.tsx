import React from "react";
import Reveal from "./reveal";

const logos = [
	{
		name: "Google Reviews",
		src: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
	},
	{
		name: "Trust Pilot",
		src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Trustpilot_Logo_%282022%29.svg/960px-Trustpilot_Logo_%282022%29.svg.png?_=20220618133355",
	},
	{
		name: "Yelp",
		src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Yelp_Logo.svg/500px-Yelp_Logo.svg.png?_=20210803213252",
	},
	{
		name: "Tesla Energy",
		src: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Tesla_T_symbol.svg",
	},
	{
		name: "NABCEP",
		src: "https://www.nabcep.org/wp-content/uploads/2019/05/NABCEP-logo.png",
	},
];

export default function LogoCloud() {
	return (
		<Reveal className="py-10" delay={100}>
			<div className="flex flex-wrap items-center justify-between gap-8 border-y border-slate-200 py-6">
				{logos.map((logo) => (
					<div
						key={logo.name}
						className="flex items-center justify-center opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
					>
						<img
							src={logo.src}
							alt={logo.name}
							className="h-8 w-auto object-contain"
							loading="lazy"
						/>
					</div>
				))}
			</div>
		</Reveal>
	);
}
